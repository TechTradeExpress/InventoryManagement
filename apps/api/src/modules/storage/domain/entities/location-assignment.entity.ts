export interface LocationAssignment {
  id: string;
  inventoryItemId: string;
  locationId: string;
  assignedAt: Date;
  assignedByActorType: string | null;
  assignedByActorId: string | null;
  releasedAt: Date | null;
  releasedByActorType: string | null;
  releasedByActorId: string | null;
  isCurrentAssignment: boolean;
  notes: string | null;
  createdAt: Date;
}
