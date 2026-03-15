import { pgTable, text, serial, integer, boolean, timestamp, doublePrecision, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull().unique(),
  displayName: text("display_name"),
  profileImageUrl: text("profile_image_url"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  lastLoginAt: timestamp("last_login_at"),
});

export const presets = pgTable("presets", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  name: text("name").notNull(),
  leftLift: integer("left_lift").notNull(),
  rightLift: integer("right_lift").notNull(),
  isDefault: boolean("is_default").default(false),
});

export const activities = pgTable("activities", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  defaultLift: integer("default_lift").notNull(),
});

export const devices = pgTable("devices", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  deviceId: text("device_id").notNull().unique(),
  name: text("name").notNull(),
  lastConnected: text("last_connected"),
  batteryLevel: integer("battery_level"),
  firmwareVersion: text("firmware_version").default("1.0.0"),
});

export const readings = pgTable("readings", {
  id: serial("id").primaryKey(),
  deviceId: integer("device_id").notNull(),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
  leftTemperature: doublePrecision("left_temperature").notNull().default(0),
  rightTemperature: doublePrecision("right_temperature").notNull().default(0),
  moistureLevel: integer("moisture_level").notNull().default(0),
  swayLevel: integer("sway_level").notNull().default(1), // 0-Exaggerated, 1-Normal, 2-Active
  strapTension: integer("strap_tension").notNull().default(25), // Percentage value (0-100)
  strapMode: integer("strap_mode").notNull().default(0), // 0-Relaxed, 1-Active, 2-Maximum, 3-Dance
  shoulderEffortLevel: integer("shoulder_effort_level").notNull().default(1), // 0-Heavy, 1-Average, 2-Minimal, 3-Slight to None
  shoulderEffortValue: integer("shoulder_effort_value").notNull().default(50), // Percentage value (0-100)
  isAtRest: boolean("is_at_rest").notNull().default(false),
  restDuration: integer("rest_duration").notNull().default(0), // duration in seconds
});

export const stepData = pgTable("step_data", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
  stepCount: integer("step_count").notNull().default(0),
  duration: integer("duration").notNull().default(0), // duration in seconds
  distance: doublePrecision("distance").default(0), // distance in meters
  calories: integer("calories").default(0),
  heartRate: integer("heart_rate").default(0), // heart rate in BPM
  leftLift: integer("left_lift").notNull().default(0), // lift setting during activity
  rightLift: integer("right_lift").notNull().default(0), // lift setting during activity
  activityType: text("activity_type").default("walking"),
  pace: doublePrecision("pace").default(0), // steps per minute
});

export const userSettings = pgTable("user_settings", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().unique(),
  theme: text("theme").default("watercolor"), // watercolor, floral, minimal
  temperatureUnit: text("temperature_unit").default("celsius"),
  notificationPreferences: jsonb("notification_preferences").default({
    temperatureAlerts: true,
    moistureAlerts: false,
    batteryAlerts: true,
    activityReminders: true,
    syncAlerts: true
  }),
  syncSettings: jsonb("sync_settings").default({
    syncOnConnect: true,
    syncInterval: 15, // minutes
    autoSync: true
  }),
  lastSyncedAt: timestamp("last_synced_at"),
});

// Table for storing safety reports about suspicious individuals
export const safetyReports = pgTable("safety_reports", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  image: text("image").notNull(),
  userName: text("user_name").notNull(),
  datePosted: timestamp("date_posted").notNull().defaultNow(),
  location: text("location").notNull(),
  description: text("description").notNull(),
  upvotes: integer("upvotes").notNull().default(0),
  downvotes: integer("downvotes").notNull().default(0),
  commentCount: integer("comment_count").notNull().default(0),
  tags: text("tags").array().notNull(),
  verified: boolean("verified").notNull().default(false),
  verifiedByAuthorities: boolean("verified_by_authorities").notNull().default(false),
  category: text("category").notNull(), // "Aggressive Behavior", "Sexual Predator Behavior", "Drink Spiking", etc.
  region: text("region").notNull(),
  isAnonymous: boolean("is_anonymous").notNull().default(false),
  latitude: doublePrecision("latitude"),
  longitude: doublePrecision("longitude"),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  email: true,
  displayName: true,
  profileImageUrl: true,
});

export const insertPresetSchema = createInsertSchema(presets).pick({
  userId: true,
  name: true,
  leftLift: true,
  rightLift: true,
  isDefault: true,
});

export const insertActivitySchema = createInsertSchema(activities).pick({
  name: true,
  description: true,
  defaultLift: true,
});

export const insertDeviceSchema = createInsertSchema(devices).pick({
  userId: true,
  deviceId: true,
  name: true,
  lastConnected: true,
  batteryLevel: true,
  firmwareVersion: true,
});

export const insertReadingSchema = createInsertSchema(readings).pick({
  deviceId: true,
  leftTemperature: true,
  rightTemperature: true,
  moistureLevel: true,
  swayLevel: true,
  strapTension: true,
  strapMode: true,
  shoulderEffortLevel: true,
  shoulderEffortValue: true,
  isAtRest: true,
  restDuration: true,
});

export const insertStepDataSchema = createInsertSchema(stepData).pick({
  userId: true,
  stepCount: true,
  duration: true,
  distance: true,
  calories: true,
  heartRate: true,
  leftLift: true,
  rightLift: true,
  activityType: true,
  pace: true,
});

export const insertUserSettingsSchema = createInsertSchema(userSettings).pick({
  userId: true,
  theme: true,
  temperatureUnit: true,
  notificationPreferences: true,
  syncSettings: true,
});

export const insertSafetyReportSchema = createInsertSchema(safetyReports).pick({
  userId: true,
  image: true,
  userName: true,
  location: true, 
  description: true,
  tags: true,
  verified: true,
  verifiedByAuthorities: true,
  category: true,
  region: true,
  isAnonymous: true,
  latitude: true,
  longitude: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertPreset = z.infer<typeof insertPresetSchema>;
export type Preset = typeof presets.$inferSelect;

export type InsertActivity = z.infer<typeof insertActivitySchema>;
export type Activity = typeof activities.$inferSelect;

export type InsertDevice = z.infer<typeof insertDeviceSchema>;
export type Device = typeof devices.$inferSelect;

export type InsertReading = z.infer<typeof insertReadingSchema>;
export type Reading = typeof readings.$inferSelect;

export type InsertStepData = z.infer<typeof insertStepDataSchema>;
export type StepData = typeof stepData.$inferSelect;

export type InsertUserSettings = z.infer<typeof insertUserSettingsSchema>;
export type UserSettings = typeof userSettings.$inferSelect;

export type InsertSafetyReport = z.infer<typeof insertSafetyReportSchema>;
export type SafetyReport = typeof safetyReports.$inferSelect;
