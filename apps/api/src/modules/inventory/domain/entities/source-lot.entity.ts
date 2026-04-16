export interface SourceLot {
  id: string;
  sourceType: string; // "purchase" | "donation" | "dismantling" | "return" | "trade_in"
  referenceNumber: string | null;
  supplierName: string | null;
  description: string | null;
  acquisitionDate: Date;
  totalCost: string | null; // Decimal as string
  currency: string;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
  createdByActorType: string | null;
  createdByActorId: string | null;
}
