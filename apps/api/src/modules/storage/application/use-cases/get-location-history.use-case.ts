import { Injectable, Inject } from '@nestjs/common';
import { ILocationAssignmentRepository, LOCATION_ASSIGNMENT_REPOSITORY } from '../../domain/repositories/location-assignment.repository';
import { LocationAssignment } from '../../domain/entities/location-assignment.entity';

export interface GetLocationHistoryQuery {
  inventoryItemId: string;
}

/** TODO: implement */
@Injectable()
export class GetLocationHistoryUseCase {
  constructor(
    @Inject(LOCATION_ASSIGNMENT_REPOSITORY)
    private readonly repository: ILocationAssignmentRepository,
  ) {}

  async execute(_query: GetLocationHistoryQuery): Promise<LocationAssignment[]> {
    throw new Error('Not implemented');
  }
}
