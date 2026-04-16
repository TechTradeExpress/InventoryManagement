import { Global, Module } from '@nestjs/common';
import { PrismaService } from '../shared/database/prisma.service';

/**
 * AppConfigModule — provides infrastructure singletons that are needed
 * across all domain modules (e.g. PrismaService).
 *
 * Marked @Global so modules don't need to import it individually.
 */
@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class AppConfigModule {}
