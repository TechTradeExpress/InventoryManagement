export type CompositionRelationType = 'component' | 'assembly' | 'kit';

export interface CompositionRelation {
  id: string;
  parentItemId: string;
  childItemId: string;
  relationType: CompositionRelationType;
  notes: string | null;
  createdAt: Date;
}
