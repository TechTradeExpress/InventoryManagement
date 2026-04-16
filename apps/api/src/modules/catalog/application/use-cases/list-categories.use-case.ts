import { Injectable, Inject } from '@nestjs/common';
import {
  ICategoryRepository,
  CATEGORY_REPOSITORY,
  FindCategoriesOptions,
} from '../../domain/repositories/category.repository';
import { Category } from '../../domain/entities/catalog.entities';

export interface ListCategoriesQuery extends FindCategoriesOptions {}

export interface ListCategoriesResult {
  items: Category[];
  total: number;
  page: number;
  limit: number;
}

@Injectable()
export class ListCategoriesUseCase {
  constructor(
    @Inject(CATEGORY_REPOSITORY)
    private readonly categoryRepository: ICategoryRepository,
  ) {}

  async execute(query: ListCategoriesQuery): Promise<ListCategoriesResult> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;

    const { items, total } = await this.categoryRepository.findAll({
      ...query,
      page,
      limit,
    });

    return { items, total, page, limit };
  }
}
