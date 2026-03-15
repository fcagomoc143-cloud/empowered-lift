import { 
  User, InsertUser, 
  Preset, InsertPreset, 
  Activity, InsertActivity, 
  Device, InsertDevice,
  Reading, InsertReading,
  UserSettings, InsertUserSettings,
  users, presets, activities, devices, readings, userSettings
} from "@shared/schema";
import { IStorage } from "./storage";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export class DatabaseStorage implements IStorage {
  // User methods
  async getUser(id: number): Promise<User | undefined> {
    const results = await db.select().from(users).where(eq(users.id, id));
    return results[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const results = await db.select().from(users).where(eq(users.username, username));
    return results[0];
  }

  async createUser(user: InsertUser): Promise<User> {
    const results = await db.insert(users).values(user).returning();
    return results[0];
  }
  
  // Preset methods
  async getPreset(id: number): Promise<Preset | undefined> {
    const results = await db.select().from(presets).where(eq(presets.id, id));
    return results[0];
  }
  
  async getPresetsByUserId(userId: number): Promise<Preset[]> {
    return await db.select().from(presets).where(eq(presets.userId, userId));
  }
  
  async createPreset(preset: InsertPreset): Promise<Preset> {
    const results = await db.insert(presets).values(preset).returning();
    return results[0];
  }
  
  async updatePreset(id: number, preset: Partial<InsertPreset>): Promise<Preset | undefined> {
    const results = await db.update(presets)
      .set(preset)
      .where(eq(presets.id, id))
      .returning();
    return results[0];
  }
  
  async deletePreset(id: number): Promise<boolean> {
    const results = await db.delete(presets).where(eq(presets.id, id)).returning();
    return results.length > 0;
  }
  
  // Activity methods
  async getActivity(id: number): Promise<Activity | undefined> {
    const results = await db.select().from(activities).where(eq(activities.id, id));
    return results[0];
  }
  
  async getAllActivities(): Promise<Activity[]> {
    return await db.select().from(activities);
  }
  
  async createActivity(activity: InsertActivity): Promise<Activity> {
    const results = await db.insert(activities).values(activity).returning();
    return results[0];
  }
  
  // Device methods
  async getDevice(id: number): Promise<Device | undefined> {
    const results = await db.select().from(devices).where(eq(devices.id, id));
    return results[0];
  }
  
  async getDeviceByUserId(userId: number): Promise<Device | undefined> {
    const results = await db.select().from(devices).where(eq(devices.userId, userId));
    return results[0];
  }
  
  async createDevice(device: InsertDevice): Promise<Device> {
    const results = await db.insert(devices).values(device).returning();
    return results[0];
  }
  
  async updateDevice(id: number, deviceData: Partial<InsertDevice>): Promise<Device | undefined> {
    const results = await db.update(devices)
      .set(deviceData)
      .where(eq(devices.id, id))
      .returning();
    return results[0];
  }

  // Reading methods
  async getReadingsByDeviceId(deviceId: number, limit: number = 20): Promise<Reading[]> {
    return await db.select()
      .from(readings)
      .where(eq(readings.deviceId, deviceId))
      .orderBy(desc(readings.timestamp))
      .limit(limit);
  }

  async createReading(reading: InsertReading): Promise<Reading> {
    const results = await db.insert(readings).values(reading).returning();
    return results[0];
  }

  async getLatestReading(deviceId: number): Promise<Reading | undefined> {
    const results = await db.select()
      .from(readings)
      .where(eq(readings.deviceId, deviceId))
      .orderBy(desc(readings.timestamp))
      .limit(1);
    return results[0];
  }

  // User profile update method
  async updateUser(id: number, userData: Partial<InsertUser>): Promise<User | undefined> {
    const results = await db.update(users)
      .set(userData)
      .where(eq(users.id, id))
      .returning();
    return results[0];
  }

  // User Settings methods
  async getUserSettings(userId: number): Promise<UserSettings | undefined> {
    const results = await db.select()
      .from(userSettings)
      .where(eq(userSettings.userId, userId));
    return results[0];
  }

  async createUserSettings(settings: InsertUserSettings): Promise<UserSettings> {
    const results = await db.insert(userSettings).values(settings).returning();
    return results[0];
  }

  async updateUserSettings(userId: number, settingsData: Partial<InsertUserSettings>): Promise<UserSettings | undefined> {
    // First check if settings exist
    const existing = await this.getUserSettings(userId);
    
    if (!existing) {
      // Create new settings if they don't exist
      return await this.createUserSettings({ 
        userId, 
        ...settingsData 
      });
    }
    
    // Update existing settings
    const results = await db.update(userSettings)
      .set(settingsData)
      .where(eq(userSettings.userId, userId))
      .returning();
    return results[0];
  }

  // Sync data method
  async syncUserData(userId: number): Promise<boolean> {
    try {
      // Update last synced timestamp
      const now = new Date();
      
      // First check if settings exist
      const existing = await this.getUserSettings(userId);
      
      if (!existing) {
        // Create new settings if they don't exist
        await this.createUserSettings({ 
          userId, 
          lastSyncedAt: now 
        });
      } else {
        // Update last synced time
        await db.update(userSettings)
          .set({ lastSyncedAt: now })
          .where(eq(userSettings.userId, userId));
      }
      
      return true;
    } catch (error) {
      console.error("Error syncing user data:", error);
      return false;
    }
  }

  async getLastSyncTime(userId: number): Promise<Date | undefined> {
    const settings = await this.getUserSettings(userId);
    return settings?.lastSyncedAt || undefined;
  }
}