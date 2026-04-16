import { Module } from '@nestjs/common';
import { CatalogController } from './api/catalog.controller';
import { ListCategoriesUseCase } from './application/use-cases/list-categories.use-case';
import { CreateCategoryUseCase } from './application/use-cases/create-category.use-case';
import { GetCatalogEffectiveAttributesUseCase } from './application/use-cases/get-effective-attributes.use-case';
import { PrismaCategoryRepository } from './infrastructure/repositories/prisma-category.repository';
import { PrismaAttributeDefinitionRepository } from './infrastructure/repositories/prisma-attribute-definition.repository';
import { CATEGORY_REPOSITORY } from './domain/repositories/category.repository';
import { ATTRIBUTE_DEFINITION_REPOSITORY } from './domain/repositories/attribute-definition.repository';

@Module({
  controllers: [CatalogController],
  providers: [
    // Use cases
    ListCategoriesUseCase,
    CreateCategoryUseCase,
    GetCatalogEffectiveAttributesUseCase,

    // Repository bindings
    {
      provide: CATEGORY_REPOSITORY,
      useClass: PrismaCategoryRepository,
    },
    {
      provide: ATTRIBUTE_DEFINITION_REPOSITORY,
      useClass: PrismaAttributeDefinitionRepository,
    },
    // TODO: add BRAND_REPOSITORY, PRODUCT_FAMILY_REPOSITORY, PRODUCT_VARIANT_REPOSITORY
  ],
  exports: [
    ListCategoriesUseCase,
    GetCatalogEffectiveAttributesUseCase,
    ATTRIBUTE_DEFINITION_REPOSITORY,
  ],
})
export class CatalogModule {}
