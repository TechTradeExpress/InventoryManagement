import { Module } from '@nestjs/common';
import { MediaController } from './api/media.controller';
import { InitiateUploadUseCase } from './application/use-cases/initiate-upload.use-case';
import { ConfirmUploadUseCase } from './application/use-cases/confirm-upload.use-case';
import { AttachMediaUseCase } from './application/use-cases/attach-media.use-case';
import { GetEntityMediaUseCase } from './application/use-cases/get-entity-media.use-case';
import { DeleteAttachmentUseCase } from './application/use-cases/delete-attachment.use-case';
import { PrismaMediaAssetRepository } from './infrastructure/repositories/prisma-media-asset.repository';
import { PrismaMediaAttachmentRepository } from './infrastructure/repositories/prisma-media-attachment.repository';
import { MEDIA_ASSET_REPOSITORY } from './domain/repositories/media-asset.repository';
import { MEDIA_ATTACHMENT_REPOSITORY } from './domain/repositories/media-attachment.repository';

/**
 * MediaModule
 *
 * Owns: MediaAsset, MediaAttachment
 *
 * Intentionally independent of other domain modules.
 * Attachments reference entities polymorphically via (ownerType + ownerId).
 *
 * Upload flow:
 *   1. Client requests pre-signed URL → API creates PENDING MediaAsset
 *   2. Client uploads directly to object storage (MinIO / S3)
 *   3. Client confirms upload → API marks asset as READY
 *   4. Client creates a MediaAttachment linking asset to owner entity
 */
@Module({
  controllers: [MediaController],
  providers: [
    // Use cases
    InitiateUploadUseCase,
    ConfirmUploadUseCase,
    AttachMediaUseCase,
    GetEntityMediaUseCase,
    DeleteAttachmentUseCase,

    // Repository bindings
    { provide: MEDIA_ASSET_REPOSITORY, useClass: PrismaMediaAssetRepository },
    { provide: MEDIA_ATTACHMENT_REPOSITORY, useClass: PrismaMediaAttachmentRepository },
  ],
  exports: [],
})
export class MediaModule {}
