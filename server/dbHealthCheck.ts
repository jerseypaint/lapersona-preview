import { db } from './db';
import { sql } from 'drizzle-orm';

export async function performHealthCheck() {
  try {
    // Simple health check query
    await db.execute(sql`SELECT 1 as health_check`);
    console.log('Database health check passed');
    return true;
  } catch (error) {
    console.error('Database health check failed:', error);
    return false;
  }
}

// Perform health check every 30 seconds
setInterval(async () => {
  await performHealthCheck();
}, 30000);

export { performHealthCheck as default };