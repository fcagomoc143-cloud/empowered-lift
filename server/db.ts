import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "../shared/schema";

// Create a PostgreSQL connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Create a drizzle client
export const db = drizzle(pool, { schema });

// Function to initialize the database
export async function initializeDatabase() {
  try {
    console.log("Initializing database...");
    
    // Execute a simple query to check the connection
    const result = await pool.query('SELECT NOW()');
    console.log("Database connection successful:", result.rows[0].now);
    
    return true;
  } catch (error) {
    console.error("Database initialization error:", error);
    return false;
  }
}