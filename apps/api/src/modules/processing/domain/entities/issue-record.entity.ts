export type IssueSeverity = 'low' | 'medium' | 'high' | 'critical';
export type IssueStatus = 'open' | 'in_progress' | 'resolved' | 'wont_fix';

export interface IssueRecord {
  id: string;
  inventoryItemId: string;
  severity: IssueSeverity;
  description: string;
  status: IssueStatus;
  resolution: string | null;
  createdAt: Date;
  updatedAt: Date;
  createdByActorType: string | null;
  createdByActorId: string | null;
}
