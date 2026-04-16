import { Injectable, Inject } from '@nestjs/common';
import { IInspectionRecordRepository, INSPECTION_RECORD_REPOSITORY } from '../../domain/repositories/inspection-record.repository';
import { InspectionRecord } from '../../domain/entities/inspection-record.entity';
import { TestRecord } from '../../domain/entities/test-record.entity';
import { IssueRecord } from '../../domain/entities/issue-record.entity';
import { ServiceActionRecord } from '../../domain/entities/service-action-record.entity';
import { DisassemblyRecord } from '../../domain/entities/disassembly-record.entity';

export interface GetItemProcessingHistoryQuery {
  inventoryItemId: string;
}

export interface ItemProcessingHistory {
  inspections: InspectionRecord[];
  tests: TestRecord[];
  issues: IssueRecord[];
  serviceActions: ServiceActionRecord[];
  disassemblies: DisassemblyRecord[];
}

/** TODO: implement */
@Injectable()
export class GetItemProcessingHistoryUseCase {
  constructor(
    @Inject(INSPECTION_RECORD_REPOSITORY)
    private readonly inspectionRepository: IInspectionRecordRepository,
  ) {}

  async execute(_query: GetItemProcessingHistoryQuery): Promise<ItemProcessingHistory> {
    throw new Error('Not implemented');
  }
}
