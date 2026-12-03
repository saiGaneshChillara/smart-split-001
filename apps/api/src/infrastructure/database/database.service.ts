import { Injectable, OnApplicationShutdown } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createDatabase } from '@smartsplit-001/database';

@Injectable()
export class DatabaseService implements OnApplicationShutdown {
  private readonly connection: ReturnType<typeof createDatabase>;

  constructor(config: ConfigService) {
    this.connection = createDatabase(config.getOrThrow('DATABASE_URL'));
  }

  get db() {
    return this.connection.db;
  }

  async ping(): Promise<void> {
    await this.connection.pool.query('SELECT 1');
  }

  async onApplicationShutdown(): Promise<void> {
    await this.connection.pool.end();
  }
}
