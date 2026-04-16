import { LifecycleStatusDefinition } from '../entities/lifecycle-status-definition.entity';

export interface ILifecycleStatusDefinitionRepository {
  findByCode(code: string): Promise<LifecycleStatusDefinition | null>;
  findAll(onlyActive?: boolean): Promise<LifecycleStatusDefinition[]>;
}

export const LIFECYCLE_STATUS_DEFINITION_REPOSITORY = Symbol('ILifecycleStatusDefinitionRepository');
