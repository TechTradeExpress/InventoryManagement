import { IsString, IsOptional, IsUUID, IsBoolean, IsDecimal } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateInventoryItemDto {
  @ApiProperty({ description: 'Category UUID (required)' })
  @IsUUID()
  categoryId!: string;

  @ApiPropertyOptional({ description: 'Item type', default: 'unit', example: 'unit' })
  @IsOptional()
  @IsString()
  itemType?: string;

  @ApiPropertyOptional({ description: 'Product family UUID' })
  @IsOptional()
  @IsUUID()
  productFamilyId?: string;

  @ApiPropertyOptional({ description: 'Product variant UUID' })
  @IsOptional()
  @IsUUID()
  productVariantId?: string;

  @ApiPropertyOptional({ description: 'Human-readable display name' })
  @IsOptional()
  @IsString()
  displayName?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  serialNumber?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  secondarySerialNumber?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  partNumberObserved?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  barcode?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  qrCode?: string;

  @ApiPropertyOptional({ example: 'good' })
  @IsOptional()
  @IsString()
  conditionVisual?: string;

  @ApiPropertyOptional({ example: 'functional' })
  @IsOptional()
  @IsString()
  conditionTechnical?: string;

  @ApiPropertyOptional({ example: 'complete' })
  @IsOptional()
  @IsString()
  completenessStatus?: string;

  @ApiPropertyOptional({ example: 'owned' })
  @IsOptional()
  @IsString()
  ownershipStatus?: string;

  @ApiPropertyOptional({ description: 'Source lot UUID' })
  @IsOptional()
  @IsUUID()
  sourceLotId?: string;

  @ApiPropertyOptional({ description: 'Acquisition cost allocated (decimal string)', example: '49.99' })
  @IsOptional()
  @IsString()
  acquisitionCostAllocated?: string;

  @ApiPropertyOptional({ default: 'PLN' })
  @IsOptional()
  @IsString()
  currency?: string;

  @ApiPropertyOptional({ description: 'Actor type creating the item', example: 'user' })
  @IsOptional()
  @IsString()
  createdByActorType?: string;

  @ApiPropertyOptional({ description: 'Actor ID creating the item' })
  @IsOptional()
  @IsString()
  createdByActorId?: string;
}

export class ChangeLifecycleStatusDto {
  @ApiProperty({ description: 'New lifecycle status code', example: 'processing' })
  @IsString()
  newStatusCode!: string;

  @ApiPropertyOptional({ description: 'Reason for transition' })
  @IsOptional()
  @IsString()
  reason?: string;

  @ApiPropertyOptional({ description: 'Actor type performing the change', example: 'user' })
  @IsOptional()
  @IsString()
  changedByActorType?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  changedByActorId?: string;
}

export class ChangeSaleStatusDto {
  @ApiProperty({ description: 'New sale status code', example: 'for_sale' })
  @IsString()
  newStatusCode!: string;

  @ApiPropertyOptional({ description: 'Reason for change' })
  @IsOptional()
  @IsString()
  reason?: string;

  @ApiPropertyOptional({ description: 'Actor type performing the change', example: 'user' })
  @IsOptional()
  @IsString()
  changedByActorType?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  changedByActorId?: string;
}
