import { Injectable, Inject } from '@nestjs/common';
import { IStatusChangeEventRepository, STATUS_CHANGE_EVENT_REPOSITORY } from '../../domain/repositories/status-change-event.repository';

export interface CompleteSaleCommand {
  inventoryItemId: string;
  changedByActorType?: string | null;
  changedByActorId?: string | null;
}

/**
 * Mark a sale as complete:
 * - lifecycleStatusCode → 'sold'
 * - saleStatusCode → 'sold'
 * - closes active Reservation if any
 * TODO: implement
 */
@Injectable()
export class CompleteSaleUseCase {
  constructor(
    @Inject(STATUS_CHANGE_EVENT_REPOSITORY)
    private readonly eventRepository: IStatusChangeEventRepository,
  ) {}

  async execute(_command: CompleteSaleCommand): Promise<void> {
    throw new Error('Not implemented');
  }
}
