import { Controller, Get } from '@nestjs/common';
import {
  HealthCheck,
  HealthCheckService,
  HealthIndicatorService,
} from '@nestjs/terminus';
import { DatabaseService } from '../../infrastructure/database/database.service';
import { RedisService } from '../../infrastructure/redis/redis.service';

@Controller('health')
export class HealthController {
  constructor(
    private readonly health: HealthCheckService,
    private readonly indicator: HealthIndicatorService,
    private readonly database: DatabaseService,
    private readonly redis: RedisService,
  ) {}

  @Get('live')
  liveness() {
    return { status: 'ok' };
  }

  @Get('ready')
  @HealthCheck()
  readiness() {
    return this.health.check([
      async () => {
        const check = this.indicator.check('postgres');

        try {
          await this.database.ping();
          return check.up();
        } catch {
          return check.down();
        }
      },
    ]);
  }

  @Get('redis')
  @HealthCheck()
  redisHealth() {
    return this.health.check([
      async () => {
        const check = this.indicator.check('redis');

        try {
          await this.redis.ping();
          return check.up();
        } catch {
          return check.down();
        }
      },
    ]);
  }
}
