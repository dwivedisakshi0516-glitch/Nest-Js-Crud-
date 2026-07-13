import { registerAs } from '@nestjs/config';

export const databaseConfig = registerAs('database', () => ({
  host: process.env.DATABASE_HOST ?? 'localhost',
  port: Number(process.env.DATABASE_PORT ?? 5432),
  username: process.env.DATABASE_USER ?? 'postgres',
  password: process.env.DATABASE_PASSWORD ?? 'postgres',
  database: process.env.DATABASE_NAME ?? 'nestjs_starter',
  synchronize:
    process.env.DATABASE_SYNCHRONIZE === undefined
      ? (process.env.NODE_ENV ?? 'development') !== 'production'
      : process.env.DATABASE_SYNCHRONIZE === 'true',
  logging: (process.env.DATABASE_LOGGING ?? 'false') === 'true',
}));
