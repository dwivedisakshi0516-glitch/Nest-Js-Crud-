import { Client } from 'pg';

type EnsureDatabaseOptions = {
  host: string;
  port: number;
  username: string;
  password: string;
  database: string;
};

function quoteIdentifier(identifier: string): string {
  return `"${identifier.replace(/"/g, '""')}"`;
}

export async function ensureDatabaseExists(options: EnsureDatabaseOptions): Promise<void> {
  const maintenanceClient = new Client({
    host: options.host,
    port: options.port,
    user: options.username,
    password: options.password,
    database: 'postgres',
  });

  await maintenanceClient.connect();

  try {
    const result = await maintenanceClient.query<{ exists: boolean }>(
      'SELECT EXISTS (SELECT 1 FROM pg_database WHERE datname = $1) AS exists',
      [options.database],
    );

    if (!result.rows[0]?.exists) {
      await maintenanceClient.query(`CREATE DATABASE ${quoteIdentifier(options.database)}`);
    }
  } finally {
    await maintenanceClient.end();
  }
}
