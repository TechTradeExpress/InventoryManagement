import { Injectable, Inject } from '@nestjs/common';
import { IDisassemblyRecordRepository, DISASSEMBLY_RECORD_REPOSITORY } from '../../domain/repositories/disassembly-record.repository';
import { DisassemblyRecord } from '../../domain/entities/disassembly-record.entity';

export interface DisassemblyOutputInput {
  outputInventoryItemId: string;
  quantity?: number;
  notes?: string | null;
}

export interface CreateDisassemblyRecordCommand {
  inventoryItemId: string;
  notes?: string | null;
  performedAt?: Date | null;
  performedByActorType?: string | null;
  performedByActorId?: string | null;
  outputs?: DisassemblyOutputInput[];
}

/** TODO: implement — should also transition source item to 'dismantled' lifecycle status */
@Injectable()
export class CreateDisassemblyRecordUseCase {
  constructor(
    @Inject(DISASSEMBLY_RECORD_REPOSITORY)
    private readonly repository: IDisassemblyRecordRepository,
  ) {}

  async execute(_command: CreateDisassemblyRecordCommand): Promise<DisassemblyRecord> {
    throw new Error('Not implemented');
  }
}
