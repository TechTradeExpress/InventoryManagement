export type ValuationMethod = 'cost' | 'market' | 'manual';

export interface Valuation {
  id: string;
  inventoryItemId: string;
  valuationMethod: ValuationMethod;
  amount: string; // Decimal as string
  currency: string;
  valuedAt: Date;
  valuedByActorType: string | null;
  valuedByActorId: string | null;
  notes: string | null;
  isLatest: boolean;
  createdAt: Date;
}
