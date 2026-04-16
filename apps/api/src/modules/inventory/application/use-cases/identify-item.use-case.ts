import { Injectable, Inject } from '@nestjs/common';
import { IInventoryItemRepository, INVENTORY_ITEM_REPOSITORY } from '../../domain/repositories/inventory-item.repository';
import { InventoryItem } from '../../domain/entities/inventory-item.entity';

export interface IdentifyItemQuery {
  internalCode?: string;
  serialNumber?: string;
  barcode?: string;
  qrCode?: string;
}

/**
 * Look up an inventory item by any of its identifiers.
 * Useful for scanning workflows (barcode / QR / serial number).
 * TODO: implement
 */
@Injectable()
export class IdentifyItemUseCase {
  constructor(
    @Inject(INVENTORY_ITEM_REPOSITORY)
    private readonly repository: IInventoryItemRepository,
  ) {}

  async execute(_query: IdentifyItemQuery): Promise<InventoryItem | null> {
    throw new Error('Not implemented');
  }
}
