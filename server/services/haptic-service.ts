import { storage } from "../storage";

/**
 * Vibration pattern definitions for different safety events
 */
export enum HapticPattern {
  // Safety-critical patterns
  SOS_ACTIVATED = "sos_activated",
  SOS_COUNTDOWN = "sos_countdown",
  EMERGENCY_ALERT = "emergency_alert",
  DANGER_ZONE_ENTRY = "danger_zone_entry",
  BOOGEYMAN_NEARBY = "boogeyman_nearby",
  
  // Notification patterns
  LOW_BATTERY = "low_battery",
  SAFETY_SCORE_LOW = "safety_score_low",
  UNUSUAL_ACTIVITY = "unusual_activity",
  
  // Comfort patterns
  LIFT_ADJUSTMENT = "lift_adjustment",
  ACTIVITY_DETECTED = "activity_detected",
  CONNECTION_SUCCESS = "connection_success"
}

/**
 * Safety event types that can trigger haptic feedback
 */
export enum SafetyEventType {
  SOS_ACTIVATED = "sos_activated",
  SOS_COUNTDOWN = "sos_countdown",
  EMERGENCY_ALERT = "emergency_alert",
  DANGER_ZONE_ENTRY = "danger_zone_entry",
  BOOGEYMAN_NEARBY = "boogeyman_nearby",
  BATTERY_CRITICAL = "battery_critical",
  SAFETY_SCORE_LOW = "safety_score_low",
  UNUSUAL_ACTIVITY = "unusual_activity"
}

/**
 * Service for managing haptic feedback patterns and triggers
 */
class HapticService {
  /**
   * Get vibration pattern for a specific haptic event
   * @param pattern The haptic pattern type
   * @returns Array of millisecond segments [vibrate, pause, vibrate, ...]
   */
  getPattern(pattern: string): number[] {
    return this.getVibrationPattern(pattern as HapticPattern);
  }
  
  getVibrationPattern(pattern: HapticPattern): number[] {
    switch (pattern) {
      // SOS pattern (... --- ...)
      case HapticPattern.SOS_ACTIVATED:
        return [100, 100, 100, 100, 100, 100, 300, 200, 300, 200, 300, 100, 100, 100, 100, 100, 100];
      
      // Countdown pattern (regular pulses getting faster)
      case HapticPattern.SOS_COUNTDOWN:
        return [100, 900, 100, 700, 100, 500, 100, 300, 100, 100, 500, 100];
      
      // Emergency alert pattern (intense, hard to ignore)
      case HapticPattern.EMERGENCY_ALERT:
        return [400, 100, 400, 100, 400, 100, 400];
      
      // Danger zone entry (strong attention-grabbing)
      case HapticPattern.DANGER_ZONE_ENTRY:
        return [200, 100, 200, 100, 600];
      
      // Boogeyman nearby (distinct pattern from other alerts)
      case HapticPattern.BOOGEYMAN_NEARBY:
        return [100, 50, 100, 50, 100, 400, 300, 200];
      
      // Low battery pattern (gentle, but noticeable)
      case HapticPattern.LOW_BATTERY:
        return [50, 100, 50, 800];
      
      // Safety score low (informative)
      case HapticPattern.SAFETY_SCORE_LOW:
        return [70, 80, 70, 80, 200];
      
      // Unusual activity (awareness raising)
      case HapticPattern.UNUSUAL_ACTIVITY:
        return [100, 200, 300, 200];
      
      // Lift adjustment (subtle feedback)
      case HapticPattern.LIFT_ADJUSTMENT:
        return [40, 40, 40];
      
      // Activity detected (friendly notification)
      case HapticPattern.ACTIVITY_DETECTED:
        return [30, 50, 30];
      
      // Connection success (positive confirmation)
      case HapticPattern.CONNECTION_SUCCESS:
        return [50, 30, 100];
      
      default:
        return [100]; // Single pulse as fallback
    }
  }
  
  /**
   * Trigger a haptic feedback event for a specific device
   * @param deviceId The device ID to send haptic feedback to
   * @param pattern The haptic pattern to trigger
   * @returns Success status
   */
  async triggerHapticFeedback(deviceId: number, pattern: HapticPattern): Promise<boolean> {
    try {
      // Get the device to ensure it exists
      const device = await storage.getDevice(deviceId);
      
      if (!device) {
        console.log(`Device ${deviceId} not found for haptic feedback`);
        return false;
      }
      
      // Get the vibration pattern
      const vibrationPattern = this.getVibrationPattern(pattern);
      
      // In a real app, this would send the pattern to the device
      // For now, just log it for development purposes
      console.log(`Haptic feedback triggered for device ${deviceId}: ${pattern}`, vibrationPattern);
      
      // Record this haptic event in storage/logs if needed
      // await storage.logHapticEvent(deviceId, pattern);
      
      return true;
    } catch (error) {
      console.error(`Error triggering haptic feedback for device ${deviceId}:`, error);
      return false;
    }
  }
  
  /**
   * Check if a device has haptic feedback enabled
   * @param deviceId The device ID to check
   * @returns Whether haptic feedback is enabled
   */
  async isHapticEnabled(deviceId: number): Promise<boolean> {
    try {
      const device = await storage.getDevice(deviceId);
      
      if (!device) {
        return false;
      }
      
      // In a real implementation, check device settings
      // For now, assume all devices support haptic feedback
      return true;
    } catch (error) {
      console.error(`Error checking haptic settings for device ${deviceId}:`, error);
      return false;
    }
  }
  
  /**
   * Update haptic feedback settings for a device
   * @param deviceId The device ID to update settings for
   * @param enabled Whether haptic feedback should be enabled
   * @param intensity Vibration intensity level (1-10)
   * @returns Success status
   */
  async updateHapticSettings(
    deviceId: number, 
    enabled: boolean, 
    intensity: number = 5
  ): Promise<boolean> {
    try {
      const device = await storage.getDevice(deviceId);
      
      if (!device) {
        return false;
      }
      
      // Update device haptic settings
      // In a real implementation, this would update device configuration
      console.log(`Updated haptic settings for device ${deviceId}: enabled=${enabled}, intensity=${intensity}`);
      
      return true;
    } catch (error) {
      console.error(`Error updating haptic settings for device ${deviceId}:`, error);
      return false;
    }
  }
}

export const hapticService = new HapticService();