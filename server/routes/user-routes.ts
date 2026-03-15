import { Router } from "express";
import { storage } from "../storage";
import { insertUserSchema, insertUserSettingsSchema } from "@shared/schema";
import { z } from "zod";

const router = Router();

// Get user by ID
router.get("/:id", async (req, res) => {
  try {
    const userId = parseInt(req.params.id);
    if (isNaN(userId)) {
      return res.status(400).json({ error: "Invalid user ID" });
    }

    const user = await storage.getUser(userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Don't send password in response
    const { password, ...userWithoutPassword } = user;
    res.json(userWithoutPassword);
  } catch (error) {
    console.error("Error getting user:", error);
    res.status(500).json({ error: "Failed to get user" });
  }
});

// Update user by ID
router.patch("/:id", async (req, res) => {
  try {
    const userId = parseInt(req.params.id);
    if (isNaN(userId)) {
      return res.status(400).json({ error: "Invalid user ID" });
    }

    // Create a partial schema for update validation
    const updateUserSchema = insertUserSchema.partial();
    const validatedData = updateUserSchema.parse(req.body);

    const updatedUser = await storage.updateUser(userId, validatedData);
    if (!updatedUser) {
      return res.status(404).json({ error: "User not found" });
    }

    // Don't send password in response
    const { password, ...userWithoutPassword } = updatedUser;
    res.json(userWithoutPassword);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    console.error("Error updating user:", error);
    res.status(500).json({ error: "Failed to update user" });
  }
});

// Get user settings by user ID
router.get("/:id/settings", async (req, res) => {
  try {
    const userId = parseInt(req.params.id);
    if (isNaN(userId)) {
      return res.status(400).json({ error: "Invalid user ID" });
    }

    const settings = await storage.getUserSettings(userId);
    if (!settings) {
      return res.status(404).json({ error: "User settings not found" });
    }

    res.json(settings);
  } catch (error) {
    console.error("Error getting user settings:", error);
    res.status(500).json({ error: "Failed to get user settings" });
  }
});

// Update user settings
router.patch("/:id/settings", async (req, res) => {
  try {
    const userId = parseInt(req.params.id);
    if (isNaN(userId)) {
      return res.status(400).json({ error: "Invalid user ID" });
    }

    // Create a partial schema for update validation
    const updateSettingsSchema = insertUserSettingsSchema.partial().omit({ userId: true });
    const validatedData = updateSettingsSchema.parse(req.body);

    const updatedSettings = await storage.updateUserSettings(userId, validatedData);
    if (!updatedSettings) {
      return res.status(404).json({ error: "User settings not found" });
    }

    res.json(updatedSettings);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    console.error("Error updating user settings:", error);
    res.status(500).json({ error: "Failed to update user settings" });
  }
});

// Sync user data
router.post("/:id/sync", async (req, res) => {
  try {
    const userId = parseInt(req.params.id);
    if (isNaN(userId)) {
      return res.status(400).json({ error: "Invalid user ID" });
    }

    const success = await storage.syncUserData(userId);
    if (!success) {
      return res.status(404).json({ error: "User not found" });
    }

    // Get updated settings with new sync time
    const updatedSettings = await storage.getUserSettings(userId);
    res.json({ success: true, lastSyncedAt: updatedSettings?.lastSyncedAt });
  } catch (error) {
    console.error("Error syncing user data:", error);
    res.status(500).json({ error: "Failed to sync user data" });
  }
});

export default router;