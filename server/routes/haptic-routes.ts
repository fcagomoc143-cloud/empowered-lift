import { Router } from "express";
import { hapticService, HapticPattern, SafetyEventType } from "../services/haptic-service";
import { storage } from "../storage";

const router = Router();

// Trigger haptic feedback for safety events
router.post("/trigger", async (req, res) => {
  try {
    const { deviceId, eventType } = req.body;
    
    if (!deviceId) {
      return res.status(400).json({ 
        success: false, 
        message: "Device ID is required" 
      });
    }
    
    if (!eventType || !Object.values(SafetyEventType).includes(eventType as SafetyEventType)) {
      return res.status(400).json({ 
        success: false, 
        message: "Valid event type is required" 
      });
    }
    
    const pattern = hapticService.getVibrationPattern(eventType as unknown as HapticPattern);
    const result = await hapticService.triggerHapticFeedback(deviceId, eventType as unknown as HapticPattern);
    
    return res.json({ 
      success: result,
      message: result ? "Haptic feedback triggered successfully" : "Failed to trigger haptic feedback"
    });
  } catch (error) {
    console.error("Error triggering haptic feedback:", error);
    return res.status(500).json({ 
      success: false, 
      message: "Error triggering haptic feedback" 
    });
  }
});

// Get available haptic patterns
router.get("/patterns", (req, res) => {
  try {
    const patterns = {
      emergency_alert: hapticService.getVibrationPattern(HapticPattern.EMERGENCY_ALERT),
      sos_countdown: hapticService.getVibrationPattern(HapticPattern.SOS_COUNTDOWN),
      sos_activated: hapticService.getVibrationPattern(HapticPattern.SOS_ACTIVATED),
      danger_zone: hapticService.getVibrationPattern(HapticPattern.DANGER_ZONE_ENTRY),
      boogeyman_nearby: hapticService.getVibrationPattern(HapticPattern.BOOGEYMAN_NEARBY),
      safety_score_low: hapticService.getVibrationPattern(HapticPattern.SAFETY_SCORE_LOW)
    };
    
    return res.json({
      success: true,
      patterns
    });
  } catch (error) {
    console.error("Error getting haptic patterns:", error);
    return res.status(500).json({ 
      success: false, 
      message: "Error getting haptic patterns" 
    });
  }
});

// Update haptic settings
router.post("/settings/:deviceId", async (req, res) => {
  try {
    const deviceId = parseInt(req.params.deviceId);
    const { enabled, intensity } = req.body;
    
    if (isNaN(deviceId)) {
      return res.status(400).json({ 
        success: false, 
        message: "Valid device ID is required" 
      });
    }
    
    if (typeof enabled !== "boolean") {
      return res.status(400).json({ 
        success: false, 
        message: "Enabled status (boolean) is required" 
      });
    }
    
    const result = await hapticService.updateHapticSettings(
      deviceId, 
      enabled,
      typeof intensity === "number" ? intensity : undefined
    );
    
    return res.json({
      success: result,
      message: result ? "Haptic settings updated" : "Failed to update haptic settings"
    });
  } catch (error) {
    console.error("Error updating haptic settings:", error);
    return res.status(500).json({ 
      success: false, 
      message: "Error updating haptic settings" 
    });
  }
});

export default router;