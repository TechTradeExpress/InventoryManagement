import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  ParseUUIDPipe,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';
import { InitiateUploadUseCase } from '../application/use-cases/initiate-upload.use-case';
import { ConfirmUploadUseCase } from '../application/use-cases/confirm-upload.use-case';
import { AttachMediaUseCase } from '../application/use-cases/attach-media.use-case';
import { GetEntityMediaUseCase } from '../application/use-cases/get-entity-media.use-case';
import { DeleteAttachmentUseCase } from '../application/use-cases/delete-attachment.use-case';
import { InitiateUploadDto, ConfirmUploadDto, AttachMediaDto, ListAttachmentsQueryDto } from './dto/media.dto';
import { wrapOne, wrapMany } from '../../../shared/dto/api-response.dto';

@ApiTags('media')
@ApiBearerAuth('JWT')
@Controller('media')
export class MediaController {
  constructor(
    private readonly initiateUpload: InitiateUploadUseCase,
    private readonly confirmUpload: ConfirmUploadUseCase,
    private readonly attachMedia: AttachMediaUseCase,
    private readonly getEntityMedia: GetEntityMediaUseCase,
    private readonly deleteAttachment: DeleteAttachmentUseCase,
  ) {}

  @Post('assets/upload-url')
  @ApiOperation({
    summary: 'Request a pre-signed upload URL',
    description:
      'Creates a PENDING MediaAsset and returns a pre-signed S3/MinIO URL for direct client upload. ' +
      'After upload completes, call POST /assets/:id/confirm.',
  })
  @ApiBody({ type: InitiateUploadDto })
  async getUploadUrlHandler(@Body() dto: InitiateUploadDto) {
    const result = await this.initiateUpload.execute(dto);
    return wrapOne(result);
  }

  @Post('assets/:id/confirm')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Confirm that upload is complete' })
  @ApiParam({ name: 'id', type: 'string', format: 'uuid' })
  @ApiBody({ type: ConfirmUploadDto })
  async confirmUploadHandler(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: ConfirmUploadDto,
  ) {
    const asset = await this.confirmUpload.execute({ mediaAssetId: id, ...dto });
    return wrapOne(asset);
  }

  @Get('assets/:id')
  @ApiOperation({ summary: 'Get media asset details' })
  @ApiParam({ name: 'id', type: 'string', format: 'uuid' })
  async getAsset(@Param('id', ParseUUIDPipe) _id: string) {
    // TODO: implement GetMediaAssetUseCase
    throw new Error('Not implemented');
  }

  @Delete('assets/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a media asset (soft delete)' })
  @ApiParam({ name: 'id', type: 'string', format: 'uuid' })
  async deleteAsset(@Param('id', ParseUUIDPipe) _id: string) {
    // TODO: implement DeleteMediaAssetUseCase
    throw new Error('Not implemented');
  }

  @Post('attachments')
  @ApiOperation({
    summary: 'Attach a media asset to an owner entity',
    description: 'Links an existing MediaAsset to any entity (inventory item, product variant, etc.) via ownerType + ownerId.',
  })
  @ApiBody({ type: AttachMediaDto })
  async createAttachmentHandler(@Body() dto: AttachMediaDto) {
    const attachment = await this.attachMedia.execute(dto);
    return wrapOne(attachment);
  }

  @Get('attachments')
  @ApiOperation({
    summary: 'List attachments for an owner entity',
    description: 'Filter by ownerType and ownerId (e.g. ?ownerType=inventory_item&ownerId=uuid).',
  })
  async listAttachmentsHandler(@Query() query: ListAttachmentsQueryDto) {
    const attachments = await this.getEntityMedia.execute({
      ownerType: query.ownerType,
      ownerId: query.ownerId,
    });
    return wrapMany(attachments, attachments.length, 1, attachments.length || 1);
  }

  @Delete('attachments/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Remove an attachment (does not delete the underlying asset)' })
  @ApiParam({ name: 'id', type: 'string', format: 'uuid' })
  async deleteAttachmentHandler(@Param('id', ParseUUIDPipe) id: string) {
    await this.deleteAttachment.execute({ attachmentId: id });
  }
}
