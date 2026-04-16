import { Injectable, Inject } from '@nestjs/common';
import { IMediaAttachmentRepository, MEDIA_ATTACHMENT_REPOSITORY } from '../../domain/repositories/media-attachment.repository';

export interface DeleteAttachmentCommand {
  attachmentId: string;
  deletedByActorType?: string | null;
  deletedByActorId?: string | null;
}

/** TODO: implement */
@Injectable()
export class DeleteAttachmentUseCase {
  constructor(
    @Inject(MEDIA_ATTACHMENT_REPOSITORY)
    private readonly repository: IMediaAttachmentRepository,
  ) {}

  async execute(_command: DeleteAttachmentCommand): Promise<void> {
    throw new Error('Not implemented');
  }
}
