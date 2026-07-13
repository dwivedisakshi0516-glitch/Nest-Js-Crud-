import { Inject, Injectable, Logger, OnApplicationShutdown, OnModuleInit } from '@nestjs/common';
import Redis from 'ioredis';

import { redisConfig } from '../../config/redis.config';
import { CACHE_DEFAULT_TTL_SECONDS, REDIS_CLIENT, REDIS_OPTIONS } from './redis.constants';

@Injectable()
export class CacheService implements OnModuleInit, OnApplicationShutdown {
  private readonly logger = new Logger(CacheService.name);
  private healthCheckHandle?: NodeJS.Timeout;

  constructor(
    @Inject(REDIS_CLIENT) private readonly client: Redis,
    @Inject(REDIS_OPTIONS) private readonly options: ReturnType<typeof redisConfig>,
  ) {}

  async onModuleInit(): Promise<void> {
    this.client.on('error', (error) => {
      this.logger.error(`Redis error: ${error.message}`);
      this.terminateProcess();
    });

    this.client.on('end', () => {
      this.logger.error('Redis connection ended');
      this.terminateProcess();
    });

    if (this.client.status === 'wait') {
      await this.client.connect();
    }

    await this.client.ping();

    this.healthCheckHandle = setInterval(async () => {
      try {
        await this.client.ping();
      } catch (error) {
        const message = error instanceof Error ? error.message : 'unknown error';
        this.logger.error(`Redis health check failed: ${message}`);
        this.terminateProcess();
      }
    }, 5000);
  }

  async get<T>(key: string): Promise<T | null> {
    const value = await this.client.get(this.buildKey(key));
    if (value === null) {
      return null;
    }

    return JSON.parse(value) as T;
  }

  async set<T>(key: string, value: T, ttlSeconds = CACHE_DEFAULT_TTL_SECONDS): Promise<'OK'> {
    return this.client.set(this.buildKey(key), JSON.stringify(value), 'EX', ttlSeconds);
  }

  async del(key: string): Promise<number> {
    return this.client.del(this.buildKey(key));
  }

  async clearByPattern(pattern: string): Promise<number> {
    let cursor = '0';
    let deleted = 0;

    do {
      const [nextCursor, keys] = await this.client.scan(
        cursor,
        'MATCH',
        this.buildKey(pattern),
        'COUNT',
        100,
      );
      cursor = nextCursor;

      if (keys.length > 0) {
        deleted += await this.client.del(...keys);
      }
    } while (cursor !== '0');

    return deleted;
  }

  async onApplicationShutdown(): Promise<void> {
    if (this.healthCheckHandle) {
      clearInterval(this.healthCheckHandle);
    }
    this.client.disconnect();
  }

  private buildKey(key: string): string {
    return `${this.options.prefix}:${key}`;
  }

  private terminateProcess(): void {
    process.nextTick(() => {
      this.logger.error('Exiting process because Redis is unavailable');
      process.exit(1);
    });
  }
}
