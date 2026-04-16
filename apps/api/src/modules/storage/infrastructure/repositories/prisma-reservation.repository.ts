import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../shared/database/prisma.service';
import { IReservationRepository } from '../../domain/repositories/reservation.repository';
import { Reservation } from '../../domain/entities/reservation.entity';

@Injectable()
export class PrismaReservationRepository implements IReservationRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(_id: string): Promise<Reservation | null> {
    throw new Error('Not implemented');
  }

  async findActiveByItemId(_inventoryItemId: string): Promise<Reservation | null> {
    throw new Error('Not implemented');
  }

  async create(_data: Omit<Reservation, 'id' | 'createdAt' | 'updatedAt'>): Promise<Reservation> {
    throw new Error('Not implemented');
  }

  async update(_id: string, _data: Partial<Omit<Reservation, 'id' | 'createdAt' | 'updatedAt'>>): Promise<Reservation> {
    throw new Error('Not implemented');
  }
}
