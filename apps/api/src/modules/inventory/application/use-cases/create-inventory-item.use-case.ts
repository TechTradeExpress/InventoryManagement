import { Injectable, Inject } from '@nestjs/common';
import {
  IInventoryItemRepository,
  INVENTORY_ITEM_REPOSITORY,
} from '../../domain/repositories/inventory-item.repository';
import { InventoryItem } from '../../domain/entities/inventory-item.entity';

export interface CreateInventoryItemCommand {
  categoryId: string;
  itemType?: string;
  productFamilyId?: string | null;
  productVariantId?: string | null;
  displayName?: string | null;
  serialNumber?: string | null;
  secondarySerialNumber?: string | null;
  partNumberObserved?: string | null;
  barcode?: string | null;
  qrCode?: string | null;
  conditionVisual?: string | null;
  conditionTechnical?: string | null;
  completenessStatus?: string | null;
  ownershipStatus?: string | null;
  currentLocationId?: string | null;
  sourceLotId?: string | null;
  acquisitionCostAllocated?: string | null;
  currency?: string;
  createdByActorType?: string | null;
  createdByActorId?: string | null;
}

@Injectable()
export class CreateInventoryItemUseCase {
  constructor(
    @Inject(INVENTORY_ITEM_REPOSITORY)
    private readonly repository: IInventoryItemRepository,
  ) {}

  async execute(command: CreateInventoryItemCommand): Promise<InventoryItem> {
    const internalCode = await this.repository.generateNextInternalCode();

    return this.repository.create({
      internalCode,
      itemType: command.itemType ?? 'unit',
      categoryId: command.categoryId,
      productFamilyId: command.productFamilyId ?? null,
      productVariantId: command.productVariantId ?? null,
      displayName: command.displayName ?? null,
      serialNumber: command.serialNumber ?? null,
      secondarySerialNumber: command.secondarySerialNumber ?? null,
      partNumberObserved: command.partNumberObserved ?? null,
      barcode: command.barcode ?? null,
      qrCode: command.qrCode ?? null,
      conditionVisual: command.conditionVisual ?? null,
      conditionTechnical: command.conditionTechnical ?? null,
      completenessStatus: command.completenessStatus ?? null,
      lifecycleStatusCode: 'received',
      saleStatusCode: 'not_for_sale',
      ownershipStatus: command.ownershipStatus ?? null,
      currentLocationId: command.currentLocationId ?? null,
      sourceLotId: command.sourceLotId ?? null,
      acquisitionCostAllocated: command.acquisitionCostAllocated ?? null,
      currency: command.currency ?? 'PLN',
      isActive: true,
      isDeletedSoft: false,
      createdByActorType: command.createdByActorType ?? null,
      createdByActorId: command.createdByActorId ?? null,
      updatedByActorType: null,
      updatedByActorId: null,
    });
  }
}
