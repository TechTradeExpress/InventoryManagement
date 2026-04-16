import { Injectable, Inject } from '@nestjs/common';
import { IInventoryItemRepository, INVENTORY_ITEM_REPOSITORY } from '../../domain/repositories/inventory-item.repository';
import { InventoryItem } from '../../domain/entities/inventory-item.entity';

export interface CreateDraftItemCommand {
  categoryId: string;
  itemType?: string;
  productFamilyId?: string | null;
  productVariantId?: string | null;
  displayName?: string | null;
  createdByActorType?: string | null;
  createdByActorId?: string | null;
}

/**
 * Create a draft inventory item (lifecycleStatusCode: 'draft').
 * Draft items are not yet received — useful for pre-registration workflows.
 * TODO: implement full logic
 */
@Injectable()
export class CreateDraftItemUseCase {
  constructor(
    @Inject(INVENTORY_ITEM_REPOSITORY)
    private readonly repository: IInventoryItemRepository,
  ) {}

  async execute(_command: CreateDraftItemCommand): Promise<InventoryItem> {
    throw new Error('Not implemented');
  }
}
