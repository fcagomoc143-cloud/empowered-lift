import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Pool } from "pg";
import * as schema from "../shared/schema";

async function main() {
  console.log("Running database migrations...");
  
  // Initialize PostgreSQL connection pool
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });

  // Initialize Drizzle ORM
  const db = drizzle(pool, { schema });

  try {
    // Run the migrations
    await migrate(db, { migrationsFolder: './drizzle' });
    console.log("Migrations completed successfully!");
    
    // Seed initial data
    console.log("Seeding initial data...");

    // Add default user
    const [user] = await db.insert(schema.users)
      .values({
        username: "demo_user",
        password: "password123"
      })
      .returning();
    console.log("Added default user:", user.username);

    // Add default activities
    const activities = await db.insert(schema.activities)
      .values([
        { name: "Walking", description: "Light support, natural movement", defaultLift: 40 },
        { name: "Running", description: "High support, minimal bounce", defaultLift: 80 },
        { name: "Posture Support", description: "Balanced support for good posture", defaultLift: 60 },
        { name: "Relaxation", description: "Minimal support for comfort", defaultLift: 20 }
      ])
      .returning();
    console.log(`Added ${activities.length} default activities`);

    // Add default device
    const [device] = await db.insert(schema.devices)
      .values({
        userId: user.id,
        deviceId: "EMPOWERLIFT-001",
        name: "EmpowerLift Device",
        lastConnected: new Date().toISOString(),
        batteryLevel: 75
      })
      .returning();
    console.log("Added default device:", device.name);

    // Add default presets
    const presets = await db.insert(schema.presets)
      .values([
        { 
          userId: user.id, 
          name: "Evening Comfort", 
          leftLift: 40, 
          rightLift: 45, 
          isDefault: false 
        },
        { 
          userId: user.id, 
          name: "Work Day", 
          leftLift: 60, 
          rightLift: 60, 
          isDefault: false 
        },
        { 
          userId: user.id, 
          name: "Walking", 
          leftLift: 45, 
          rightLift: 45, 
          isDefault: true 
        }
      ])
      .returning();
    console.log(`Added ${presets.length} default presets`);

    // Generate sample readings
    console.log("Generating sample temperature and moisture readings...");
    
    const now = new Date();
    const readingsData = [];
    
    // Create readings for the past 24 hours (one per hour)
    for (let i = 0; i < 24; i++) {
      const timestamp = new Date(now.getTime() - (i * 60 * 60 * 1000));
      const hourOfDay = timestamp.getHours();
      
      // Simulate temperature variations throughout the day
      const baseTemp = 34; // Base body temperature
      const hourFactor = Math.abs(12 - hourOfDay) / 12; // 0 at noon, 1 at midnight
      const randomVariation = Math.random() * 1.0 - 0.5; // Random variation between -0.5 and 0.5
      
      const leftTemp = baseTemp + 1.5 * (1 - hourFactor) + randomVariation;
      const rightTemp = baseTemp + 1.2 * (1 - hourFactor) + randomVariation;
      
      // Simulate moisture levels based on time of day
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
      
      readingsData.push({
        deviceId: device.id,
        timestamp: timestamp,
        leftTemperature: parseFloat(leftTemp.toFixed(1)),
        rightTemperature: parseFloat(rightTemp.toFixed(1)),
        moistureLevel: Math.round(moistureLevel),
        isAtRest: hourOfDay >= 22 || hourOfDay <= 6, // At rest during night hours
        restDuration: hourOfDay >= 22 || hourOfDay <= 6 ? 3600 : 0
      });
    }
    
    // Add readings to database
    const readings = await db.insert(schema.readings)
      .values(readingsData)
      .returning();
    
    console.log(`Added ${readings.length} sample readings`);
    console.log("Database initialization complete!");
    
  } catch (error) {
    console.error("Migration error:", error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

main().catch(console.error);