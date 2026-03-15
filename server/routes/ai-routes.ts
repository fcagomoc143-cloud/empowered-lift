import { Router } from "express";
import { aiService } from "../services/ai-service";
import { enhancedAIService } from "../services/enhanced-ai-service";

const aiRouter = Router();

// Get AI activity recommendations
aiRouter.get("/recommendations/:deviceId", async (req, res) => {
  try {
    const deviceId = parseInt(req.params.deviceId);
    
    if (isNaN(deviceId)) {
      return res.status(400).json({ error: "Invalid device ID" });
    }
    
    const recommendations = await aiService.getAIRecommendation(deviceId);
    
    return res.json(recommendations);
  } catch (error) {
    console.error("Error getting AI recommendations:", error);
    return res.status(500).json({ error: "Failed to get AI recommendations" });
  }
});

// Get activity detection only
aiRouter.get("/detect-activity/:deviceId", async (req, res) => {
  try {
    const deviceId = parseInt(req.params.deviceId);
    
    if (isNaN(deviceId)) {
      return res.status(400).json({ error: "Invalid device ID" });
    }
    
    const readingLimit = req.query.limit ? parseInt(req.query.limit as string) : 10;
    
    const detectedActivity = await aiService.detectActivity(deviceId, readingLimit);
    
    return res.json(detectedActivity || { message: "No activity detected" });
  } catch (error) {
    console.error("Error detecting activity:", error);
    return res.status(500).json({ error: "Failed to detect activity" });
  }
});

// Get lift recommendations only
aiRouter.get("/lift-recommendations/:deviceId", async (req, res) => {
  try {
    const deviceId = parseInt(req.params.deviceId);
    
    if (isNaN(deviceId)) {
      return res.status(400).json({ error: "Invalid device ID" });
    }
    
    const activityId = req.query.activityId ? parseInt(req.query.activityId as string) : undefined;
    
    const liftRecommendation = await aiService.recommendLiftSettings(deviceId, activityId);
    
    return res.json(liftRecommendation || { message: "No recommendation available" });
  } catch (error) {
    console.error("Error getting lift recommendations:", error);
    return res.status(500).json({ error: "Failed to get lift recommendations" });
  }
});

export default aiRouter;