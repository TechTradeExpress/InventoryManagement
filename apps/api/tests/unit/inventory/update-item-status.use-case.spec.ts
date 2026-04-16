import { BadRequestException, NotFoundException } from '@nestjs/common';
import { UpdateItemStatusUseCase } from '../../../src/modules/inventory/application/use-cases/update-item-status.use-case';
import {
  InventoryItem,
  InventoryStatus,
} from '../../../src/modules/inventory/domain/entities/inventory-item.entity';

const makeItem = (lifecycleStatusCode: InventoryStatus): InventoryItem => ({
  id: 'item-uuid-1',
  internalCode: 'INV-2024-00001',
  itemType: 'unit',
  categoryId: 'cat-uuid-1',
  productFamilyId: null,
  productVariantId: null,
  displayName: null,
  serialNumber: null,
  secondarySerialNumber: null,
  partNumberObserved: null,
  barcode: null,
  qrCode: null,
  conditionVisual: null,
  conditionTechnical: null,
  completenessStatus: null,
  lifecycleStatusCode,
  saleStatusCode: 'not_for_sale',
  ownershipStatus: null,
  currentLocationId: null,
  sourceLotId: null,
  acquisitionCostAllocated: null,
  currency: 'PLN',
  isActive: true,
  isDeletedSoft: false,
  createdAt: new Date(),
  updatedAt: new Date(),
  createdByActorType: null,
  createdByActorId: null,
  updatedByActorType: null,
  updatedByActorId: null,
});

describe('UpdateItemStatusUseCase', () => {
  let useCase: UpdateItemStatusUseCase;
  let repository: {
    findById: jest.Mock;
    update: jest.Mock;
  };

  beforeEach(() => {
    repository = {
      findById: jest.fn(),
      update: jest.fn(),
    };

    // @ts-expect-error — partial mock
    useCase = new UpdateItemStatusUseCase(repository);
  });

  it('transitions from received to processing', async () => {
    const item = makeItem(InventoryStatus.RECEIVED);
    repository.findById.mockResolvedValue(item);
    repository.update.mockResolvedValue({
      ...item,
      lifecycleStatusCode: InventoryStatus.PROCESSING,
    });

    const result = await useCase.execute({
      itemId: 'item-uuid-1',
      newStatus: InventoryStatus.PROCESSING,
    });

    expect(result.lifecycleStatusCode).toBe(InventoryStatus.PROCESSING);
    expect(repository.update).toHaveBeenCalledWith('item-uuid-1', {
      lifecycleStatusCode: InventoryStatus.PROCESSING,
    });
  });

  it('throws NotFoundException when item does not exist', async () => {
    repository.findById.mockResolvedValue(null);

    await expect(
      useCase.execute({ itemId: 'nonexistent', newStatus: InventoryStatus.PROCESSING }),
    ).rejects.toThrow(NotFoundException);
  });

  it('throws BadRequestException for invalid transition (sold → processing)', async () => {
    repository.findById.mockResolvedValue(makeItem(InventoryStatus.SOLD));

    await expect(
      useCase.execute({ itemId: 'item-uuid-1', newStatus: InventoryStatus.PROCESSING }),
    ).rejects.toThrow(BadRequestException);
  });

  it('throws BadRequestException for invalid transition (available → received)', async () => {
    repository.findById.mockResolvedValue(makeItem(InventoryStatus.AVAILABLE));

    await expect(
      useCase.execute({ itemId: 'item-uuid-1', newStatus: InventoryStatus.RECEIVED }),
    ).rejects.toThrow(BadRequestException);
  });
});
