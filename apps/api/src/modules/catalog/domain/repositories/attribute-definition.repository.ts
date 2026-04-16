import { AttributeDefinition, AttributeOption } from '../entities/catalog.entities';

export interface FindAttributeDefinitionsOptions {
  categoryId?: string;
  valueType?: string;
  isFilterable?: boolean;
  isRequired?: boolean;
  search?: string;
  page?: number;
  limit?: number;
}

export interface IAttributeDefinitionRepository {
  findById(id: string): Promise<AttributeDefinition | null>;
  findByCode(categoryId: string, code: string): Promise<AttributeDefinition | null>;
  findAll(options?: FindAttributeDefinitionsOptions): Promise<{ items: AttributeDefinition[]; total: number }>;
  create(data: Omit<AttributeDefinition, 'id' | 'createdAt' | 'updatedAt'>): Promise<AttributeDefinition>;
  update(id: string, data: Partial<Omit<AttributeDefinition, 'id' | 'createdAt' | 'updatedAt'>>): Promise<AttributeDefinition>;
  delete(id: string): Promise<void>;
  findOptionsForDefinition(definitionId: string): Promise<AttributeOption[]>;
}

export const ATTRIBUTE_DEFINITION_REPOSITORY = Symbol('IAttributeDefinitionRepository');
