import { Injectable, Inject } from '@nestjs/common';
import { ILocationAssignmentRepository, LOCATION_ASSIGNMENT_REPOSITORY } from '../../domain/repositories/location-assignment.repository';
import { LocationAssignment } from '../../domain/entities/location-assignment.entity';

export interface RelocateItemCommand {
  inventoryItemId: string;
  locationId: string;
  notes?: string | null;
  assignedByActorType?: string | null;
  assignedByActorId?: string | null;
}

/**
 * Move an item to a new location.
 * Closes the current LocationAssignment and creates a new one.
 * Also updates InventoryItem.currentLocationId.
 * TODO: implement
 */
@Injectable()
export class RelocateItemUseCase {
  constructor(
    @Inject(LOCATION_ASSIGNMENT_REPOSITORY)
    private readonly assignmentRepository: ILocationAssignmentRepository,
  ) {}

  async execute(_command: RelocateItemCommand): Promise<LocationAssignment> {
    throw new Error('Not implemented');
  }
}
