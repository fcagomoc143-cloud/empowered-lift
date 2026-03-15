import { 
  users, 
  type User, 
  type InsertUser, 
  presets, 
  type Preset, 
  type InsertPreset, 
  activities, 
  type Activity, 
  type InsertActivity, 
  devices, 
  type Device, 
  type InsertDevice,
  readings,
  type Reading,
  type InsertReading,
  userSettings,
  type UserSettings,
  type InsertUserSettings
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: number, userData: Partial<InsertUser>): Promise<User | undefined>;
  
  // User Settings methods
  getUserSettings(userId: number): Promise<UserSettings | undefined>;
  createUserSettings(settings: InsertUserSettings): Promise<UserSettings>;
  updateUserSettings(userId: number, settings: Partial<InsertUserSettings>): Promise<UserSettings | undefined>;
  
  // Preset methods
  getPreset(id: number): Promise<Preset | undefined>;
  getPresetsByUserId(userId: number): Promise<Preset[]>;
  createPreset(preset: InsertPreset): Promise<Preset>;
  updatePreset(id: number, preset: Partial<InsertPreset>): Promise<Preset | undefined>;
  deletePreset(id: number): Promise<boolean>;
  
  // Activity methods
  getActivity(id: number): Promise<Activity | undefined>;
  getAllActivities(): Promise<Activity[]>;
  createActivity(activity: InsertActivity): Promise<Activity>;
  
  // Device methods
  getDevice(id: number): Promise<Device | undefined>;
  getDeviceByUserId(userId: number): Promise<Device | undefined>;
  createDevice(device: InsertDevice): Promise<Device>;
  updateDevice(id: number, device: Partial<InsertDevice>): Promise<Device | undefined>;
  
  // Reading methods
  getReadingsByDeviceId(deviceId: number, limit?: number): Promise<Reading[]>;
  createReading(reading: InsertReading): Promise<Reading>;
  getLatestReading(deviceId: number): Promise<Reading | undefined>;
  
  // Sync methods
  syncUserData(userId: number): Promise<boolean>;
  getLastSyncTime(userId: number): Promise<Date | undefined>;
}

// Type alias for Date or null for TypeScript compatibility
type DateOrNull = Date | null;

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private presets: Map<number, Preset>;
  private activities: Map<number, Activity>;
  private devices: Map<number, Device>;
  private readings: Map<number, Reading>;
  private userSettings: Map<number, UserSettings>;
  private currentUserId: number;
  private currentPresetId: number;
  private currentActivityId: number;
  private currentDeviceId: number;
  private currentReadingId: number;
  private currentUserSettingsId: number = 1;

  constructor() {
    this.users = new Map();
    this.presets = new Map();
    this.activities = new Map();
    this.devices = new Map();
    this.readings = new Map();
    this.userSettings = new Map();
    
    this.currentUserId = 1;
    this.currentPresetId = 1;
    this.currentActivityId = 1;
    this.currentDeviceId = 1;
    this.currentReadingId = 1;
    
    // Initialize with default data
    this.initializeData();
  }

  private initializeData() {
    // Add default user
    const defaultUser = this.createUser({ 
      username: "demo_user", 
      password: "password123", 
      email: "emma.williams@example.com",
      displayName: "Emma Williams",
      profileImageUrl: "https://images.pexels.com/photos/1462637/pexels-photo-1462637.jpeg"
    });
    
    // Create default user settings
    this.createUserSettings({
      userId: defaultUser.id,
      theme: "watercolor",
      temperatureUnit: "celsius",
      notificationPreferences: {
        temperatureAlerts: true,
        moistureAlerts: true,
        batteryAlerts: true,
        activityReminders: true,
        syncAlerts: true
      },
      syncSettings: {
        syncOnConnect: true,
        syncInterval: 15, 
        autoSync: true
      }
    });
    
    // Add default activities
    this.createActivity({ name: "Walking", description: "Light support, natural movement", defaultLift: 40 });
    this.createActivity({ name: "Running", description: "High support, minimal bounce", defaultLift: 80 });
    this.createActivity({ name: "Posture Support", description: "Balanced support for good posture", defaultLift: 60 });
    this.createActivity({ name: "Relaxation", description: "Minimal support for comfort", defaultLift: 20 });
    
    // Add default presets for demo user
    this.createPreset({ 
      userId: 1, 
      name: "Evening Comfort", 
      leftLift: 40, 
      rightLift: 45, 
      isDefault: false 
    });
    
    this.createPreset({ 
      userId: 1, 
      name: "Work Day", 
      leftLift: 60, 
      rightLift: 60, 
      isDefault: false 
    });
    
    // Add default device
    this.createDevice({
      userId: 1,
      deviceId: "EMPOWERLIFT-001",
      name: "EmpowerLift Device",
      lastConnected: new Date().toISOString(),
      batteryLevel: 75
    });
    
    // Add sample readings for device
    const now = new Date();
    const deviceId = 1;
    
    // Create readings for the past 24 hours (one per hour)
    for (let i = 0; i < 24; i++) {
      const timestamp = new Date(now.getTime() - (i * 60 * 60 * 1000));
      const hourOfDay = timestamp.getHours();
      
      // Simulate temperature variations throughout the day
      // Higher temperatures during the day, lower at night
      const baseTemp = 34; // Base body temperature
      const hourFactor = Math.abs(12 - hourOfDay) / 12; // 0 at noon, 1 at midnight
      const randomVariation = Math.random() * 1.0 - 0.5; // Random variation between -0.5 and 0.5
      
      const leftTemp = baseTemp + 1.5 * (1 - hourFactor) + randomVariation;
      const rightTemp = baseTemp + 1.2 * (1 - hourFactor) + randomVariation;
      
      // Simulate moisture levels based on time of day
      // Higher during exercise times (morning and evening)
      let moistureLevel = 20; // Base moisture level
      
      // Simulate morning exercise (7-9 AM)
      if (hourOfDay >= 7 && hourOfDay <= 9) {
        moistureLevel += 30 + Math.random() * 20;
      } 
      // Simulate evening exercise (5-7 PM)
      else if (hourOfDay >= 17 && hourOfDay <= 19) {
        moistureLevel += 25 + Math.random() * 15;
      }
      // Add slight random variation
      else {
        moistureLevel += Math.random() * 15;
      }
      
      // Create the reading
      this.createReading({
        deviceId,
        leftTemperature: parseFloat(leftTemp.toFixed(1)),
        rightTemperature: parseFloat(rightTemp.toFixed(1)),
        moistureLevel: Math.round(moistureLevel),
        isAtRest: hourOfDay >= 22 || hourOfDay <= 6, // At rest during night hours
        restDuration: hourOfDay >= 22 || hourOfDay <= 6 ? 3600 : 0
      });
    }
  }

  // User methods
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { 
      ...insertUser, 
      id,
      displayName: insertUser.displayName || null,
      profileImageUrl: insertUser.profileImageUrl || null,
      createdAt: new Date(),
      lastLoginAt: null
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: number, userData: Partial<InsertUser>): Promise<User | undefined> {
    const existingUser = await this.getUser(id);
    if (!existingUser) return undefined;
    
    const updatedUser: User = {
      ...existingUser,
      ...userData,
      displayName: userData.displayName !== undefined ? userData.displayName : existingUser.displayName,
      profileImageUrl: userData.profileImageUrl !== undefined ? userData.profileImageUrl : existingUser.profileImageUrl
    };
    
    this.users.set(id, updatedUser);
    return updatedUser;
  }
  
  // Preset methods
  async getPreset(id: number): Promise<Preset | undefined> {
    return this.presets.get(id);
  }
  
  async getPresetsByUserId(userId: number): Promise<Preset[]> {
    return Array.from(this.presets.values()).filter(
      (preset) => preset.userId === userId
    );
  }
  
  async createPreset(insertPreset: InsertPreset): Promise<Preset> {
    const id = this.currentPresetId++;
    const preset: Preset = { 
      ...insertPreset, 
      id,
      isDefault: insertPreset.isDefault || false
    };
    this.presets.set(id, preset);
    return preset;
  }
  
  async updatePreset(id: number, presetData: Partial<InsertPreset>): Promise<Preset | undefined> {
    const preset = this.presets.get(id);
    if (!preset) return undefined;
    
    const updatedPreset = { ...preset, ...presetData };
    this.presets.set(id, updatedPreset);
    return updatedPreset;
  }
  
  async deletePreset(id: number): Promise<boolean> {
    return this.presets.delete(id);
  }
  
  // Activity methods
  async getActivity(id: number): Promise<Activity | undefined> {
    return this.activities.get(id);
  }
  
  async getAllActivities(): Promise<Activity[]> {
    return Array.from(this.activities.values());
  }
  
  async createActivity(insertActivity: InsertActivity): Promise<Activity> {
    const id = this.currentActivityId++;
    const activity: Activity = { ...insertActivity, id };
    this.activities.set(id, activity);
    return activity;
  }
  
  // Device methods
  async getDevice(id: number): Promise<Device | undefined> {
    return this.devices.get(id);
  }
  
  async getDeviceByUserId(userId: number): Promise<Device | undefined> {
    return Array.from(this.devices.values()).find(
      (device) => device.userId === userId
    );
  }
  
  async createDevice(insertDevice: InsertDevice): Promise<Device> {
    const id = this.currentDeviceId++;
    const device: Device = { 
      ...insertDevice, 
      id,
      lastConnected: insertDevice.lastConnected || null,
      batteryLevel: insertDevice.batteryLevel || null
    };
    this.devices.set(id, device);
    return device;
  }
  
  async updateDevice(id: number, deviceData: Partial<InsertDevice>): Promise<Device | undefined> {
    const device = this.devices.get(id);
    if (!device) return undefined;
    
    const updatedDevice = { ...device, ...deviceData };
    this.devices.set(id, updatedDevice);
    return updatedDevice;
  }

  // Reading methods
  async getReadingsByDeviceId(deviceId: number, limit: number = 20): Promise<Reading[]> {
    return Array.from(this.readings.values())
      .filter(reading => reading.deviceId === deviceId)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, limit);
  }

  async createReading(insertReading: InsertReading): Promise<Reading> {
    const id = this.currentReadingId++;
    const reading: Reading = { 
      ...insertReading, 
      id,
      timestamp: new Date(),
      leftTemperature: insertReading.leftTemperature ?? 0,
      rightTemperature: insertReading.rightTemperature ?? 0,
      moistureLevel: insertReading.moistureLevel ?? 0,
      isAtRest: insertReading.isAtRest ?? false,
      restDuration: insertReading.restDuration ?? 0
    };
    this.readings.set(id, reading);
    return reading;
  }

  async getLatestReading(deviceId: number): Promise<Reading | undefined> {
    const readings = await this.getReadingsByDeviceId(deviceId, 1);
    return readings.length > 0 ? readings[0] : undefined;
  }

  // User Settings methods
  async getUserSettings(userId: number): Promise<UserSettings | undefined> {
    for (const settings of this.userSettings.values()) {
      if (settings.userId === userId) {
        return settings;
      }
    }
    return undefined;
  }
  
  async createUserSettings(settings: InsertUserSettings): Promise<UserSettings> {
    const id = this.currentUserSettingsId++;
    const userSettings: UserSettings = {
      ...settings,
      id,
      lastSyncedAt: new Date()
    };
    this.userSettings.set(id, userSettings);
    return userSettings;
  }
  
  async updateUserSettings(userId: number, settingsData: Partial<InsertUserSettings>): Promise<UserSettings | undefined> {
    const settings = await this.getUserSettings(userId);
    if (!settings) return undefined;
    
    const updatedSettings: UserSettings = {
      ...settings,
      ...settingsData,
      userId
    };
    
    this.userSettings.set(settings.id, updatedSettings);
    return updatedSettings;
  }
  
  // Sync methods
  async syncUserData(userId: number): Promise<boolean> {
    const settings = await this.getUserSettings(userId);
    if (!settings) return false;
    
    // Update last sync time
    const updatedSettings = {
      ...settings,
      lastSyncedAt: new Date()
    };
    
    this.userSettings.set(settings.id, updatedSettings);
    return true;
  }
  
  async getLastSyncTime(userId: number): Promise<Date | undefined> {
    const settings = await this.getUserSettings(userId);
    return settings?.lastSyncedAt;
  }
}

// Import database storage
import { DatabaseStorage } from './db-storage';

// Choose which storage implementation to use
const useDatabase = process.env.DATABASE_URL ? true : false;

// Export the appropriate storage implementation
export const storage = useDatabase ? new DatabaseStorage() : new MemStorage();
