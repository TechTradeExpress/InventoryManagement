import { Module } from '@nestjs/common';
import { StorageController } from './api/storage.controller';
import { InventoryModule } from '../inventory/inventory.module';
import { RelocateItemUseCase } from './application/use-cases/relocate-item.use-case';
import { ChangeLifecycleStatusUseCase } from './application/use-cases/change-lifecycle-status.use-case';
import { ChangeSaleStatusUseCase } from './application/use-cases/change-sale-status.use-case';
import { CreateReservationUseCase } from './application/use-cases/create-reservation.use-case';
import { ReleaseReservationUseCase } from './application/use-cases/release-reservation.use-case';
import { CompleteSaleUseCase } from './application/use-cases/complete-sale.use-case';
import { GetLocationHistoryUseCase } from './application/use-cases/get-location-history.use-case';
import { PrismaLocationRepository } from './infrastructure/repositories/prisma-location.repository';
import { PrismaLocationAssignmentRepository } from './infrastructure/repositories/prisma-location-assignment.repository';
import { PrismaLifecycleStatusDefinitionRepository } from './infrastructure/repositories/prisma-lifecycle-status-definition.repository';
import { PrismaSaleStatusDefinitionRepository } from './infrastructure/repositories/prisma-sale-status-definition.repository';
import { PrismaStatusChangeEventRepository } from './infrastructure/repositories/prisma-status-change-event.repository';
import { PrismaReservationRepository } from './infrastructure/repositories/prisma-reservation.repository';
import { PrismaValuationRepository } from './infrastructure/repositories/prisma-valuation.repository';
import { LOCATION_REPOSITORY } from './domain/repositories/location.repository';
import { LOCATION_ASSIGNMENT_REPOSITORY } from './domain/repositories/location-assignment.repository';
import { LIFECYCLE_STATUS_DEFINITION_REPOSITORY } from './domain/repositories/lifecycle-status-definition.repository';
import { SALE_STATUS_DEFINITION_REPOSITORY } from './domain/repositories/sale-status-definition.repository';
import { STATUS_CHANGE_EVENT_REPOSITORY } from './domain/repositories/status-change-event.repository';
import { RESERVATION_REPOSITORY } from './domain/repositories/reservation.repository';
import { VALUATION_REPOSITORY } from './domain/repositories/valuation.repository';

/**
 * StorageModule
 *
 * Owns: Location, LocationAssignment, LifecycleStatusDefinition, SaleStatusDefinition,
 *       StatusChangeEvent, Reservation, Valuation
 * Depends on: InventoryModule (updates InventoryItem.currentLocationId, lifecycleStatusCode, etc.)
 */
@Module({
  imports: [InventoryModule],
  controllers: [StorageController],
  providers: [
    // Use cases
    RelocateItemUseCase,
    ChangeLifecycleStatusUseCase,
    ChangeSaleStatusUseCase,
    CreateReservationUseCase,
    ReleaseReservationUseCase,
    CompleteSaleUseCase,
    GetLocationHistoryUseCase,

    // Repository bindings
    { provide: LOCATION_REPOSITORY, useClass: PrismaLocationRepository },
    { provide: LOCATION_ASSIGNMENT_REPOSITORY, useClass: PrismaLocationAssignmentRepository },
    { provide: LIFECYCLE_STATUS_DEFINITION_REPOSITORY, useClass: PrismaLifecycleStatusDefinitionRepository },
    { provide: SALE_STATUS_DEFINITION_REPOSITORY, useClass: PrismaSaleStatusDefinitionRepository },
    { provide: STATUS_CHANGE_EVENT_REPOSITORY, useClass: PrismaStatusChangeEventRepository },
    { provide: RESERVATION_REPOSITORY, useClass: PrismaReservationRepository },
    { provide: VALUATION_REPOSITORY, useClass: PrismaValuationRepository },
  ],
  exports: [],
})
export class StorageModule {}
