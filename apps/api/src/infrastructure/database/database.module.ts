import { Module } from '@nestjs/common';
import { DatabaseService } from './database.service';
import { DATABASE } from './database.tokens';

@Module({
  providers: [
    DatabaseService,
    {
      provide: DATABASE,
      inject: [DatabaseService],
      useFactory: (service: DatabaseService) => service.db,
    },
  ],
  exports: [DATABASE, DatabaseService],
})
export class DatabaseModule {}
