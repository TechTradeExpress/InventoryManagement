import { IsString, IsOptional, IsBoolean, IsEnum, IsUUID } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum AttributeValueType {
  STRING = 'string',
  INTEGER = 'integer',
  DECIMAL = 'decimal',
  BOOLEAN = 'boolean',
  JSON = 'json',
  SELECT = 'select',
}

export class CreateAttributeDefinitionDto {
  @ApiProperty({ description: 'Category UUID that owns this attribute definition' })
  @IsUUID()
  categoryId!: string;

  @ApiProperty({ description: 'Unique code for this attribute', example: 'ram_gb' })
  @IsString()
  code!: string;

  @ApiProperty({ description: 'Display name', example: 'RAM (GB)' })
  @IsString()
  name!: string;

  @ApiProperty({ enum: AttributeValueType, description: 'Value type' })
  @IsEnum(AttributeValueType)
  valueType!: AttributeValueType;

  @ApiPropertyOptional({ description: 'Unit for numeric values', example: 'GB' })
  @IsOptional()
  @IsString()
  unit?: string;

  @ApiPropertyOptional({ description: 'Whether this attribute can be used as a filter', default: false })
  @IsOptional()
  @IsBoolean()
  isFilterable?: boolean;

  @ApiPropertyOptional({ description: 'Whether this attribute is required', default: false })
  @IsOptional()
  @IsBoolean()
  isRequired?: boolean;
}

export class UpdateAttributeDefinitionDto {
  @ApiPropertyOptional({ description: 'Display name' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ description: 'Unit for numeric values' })
  @IsOptional()
  @IsString()
  unit?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  isFilterable?: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  isRequired?: boolean;
}
