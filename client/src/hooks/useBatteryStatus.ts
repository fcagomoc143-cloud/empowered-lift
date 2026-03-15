import { useState, useEffect } from 'react';

interface BatteryStatus {
  level: number;
  isCharging: boolean;
  isLow: boolean;
}

export function useBatteryStatus() {
  const [status, setStatus] = useState<BatteryStatus>({
    level: 75,
    isCharging: false,
    isLow: false
  });

  const [showLowBatteryAlert, setShowLowBatteryAlert] = useState(false);

  // Simulate battery discharge over time
  useEffect(() => {
    const interval = setInterval(() => {
      setStatus(prev => {
        // If charging, increase battery level
        if (prev.isCharging && prev.level < 100) {
          return {
            ...prev,
            level: Math.min(prev.level + 1, 100),
            isLow: false
          };
        }
        
        // Slowly decrease battery level
        const newLevel = Math.max(prev.level - 0.1, 0);
        const isLow = newLevel <= 20;
        
        // Show low battery alert when battery level drops below 20%
        if (isLow && !prev.isLow) {
          setShowLowBatteryAlert(true);
        }
        
        return {
          ...prev,
          level: newLevel,
          isLow
        };
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const dismissLowBatteryAlert = () => {
    setShowLowBatteryAlert(false);
  };

  const toggleCharging = () => {
    setStatus(prev => ({
      ...prev,
      isCharging: !prev.isCharging
    }));
  };

  return {
    status,
    showLowBatteryAlert,
    dismissLowBatteryAlert,
    toggleCharging
  };
}
