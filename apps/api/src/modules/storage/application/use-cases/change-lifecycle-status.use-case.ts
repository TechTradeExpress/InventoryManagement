import { Injectable, Inject } from '@nestjs/common';
import { IStatusChangeEventRepository, STATUS_CHANGE_EVENT_REPOSITORY } from '../../domain/repositories/status-change-event.repository';
import { StatusChangeEvent } from '../../domain/entities/status-change-event.entity';

export interface ChangeLifecycleStatusCommand {
  inventoryItemId: string;
  newStatusCode: string;
  reason?: string | null;
  metadata?: Record<string, unknown> | null;
  changedByActorType?: string | null;
  changedByActorId?: string | null;
}

/**
 * Change the lifecycle status of an inventory item.
 * Validates against LifecycleStatusDefinition, records a StatusChangeEvent,
 * and updates InventoryItem.lifecycleStatusCode.
 * TODO: implement
 */
@Injectable()
export class ChangeLifecycleStatusUseCase {
  constructor(
    @Inject(STATUS_CHANGE_EVENT_REPOSITORY)
    private readonly eventRepository: IStatusChangeEventRepository,
  ) {}

  async execute(_command: ChangeLifecycleStatusCommand): Promise<StatusChangeEvent> {
    throw new Error('Not implemented');
  }
}
