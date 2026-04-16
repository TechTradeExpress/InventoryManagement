import { Injectable, Inject, ConflictException, NotFoundException } from '@nestjs/common';
import {
  ICategoryRepository,
  CATEGORY_REPOSITORY,
} from '../../domain/repositories/category.repository';
import { Category } from '../../domain/entities/catalog.entities';

export interface CreateCategoryCommand {
  name: string;
  slug: string;
  parentId?: string | null;
  sortOrder?: number;
}

@Injectable()
export class CreateCategoryUseCase {
  constructor(
    @Inject(CATEGORY_REPOSITORY)
    private readonly categoryRepository: ICategoryRepository,
  ) {}

  async execute(command: CreateCategoryCommand): Promise<Category> {
    // Check slug uniqueness
    const existing = await this.categoryRepository.findBySlug(command.slug);
    if (existing) {
      throw new ConflictException(`Category with slug "${command.slug}" already exists`);
    }

    // Validate parent if provided
    if (command.parentId) {
      const parent = await this.categoryRepository.findById(command.parentId);
      if (!parent) {
        throw new NotFoundException(`Parent category "${command.parentId}" not found`);
      }
    }

    return this.categoryRepository.create({
      name: command.name,
      slug: command.slug,
      parentId: command.parentId ?? null,
      sortOrder: command.sortOrder ?? 0,
      isActive: true,
    });
  }
}
