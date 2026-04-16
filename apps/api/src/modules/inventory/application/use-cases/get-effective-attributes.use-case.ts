import { Injectable, Inject } from '@nestjs/common';
import { IInventoryItemRepository, INVENTORY_ITEM_REPOSITORY } from '../../domain/repositories/inventory-item.repository';

export interface GetEffectiveAttributesQuery {
  inventoryItemId: string;
}

export interface EffectiveAttributeMap {
  [code: string]: {
    value: string;
    source: 'family' | 'variant' | 'observed';
    attributeDefinitionId: string;
  };
}

/**
 * Return the effective attribute map for an inventory item.
 * Merge order: family values < variant values < observed values (observed wins).
 * TODO: implement — requires querying all three attribute value tables
 */
@Injectable()
export class GetEffectiveAttributesUseCase {
  constructor(
    @Inject(INVENTORY_ITEM_REPOSITORY)
    private readonly repository: IInventoryItemRepository,
  ) {}

  async execute(_query: GetEffectiveAttributesQuery): Promise<EffectiveAttributeMap> {
    throw new Error('Not implemented');
  }
}
