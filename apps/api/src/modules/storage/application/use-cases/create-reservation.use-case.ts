import { Injectable, Inject } from '@nestjs/common';
import { IReservationRepository, RESERVATION_REPOSITORY } from '../../domain/repositories/reservation.repository';
import { Reservation } from '../../domain/entities/reservation.entity';

export interface CreateReservationCommand {
  inventoryItemId: string;
  reservedForContact?: string | null;
  expiresAt?: Date | null;
  notes?: string | null;
  reservedByActorType?: string | null;
  reservedByActorId?: string | null;
}

/** TODO: implement — should also update saleStatusCode to 'reserved' */
@Injectable()
export class CreateReservationUseCase {
  constructor(
    @Inject(RESERVATION_REPOSITORY)
    private readonly repository: IReservationRepository,
  ) {}

  async execute(_command: CreateReservationCommand): Promise<Reservation> {
    throw new Error('Not implemented');
  }
}
