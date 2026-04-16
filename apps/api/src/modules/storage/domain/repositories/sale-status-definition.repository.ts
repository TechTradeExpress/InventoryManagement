import { SaleStatusDefinition } from '../entities/sale-status-definition.entity';

export interface ISaleStatusDefinitionRepository {
  findByCode(code: string): Promise<SaleStatusDefinition | null>;
  findAll(onlyActive?: boolean): Promise<SaleStatusDefinition[]>;
}

export const SALE_STATUS_DEFINITION_REPOSITORY = Symbol('ISaleStatusDefinitionRepository');
