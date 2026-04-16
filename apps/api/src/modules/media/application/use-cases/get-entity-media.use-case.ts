import { Injectable, Inject } from '@nestjs/common';
import { IMediaAttachmentRepository, MEDIA_ATTACHMENT_REPOSITORY } from '../../domain/repositories/media-attachment.repository';
import { MediaAttachment } from '../../domain/entities/media.entities';

export interface GetEntityMediaQuery {
  ownerType: string;
  ownerId: string;
}

/** TODO: implement */
@Injectable()
export class GetEntityMediaUseCase {
  constructor(
    @Inject(MEDIA_ATTACHMENT_REPOSITORY)
    private readonly repository: IMediaAttachmentRepository,
  ) {}

  async execute(_query: GetEntityMediaQuery): Promise<MediaAttachment[]> {
    throw new Error('Not implemented');
  }
}
