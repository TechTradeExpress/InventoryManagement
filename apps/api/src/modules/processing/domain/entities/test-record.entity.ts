export interface TestRecord {
  id: string;
  inventoryItemId: string;
  testType: string;
  passed: boolean | null;
  details: Record<string, unknown> | null;
  performedAt: Date | null;
  performedByActorType: string | null;
  performedByActorId: string | null;
  createdAt: Date;
  updatedAt: Date;
}
