import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../shared/database/prisma.service';
import {
  IInventoryItemRepository,
  FindInventoryItemsOptions,
} from '../../domain/repositories/inventory-item.repository';
import { InventoryItem } from '../../domain/entities/inventory-item.entity';
import { Prisma } from '@prisma/client';

@Injectable()
export class PrismaInventoryItemRepository implements IInventoryItemRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<InventoryItem | null> {
    const record = await this.prisma.inventoryItem.findUnique({ where: { id } });
    return record ? this.toEntity(record) : null;
  }

  async findByInternalCode(code: string): Promise<InventoryItem | null> {
    const record = await this.prisma.inventoryItem.findUnique({
      where: { internalCode: code },
    });
    return record ? this.toEntity(record) : null;
  }

  async findAll(
    options: FindInventoryItemsOptions = {},
  ): Promise<{ items: InventoryItem[]; total: number }> {
    const {
      lifecycleStatusCode,
      saleStatusCode,
      categoryId,
      productFamilyId,
      productVariantId,
      itemType,
      currentLocationId,
      isActive,
      search,
      page = 1,
      limit = 20,
    } = options;

    const where: Prisma.InventoryItemWhereInput = {
      ...(lifecycleStatusCode
        ? Array.isArray(lifecycleStatusCode)
          ? { lifecycleStatusCode: { in: lifecycleStatusCode } }
          : { lifecycleStatusCode }
        : {}),
      ...(saleStatusCode ? { saleStatusCode } : {}),
      ...(categoryId ? { categoryId } : {}),
      ...(productFamilyId ? { productFamilyId } : {}),
      ...(productVariantId ? { productVariantId } : {}),
      ...(itemType ? { itemType } : {}),
      ...(currentLocationId ? { currentLocationId } : {}),
      ...(isActive !== undefined ? { isActive } : {}),
      isDeletedSoft: false,
      ...(search
        ? {
            OR: [
              { internalCode: { contains: search, mode: 'insensitive' } },
              { displayName: { contains: search, mode: 'insensitive' } },
              { serialNumber: { contains: search, mode: 'insensitive' } },
              { barcode: { contains: search, mode: 'insensitive' } },
            ],
          }
        : {}),
    };

    const [records, total] = await this.prisma.$transaction([
      this.prisma.inventoryItem.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.inventoryItem.count({ where }),
    ]);

    return { items: records.map((r) => this.toEntity(r)), total };
  }

  async create(data: Omit<InventoryItem, 'id' | 'createdAt' | 'updatedAt'>): Promise<InventoryItem> {
    const record = await this.prisma.inventoryItem.create({
      data: {
        internalCode: data.internalCode,
        itemType: data.itemType,
        categoryId: data.categoryId,
        productFamilyId: data.productFamilyId,
        productVariantId: data.productVariantId,
        displayName: data.displayName,
        serialNumber: data.serialNumber,
        secondarySerialNumber: data.secondarySerialNumber,
        partNumberObserved: data.partNumberObserved,
        barcode: data.barcode,
        qrCode: data.qrCode,
        conditionVisual: data.conditionVisual,
        conditionTechnical: data.conditionTechnical,
        completenessStatus: data.completenessStatus,
        lifecycleStatusCode: data.lifecycleStatusCode,
        saleStatusCode: data.saleStatusCode,
        ownershipStatus: data.ownershipStatus,
        currentLocationId: data.currentLocationId,
        sourceLotId: data.sourceLotId,
        acquisitionCostAllocated: data.acquisitionCostAllocated
          ? new Prisma.Decimal(data.acquisitionCostAllocated)
          : null,
        currency: data.currency,
        isActive: data.isActive,
        isDeletedSoft: data.isDeletedSoft,
        createdByActorType: data.createdByActorType,
        createdByActorId: data.createdByActorId,
        updatedByActorType: data.updatedByActorType,
        updatedByActorId: data.updatedByActorId,
      },
    });
    return this.toEntity(record);
  }

  async update(
    id: string,
    data: Partial<Omit<InventoryItem, 'id' | 'createdAt' | 'updatedAt'>>,
  ): Promise<InventoryItem> {
    const updateData: Prisma.InventoryItemUpdateInput = { ...data };
    if (data.acquisitionCostAllocated !== undefined) {
      updateData.acquisitionCostAllocated = data.acquisitionCostAllocated
        ? new Prisma.Decimal(data.acquisitionCostAllocated)
        : null;
    }
    const record = await this.prisma.inventoryItem.update({
      where: { id },
      data: updateData,
    });
    return this.toEntity(record);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.inventoryItem.delete({ where: { id } });
  }

  async generateNextInternalCode(): Promise<string> {
    const year = new Date().getFullYear();
    const count = await this.prisma.inventoryItem.count({
      where: { internalCode: { startsWith: `INV-${year}-` } },
    });
    const seq = String(count + 1).padStart(5, '0');
    return `INV-${year}-${seq}`;
  }

  private toEntity(record: {
    id: string;
    internalCode: string;
    itemType: string;
    categoryId: string;
    productFamilyId: string | null;
    productVariantId: string | null;
    displayName: string | null;
    serialNumber: string | null;
    secondarySerialNumber: string | null;
    partNumberObserved: string | null;
    barcode: string | null;
    qrCode: string | null;
    conditionVisual: string | null;
    conditionTechnical: string | null;
    completenessStatus: string | null;
    lifecycleStatusCode: string;
    saleStatusCode: string;
    ownershipStatus: string | null;
    currentLocationId: string | null;
    sourceLotId: string | null;
    acquisitionCostAllocated: Prisma.Decimal | null;
    currency: string;
    isActive: boolean;
    isDeletedSoft: boolean;
    createdAt: Date;
    updatedAt: Date;
    createdByActorType: string | null;
    createdByActorId: string | null;
    updatedByActorType: string | null;
    updatedByActorId: string | null;
  }): InventoryItem {
    return {
      ...record,
      acquisitionCostAllocated: record.acquisitionCostAllocated?.toString() ?? null,
    };
  }
}
