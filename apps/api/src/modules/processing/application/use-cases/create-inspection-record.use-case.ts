import { Injectable, Inject } from '@nestjs/common';
import { IInspectionRecordRepository, INSPECTION_RECORD_REPOSITORY } from '../../domain/repositories/inspection-record.repository';
import { InspectionRecord } from '../../domain/entities/inspection-record.entity';

export interface CreateInspectionRecordCommand {
  inventoryItemId: string;
  grade?: string | null;
  notes?: string | null;
  result?: Record<string, unknown> | null;
  performedAt?: Date | null;
  performedByActorType?: string | null;
  performedByActorId?: string | null;
}

/** TODO: implement */
@Injectable()
export class CreateInspectionRecordUseCase {
  constructor(
    @Inject(INSPECTION_RECORD_REPOSITORY)
    private readonly repository: IInspectionRecordRepository,
  ) {}

  async execute(_command: CreateInspectionRecordCommand): Promise<InspectionRecord> {
    throw new Error('Not implemented');
  }
}
