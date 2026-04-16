import { Injectable, Inject } from '@nestjs/common';
import { IMediaAttachmentRepository, MEDIA_ATTACHMENT_REPOSITORY } from '../../domain/repositories/media-attachment.repository';
import { MediaAttachment } from '../../domain/entities/media.entities';

export interface AttachMediaCommand {
  mediaAssetId: string;
  ownerType: string; // "inventory_item" | "product_variant" | "product_family"
  ownerId: string;
  role?: string;
  caption?: string | null;
  sortOrder?: number;
  isPrimary?: boolean;
  visibility?: 'public' | 'private';
  attachedByActorType?: string | null;
  attachedByActorId?: string | null;
}

/** TODO: implement */
@Injectable()
export class AttachMediaUseCase {
  constructor(
    @Inject(MEDIA_ATTACHMENT_REPOSITORY)
    private readonly repository: IMediaAttachmentRepository,
  ) {}

  async execute(_command: AttachMediaCommand): Promise<MediaAttachment> {
    throw new Error('Not implemented');
  }
}
