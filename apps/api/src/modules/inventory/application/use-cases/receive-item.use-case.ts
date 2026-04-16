import { Injectable, Inject } from '@nestjs/common';
import { IInventoryItemRepository, INVENTORY_ITEM_REPOSITORY } from '../../domain/repositories/inventory-item.repository';
import { ISourceLotRepository, SOURCE_LOT_REPOSITORY } from '../../domain/repositories/source-lot.repository';
import { IIntakeRecordRepository, INTAKE_RECORD_REPOSITORY } from '../../domain/repositories/intake-record.repository';
import { InventoryItem } from '../../domain/entities/inventory-item.entity';

export interface ReceiveItemCommand {
  categoryId: string;
  sourceLotId?: string | null;
  itemType?: string;
  serialNumber?: string | null;
  conditionVisual?: string | null;
  conditionTechnical?: string | null;
  acquisitionCostAllocated?: string | null;
  currency?: string;
  receivedByActorType?: string | null;
  receivedByActorId?: string | null;
}

/**
 * Receive a new inventory item — assigns lifecycleStatusCode 'received' and
 * optionally creates an IntakeRecord linking it to a SourceLot.
 * TODO: implement full logic including IntakeRecord creation
 */
@Injectable()
export class ReceiveItemUseCase {
  constructor(
    @Inject(INVENTORY_ITEM_REPOSITORY)
    private readonly itemRepository: IInventoryItemRepository,
    @Inject(SOURCE_LOT_REPOSITORY)
    private readonly sourceLotRepository: ISourceLotRepository,
    @Inject(INTAKE_RECORD_REPOSITORY)
    private readonly intakeRepository: IIntakeRecordRepository,
  ) {}

  async execute(_command: ReceiveItemCommand): Promise<InventoryItem> {
    throw new Error('Not implemented');
  }
}
