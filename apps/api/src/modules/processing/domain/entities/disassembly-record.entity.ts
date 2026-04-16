export interface DisassemblyRecord {
  id: string;
  inventoryItemId: string;
  notes: string | null;
  performedAt: Date | null;
  performedByActorType: string | null;
  performedByActorId: string | null;
  createdAt: Date;
  updatedAt: Date;
}
