import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppConfigModule } from '../config/config.module';
import { CatalogModule } from '../modules/catalog/catalog.module';
import { InventoryModule } from '../modules/inventory/inventory.module';
import { ProcessingModule } from '../modules/processing/processing.module';
import { StorageModule } from '../modules/storage/storage.module';
import { MediaModule } from '../modules/media/media.module';
import { IdentityModule } from '../modules/identity/identity.module';
import { AuditModule } from '../modules/audit/audit.module';
import configuration from '../config/configuration';
import { validationSchema } from '../config/validation.schema';

@Module({
  imports: [
    // ---------------------------------------------------------------------------
    // Configuration — loaded first, available everywhere
    // ---------------------------------------------------------------------------
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      validationSchema,
      validationOptions: {
        abortEarly: false,
      },
    }),

    // ---------------------------------------------------------------------------
    // App-level config module (database, etc.)
    // ---------------------------------------------------------------------------
    AppConfigModule,

    // ---------------------------------------------------------------------------
    // Domain modules
    // ---------------------------------------------------------------------------
    CatalogModule,
    InventoryModule,
    ProcessingModule,
    StorageModule,
    MediaModule,

    // ---------------------------------------------------------------------------
    // Cross-cutting modules
    // ---------------------------------------------------------------------------
    IdentityModule,
    AuditModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
