import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseUUIDPipe,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiParam, ApiBody } from '@nestjs/swagger';
import { CreateInspectionRecordUseCase } from '../application/use-cases/create-inspection-record.use-case';
import { CreateTestRecordUseCase } from '../application/use-cases/create-test-record.use-case';
import { CreateIssueRecordUseCase } from '../application/use-cases/create-issue-record.use-case';
import { CreateServiceActionUseCase } from '../application/use-cases/create-service-action.use-case';
import { CreateDisassemblyRecordUseCase } from '../application/use-cases/create-disassembly-record.use-case';
import { GetItemProcessingHistoryUseCase } from '../application/use-cases/get-item-processing-history.use-case';
import {
  CreateInspectionRecordDto,
  CreateTestRecordDto,
  CreateIssueRecordDto,
  CreateServiceActionDto,
  CreateDisassemblyRecordDto,
} from './dto/processing.dto';
import { wrapOne } from '../../../shared/dto/api-response.dto';

@ApiTags('processing')
@ApiBearerAuth('JWT')
@Controller('processing')
export class ProcessingController {
  constructor(
    private readonly createInspection: CreateInspectionRecordUseCase,
    private readonly createTest: CreateTestRecordUseCase,
    private readonly createIssue: CreateIssueRecordUseCase,
    private readonly createServiceAction: CreateServiceActionUseCase,
    private readonly createDisassembly: CreateDisassemblyRecordUseCase,
    private readonly getHistory: GetItemProcessingHistoryUseCase,
  ) {}

  @Post('inspections')
  @ApiOperation({ summary: 'Create an inspection record for an inventory item' })
  @ApiBody({ type: CreateInspectionRecordDto })
  async createInspectionHandler(@Body() dto: CreateInspectionRecordDto) {
    const record = await this.createInspection.execute(dto);
    return wrapOne(record);
  }

  @Post('tests')
  @ApiOperation({ summary: 'Create a test record for an inventory item' })
  @ApiBody({ type: CreateTestRecordDto })
  async createTestHandler(@Body() dto: CreateTestRecordDto) {
    const record = await this.createTest.execute(dto);
    return wrapOne(record);
  }

  @Post('issues')
  @ApiOperation({ summary: 'Create an issue record for an inventory item' })
  @ApiBody({ type: CreateIssueRecordDto })
  async createIssueHandler(@Body() dto: CreateIssueRecordDto) {
    const record = await this.createIssue.execute(dto);
    return wrapOne(record);
  }

  @Post('issues/:id/status')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update issue status (open → in_progress → resolved)' })
  @ApiParam({ name: 'id', type: 'string', format: 'uuid' })
  async updateIssueStatusHandler(
    @Param('id', ParseUUIDPipe) _id: string,
    @Body() _dto: unknown,
  ) {
    // TODO: implement UpdateIssueStatusUseCase
    throw new Error('Not implemented');
  }

  @Post('service-actions')
  @ApiOperation({ summary: 'Create a service action record for an inventory item' })
  @ApiBody({ type: CreateServiceActionDto })
  async createServiceActionHandler(@Body() dto: CreateServiceActionDto) {
    const record = await this.createServiceAction.execute(dto);
    return wrapOne(record);
  }

  @Post('disassemblies')
  @ApiOperation({ summary: 'Create a disassembly record for an inventory item' })
  @ApiBody({ type: CreateDisassemblyRecordDto })
  async createDisassemblyHandler(@Body() dto: CreateDisassemblyRecordDto) {
    const record = await this.createDisassembly.execute(dto);
    return wrapOne(record);
  }

  @Get('items/:itemId/history')
  @ApiOperation({ summary: 'List all processing records for an inventory item' })
  @ApiParam({ name: 'itemId', type: 'string', format: 'uuid' })
  async getItemHistoryHandler(@Param('itemId', ParseUUIDPipe) itemId: string) {
    const history = await this.getHistory.execute({ inventoryItemId: itemId });
    return wrapOne(history);
  }
}
