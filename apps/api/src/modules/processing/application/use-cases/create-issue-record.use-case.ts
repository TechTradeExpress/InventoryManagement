import { Injectable, Inject } from '@nestjs/common';
import { IIssueRecordRepository, ISSUE_RECORD_REPOSITORY } from '../../domain/repositories/issue-record.repository';
import { IssueRecord, IssueSeverity } from '../../domain/entities/issue-record.entity';

export interface CreateIssueRecordCommand {
  inventoryItemId: string;
  severity: IssueSeverity;
  description: string;
  createdByActorType?: string | null;
  createdByActorId?: string | null;
}

/** TODO: implement */
@Injectable()
export class CreateIssueRecordUseCase {
  constructor(
    @Inject(ISSUE_RECORD_REPOSITORY)
    private readonly repository: IIssueRecordRepository,
  ) {}

  async execute(_command: CreateIssueRecordCommand): Promise<IssueRecord> {
    throw new Error('Not implemented');
  }
}
