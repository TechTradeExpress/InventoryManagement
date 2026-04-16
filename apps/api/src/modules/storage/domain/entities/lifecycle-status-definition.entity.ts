export interface LifecycleStatusDefinition {
  id: string;
  code: string;
  name: string;
  description: string | null;
  isTerminal: boolean;
  sortOrder: number;
  isActive: boolean;
  createdAt: Date;
}
