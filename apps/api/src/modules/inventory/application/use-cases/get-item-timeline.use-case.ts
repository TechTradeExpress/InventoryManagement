import { Injectable, Inject } from '@nestjs/common';
import { IInventoryItemRepository, INVENTORY_ITEM_REPOSITORY } from '../../domain/repositories/inventory-item.repository';

export interface GetItemTimelineQuery {
  inventoryItemId: string;
}

export interface TimelineEvent {
  occurredAt: Date;
  eventType: string;
  summary: string;
  metadata: Record<string, unknown>;
}

/**
 * Return a chronological timeline of events for an inventory item:
 * status changes, location assignments, processing records, audit events.
 * TODO: implement — requires joining multiple tables
 */
@Injectable()
export class GetItemTimelineUseCase {
  constructor(
    @Inject(INVENTORY_ITEM_REPOSITORY)
    private readonly repository: IInventoryItemRepository,
  ) {}

  async execute(_query: GetItemTimelineQuery): Promise<TimelineEvent[]> {
    throw new Error('Not implemented');
  }
}
