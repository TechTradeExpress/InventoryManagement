import { Controller, Get, Post, Patch, Body, Param, ParseUUIDPipe, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { CreateInventoryItemUseCase } from '../application/use-cases/create-inventory-item.use-case';
import { GetItemTimelineUseCase } from '../application/use-cases/get-item-timeline.use-case';
import { GetCatalogEffectiveAttributesUseCase } from '../../catalog/application/use-cases/get-effective-attributes.use-case';
import { CreateInventoryItemDto } from './dto/inventory-item.dto';
import { PaginationDto } from '../../../shared/dto/pagination.dto';
import { wrapOne, wrapMany } from '../../../shared/dto/api-response.dto';

@ApiTags('inventory')
@ApiBearerAuth('JWT')
@Controller('inventory')
export class InventoryController {
  constructor(
    private readonly createItem: CreateInventoryItemUseCase,
    private readonly getItemTimeline: GetItemTimelineUseCase,
    private readonly getEffectiveAttributes: GetCatalogEffectiveAttributesUseCase,
  ) {}

  @Get('items')
  @ApiOperation({ summary: 'List inventory items' })
  async listItems(@Query() _query: PaginationDto) {
    // TODO: implement ListInventoryItemsUseCase
    throw new Error('Not implemented');
  }

  @Post('items')
  @ApiOperation({ summary: 'Receive a new inventory item' })
  @ApiResponse({ status: 201, description: 'Item created with lifecycleStatusCode=received' })
  async createItemHandler(@Body() dto: CreateInventoryItemDto) {
    const item = await this.createItem.execute(dto);
    return wrapOne(item);
  }

  @Get('items/:id')
  @ApiOperation({ summary: 'Get an inventory item by ID' })
  @ApiParam({ name: 'id', type: 'string', format: 'uuid' })
  async getItemHandler(@Param('id', ParseUUIDPipe) _id: string) {
    // TODO: implement GetInventoryItemUseCase
    throw new Error('Not implemented');
  }

  @Get('items/:id/timeline')
  @ApiOperation({ summary: 'Get status change timeline for an item' })
  @ApiParam({ name: 'id', type: 'string', format: 'uuid' })
  async getItemTimelineHandler(@Param('id', ParseUUIDPipe) id: string) {
    const events = await this.getItemTimeline.execute({ inventoryItemId: id });
    return wrapMany(events, events.length, 1, events.length || 1);
  }

  @Get('items/:id/attributes')
  @ApiOperation({
    summary: 'Get effective attributes for an item',
    description:
      'Returns typed catalog attributes merged from product family and variant. Observed values are not wired yet.',
  })
  @ApiParam({ name: 'id', type: 'string', format: 'uuid' })
  async getItemAttributesHandler(@Param('id', ParseUUIDPipe) _id: string) {
    // TODO: resolve productFamilyId/productVariantId from item, then call use case
    const result = await this.getEffectiveAttributes.execute({});
    return wrapOne(result);
  }

  @Patch('items/:id')
  @ApiOperation({ summary: 'Update item details' })
  @ApiParam({ name: 'id', type: 'string', format: 'uuid' })
  async updateItemHandler(
    @Param('id', ParseUUIDPipe) _id: string,
    @Body() _dto: unknown,
  ) {
    // TODO: implement UpdateInventoryItemUseCase
    throw new Error('Not implemented');
  }
}
