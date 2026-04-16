import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../shared/database/prisma.service';
import { ILocationRepository, FindLocationsOptions } from '../../domain/repositories/location.repository';
import { Location } from '../../domain/entities/storage-location.entity';

@Injectable()
export class PrismaLocationRepository implements ILocationRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(_id: string): Promise<Location | null> {
    throw new Error('Not implemented');
  }

  async findByCode(_code: string): Promise<Location | null> {
    throw new Error('Not implemented');
  }

  async findAll(_options?: FindLocationsOptions): Promise<{ items: Location[]; total: number }> {
    throw new Error('Not implemented');
  }

  async create(_data: Omit<Location, 'id' | 'createdAt' | 'updatedAt'>): Promise<Location> {
    throw new Error('Not implemented');
  }

  async update(_id: string, _data: Partial<Omit<Location, 'id' | 'createdAt' | 'updatedAt'>>): Promise<Location> {
    throw new Error('Not implemented');
  }

  async delete(_id: string): Promise<void> {
    throw new Error('Not implemented');
  }
}
