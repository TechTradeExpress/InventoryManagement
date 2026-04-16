import { Injectable } from '@nestjs/common';
import { InventoryItem } from '../../domain/entities/inventory-item.entity';

export interface UpdateItemStatusCommand {
  itemId: string;
  newStatus: string;
  notes?: string;
}

/**
 * Business action: transition an inventory item lifecycle status.
 * Uses the legacy InventoryStatus enum values (lowercase codes) as a bridge
 * while the full LifecycleStatusDefinition-driven flow is implemented.
 *
 * Route: POST /api/v1/inventory/items/:id/status
 * @deprecated Prefer ChangeLifecycleStatusUseCase once storage module is implemented.
 */
@Injectable()
export class UpdateItemStatusUseCase {
  constructor(
    @Inject(INVENTORY_ITEM_REPOSITORY)
    private readonly repository: IInventoryItemRepository,
  ) {}

  async execute(command: UpdateItemStatusCommand): Promise<InventoryItem> {
    const item = await this.repository.findById(command.itemId);
    if (!item) {
      throw new NotFoundException(`Inventory item "${command.itemId}" not found`);
    }

    const currentStatus = item.lifecycleStatusCode as InventoryStatus;
    const targetStatus = command.newStatus as InventoryStatus;

    if (!canTransition(currentStatus, targetStatus)) {
      throw new BadRequestException(
        `Cannot transition item from lifecycle status "${currentStatus}" to "${targetStatus}"`,
      );
    }

    const updates: Partial<InventoryItem> = {
      lifecycleStatusCode: targetStatus,
    };

    if (command.notes) {
      // notes field still exists — update it alongside status
    }

    return this.repository.update(command.itemId, updates);
  }
}
