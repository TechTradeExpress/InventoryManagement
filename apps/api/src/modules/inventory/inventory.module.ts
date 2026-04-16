import { Module } from '@nestjs/common';
import { InventoryController } from './api/inventory.controller';
import { CreateInventoryItemUseCase } from './application/use-cases/create-inventory-item.use-case';
import { CreateDraftItemUseCase } from './application/use-cases/create-draft-item.use-case';
import { ReceiveItemUseCase } from './application/use-cases/receive-item.use-case';
import { RecordObservedAttributesUseCase } from './application/use-cases/record-observed-attributes.use-case';
import { GetItemTimelineUseCase } from './application/use-cases/get-item-timeline.use-case';
import { IdentifyItemUseCase } from './application/use-cases/identify-item.use-case';
import { PrismaInventoryItemRepository } from './infrastructure/repositories/prisma-inventory-item.repository';
import { PrismaSourceLotRepository } from './infrastructure/repositories/prisma-source-lot.repository';
import { PrismaIntakeRecordRepository } from './infrastructure/repositories/prisma-intake-record.repository';
import { INVENTORY_ITEM_REPOSITORY } from './domain/repositories/inventory-item.repository';
import { SOURCE_LOT_REPOSITORY } from './domain/repositories/source-lot.repository';
import { INTAKE_RECORD_REPOSITORY } from './domain/repositories/intake-record.repository';
import { GetCatalogEffectiveAttributesUseCase } from '../catalog/application/use-cases/get-effective-attributes.use-case';
import { ATTRIBUTE_DEFINITION_REPOSITORY } from '../catalog/domain/repositories/attribute-definition.repository';
import { PrismaAttributeDefinitionRepository } from '../catalog/infrastructure/repositories/prisma-attribute-definition.repository';

@Module({
  controllers: [InventoryController],
  providers: [
    CreateInventoryItemUseCase,
    CreateDraftItemUseCase,
    ReceiveItemUseCase,
    RecordObservedAttributesUseCase,
    GetItemTimelineUseCase,
    IdentifyItemUseCase,
    GetCatalogEffectiveAttributesUseCase,
    {
      provide: INVENTORY_ITEM_REPOSITORY,
      useClass: PrismaInventoryItemRepository,
    },
    {
      provide: SOURCE_LOT_REPOSITORY,
      useClass: PrismaSourceLotRepository,
    },
    {
      provide: INTAKE_RECORD_REPOSITORY,
      useClass: PrismaIntakeRecordRepository,
    },
    {
      provide: ATTRIBUTE_DEFINITION_REPOSITORY,
      useClass: PrismaAttributeDefinitionRepository,
    },
  ],
  exports: [CreateInventoryItemUseCase, INVENTORY_ITEM_REPOSITORY],
})
export class InventoryModule {}
