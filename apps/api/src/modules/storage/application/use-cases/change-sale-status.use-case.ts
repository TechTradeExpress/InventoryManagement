import { Injectable, Inject } from '@nestjs/common';
import { IStatusChangeEventRepository, STATUS_CHANGE_EVENT_REPOSITORY } from '../../domain/repositories/status-change-event.repository';
import { StatusChangeEvent } from '../../domain/entities/status-change-event.entity';

export interface ChangeSaleStatusCommand {
  inventoryItemId: string;
  newStatusCode: string;
  reason?: string | null;
  changedByActorType?: string | null;
  changedByActorId?: string | null;
}

/** TODO: implement */
@Injectable()
export class ChangeSaleStatusUseCase {
  constructor(
    @Inject(STATUS_CHANGE_EVENT_REPOSITORY)
    private readonly eventRepository: IStatusChangeEventRepository,
  ) {}

  async execute(_command: ChangeSaleStatusCommand): Promise<StatusChangeEvent> {
    throw new Error('Not implemented');
  }
}
