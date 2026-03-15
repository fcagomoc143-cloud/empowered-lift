import { storage } from '../storage';
import { Device } from '@shared/schema';

interface FirmwareVersion {
  version: string;
  releaseDate: string;
  releaseNotes: string[];
  fileSize: number; // in KB
  downloadUrl: string;
  isCritical: boolean;
}

interface FirmwareUpdateStatus {
  isUpdateAvailable: boolean;
  currentVersion: string;
  latestVersion: string;
  updateInfo?: FirmwareVersion;
  lastChecked: Date;
}

interface FirmwareUpdateProgress {
  deviceId: number;
  status: 'idle' | 'downloading' | 'installing' | 'verifying' | 'complete' | 'failed';
  progress: number; // 0-100
  startTime?: Date;
  endTime?: Date;
  errorMessage?: string;
}

class FirmwareService {
  private firmwareVersions: FirmwareVersion[] = [
    {
      version: '1.2.0',
      releaseDate: '2025-05-19',
      releaseNotes: [
        'Improved battery efficiency by 15%',
        'Enhanced breast sway tracking accuracy',
        'Added support for new gesture controls',
        'Fixed occasional Bluetooth disconnection issues'
      ],
      fileSize: 2048, // 2MB
      downloadUrl: '/api/firmware/download/1.2.0',
      isCritical: true
    },
    {
      version: '1.1.5',
      releaseDate: '2025-04-10',
      releaseNotes: [
        'Fixed temperature sensor calibration',
        'Improved moisture detection sensitivity',
        'Enhanced power management during sleep mode',
        'Better synchronization with mobile app'
      ],
      fileSize: 1536, // 1.5MB
      downloadUrl: '/api/firmware/download/1.1.5',
      isCritical: false
    },
    {
      version: '1.1.0',
      releaseDate: '2025-03-05',
      releaseNotes: [
        'Added support for advanced lifting patterns',
        'Improved Bluetooth connection stability',
        'Enhanced motion detection algorithms',
        'Fixed minor bugs in lift control'
      ],
      fileSize: 1024, // 1MB
      downloadUrl: '/api/firmware/download/1.1.0',
      isCritical: false
    },
    {
      version: '1.0.0',
      releaseDate: '2025-01-15',
      releaseNotes: [
        'Initial release with core functionality',
        'Basic lifting controls',
        'Health monitoring features',
        'Mobile app synchronization'
      ],
      fileSize: 1024, // 1MB
      downloadUrl: '/api/firmware/download/1.0.0',
      isCritical: false
    }
  ];

  private updateStatus: Map<number, FirmwareUpdateProgress> = new Map();

  /**
   * Check if a firmware update is available for a device
   * @param deviceId ID of the device to check
   * @returns Firmware update status
   */
  async checkFirmwareUpdate(deviceId: number): Promise<FirmwareUpdateStatus> {
    const device = await storage.getDevice(deviceId);
    
    if (!device) {
      throw new Error(`Device with ID ${deviceId} not found`);
    }

    const currentVersion = device.firmwareVersion || '1.0.0';
    const latestVersion = this.firmwareVersions[0].version;
    const isUpdateAvailable = this.compareVersions(latestVersion, currentVersion) > 0;
    
    return {
      isUpdateAvailable,
      currentVersion,
      latestVersion,
      updateInfo: isUpdateAvailable ? this.firmwareVersions[0] : undefined,
      lastChecked: new Date()
    };
  }

  /**
   * Get firmware update history for a device
   * @param deviceId ID of the device
   * @returns Array of firmware versions
   */
  async getFirmwareHistory(deviceId: number): Promise<FirmwareVersion[]> {
    const device = await storage.getDevice(deviceId);
    
    if (!device) {
      throw new Error(`Device with ID ${deviceId} not found`);
    }

    const currentVersion = device.firmwareVersion || '1.0.0';
    
    // Return all versions that are less than or equal to the current version
    return this.firmwareVersions.filter(firmware => 
      this.compareVersions(firmware.version, currentVersion) <= 0
    );
  }

  /**
   * Get all available firmware versions
   * @returns Array of firmware versions
   */
  async getAllFirmwareVersions(): Promise<FirmwareVersion[]> {
    return this.firmwareVersions;
  }

  /**
   * Start firmware update process for a device
   * @param deviceId ID of the device to update
   * @param targetVersion Target firmware version (defaults to latest)
   * @returns Initial update progress
   */
  async startFirmwareUpdate(deviceId: number, targetVersion?: string): Promise<FirmwareUpdateProgress> {
    const device = await storage.getDevice(deviceId);
    
    if (!device) {
      throw new Error(`Device with ID ${deviceId} not found`);
    }

    // Set initial update status
    const updateProgress: FirmwareUpdateProgress = {
      deviceId,
      status: 'downloading',
      progress: 0,
      startTime: new Date()
    };
    
    this.updateStatus.set(deviceId, updateProgress);

    // In a real implementation, we would start a background process here
    // For demo purposes, we'll simulate the update process
    this.simulateUpdateProcess(deviceId);

    return updateProgress;
  }

  /**
   * Get current firmware update progress for a device
   * @param deviceId ID of the device
   * @returns Current update progress or null if not updating
   */
  async getFirmwareUpdateProgress(deviceId: number): Promise<FirmwareUpdateProgress | null> {
    return this.updateStatus.get(deviceId) || null;
  }

  /**
   * Cancel firmware update process for a device
   * @param deviceId ID of the device
   * @returns True if canceled successfully
   */
  async cancelFirmwareUpdate(deviceId: number): Promise<boolean> {
    // In a real implementation, we would stop the update process here
    const updateStatus = this.updateStatus.get(deviceId);
    
    if (!updateStatus || updateStatus.status === 'complete' || updateStatus.status === 'failed') {
      return false;
    }

    // Set update as failed
    this.updateStatus.set(deviceId, {
      ...updateStatus,
      status: 'failed',
      errorMessage: 'Update canceled by user',
      endTime: new Date()
    });

    return true;
  }

  /**
   * Compare two version strings
   * @param v1 First version
   * @param v2 Second version
   * @returns 1 if v1 > v2, -1 if v1 < v2, 0 if equal
   */
  private compareVersions(v1: string, v2: string): number {
    const v1Parts = v1.split('.').map(Number);
    const v2Parts = v2.split('.').map(Number);
    
    for (let i = 0; i < Math.max(v1Parts.length, v2Parts.length); i++) {
      const v1Part = v1Parts[i] || 0;
      const v2Part = v2Parts[i] || 0;
      
      if (v1Part > v2Part) return 1;
      if (v1Part < v2Part) return -1;
    }
    
    return 0;
  }

  /**
   * Simulate the firmware update process for demo purposes
   * In a real implementation, this would be a real OTA update process
   * @param deviceId ID of the device
   */
  private simulateUpdateProcess(deviceId: number): void {
    const updateProgress = this.updateStatus.get(deviceId);
    
    if (!updateProgress) return;
    
    // Simulate download phase (0-50%)
    const downloadInterval = setInterval(() => {
      const current = this.updateStatus.get(deviceId);
      
      if (!current || current.status !== 'downloading') {
        clearInterval(downloadInterval);
        return;
      }
      
      const newProgress = Math.min(50, current.progress + 5);
      
      this.updateStatus.set(deviceId, {
        ...current,
        progress: newProgress
      });
      
      if (newProgress >= 50) {
        clearInterval(downloadInterval);
        
        // Move to installing phase
        this.updateStatus.set(deviceId, {
          ...current,
          status: 'installing',
          progress: 50
        });
        
        // Start installation phase (50-80%)
        this.simulateInstallationPhase(deviceId);
      }
    }, 500); // Update every 500ms
  }

  /**
   * Simulate the installation phase of the update
   * @param deviceId ID of the device
   */
  private simulateInstallationPhase(deviceId: number): void {
    const installInterval = setInterval(() => {
      const current = this.updateStatus.get(deviceId);
      
      if (!current || current.status !== 'installing') {
        clearInterval(installInterval);
        return;
      }
      
      const newProgress = Math.min(80, current.progress + 5);
      
      this.updateStatus.set(deviceId, {
        ...current,
        progress: newProgress
      });
      
      if (newProgress >= 80) {
        clearInterval(installInterval);
        
        // Move to verification phase
        this.updateStatus.set(deviceId, {
          ...current,
          status: 'verifying',
          progress: 80
        });
        
        // Start verification phase (80-100%)
        this.simulateVerificationPhase(deviceId);
      }
    }, 700); // Update every 700ms
  }

  /**
   * Simulate the verification phase of the update
   * @param deviceId ID of the device
   */
  private simulateVerificationPhase(deviceId: number): void {
    const verifyInterval = setInterval(() => {
      const current = this.updateStatus.get(deviceId);
      
      if (!current || current.status !== 'verifying') {
        clearInterval(verifyInterval);
        return;
      }
      
      const newProgress = Math.min(100, current.progress + 5);
      
      this.updateStatus.set(deviceId, {
        ...current,
        progress: newProgress
      });
      
      if (newProgress >= 100) {
        clearInterval(verifyInterval);
        
        // Update complete
        this.updateStatus.set(deviceId, {
          ...current,
          status: 'complete',
          progress: 100,
          endTime: new Date()
        });
        
        // Update device firmware version in storage
        this.updateDeviceFirmware(deviceId);
      }
    }, 600); // Update every 600ms
  }

  /**
   * Update the device firmware version in storage
   * @param deviceId ID of the device
   */
  private async updateDeviceFirmware(deviceId: number): Promise<void> {
    try {
      const device = await storage.getDevice(deviceId);
      
      if (!device) return;
      
      // Update to latest version
      await storage.updateDevice(deviceId, {
        firmwareVersion: this.firmwareVersions[0].version
      });
    } catch (error) {
      console.error('Failed to update device firmware version:', error);
    }
  }
}

export const firmwareService = new FirmwareService();