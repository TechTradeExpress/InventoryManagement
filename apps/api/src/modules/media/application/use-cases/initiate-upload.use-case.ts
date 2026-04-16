import { Injectable, Inject } from '@nestjs/common';
import { IMediaAssetRepository, MEDIA_ASSET_REPOSITORY } from '../../domain/repositories/media-asset.repository';

export interface InitiateUploadCommand {
  originalFilename: string;
  mimeType: string;
  sizeBytes: number;
}

export interface UploadInitiation {
  mediaAssetId: string;
  presignedUrl: string;
  expiresAt: Date;
}

/**
 * Creates a PENDING MediaAsset and returns a pre-signed upload URL.
 * The client uploads directly to object storage (MinIO/S3), then calls ConfirmUpload.
 * Bucket visibility is private by default — pre-signed URLs provide temporary access.
 * TODO: implement — requires MinIO/S3 SDK integration
 */
@Injectable()
export class InitiateUploadUseCase {
  constructor(
    @Inject(MEDIA_ASSET_REPOSITORY)
    private readonly repository: IMediaAssetRepository,
  ) {}

  async execute(_command: InitiateUploadCommand): Promise<UploadInitiation> {
    throw new Error('Not implemented');
  }
}
