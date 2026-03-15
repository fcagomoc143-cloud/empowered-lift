import { FC, useEffect } from 'react';

// Types of safety events that can trigger haptic feedback
export enum SafetyEventType {
  SOS_ACTIVATED = "sos_activated",
  SOS_COUNTDOWN = "sos_countdown",
  EMERGENCY_ALERT = "emergency_alert",
  DANGER_ZONE_ENTRY = "danger_zone_entry",
  BOOGEYMAN_NEARBY = "boogeyman_nearby",
  BATTERY_CRITICAL = "battery_critical",
  SAFETY_SCORE_LOW = "safety_score_low",
  UNUSUAL_ACTIVITY = "unusual_activity",
  LIFT_ADJUSTMENT = "lift_adjustment",
  EXERCISE_TRANSITION = "exercise_transition",
  POSTURE_ALERT = "posture_alert",
  BREATHING_REMINDER = "breathing_reminder",
  ACTIVITY_MILESTONE = "activity_milestone",
  HYDRATION_REMINDER = "hydration_reminder"
}

// Define international SOS pattern in Morse code
// ... --- ... (3 short, 3 long, 3 short)
// Short pulse (dot): 200ms vibration, 200ms pause
// Long pulse (dash): 600ms vibration, 200ms pause
// This pattern strictly follows the international Morse code standard for SOS
const INTERNATIONAL_SOS_PATTERN = [
  // S (dot dot dot)
  200, 200,  // First dot and pause
  200, 200,  // Second dot and pause  
  200, 600,  // Third dot and longer pause between letters
  
  // O (dash dash dash)
  600, 200,  // First dash and pause
  600, 200,  // Second dash and pause
  600, 600,  // Third dash and longer pause between letters
  
  // S (dot dot dot)
  200, 200,  // First dot and pause
  200, 200,  // Second dot and pause
  200        // Third dot (no pause after last)
];

// Modified SOS pattern for countdown with longer pauses but still recognizable
// Uses the same dot-dash pattern but with progressively longer pauses
const SOS_COUNTDOWN_PATTERN = [
  // S (dot dot dot)
  200, 300,  // First dot and pause
  200, 300,  // Second dot and pause  
  200, 600,  // Third dot and longer pause between letters
  
  // O (dash dash dash)
  600, 300,  // First dash and pause
  600, 300,  // Second dash and pause
  600, 600,  // Third dash and longer pause between letters
  
  // S (dot dot dot)
  200, 300,  // First dot and pause
  200, 300,  // Second dot and pause
  200        // Third dot (no pause after last)
];

// Predefined vibration patterns for different events
const VIBRATION_PATTERNS = {
  // Emergency patterns
  [SafetyEventType.SOS_ACTIVATED]: INTERNATIONAL_SOS_PATTERN, // International standard SOS pattern that cannot be modified
  [SafetyEventType.SOS_COUNTDOWN]: SOS_COUNTDOWN_PATTERN, // Modified SOS pattern for countdown, still follows standard
  [SafetyEventType.EMERGENCY_ALERT]: [400, 100, 400, 100, 400, 100, 400],
  [SafetyEventType.DANGER_ZONE_ENTRY]: [200, 100, 200, 100, 600],
  [SafetyEventType.BOOGEYMAN_NEARBY]: [100, 50, 100, 50, 100, 400, 300, 200],
  
  // Notification patterns
  [SafetyEventType.BATTERY_CRITICAL]: [50, 100, 50, 800],
  [SafetyEventType.SAFETY_SCORE_LOW]: [70, 80, 70, 80, 200],
  [SafetyEventType.UNUSUAL_ACTIVITY]: [100, 200, 300, 200],
  
  // Activity patterns
  [SafetyEventType.LIFT_ADJUSTMENT]: [100, 100, 100],
  [SafetyEventType.EXERCISE_TRANSITION]: [150, 100, 250, 100],
  [SafetyEventType.POSTURE_ALERT]: [300, 200, 300],
  [SafetyEventType.BREATHING_REMINDER]: [200, 400, 200, 400],
  [SafetyEventType.ACTIVITY_MILESTONE]: [100, 100, 300, 100, 100],
  [SafetyEventType.HYDRATION_REMINDER]: [50, 50, 200]
};

// Simple default pattern for fallback
const DEFAULT_PATTERN = [100, 100, 100];

/**
 * Global component to manage haptic feedback throughout the application
 */
const HapticFeedbackManager: FC = () => {
  useEffect(() => {
    // Check if vibration API is available
    const hasVibration = 'vibrate' in navigator;
    
    // Function to trigger haptic feedback for safety events
    const triggerSafetyHaptic = (eventType: SafetyEventType): boolean => {
      if (!hasVibration) {
        console.log('Vibration API not supported - would trigger:', eventType);
        return false;
      }
      
      const pattern = VIBRATION_PATTERNS[eventType] || DEFAULT_PATTERN;
      
      try {
        // Trigger vibration with the specified pattern
        navigator.vibrate(pattern);
        console.log(`Haptic feedback triggered: ${eventType}`, pattern);
        return true;
      } catch (error) {
        console.error('Error triggering haptic feedback:', error);
        return false;
      }
    };
    
    // Function for local haptic feedback (simple patterns)
    const triggerLocalHaptic = (pattern: number[]): boolean => {
      if (!hasVibration) {
        console.log('Vibration API not supported - would trigger pattern:', pattern);
        return false;
      }
      
      try {
        // Trigger vibration with the specified pattern
        navigator.vibrate(pattern);
        return true;
      } catch (error) {
        console.error('Error triggering local haptic feedback:', error);
        return false;
      }
    };
    
    // Make the functions and patterns globally available for use across the app
    (window as any).VIBRATION_PATTERNS = VIBRATION_PATTERNS;
    (window as any).triggerSafetyHaptic = triggerSafetyHaptic;
    (window as any).triggerLocalHaptic = triggerLocalHaptic;
    
    // Cleanup
    return () => {
      (window as any).VIBRATION_PATTERNS = null;
      (window as any).triggerSafetyHaptic = null;
      (window as any).triggerLocalHaptic = null;
    };
  }, []);
  
  // This component doesn't render anything
  return null;
};

export default HapticFeedbackManager;