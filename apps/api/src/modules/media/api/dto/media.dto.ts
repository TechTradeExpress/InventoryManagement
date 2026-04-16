import { IsString, IsOptional, IsUUID, IsBoolean, IsInt, Min, IsNumber } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class InitiateUploadDto {
  @ApiProperty({ description: 'Original filename', example: 'photo.jpg' })
  @IsString()
  originalFilename!: string;

  @ApiProperty({ description: 'MIME type', example: 'image/jpeg' })
  @IsString()
  mimeType!: string;

  @ApiProperty({ description: 'File size in bytes' })
  @IsNumber()
  sizeBytes!: number;
}

export class ConfirmUploadDto {
  @ApiPropertyOptional({ description: 'Image width in pixels' })
  @IsOptional()
  @IsInt()
  @Min(1)
  width?: number;

  @ApiPropertyOptional({ description: 'Image height in pixels' })
  @IsOptional()
  @IsInt()
  @Min(1)
  height?: number;
}

export class AttachMediaDto {
  @ApiProperty({ description: 'Media asset UUID to attach' })
  @IsUUID()
  mediaAssetId!: string;

  @ApiProperty({ description: 'Owner entity type', example: 'inventory_item' })
  @IsString()
  ownerType!: string;

  @ApiProperty({ description: 'Owner entity UUID' })
  @IsUUID()
  ownerId!: string;

  @ApiPropertyOptional({ description: 'Media role', example: 'primary_photo' })
  @IsOptional()
  @IsString()
  role?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  caption?: string;

  @ApiPropertyOptional({ description: 'Sort order', default: 0 })
  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number;

  @ApiPropertyOptional({ description: 'Whether this is the primary attachment', default: false })
  @IsOptional()
  @IsBoolean()
  isPrimary?: boolean;

  @ApiPropertyOptional({ description: 'Visibility: public or private', default: 'private' })
  @IsOptional()
  @IsString()
  visibility?: string;

  @ApiPropertyOptional({ description: 'Actor type attaching the media', example: 'user' })
  @IsOptional()
  @IsString()
  attachedByActorType?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  attachedByActorId?: string;
}

export class ListAttachmentsQueryDto {
  @ApiProperty({ description: 'Owner entity type', example: 'inventory_item' })
  @IsString()
  ownerType!: string;

  @ApiProperty({ description: 'Owner entity UUID' })
  @IsUUID()
  ownerId!: string;
}
