import { Injectable, Inject } from '@nestjs/common';
import { IReservationRepository, RESERVATION_REPOSITORY } from '../../domain/repositories/reservation.repository';

export interface ReleaseReservationCommand {
  inventoryItemId: string;
  releasedByActorType?: string | null;
  releasedByActorId?: string | null;
}

/** TODO: implement — should update saleStatusCode back to 'for_sale' */
@Injectable()
export class ReleaseReservationUseCase {
  constructor(
    @Inject(RESERVATION_REPOSITORY)
    private readonly repository: IReservationRepository,
  ) {}

  async execute(_command: ReleaseReservationCommand): Promise<void> {
    throw new Error('Not implemented');
  }
}
