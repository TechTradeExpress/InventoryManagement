import { IsString, IsOptional, IsUUID, IsBoolean, IsNumber } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateInspectionRecordDto {
  @ApiProperty({ description: 'Inventory item UUID' })
  @IsUUID()
  inventoryItemId!: string;

  @ApiPropertyOptional({ description: 'Inspection grade', example: 'B+' })
  @IsOptional()
  @IsString()
  grade?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiPropertyOptional({ description: 'Structured result data (JSON)' })
  @IsOptional()
  result?: Record<string, unknown>;

  @ApiPropertyOptional({ description: 'Actor type performing inspection', example: 'user' })
  @IsOptional()
  @IsString()
  performedByActorType?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  performedByActorId?: string;
}

export class CreateTestRecordDto {
  @ApiProperty({ description: 'Inventory item UUID' })
  @IsUUID()
  inventoryItemId!: string;

  @ApiProperty({ description: 'Type of test performed', example: 'power_on' })
  @IsString()
  testType!: string;

  @ApiPropertyOptional({ description: 'Whether the test passed' })
  @IsOptional()
  @IsBoolean()
  passed?: boolean;

  @ApiPropertyOptional({ description: 'Structured test details (JSON)' })
  @IsOptional()
  details?: Record<string, unknown>;

  @ApiPropertyOptional({ description: 'Actor type performing test', example: 'user' })
  @IsOptional()
  @IsString()
  performedByActorType?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  performedByActorId?: string;
}

export class CreateIssueRecordDto {
  @ApiProperty({ description: 'Inventory item UUID' })
  @IsUUID()
  inventoryItemId!: string;

  @ApiProperty({ description: 'Issue severity', enum: ['low', 'medium', 'high', 'critical'] })
  @IsString()
  severity!: string;

  @ApiProperty({ description: 'Issue description' })
  @IsString()
  description!: string;

  @ApiPropertyOptional({ description: 'Actor type reporting issue', example: 'user' })
  @IsOptional()
  @IsString()
  createdByActorType?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  createdByActorId?: string;
}

export class CreateServiceActionDto {
  @ApiProperty({ description: 'Inventory item UUID' })
  @IsUUID()
  inventoryItemId!: string;

  @ApiProperty({ description: 'Action type', example: 'repair' })
  @IsString()
  actionType!: string;

  @ApiProperty({ description: 'Action description' })
  @IsString()
  description!: string;

  @ApiPropertyOptional({ description: 'Outcome of the service action' })
  @IsOptional()
  @IsString()
  outcome?: string;

  @ApiPropertyOptional({ description: 'Cost as decimal string', example: '29.99' })
  @IsOptional()
  @IsString()
  cost?: string;

  @ApiPropertyOptional({ default: 'PLN' })
  @IsOptional()
  @IsString()
  currency?: string;

  @ApiPropertyOptional({ description: 'Actor type performing action', example: 'user' })
  @IsOptional()
  @IsString()
  performedByActorType?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  performedByActorId?: string;
}

export class CreateDisassemblyRecordDto {
  @ApiProperty({ description: 'Inventory item UUID being disassembled' })
  @IsUUID()
  inventoryItemId!: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiPropertyOptional({ description: 'Actor type performing disassembly', example: 'user' })
  @IsOptional()
  @IsString()
  performedByActorType?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  performedByActorId?: string;
}
