import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';

export function createDatabase(connectionString: string) {
  const pool = new Pool({
    connectionString,
    max: 10,
    connectionTimeoutMillis: 5000,
    idleTimeoutMillis: 10000,
  });

  const db = drizzle(pool);

  return { db, pool };
} 

export type Database =  ReturnType<typeof createDatabase>['db'];