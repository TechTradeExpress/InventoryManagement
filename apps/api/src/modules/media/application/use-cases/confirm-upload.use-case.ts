import { Injectable, Inject } from '@nestjs/common';
import { IMediaAssetRepository, MEDIA_ASSET_REPOSITORY } from '../../domain/repositories/media-asset.repository';
import { MediaAsset } from '../../domain/entities/media.entities';

export interface ConfirmUploadCommand {
  mediaAssetId: string;
  width?: number | null;
  height?: number | null;
}

/**
 * Mark a MediaAsset as READY after the client confirms the upload completed.
 * TODO: implement — optionally verify the file exists in storage
 */
@Injectable()
export class ConfirmUploadUseCase {
  constructor(
    @Inject(MEDIA_ASSET_REPOSITORY)
    private readonly repository: IMediaAssetRepository,
  ) {}

  async execute(_command: ConfirmUploadCommand): Promise<MediaAsset> {
    throw new Error('Not implemented');
  }
}
