import { IsString, IsOptional, IsUUID, IsDateString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class RelocateItemDto {
  @ApiProperty({ description: 'Target location UUID' })
  @IsUUID()
  locationId!: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiPropertyOptional({ description: 'Actor type performing relocation', example: 'user' })
  @IsOptional()
  @IsString()
  assignedByActorType?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  assignedByActorId?: string;
}

export class ChangeLifecycleStatusDto {
  @ApiProperty({ description: 'New lifecycle status code', example: 'processing' })
  @IsString()
  newStatusCode!: string;

  @ApiPropertyOptional()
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

  @ApiPropertyOptional()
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

export class CreateReservationDto {
  @ApiPropertyOptional({ description: 'Contact name or identifier for whom item is reserved' })
  @IsOptional()
  @IsString()
  reservedForContact?: string;

  @ApiPropertyOptional({ description: 'Reservation expiry date', example: '2026-05-01T00:00:00Z' })
  @IsOptional()
  @IsDateString()
  expiresAt?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiPropertyOptional({ description: 'Actor type creating the reservation', example: 'user' })
  @IsOptional()
  @IsString()
  reservedByActorType?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  reservedByActorId?: string;
}
