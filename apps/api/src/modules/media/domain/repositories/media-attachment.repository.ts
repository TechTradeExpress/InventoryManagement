import { MediaAttachment } from '../entities/media.entities';

export interface FindAttachmentsOptions {
  ownerType?: string;
  ownerId?: string;
  role?: string;
  page?: number;
  limit?: number;
}

export interface IMediaAttachmentRepository {
  findById(id: string): Promise<MediaAttachment | null>;
  findByOwner(ownerType: string, ownerId: string): Promise<MediaAttachment[]>;
  findAll(options?: FindAttachmentsOptions): Promise<{ items: MediaAttachment[]; total: number }>;
  create(data: Omit<MediaAttachment, 'id' | 'attachedAt'>): Promise<MediaAttachment>;
  update(id: string, data: Partial<Omit<MediaAttachment, 'id' | 'attachedAt'>>): Promise<MediaAttachment>;
  delete(id: string): Promise<void>;
}

export const MEDIA_ATTACHMENT_REPOSITORY = Symbol('IMediaAttachmentRepository');
