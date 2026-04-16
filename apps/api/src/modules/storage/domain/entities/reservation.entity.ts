export interface Reservation {
  id: string;
  inventoryItemId: string;
  reservedForContact: string | null;
  reservedByActorType: string | null;
  reservedByActorId: string | null;
  reservedAt: Date;
  expiresAt: Date | null;
  releasedAt: Date | null;
  notes: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
