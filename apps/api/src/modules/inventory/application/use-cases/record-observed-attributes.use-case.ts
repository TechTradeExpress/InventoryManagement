import { Injectable, Inject } from '@nestjs/common';
import { IInventoryItemRepository, INVENTORY_ITEM_REPOSITORY } from '../../domain/repositories/inventory-item.repository';

export interface ObservedAttributeEntry {
  attributeDefinitionId: string;
  value: string;
}

export interface RecordObservedAttributesCommand {
  inventoryItemId: string;
  attributes: ObservedAttributeEntry[];
  observedByActorType?: string | null;
  observedByActorId?: string | null;
}

/**
 * Record physically observed attribute values on an inventory item.
 * These supplement (and may override) catalog-level attribute values.
 * TODO: implement — requires InventoryItemObservedAttributeValue Prisma model
 */
@Injectable()
export class RecordObservedAttributesUseCase {
  constructor(
    @Inject(INVENTORY_ITEM_REPOSITORY)
    private readonly repository: IInventoryItemRepository,
  ) {}

  async execute(_command: RecordObservedAttributesCommand): Promise<void> {
    throw new Error('Not implemented');
  }
}
