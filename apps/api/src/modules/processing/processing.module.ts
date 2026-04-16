import { Module } from '@nestjs/common';
import { ProcessingController } from './api/processing.controller';
import { InventoryModule } from '../inventory/inventory.module';
import { CreateInspectionRecordUseCase } from './application/use-cases/create-inspection-record.use-case';
import { CreateTestRecordUseCase } from './application/use-cases/create-test-record.use-case';
import { CreateIssueRecordUseCase } from './application/use-cases/create-issue-record.use-case';
import { CreateServiceActionUseCase } from './application/use-cases/create-service-action.use-case';
import { CreateDisassemblyRecordUseCase } from './application/use-cases/create-disassembly-record.use-case';
import { GetItemProcessingHistoryUseCase } from './application/use-cases/get-item-processing-history.use-case';
import { PrismaInspectionRecordRepository } from './infrastructure/repositories/prisma-inspection-record.repository';
import { PrismaTestRecordRepository } from './infrastructure/repositories/prisma-test-record.repository';
import { PrismaIssueRecordRepository } from './infrastructure/repositories/prisma-issue-record.repository';
import { PrismaServiceActionRecordRepository } from './infrastructure/repositories/prisma-service-action-record.repository';
import { PrismaDisassemblyRecordRepository } from './infrastructure/repositories/prisma-disassembly-record.repository';
import { PrismaCompositionRelationRepository } from './infrastructure/repositories/prisma-composition-relation.repository';
import { INSPECTION_RECORD_REPOSITORY } from './domain/repositories/inspection-record.repository';
import { TEST_RECORD_REPOSITORY } from './domain/repositories/test-record.repository';
import { ISSUE_RECORD_REPOSITORY } from './domain/repositories/issue-record.repository';
import { SERVICE_ACTION_RECORD_REPOSITORY } from './domain/repositories/service-action-record.repository';
import { DISASSEMBLY_RECORD_REPOSITORY } from './domain/repositories/disassembly-record.repository';
import { COMPOSITION_RELATION_REPOSITORY } from './domain/repositories/composition-relation.repository';

/**
 * ProcessingModule
 *
 * Owns: InspectionRecord, TestRecord, IssueRecord, ServiceActionRecord,
 *       DisassemblyRecord, DisassemblyOutput, CompositionRelation
 * Depends on: InventoryModule (reads/updates InventoryItem via exported use cases)
 */
@Module({
  imports: [InventoryModule],
  controllers: [ProcessingController],
  providers: [
    // Use cases
    CreateInspectionRecordUseCase,
    CreateTestRecordUseCase,
    CreateIssueRecordUseCase,
    CreateServiceActionUseCase,
    CreateDisassemblyRecordUseCase,
    GetItemProcessingHistoryUseCase,

    // Repository bindings
    { provide: INSPECTION_RECORD_REPOSITORY, useClass: PrismaInspectionRecordRepository },
    { provide: TEST_RECORD_REPOSITORY, useClass: PrismaTestRecordRepository },
    { provide: ISSUE_RECORD_REPOSITORY, useClass: PrismaIssueRecordRepository },
    { provide: SERVICE_ACTION_RECORD_REPOSITORY, useClass: PrismaServiceActionRecordRepository },
    { provide: DISASSEMBLY_RECORD_REPOSITORY, useClass: PrismaDisassemblyRecordRepository },
    { provide: COMPOSITION_RELATION_REPOSITORY, useClass: PrismaCompositionRelationRepository },
  ],
  exports: [],
})
export class ProcessingModule {}
