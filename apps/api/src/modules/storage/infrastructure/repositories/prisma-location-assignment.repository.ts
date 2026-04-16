import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../shared/database/prisma.service';
import { ILocationAssignmentRepository } from '../../domain/repositories/location-assignment.repository';
import { LocationAssignment } from '../../domain/entities/location-assignment.entity';

@Injectable()
export class PrismaLocationAssignmentRepository implements ILocationAssignmentRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(_id: string): Promise<LocationAssignment | null> {
    throw new Error('Not implemented');
  }

  async findCurrentByItemId(_inventoryItemId: string): Promise<LocationAssignment | null> {
    throw new Error('Not implemented');
  }

  async findHistoryByItemId(_inventoryItemId: string): Promise<LocationAssignment[]> {
    throw new Error('Not implemented');
  }

  async findCurrentByLocationId(_locationId: string): Promise<LocationAssignment[]> {
    throw new Error('Not implemented');
  }

  async create(_data: Omit<LocationAssignment, 'id' | 'createdAt'>): Promise<LocationAssignment> {
    throw new Error('Not implemented');
  }

  async update(_id: string, _data: Partial<Omit<LocationAssignment, 'id' | 'createdAt'>>): Promise<LocationAssignment> {
    throw new Error('Not implemented');
  }
}
