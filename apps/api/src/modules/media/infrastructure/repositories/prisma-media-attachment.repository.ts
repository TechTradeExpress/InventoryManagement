import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../shared/database/prisma.service';
import { IMediaAttachmentRepository, FindAttachmentsOptions } from '../../domain/repositories/media-attachment.repository';
import { MediaAttachment } from '../../domain/entities/media.entities';

@Injectable()
export class PrismaMediaAttachmentRepository implements IMediaAttachmentRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(_id: string): Promise<MediaAttachment | null> {
    throw new Error('Not implemented');
  }

  async findByOwner(_ownerType: string, _ownerId: string): Promise<MediaAttachment[]> {
    throw new Error('Not implemented');
  }

  async findAll(_options?: FindAttachmentsOptions): Promise<{ items: MediaAttachment[]; total: number }> {
    throw new Error('Not implemented');
  }

  async create(_data: Omit<MediaAttachment, 'id' | 'attachedAt'>): Promise<MediaAttachment> {
    throw new Error('Not implemented');
  }

  async update(_id: string, _data: Partial<Omit<MediaAttachment, 'id' | 'attachedAt'>>): Promise<MediaAttachment> {
    throw new Error('Not implemented');
  }

  async delete(_id: string): Promise<void> {
    throw new Error('Not implemented');
  }
}
