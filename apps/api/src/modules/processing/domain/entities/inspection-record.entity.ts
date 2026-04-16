export interface InspectionRecord {
  id: string;
  inventoryItemId: string;
  grade: string | null;
  notes: string | null;
  result: Record<string, unknown> | null;
  performedAt: Date | null;
  performedByActorType: string | null;
  performedByActorId: string | null;
  createdAt: Date;
  updatedAt: Date;
}
