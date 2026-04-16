export interface IntakeRecord {
  id: string;
  sourceLotId: string;
  inventoryItemId: string;
  intakeDate: Date;
  notes: string | null;
  createdAt: Date;
  createdByActorType: string | null;
  createdByActorId: string | null;
}
