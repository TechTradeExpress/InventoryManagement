export type StatusTrack = 'lifecycle' | 'sale';

export interface StatusChangeEvent {
  id: string;
  inventoryItemId: string;
  statusTrack: StatusTrack;
  fromCode: string | null;
  toCode: string;
  changedByActorType: string | null;
  changedByActorId: string | null;
  reason: string | null;
  metadata: Record<string, unknown> | null;
  changedAt: Date;
  createdAt: Date;
}
