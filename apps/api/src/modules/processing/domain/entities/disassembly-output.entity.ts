export interface DisassemblyOutput {
  id: string;
  disassemblyRecordId: string;
  outputInventoryItemId: string;
  quantity: number;
  notes: string | null;
  createdAt: Date;
}
