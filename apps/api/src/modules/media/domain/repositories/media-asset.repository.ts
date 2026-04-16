import { MediaAsset, MediaAssetStatus } from '../entities/media.entities';

export interface FindMediaAssetsOptions {
  status?: MediaAssetStatus;
  page?: number;
  limit?: number;
}

export interface IMediaAssetRepository {
  findById(id: string): Promise<MediaAsset | null>;
  findByStorageKey(storageKey: string): Promise<MediaAsset | null>;
  findAll(options?: FindMediaAssetsOptions): Promise<{ items: MediaAsset[]; total: number }>;
  create(data: Omit<MediaAsset, 'id' | 'createdAt' | 'updatedAt'>): Promise<MediaAsset>;
  update(id: string, data: Partial<Omit<MediaAsset, 'id' | 'createdAt' | 'updatedAt'>>): Promise<MediaAsset>;
}

export const MEDIA_ASSET_REPOSITORY = Symbol('IMediaAssetRepository');
