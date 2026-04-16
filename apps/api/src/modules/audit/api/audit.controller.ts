import { Controller, Get, Query, Param, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { PaginationDto } from '../../../shared/dto/pagination.dto';

@ApiTags('audit')
@ApiBearerAuth('JWT')
@Controller('audit')
export class AuditController {
  @Get('events')
  @ApiOperation({ summary: 'List audit events' })
  @ApiQuery({ name: 'entityType', required: false })
  @ApiQuery({ name: 'entityId', required: false })
  @ApiQuery({ name: 'userId', required: false })
  @ApiQuery({ name: 'action', required: false })
  async listEvents(@Query() _query: PaginationDto & Record<string, string>) {
    // TODO: implement ListAuditEventsUseCase
    throw new Error('Not implemented');
  }

  @Get('events/:id')
  @ApiOperation({ summary: 'Get a single audit event' })
  async getEvent(@Param('id', ParseUUIDPipe) _id: string) {
    // TODO: implement GetAuditEventUseCase
    throw new Error('Not implemented');
  }

  @Get('entity/:type/:id')
  @ApiOperation({ summary: 'Get audit history for a specific entity' })
  async getEntityHistory(
    @Param('type') _type: string,
    @Param('id', ParseUUIDPipe) _id: string,
    @Query() _query: PaginationDto,
  ) {
    // TODO: implement GetEntityAuditHistoryUseCase
    throw new Error('Not implemented');
  }
}
