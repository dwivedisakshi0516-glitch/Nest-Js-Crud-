import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import Redis from 'ioredis';

import { redisConfig } from '../../config/redis.config';
import { CacheService } from './cache.service';
import { REDIS_CLIENT, REDIS_OPTIONS } from './redis.constants';

@Module({
  imports: [ConfigModule],
  providers: [
    {
      provide: REDIS_OPTIONS,
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const redis = configService.getOrThrow('redis') as ReturnType<typeof redisConfig>;

        return redis;
      },
    },
    {
      provide: REDIS_CLIENT,
      inject: [REDIS_OPTIONS],
      useFactory: (redis: ReturnType<typeof redisConfig>) => {
        return new Redis({
          host: redis.host,
          port: redis.port,
          password: redis.password,
          db: redis.db,
          lazyConnect: true,
          enableOfflineQueue: false,
          maxRetriesPerRequest: 1,
          connectTimeout: 2000,
          retryStrategy: () => null,
        });
      },
    },
    CacheService,
  ],
  exports: [CacheService, REDIS_CLIENT, REDIS_OPTIONS],
})
export class RedisModule {}
