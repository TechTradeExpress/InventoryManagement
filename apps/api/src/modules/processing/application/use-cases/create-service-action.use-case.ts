import { Injectable, Inject } from '@nestjs/common';
import { IServiceActionRecordRepository, SERVICE_ACTION_RECORD_REPOSITORY } from '../../domain/repositories/service-action-record.repository';
import { ServiceActionRecord, ServiceActionType } from '../../domain/entities/service-action-record.entity';

export interface CreateServiceActionCommand {
  inventoryItemId: string;
  actionType: ServiceActionType;
  description: string;
  outcome?: string | null;
  cost?: string | null;
  currency?: string | null;
  performedAt?: Date | null;
  performedByActorType?: string | null;
  performedByActorId?: string | null;
}

/** TODO: implement */
@Injectable()
export class CreateServiceActionUseCase {
  constructor(
    @Inject(SERVICE_ACTION_RECORD_REPOSITORY)
    private readonly repository: IServiceActionRecordRepository,
  ) {}

  async execute(_command: CreateServiceActionCommand): Promise<ServiceActionRecord> {
    throw new Error('Not implemented');
  }
}
