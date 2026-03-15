CREATE TABLE IF NOT EXISTS "users" (
  "id" SERIAL PRIMARY KEY,
  "username" TEXT NOT NULL UNIQUE,
  "password" TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS "activities" (
  "id" SERIAL PRIMARY KEY,
  "name" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "default_lift" INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS "presets" (
  "id" SERIAL PRIMARY KEY,
  "user_id" INTEGER NOT NULL,
  "name" TEXT NOT NULL,
  "left_lift" INTEGER NOT NULL,
  "right_lift" INTEGER NOT NULL,
  "is_default" BOOLEAN NOT NULL DEFAULT false
);

CREATE TABLE IF NOT EXISTS "devices" (
  "id" SERIAL PRIMARY KEY,
  "user_id" INTEGER NOT NULL,
  "device_id" TEXT NOT NULL UNIQUE,
  "name" TEXT NOT NULL,
  "last_connected" TEXT,
  "battery_level" INTEGER
);

CREATE TABLE IF NOT EXISTS "readings" (
  "id" SERIAL PRIMARY KEY,
  "device_id" INTEGER NOT NULL,
  "timestamp" TIMESTAMP NOT NULL DEFAULT NOW(),
  "left_temperature" DOUBLE PRECISION NOT NULL DEFAULT 0,
  "right_temperature" DOUBLE PRECISION NOT NULL DEFAULT 0,
  "moisture_level" INTEGER NOT NULL DEFAULT 0,
  "is_at_rest" BOOLEAN NOT NULL DEFAULT false,
  "rest_duration" INTEGER NOT NULL DEFAULT 0
);