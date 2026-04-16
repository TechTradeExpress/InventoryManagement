import { Reservation } from '../entities/reservation.entity';

export interface IReservationRepository {
  findById(id: string): Promise<Reservation | null>;
  findActiveByItemId(inventoryItemId: string): Promise<Reservation | null>;
  create(data: Omit<Reservation, 'id' | 'createdAt' | 'updatedAt'>): Promise<Reservation>;
  update(id: string, data: Partial<Omit<Reservation, 'id' | 'createdAt' | 'updatedAt'>>): Promise<Reservation>;
}

export const RESERVATION_REPOSITORY = Symbol('IReservationRepository');
