export type ServiceActionType =
  | 'repair'
  | 'cleaning'
  | 'firmware_update'
  | 'reconfiguration'
  | 'other';

export interface ServiceActionRecord {
  id: string;
  inventoryItemId: string;
  actionType: ServiceActionType;
  description: string;
  outcome: string | null;
  cost: string | null; // Decimal as string
  currency: string | null;
  performedAt: Date | null;
  performedByActorType: string | null;
  performedByActorId: string | null;
  createdAt: Date;
  updatedAt: Date;
}
