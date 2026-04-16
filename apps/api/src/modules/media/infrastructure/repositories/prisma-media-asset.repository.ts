import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../shared/database/prisma.service';
import { IMediaAssetRepository, FindMediaAssetsOptions } from '../../domain/repositories/media-asset.repository';
import { MediaAsset } from '../../domain/entities/media.entities';

@Injectable()
export class PrismaMediaAssetRepository implements IMediaAssetRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(_id: string): Promise<MediaAsset | null> {
    throw new Error('Not implemented');
  }

  async findByStorageKey(_storageKey: string): Promise<MediaAsset | null> {
    throw new Error('Not implemented');
  }

  async findAll(_options?: FindMediaAssetsOptions): Promise<{ items: MediaAsset[]; total: number }> {
    throw new Error('Not implemented');
  }

  async create(_data: Omit<MediaAsset, 'id' | 'createdAt' | 'updatedAt'>): Promise<MediaAsset> {
    throw new Error('Not implemented');
  }

  async update(_id: string, _data: Partial<Omit<MediaAsset, 'id' | 'createdAt' | 'updatedAt'>>): Promise<MediaAsset> {
    throw new Error('Not implemented');
  }
}
