import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiParam, ApiBody } from '@nestjs/swagger';
import { RelocateItemUseCase } from '../application/use-cases/relocate-item.use-case';
import { ChangeLifecycleStatusUseCase } from '../application/use-cases/change-lifecycle-status.use-case';
import { ChangeSaleStatusUseCase } from '../application/use-cases/change-sale-status.use-case';
import { CreateReservationUseCase } from '../application/use-cases/create-reservation.use-case';
import { ReleaseReservationUseCase } from '../application/use-cases/release-reservation.use-case';
import { GetLocationHistoryUseCase } from '../application/use-cases/get-location-history.use-case';
import {
  RelocateItemDto,
  ChangeLifecycleStatusDto,
  ChangeSaleStatusDto,
  CreateReservationDto,
} from './dto/storage.dto';
import { wrapOne, wrapMany } from '../../../shared/dto/api-response.dto';

@ApiTags('storage')
@ApiBearerAuth('JWT')
@Controller('storage')
export class StorageController {
  constructor(
    private readonly relocateItem: RelocateItemUseCase,
    private readonly changeLifecycle: ChangeLifecycleStatusUseCase,
    private readonly changeSale: ChangeSaleStatusUseCase,
    private readonly createReservation: CreateReservationUseCase,
    private readonly releaseReservation: ReleaseReservationUseCase,
    private readonly getLocationHistory: GetLocationHistoryUseCase,
  ) {}

  @Post('items/:itemId/relocate')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Move an inventory item to a different location' })
  @ApiParam({ name: 'itemId', type: 'string', format: 'uuid' })
  @ApiBody({ type: RelocateItemDto })
  async relocateItemHandler(
    @Param('itemId', ParseUUIDPipe) itemId: string,
    @Body() dto: RelocateItemDto,
  ) {
    const assignment = await this.relocateItem.execute({ inventoryItemId: itemId, ...dto });
    return wrapOne(assignment);
  }

  @Post('items/:itemId/lifecycle-status')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Change lifecycle status of an inventory item',
    description: 'Records a StatusChangeEvent and updates InventoryItem.lifecycleStatusCode.',
  })
  @ApiParam({ name: 'itemId', type: 'string', format: 'uuid' })
  @ApiBody({ type: ChangeLifecycleStatusDto })
  async changeLifecycleStatusHandler(
    @Param('itemId', ParseUUIDPipe) itemId: string,
    @Body() dto: ChangeLifecycleStatusDto,
  ) {
    const event = await this.changeLifecycle.execute({ inventoryItemId: itemId, ...dto });
    return wrapOne(event);
  }

  @Post('items/:itemId/sale-status')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Change sale status of an inventory item',
    description: 'Records a StatusChangeEvent and updates InventoryItem.saleStatusCode.',
  })
  @ApiParam({ name: 'itemId', type: 'string', format: 'uuid' })
  @ApiBody({ type: ChangeSaleStatusDto })
  async changeSaleStatusHandler(
    @Param('itemId', ParseUUIDPipe) itemId: string,
    @Body() dto: ChangeSaleStatusDto,
  ) {
    const event = await this.changeSale.execute({ inventoryItemId: itemId, ...dto });
    return wrapOne(event);
  }

  @Post('items/:itemId/reserve')
  @ApiOperation({
    summary: 'Reserve an inventory item',
    description: 'Creates a Reservation record and sets saleStatusCode to reserved.',
  })
  @ApiParam({ name: 'itemId', type: 'string', format: 'uuid' })
  @ApiBody({ type: CreateReservationDto })
  async createReservationHandler(
    @Param('itemId', ParseUUIDPipe) itemId: string,
    @Body() dto: CreateReservationDto,
  ) {
    const reservation = await this.createReservation.execute({
      inventoryItemId: itemId,
      ...dto,
      expiresAt: dto.expiresAt ? new Date(dto.expiresAt) : undefined,
    });
    return wrapOne(reservation);
  }

  @Post('items/:itemId/release')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Release a reservation',
    description: 'Marks the Reservation as inactive and sets saleStatusCode back to for_sale.',
  })
  @ApiParam({ name: 'itemId', type: 'string', format: 'uuid' })
  async releaseReservationHandler(@Param('itemId', ParseUUIDPipe) itemId: string) {
    await this.releaseReservation.execute({ inventoryItemId: itemId });
    return { data: null };
  }

  @Get('items/:itemId/location-history')
  @ApiOperation({ summary: 'Get location assignment history for an inventory item' })
  @ApiParam({ name: 'itemId', type: 'string', format: 'uuid' })
  async getLocationHistoryHandler(@Param('itemId', ParseUUIDPipe) itemId: string) {
    const assignments = await this.getLocationHistory.execute({ inventoryItemId: itemId });
    return wrapMany(assignments, assignments.length, 1, assignments.length || 1);
  }

  @Get('status-definitions/lifecycle')
  @ApiOperation({ summary: 'List all lifecycle status definitions' })
  async listLifecycleStatusDefinitions() {
    // TODO: implement ListLifecycleStatusDefinitionsUseCase
    throw new Error('Not implemented');
  }

  @Get('status-definitions/sale')
  @ApiOperation({ summary: 'List all sale status definitions' })
  async listSaleStatusDefinitions() {
    // TODO: implement ListSaleStatusDefinitionsUseCase
    throw new Error('Not implemented');
  }
}
