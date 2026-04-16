import { Injectable, Inject } from '@nestjs/common';
import { ITestRecordRepository, TEST_RECORD_REPOSITORY } from '../../domain/repositories/test-record.repository';
import { TestRecord } from '../../domain/entities/test-record.entity';

export interface CreateTestRecordCommand {
  inventoryItemId: string;
  testType: string;
  passed?: boolean | null;
  details?: Record<string, unknown> | null;
  performedAt?: Date | null;
  performedByActorType?: string | null;
  performedByActorId?: string | null;
}

/** TODO: implement */
@Injectable()
export class CreateTestRecordUseCase {
  constructor(
    @Inject(TEST_RECORD_REPOSITORY)
    private readonly repository: ITestRecordRepository,
  ) {}

  async execute(_command: CreateTestRecordCommand): Promise<TestRecord> {
    throw new Error('Not implemented');
  }
}
