import { LocationAssignment } from '../entities/location-assignment.entity';

export interface ILocationAssignmentRepository {
  findById(id: string): Promise<LocationAssignment | null>;
  findCurrentByItemId(inventoryItemId: string): Promise<LocationAssignment | null>;
  findHistoryByItemId(inventoryItemId: string): Promise<LocationAssignment[]>;
  findCurrentByLocationId(locationId: string): Promise<LocationAssignment[]>;
  create(data: Omit<LocationAssignment, 'id' | 'createdAt'>): Promise<LocationAssignment>;
  update(id: string, data: Partial<Omit<LocationAssignment, 'id' | 'createdAt'>>): Promise<LocationAssignment>;
}

export const LOCATION_ASSIGNMENT_REPOSITORY = Symbol('ILocationAssignmentRepository');
