CREATE TABLE "activities" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"description" text NOT NULL,
	"default_lift" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "devices" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"device_id" text NOT NULL,
	"name" text NOT NULL,
	"last_connected" text,
	"battery_level" integer,
	"firmware_version" text DEFAULT '1.0.0',
	CONSTRAINT "devices_device_id_unique" UNIQUE("device_id")
);
--> statement-breakpoint
CREATE TABLE "presets" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"name" text NOT NULL,
	"left_lift" integer NOT NULL,
	"right_lift" integer NOT NULL,
	"is_default" boolean DEFAULT false
);
--> statement-breakpoint
CREATE TABLE "readings" (
	"id" serial PRIMARY KEY NOT NULL,
	"device_id" integer NOT NULL,
	"timestamp" timestamp DEFAULT now() NOT NULL,
	"left_temperature" double precision DEFAULT 0 NOT NULL,
	"right_temperature" double precision DEFAULT 0 NOT NULL,
	"moisture_level" integer DEFAULT 0 NOT NULL,
	"sway_level" integer DEFAULT 1 NOT NULL,
	"strap_tension" integer DEFAULT 25 NOT NULL,
	"strap_mode" integer DEFAULT 0 NOT NULL,
	"shoulder_effort_level" integer DEFAULT 1 NOT NULL,
	"shoulder_effort_value" integer DEFAULT 50 NOT NULL,
	"is_at_rest" boolean DEFAULT false NOT NULL,
	"rest_duration" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "safety_reports" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"image" text NOT NULL,
	"user_name" text NOT NULL,
	"date_posted" timestamp DEFAULT now() NOT NULL,
	"location" text NOT NULL,
	"description" text NOT NULL,
	"upvotes" integer DEFAULT 0 NOT NULL,
	"downvotes" integer DEFAULT 0 NOT NULL,
	"comment_count" integer DEFAULT 0 NOT NULL,
	"tags" text[] NOT NULL,
	"verified" boolean DEFAULT false NOT NULL,
	"verified_by_authorities" boolean DEFAULT false NOT NULL,
	"category" text NOT NULL,
	"region" text NOT NULL,
	"is_anonymous" boolean DEFAULT false NOT NULL,
	"latitude" double precision,
	"longitude" double precision
);
--> statement-breakpoint
CREATE TABLE "step_data" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"timestamp" timestamp DEFAULT now() NOT NULL,
	"step_count" integer DEFAULT 0 NOT NULL,
	"duration" integer DEFAULT 0 NOT NULL,
	"distance" double precision DEFAULT 0,
	"calories" integer DEFAULT 0,
	"heart_rate" integer DEFAULT 0,
	"left_lift" integer DEFAULT 0 NOT NULL,
	"right_lift" integer DEFAULT 0 NOT NULL,
	"activity_type" text DEFAULT 'walking',
	"pace" double precision DEFAULT 0
);
--> statement-breakpoint
CREATE TABLE "user_settings" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"theme" text DEFAULT 'watercolor',
	"temperature_unit" text DEFAULT 'celsius',
	"notification_preferences" jsonb DEFAULT '{"temperatureAlerts":true,"moistureAlerts":false,"batteryAlerts":true,"activityReminders":true,"syncAlerts":true}'::jsonb,
	"sync_settings" jsonb DEFAULT '{"syncOnConnect":true,"syncInterval":15,"autoSync":true}'::jsonb,
	"last_synced_at" timestamp,
	CONSTRAINT "user_settings_user_id_unique" UNIQUE("user_id")
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"username" text NOT NULL,
	"password" text NOT NULL,
	"email" text NOT NULL,
	"display_name" text,
	"profile_image_url" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"last_login_at" timestamp,
	CONSTRAINT "users_username_unique" UNIQUE("username"),
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
