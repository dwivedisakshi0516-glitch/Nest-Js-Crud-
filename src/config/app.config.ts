import { registerAs } from '@nestjs/config';

export const appConfig = registerAs('app', () => ({
  port: Number(process.env.PORT ?? 3000),
  apiPrefix: process.env.API_PREFIX ?? 'api',
  appName: process.env.APP_NAME ?? 'NestJS Production Starter',
  appDescription: process.env.APP_DESCRIPTION ?? 'Production ready NestJS backend starter',
  appVersion: process.env.APP_VERSION ?? '1.0.0',
  nodeEnv: process.env.NODE_ENV ?? 'development',
}));
