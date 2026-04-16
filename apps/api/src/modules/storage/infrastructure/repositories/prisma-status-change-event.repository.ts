import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../shared/database/prisma.service';
import { IStatusChangeEventRepository } from '../../domain/repositories/status-change-event.repository';
import { StatusChangeEvent, StatusTrack } from '../../domain/entities/status-change-event.entity';

@Injectable()
export class PrismaStatusChangeEventRepository implements IStatusChangeEventRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByItemId(_inventoryItemId: string, _track?: StatusTrack): Promise<StatusChangeEvent[]> {
    throw new Error('Not implemented');
  }

  async create(_data: Omit<StatusChangeEvent, 'id' | 'createdAt'>): Promise<StatusChangeEvent> {
    throw new Error('Not implemented');
  }
}
