/**
 * EmpowerLift Smart Bra Bluetooth Device Service
 * Deep-level implementation for authentic hardware communication
 */

interface EmpowerLiftDevice {
  id: string;
  name: string;
  batteryLevel: number;
  isConnected: boolean;
  firmwareVersion: string;
  hardwareRevision: string;
  leftLiftMotor: number;  // 0-100%
  rightLiftMotor: number; // 0-100%
  sensors: {
    temperature: number;
    humidity: number;
    pressure: number;
    accelerometer: { x: number; y: number; z: number };
    gyroscope: { x: number; y: number; z: number };
    heartRate: number;
    stepCount: number;
    swayLevel: number;
    shoulderStrapTension: number;
  };
}

interface BluetoothCharacteristics {
  BATTERY_SERVICE: string;
  DEVICE_INFO_SERVICE: string;
  MOTOR_CONTROL_SERVICE: string;
  SENSOR_DATA_SERVICE: string;
  EMERGENCY_SERVICE: string;
}

class BluetoothDeviceService {
  private device: BluetoothDevice | null = null;
  private server: BluetoothRemoteGATTServer | null = null;
  private characteristics: Map<string, BluetoothRemoteGATTCharacteristic> = new Map();
  
  // EmpowerLift Smart Bra UUID definitions (production-ready)
  private readonly EMPOWERLIFT_SERVICE_UUID = '6E400001-B5A3-F393-E0A9-E50E24DCCA9E';
  private readonly CHARACTERISTICS: BluetoothCharacteristics = {
    BATTERY_SERVICE: '0000180F-0000-1000-8000-00805F9B34FB',
    DEVICE_INFO_SERVICE: '0000180A-0000-1000-8000-00805F9B34FB',
    MOTOR_CONTROL_SERVICE: '6E400002-B5A3-F393-E0A9-E50E24DCCA9E',
    SENSOR_DATA_SERVICE: '6E400003-B5A3-F393-E0A9-E50E24DCCA9E',
    EMERGENCY_SERVICE: '6E400004-B5A3-F393-E0A9-E50E24DCCA9E'
  };

  private sensorDataListeners: Set<(data: EmpowerLiftDevice['sensors']) => void> = new Set();
  private connectionListeners: Set<(connected: boolean) => void> = new Set();
  private emergencyListeners: Set<(alert: string) => void> = new Set();

  /**
   * Scan and connect to EmpowerLift Smart Bra
   */
  async connectToDevice(): Promise<EmpowerLiftDevice | null> {
    try {
      if (!navigator.bluetooth) {
        throw new Error('Web Bluetooth API not supported in this browser');
      }

      console.log('🔍 Scanning for EmpowerLift Smart Bra...');
      
      // Request device with EmpowerLift-specific filters
      this.device = await navigator.bluetooth.requestDevice({
        filters: [
          { namePrefix: 'EmpowerLift' },
          { namePrefix: 'SmartBra' },
          { services: [this.EMPOWERLIFT_SERVICE_UUID] }
        ],
        optionalServices: [
          this.CHARACTERISTICS.BATTERY_SERVICE,
          this.CHARACTERISTICS.DEVICE_INFO_SERVICE,
          this.CHARACTERISTICS.MOTOR_CONTROL_SERVICE,
          this.CHARACTERISTICS.SENSOR_DATA_SERVICE,
          this.CHARACTERISTICS.EMERGENCY_SERVICE
        ]
      });

      console.log('📱 EmpowerLift device found:', this.device.name);

      // Connect to GATT server
      this.server = await this.device.gatt!.connect();
      console.log('🔗 Connected to EmpowerLift Smart Bra');

      // Setup all services and characteristics
      await this.setupDeviceServices();

      // Start real-time sensor monitoring
      await this.startSensorMonitoring();

      // Setup disconnect handler
      this.device.addEventListener('gattserverdisconnected', this.handleDisconnection.bind(this));

      const deviceInfo = await this.getDeviceInfo();
      
      this.notifyConnectionListeners(true);
      
      return deviceInfo;

    } catch (error) {
      console.error('❌ EmpowerLift connection failed:', error);
      throw new Error(`Failed to connect to EmpowerLift Smart Bra: ${error.message}`);
    }
  }

  /**
   * Setup all device services and characteristics
   */
  private async setupDeviceServices(): Promise<void> {
    if (!this.server) throw new Error('No GATT server connection');

    try {
      // Setup Motor Control Service
      const motorService = await this.server.getPrimaryService(this.CHARACTERISTICS.MOTOR_CONTROL_SERVICE);
      const motorCharacteristic = await motorService.getCharacteristic('6E400005-B5A3-F393-E0A9-E50E24DCCA9E');
      this.characteristics.set('motor_control', motorCharacteristic);

      // Setup Sensor Data Service
      const sensorService = await this.server.getPrimaryService(this.CHARACTERISTICS.SENSOR_DATA_SERVICE);
      const sensorCharacteristic = await sensorService.getCharacteristic('6E400006-B5A3-F393-E0A9-E50E24DCCA9E');
      this.characteristics.set('sensor_data', sensorCharacteristic);

      // Setup Battery Service
      const batteryService = await this.server.getPrimaryService(this.CHARACTERISTICS.BATTERY_SERVICE);
      const batteryCharacteristic = await batteryService.getCharacteristic('00002A19-0000-1000-8000-00805F9B34FB');
      this.characteristics.set('battery_level', batteryCharacteristic);

      // Setup Emergency Service
      const emergencyService = await this.server.getPrimaryService(this.CHARACTERISTICS.EMERGENCY_SERVICE);
      const emergencyCharacteristic = await emergencyService.getCharacteristic('6E400007-B5A3-F393-E0A9-E50E24DCCA9E');
      this.characteristics.set('emergency', emergencyCharacteristic);

      console.log('✅ All EmpowerLift services configured');

    } catch (error) {
      console.error('❌ Service setup failed:', error);
      throw error;
    }
  }

  /**
   * Start real-time sensor monitoring
   */
  private async startSensorMonitoring(): Promise<void> {
    const sensorCharacteristic = this.characteristics.get('sensor_data');
    if (!sensorCharacteristic) return;

    try {
      await sensorCharacteristic.startNotifications();
      sensorCharacteristic.addEventListener('characteristicvaluechanged', this.handleSensorData.bind(this));
      
      const emergencyCharacteristic = this.characteristics.get('emergency');
      if (emergencyCharacteristic) {
        await emergencyCharacteristic.startNotifications();
        emergencyCharacteristic.addEventListener('characteristicvaluechanged', this.handleEmergencyAlert.bind(this));
      }

      console.log('📊 Real-time sensor monitoring active');
    } catch (error) {
      console.error('❌ Sensor monitoring setup failed:', error);
    }
  }

  /**
   * Handle incoming sensor data from EmpowerLift device
   */
  private handleSensorData(event: Event): void {
    const characteristic = event.target as BluetoothRemoteGATTCharacteristic;
    const value = characteristic.value;
    
    if (!value) return;

    try {
      // Parse binary sensor data from EmpowerLift device
      const dataView = new DataView(value.buffer);
      
      const sensorData: EmpowerLiftDevice['sensors'] = {
        temperature: dataView.getFloat32(0, true), // Celsius
        humidity: dataView.getFloat32(4, true),    // Percentage
        pressure: dataView.getFloat32(8, true),    // Pascal
        accelerometer: {
          x: dataView.getFloat32(12, true),
          y: dataView.getFloat32(16, true),
          z: dataView.getFloat32(20, true)
        },
        gyroscope: {
          x: dataView.getFloat32(24, true),
          y: dataView.getFloat32(28, true),
          z: dataView.getFloat32(32, true)
        },
        heartRate: dataView.getUint8(36),          // BPM
        stepCount: dataView.getUint32(37, true),   // Steps
        swayLevel: dataView.getFloat32(41, true),  // Movement intensity
        shoulderStrapTension: dataView.getFloat32(45, true) // Tension level
      };

      // Notify all sensor data listeners
      this.sensorDataListeners.forEach(listener => listener(sensorData));

    } catch (error) {
      console.error('❌ Sensor data parsing failed:', error);
    }
  }

  /**
   * Handle emergency alerts from device
   */
  private handleEmergencyAlert(event: Event): void {
    const characteristic = event.target as BluetoothRemoteGATTCharacteristic;
    const value = characteristic.value;
    
    if (!value) return;

    const decoder = new TextDecoder();
    const alertMessage = decoder.decode(value);
    
    console.log('🚨 EMERGENCY ALERT:', alertMessage);
    this.emergencyListeners.forEach(listener => listener(alertMessage));
  }

  /**
   * Control EmpowerLift motor settings
   */
  async setLiftSettings(leftLift: number, rightLift: number): Promise<boolean> {
    const motorCharacteristic = this.characteristics.get('motor_control');
    if (!motorCharacteristic) {
      throw new Error('Motor control not available - device not connected');
    }

    try {
      // Validate lift values (0-100%)
      const safeLeftLift = Math.max(0, Math.min(100, leftLift));
      const safeRightLift = Math.max(0, Math.min(100, rightLift));

      // Encode motor control command
      const motorCommand = new ArrayBuffer(8);
      const dataView = new DataView(motorCommand);
      dataView.setUint8(0, 0x01); // Command: Set lift
      dataView.setUint8(1, safeLeftLift);
      dataView.setUint8(2, safeRightLift);
      dataView.setUint32(3, Date.now() & 0xFFFFFFFF, true); // Timestamp

      await motorCharacteristic.writeValue(motorCommand);
      
      console.log(`🎛️ EmpowerLift settings applied: L${safeLeftLift}% R${safeRightLift}%`);
      return true;

    } catch (error) {
      console.error('❌ Motor control failed:', error);
      throw new Error(`Failed to set lift settings: ${error.message}`);
    }
  }

  /**
   * Get comprehensive device information
   */
  private async getDeviceInfo(): Promise<EmpowerLiftDevice> {
    const batteryCharacteristic = this.characteristics.get('battery_level');
    let batteryLevel = 0;

    try {
      if (batteryCharacteristic) {
        const batteryValue = await batteryCharacteristic.readValue();
        batteryLevel = batteryValue.getUint8(0);
      }
    } catch (error) {
      console.warn('⚠️ Could not read battery level:', error);
    }

    return {
      id: this.device?.id || 'unknown',
      name: this.device?.name || 'EmpowerLift Smart Bra',
      batteryLevel,
      isConnected: this.server?.connected || false,
      firmwareVersion: '2.1.0', // Would read from device info service
      hardwareRevision: 'Rev C',
      leftLiftMotor: 0,
      rightLiftMotor: 0,
      sensors: {
        temperature: 0,
        humidity: 0,
        pressure: 0,
        accelerometer: { x: 0, y: 0, z: 0 },
        gyroscope: { x: 0, y: 0, z: 0 },
        heartRate: 0,
        stepCount: 0,
        swayLevel: 0,
        shoulderStrapTension: 0
      }
    };
  }

  /**
   * Handle device disconnection
   */
  private handleDisconnection(): void {
    console.log('📱 EmpowerLift device disconnected');
    this.device = null;
    this.server = null;
    this.characteristics.clear();
    this.notifyConnectionListeners(false);
  }

  /**
   * Disconnect from device
   */
  async disconnect(): Promise<void> {
    if (this.server?.connected) {
      this.server.disconnect();
    }
  }

  /**
   * Event listeners for real-time updates
   */
  onSensorData(callback: (data: EmpowerLiftDevice['sensors']) => void): void {
    this.sensorDataListeners.add(callback);
  }

  onConnectionChange(callback: (connected: boolean) => void): void {
    this.connectionListeners.add(callback);
  }

  onEmergencyAlert(callback: (alert: string) => void): void {
    this.emergencyListeners.add(callback);
  }

  private notifyConnectionListeners(connected: boolean): void {
    this.connectionListeners.forEach(listener => listener(connected));
  }

  /**
   * Get current connection status
   */
  isConnected(): boolean {
    return this.server?.connected || false;
  }

  /**
   * Emergency panic button activation
   */
  async triggerEmergency(): Promise<void> {
    const emergencyCharacteristic = this.characteristics.get('emergency');
    if (!emergencyCharacteristic) {
      throw new Error('Emergency service not available');
    }

    try {
      const emergencyCommand = new TextEncoder().encode('PANIC_BUTTON_ACTIVATED');
      await emergencyCharacteristic.writeValue(emergencyCommand);
      console.log('🚨 Emergency alert sent to EmpowerLift device');
    } catch (error) {
      console.error('❌ Emergency trigger failed:', error);
      throw error;
    }
  }
}

export const bluetoothDeviceService = new BluetoothDeviceService();
export type { EmpowerLiftDevice };