import { CompositionRelation } from '../entities/composition-relation.entity';

export interface ICompositionRelationRepository {
  findById(id: string): Promise<CompositionRelation | null>;
  findByParentItemId(parentItemId: string): Promise<CompositionRelation[]>;
  findByChildItemId(childItemId: string): Promise<CompositionRelation[]>;
  create(data: Omit<CompositionRelation, 'id' | 'createdAt'>): Promise<CompositionRelation>;
  delete(id: string): Promise<void>;
}

export const COMPOSITION_RELATION_REPOSITORY = Symbol('ICompositionRelationRepository');
