import { Injectable, Inject } from '@nestjs/common';
import { IAttributeDefinitionRepository, ATTRIBUTE_DEFINITION_REPOSITORY } from '../../domain/repositories/attribute-definition.repository';
import { TypedAttributeValue } from '../../domain/entities/catalog.entities';

export interface GetCatalogEffectiveAttributesQuery {
  productFamilyId?: string | null;
  productVariantId?: string | null;
}

export interface CatalogEffectiveAttributeMap {
  [code: string]: {
    value: TypedAttributeValue;
    source: 'family' | 'variant';
    attributeDefinitionId: string;
  };
}

/**
 * Placeholder.
 * When implemented, this returns category-scoped typed attribute values merged as:
 * product family < product variant.
 */
@Injectable()
export class GetCatalogEffectiveAttributesUseCase {
  constructor(
    @Inject(ATTRIBUTE_DEFINITION_REPOSITORY)
    private readonly attributeRepository: IAttributeDefinitionRepository,
  ) {}

  async execute(_query: GetCatalogEffectiveAttributesQuery): Promise<CatalogEffectiveAttributeMap> {
    throw new Error('Not implemented');
  }
}
