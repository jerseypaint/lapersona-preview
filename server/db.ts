import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import * as schema from "@shared/schema";

neonConfig.webSocketConstructor = ws;
neonConfig.fetchConnectionCache = true;
neonConfig.poolQueryViaFetch = true; // Use HTTP for queries when possible to avoid timeouts

if (!process.env.DATABASE_URL) {
  throw new Error(
    "DATABASE_URL must be set. Did you forget to provision a database?",
  );
}

// Enterprise-grade connection pooling for 10k concurrent users
export const pool = new Pool({ 
  connectionString: process.env.DATABASE_URL,
  // Connection pool sizing for 10k users
  max: process.env.NODE_ENV === 'production' ? 100 : 20, // 100 connections for production
  min: process.env.NODE_ENV === 'production' ? 20 : 5, // Maintain minimum ready connections
  
  // Timeout configurations to prevent Neon timeout errors
  idleTimeoutMillis: 10000, // Close idle connections after 10s
  connectionTimeoutMillis: 30000, // 30s connection timeout for Neon
  acquireTimeoutMillis: 60000, // Wait up to 60s to acquire connection from pool
  
  // Keep-alive settings for long-running connections
  keepAlive: true,
  keepAliveInitialDelayMillis: 5000,
  
  // Security and identification
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
  application_name: 'persona-platform-v2',
  
  // Query timeouts
  statement_timeout: 30000, // 30s statement timeout
  query_timeout: 30000, // 30s query timeout
  idle_in_transaction_session_timeout: 60000, // Kill idle transactions after 60s
  
  // Connection validation
  allowExitOnIdle: false, // Don't exit on idle in production
  propagateCreateError: false, // Don't crash on connection errors
});

// Connection lifecycle management
let connectionRetries = 0;
const MAX_RETRIES = 5;
const RETRY_DELAY = 5000;

// Enhanced error handling with automatic recovery
pool.on('error', (err, client) => {
  console.error('Database pool error:', err.message);
  
  // Handle specific Neon timeout errors
  if (err.message.includes('timeout') || err.message.includes('terminating connection')) {
    connectionRetries++;
    
    if (connectionRetries <= MAX_RETRIES) {
      console.log(`Retrying database connection (${connectionRetries}/${MAX_RETRIES})...`);
      setTimeout(async () => {
        try {
          // Test connection
          await pool.query('SELECT 1');
          console.log('Database connection recovered');
          connectionRetries = 0;
        } catch (retryErr) {
          console.error('Connection retry failed:', retryErr);
        }
      }, RETRY_DELAY);
    } else {
      console.error('Max connection retries exceeded. Database may be unavailable.');
    }
  }
});

// Connection success logging
pool.on('connect', (client) => {
  connectionRetries = 0; // Reset retry counter on successful connection
});

// Connection removal logging
pool.on('remove', () => {
  console.log('Database connection removed from pool');
});

// Health check function
export async function checkDatabaseHealth(): Promise<boolean> {
  try {
    const result = await pool.query('SELECT 1 as health');
    return result.rows.length > 0;
  } catch (error) {
    console.error('Database health check failed:', error);
    return false;
  }
}

// Connection pool statistics
export function getPoolStats() {
  return {
    totalCount: pool.totalCount,
    idleCount: pool.idleCount,
    waitingCount: pool.waitingCount,
  };
}

// Graceful shutdown handler
export async function closePool() {
  try {
    await pool.end();
    console.log('Database connection pool closed gracefully');
  } catch (error) {
    console.error('Error closing database pool:', error);
  }
}

// Handle process termination
process.on('SIGTERM', closePool);
process.on('SIGINT', closePool);

export const db = drizzle({ client: pool, schema, logger: process.env.NODE_ENV !== 'production' });