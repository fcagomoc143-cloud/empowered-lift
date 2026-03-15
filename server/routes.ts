import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import { insertPresetSchema, insertReadingSchema } from "@shared/schema";
import { initializeDatabase } from "./db";
import aiRouter from "./routes/ai-routes";
import userRouter from "./routes/user-routes";
import firmwareRouter from "./routes/firmware-routes";
import hapticRouter from "./routes/haptic-routes";
import safetyRouter from "./routes/safety-routes";

export async function registerRoutes(app: Express): Promise<Server> {
  // API Key Testing Endpoint
  app.post("/api/test-api-keys", async (req, res) => {
    try {
      const { openaiKey, anthropicKey } = req.body;
      const results: any = {};

      // Test OpenAI
      if (openaiKey) {
        if (!openaiKey.startsWith('sk-')) {
          results.openai = { success: false, message: 'Key must start with sk-' };
        } else {
          try {
            const openaiResponse = await fetch('https://api.openai.com/v1/models', {
              headers: {
                'Authorization': `Bearer ${openaiKey}`,
                'Content-Type': 'application/json'
              }
            });

            if (openaiResponse.ok) {
              results.openai = { success: true, message: 'Connected successfully!' };
            } else {
              results.openai = { success: false, message: `API error: ${openaiResponse.status}` };
            }
          } catch (error: any) {
            results.openai = { success: false, message: 'Connection failed' };
          }
        }
      }

      // Test Anthropic
      if (anthropicKey) {
        if (!anthropicKey.startsWith('sk-ant-')) {
          results.anthropic = { success: false, message: 'Key must start with sk-ant-' };
        } else {
          try {
            const anthropicResponse = await fetch('https://api.anthropic.com/v1/messages', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'x-api-key': anthropicKey,
                'anthropic-version': '2023-06-01'
              },
              body: JSON.stringify({
                model: 'claude-3-7-sonnet-20250219',
                max_tokens: 5,
                messages: [{ role: 'user', content: 'Test connection' }]
              })
            });

            if (anthropicResponse.ok) {
              results.anthropic = { success: true, message: 'Connected successfully!' };
            } else {
              results.anthropic = { success: false, message: `API error: ${anthropicResponse.status}` };
            }
          } catch (error: any) {
            results.anthropic = { success: false, message: 'Connection failed' };
          }
        }
      }

      res.json(results);
    } catch (error: any) {
      console.error("Error testing API keys:", error);
      res.status(500).json({ message: "Failed to test API keys" });
    }
  });

  // Register the safety routes
  app.use("/api/safety", safetyRouter);
  // Initialize database connection
  await initializeDatabase();
  
  // Test OpenAI endpoint
  app.post("/api/ai/test-openai", async (req, res) => {
    try {
      if (!process.env.OPENAI_API_KEY) {
        return res.status(400).json({ success: false, message: "OpenAI API key not found" });
      }

      const response = await fetch('https://api.openai.com/v1/models', {
        headers: {
          'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        res.json({ success: true, message: "OpenAI connected successfully!" });
      } else {
        res.status(400).json({ success: false, message: `OpenAI API error: ${response.status}` });
      }
    } catch (error: any) {
      res.status(500).json({ success: false, message: "OpenAI connection failed" });
    }
  });

  // AI Empowerment Coaching Endpoint
  app.post("/api/ai/empowerment-coaching", async (req, res) => {
    try {
      if (!process.env.ANTHROPIC_API_KEY) {
        return res.status(400).json({ success: false, message: "Anthropic API key not found" });
      }

      const { context, userMood, timeOfDay } = req.body;
      
      const timeGreeting = timeOfDay < 12 ? "morning" : timeOfDay < 17 ? "afternoon" : "evening";
      
      const prompt = `You are an empowering AI coach for women using the EmpowerLift app. Create a personalized, inspiring message for this ${timeGreeting}.
      
      Context: ${context || 'daily_empowerment'}
      User's current mood: ${userMood || 'confident'}
      
      Guidelines:
      - Be deeply encouraging and empowering
      - Use strong, confident language
      - Keep it personal and authentic
      - 2-3 sentences maximum
      - Focus on inner strength and potential
      
      Create an empowering message that makes her feel unstoppable:`;

      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': process.env.ANTHROPIC_API_KEY,
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: 'claude-3-7-sonnet-20250219',
          max_tokens: 100,
          messages: [{ role: 'user', content: prompt }]
        })
      });

      if (response.ok) {
        const data = await response.json();
        const message = data.content[0]?.text || "You are powerful beyond measure. Today is your day to shine!";
        res.json({ success: true, message });
      } else {
        res.status(400).json({ success: false, message: "You are unstoppable! Your potential knows no bounds." });
      }
    } catch (error: any) {
      res.json({ success: true, message: "Believe in yourself - you have everything you need to succeed!" });
    }
  });

  // Test Anthropic endpoint
  app.post("/api/ai/test-anthropic", async (req, res) => {
    try {
      if (!process.env.ANTHROPIC_API_KEY) {
        return res.status(400).json({ success: false, message: "Anthropic API key not found" });
      }

      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': process.env.ANTHROPIC_API_KEY,
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: 'claude-3-7-sonnet-20250219',
          max_tokens: 5,
          messages: [{ role: 'user', content: 'Test connection' }]
        })
      });

      if (response.ok) {
        res.json({ success: true, message: "Anthropic connected successfully!" });
      } else {
        res.status(400).json({ success: false, message: `Anthropic API error: ${response.status}` });
      }
    } catch (error: any) {
      res.status(500).json({ success: false, message: "Anthropic connection failed" });
    }
  });

  // Register API routes
  app.use("/api/ai", aiRouter);
  app.use("/api/users", userRouter);
  app.use("/api/firmware", firmwareRouter);
  app.use("/api/haptic", hapticRouter);
  
  // API Routes

  // Get all activities
  app.get("/api/activities", async (req, res) => {
    const activities = await storage.getAllActivities();
    res.json(activities);
  });

  // Get user presets
  app.get("/api/presets", async (req, res) => {
    // In a real app, we would get the user ID from the authenticated session
    const userId = 1; // Mock user ID
    const presets = await storage.getPresetsByUserId(userId);
    res.json(presets);
  });

  // Create a new preset
  app.post("/api/presets", async (req, res) => {
    try {
      const userId = 1; // Mock user ID
      const data = insertPresetSchema.parse({
        ...req.body,
        userId
      });
      
      const preset = await storage.createPreset(data);
      res.status(201).json(preset);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid preset data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create preset" });
      }
    }
  });

  // Get device status
  app.get("/api/device", async (req, res) => {
    // In a real app, we would get the device associated with the user
    const userId = 1; // Mock user ID
    const device = await storage.getDeviceByUserId(userId);
    res.json(device || { status: "not_found" });
  });

  // Update device settings
  app.post("/api/device/settings", async (req, res) => {
    try {
      const userId = 1; // Mock user ID
      const { leftLift, rightLift } = req.body;
      
      // Validate input
      const settingsSchema = z.object({
        leftLift: z.number().min(0).max(100),
        rightLift: z.number().min(0).max(100)
      });
      
      settingsSchema.parse({ leftLift, rightLift });
      
      // In a real app, this would communicate with the actual device
      res.json({ success: true, settings: { leftLift, rightLift } });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid settings", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to update device settings" });
      }
    }
  });
  
  // Get latest device readings
  app.get("/api/readings/latest", async (req, res) => {
    try {
      const userId = 1; // Mock user ID
      const device = await storage.getDeviceByUserId(userId);
      
      if (!device) {
        return res.status(404).json({ message: "Device not found" });
      }
      
      const latestReading = await storage.getLatestReading(device.id);
      res.json(latestReading || { 
        leftTemperature: 0, 
        rightTemperature: 0, 
        moistureLevel: 0,
        isAtRest: false
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch latest readings" });
    }
  });
  
  // Get device readings history
  app.get("/api/readings/history", async (req, res) => {
    try {
      const userId = 1; // Mock user ID
      const device = await storage.getDeviceByUserId(userId);
      
      if (!device) {
        return res.status(404).json({ message: "Device not found" });
      }
      
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 24;
      const readings = await storage.getReadingsByDeviceId(device.id, limit);
      res.json(readings);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch reading history" });
    }
  });
  
  // Record new device reading
  app.post("/api/readings", async (req, res) => {
    try {
      const userId = 1; // Mock user ID
      const device = await storage.getDeviceByUserId(userId);
      
      if (!device) {
        return res.status(404).json({ message: "Device not found" });
      }
      
      const data = insertReadingSchema.parse({
        ...req.body,
        deviceId: device.id
      });
      
      const reading = await storage.createReading(data);
      res.status(201).json(reading);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid reading data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to record reading" });
      }
    }
  });

  // API Key Testing Endpoint
  app.post("/api/test-api-keys", async (req, res) => {
    try {
      const { openaiKey, anthropicKey } = req.body;
      const results: any = {};

      // Test OpenAI
      if (openaiKey) {
        if (!openaiKey.startsWith('sk-')) {
          results.openai = { success: false, message: 'Key must start with sk-' };
        } else {
          try {
            const openaiResponse = await fetch('https://api.openai.com/v1/models', {
              headers: {
                'Authorization': `Bearer ${openaiKey}`,
                'Content-Type': 'application/json'
              }
            });

            if (openaiResponse.ok) {
              results.openai = { success: true, message: 'Connected successfully!' };
            } else {
              results.openai = { success: false, message: `API error: ${openaiResponse.status}` };
            }
          } catch (error: any) {
            results.openai = { success: false, message: 'Connection failed' };
          }
        }
      }

      // Test Anthropic
      if (anthropicKey) {
        if (!anthropicKey.startsWith('sk-ant-')) {
          results.anthropic = { success: false, message: 'Key must start with sk-ant-' };
        } else {
          try {
            const anthropicResponse = await fetch('https://api.anthropic.com/v1/messages', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'x-api-key': anthropicKey,
                'anthropic-version': '2023-06-01'
              },
              body: JSON.stringify({
                model: 'claude-3-7-sonnet-20250219',
                max_tokens: 5,
                messages: [{ role: 'user', content: 'Test connection' }]
              })
            });

            if (anthropicResponse.ok) {
              results.anthropic = { success: true, message: 'Connected successfully!' };
            } else {
              results.anthropic = { success: false, message: `API error: ${anthropicResponse.status}` };
            }
          } catch (error: any) {
            results.anthropic = { success: false, message: 'Connection failed' };
          }
        }
      }

      res.json(results);
    } catch (error: any) {
      console.error("Error testing API keys:", error);
      res.status(500).json({ message: "Failed to test API keys" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
