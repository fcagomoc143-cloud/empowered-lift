import { useState, useEffect } from 'react';

interface BluetoothState {
  isConnected: boolean;
  deviceName: string;
  lastConnected: string;
  isConnecting: boolean;
  error: string | null;
}

export function useBluetooth() {
  const [state, setState] = useState<BluetoothState>({
    isConnected: false,
    deviceName: 'MagBra Device',
    lastConnected: 'yesterday',
    isConnecting: false,
    error: null
  });

  const connect = async () => {
    setState(prev => ({ ...prev, isConnecting: true, error: null }));
    
    // Simulate connection process
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setState(prev => ({
        ...prev,
        isConnected: true,
        isConnecting: false,
        lastConnected: new Date().toISOString()
      }));
      return true;
    } catch (error) {
      setState(prev => ({
        ...prev,
        isConnecting: false,
        error: 'Failed to connect to device'
      }));
      return false;
    }
  };

  const disconnect = async () => {
    setState(prev => ({ ...prev, isConnecting: true }));
    
    // Simulate disconnection process
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      setState(prev => ({
        ...prev,
        isConnected: false,
        isConnecting: false
      }));
      return true;
    } catch (error) {
      setState(prev => ({
        ...prev,
        isConnecting: false,
        error: 'Failed to disconnect from device'
      }));
      return false;
    }
  };

  // Auto-connect simulation on mount
  useEffect(() => {
    const autoConnect = async () => {
      await new Promise(resolve => setTimeout(resolve, 2000));
      connect();
    };
    
    autoConnect();
    
    return () => {
      disconnect();
    };
  }, []);

  return {
    ...state,
    connect,
    disconnect
  };
}
