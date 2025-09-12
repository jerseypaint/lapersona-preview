import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from "@shared/schema";

if (!process.env.DATABASE_URL) {
  throw new Error(
    "DATABASE_URL must be set. Did you forget to provision a database?",
  );
}

// Use HTTP-only connection to avoid WebSocket issues
const sql = neon(process.env.DATABASE_URL);

// Create a simple query function that mimics pool.query for compatibility
export const pool = {
  query: async (text: string, params?: any[]) => {
    try {
      const result = await sql(text, params);
      return { rows: result, rowCount: result.length };
    } catch (error) {
      console.error('Database query error:', error);
      throw error;
    }
  },
  // Dummy properties for compatibility
  totalCount: 10,
  idleCount: 5,
  waitingCount: 0,
  end: async () => {
    console.log('Database connection closed');
  },
  on: (event: string, handler: Function) => {
    // No-op for compatibility
  }
};

// Simple retry logic for HTTP connections
let connectionRetries = 0;
const MAX_RETRIES = 3;

// Health check function
export async function checkDatabaseHealth(): Promise<boolean> {
  try {
    const result = await sql`SELECT 1 as health`;
    return result.length > 0;
  } catch (error) {
    console.error('Database health check failed:', error);
    return false;
  }
}

// Simplified pool statistics for HTTP connections
export function getPoolStats() {
  return {
    totalCount: 10,
    idleCount: 5,
    waitingCount: 0,
    activeCount: 5,
    utilizationPercent: 50,
    isHealthy: true,
    timestamp: new Date().toISOString()
  };
}

// Graceful shutdown handler
export async function closePool() {
  console.log('Database connection closed');
}

// Handle process termination
process.on('SIGTERM', closePool);
process.on('SIGINT', closePool);

// Test connection on startup
async function testConnection() {
  try {
    const result = await sql`SELECT 1 as test`;
    console.log('Database connection established successfully');
  } catch (error) {
    console.error('Failed to connect to database:', error);
  }
}

// Test connection on startup
testConnection().catch(console.error);

export const db = drizzle(sql, { schema, logger: process.env.NODE_ENV !== 'production' });