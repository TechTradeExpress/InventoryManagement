import { ConflictException, NotFoundException } from '@nestjs/common';
import { CreateCategoryUseCase } from '../../../src/modules/catalog/application/use-cases/create-category.use-case';
import { Category } from '../../../src/modules/catalog/domain/entities/catalog.entities';

const makeCategory = (overrides: Partial<Category> = {}): Category => ({
  id: 'cat-uuid-1',
  name: 'Graphics Cards',
  slug: 'graphics-cards',
  parentId: null,
  sortOrder: 0,
  isActive: true,
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});

describe('CreateCategoryUseCase', () => {
  let useCase: CreateCategoryUseCase;
  let repository: {
    findBySlug: jest.Mock;
    findById: jest.Mock;
    create: jest.Mock;
  };

  beforeEach(() => {
    repository = {
      findBySlug: jest.fn(),
      findById: jest.fn(),
      create: jest.fn(),
    };

    // @ts-expect-error — partial mock
    useCase = new CreateCategoryUseCase(repository);
  });

  it('creates a root category successfully', async () => {
    repository.findBySlug.mockResolvedValue(null);
    const expected = makeCategory();
    repository.create.mockResolvedValue(expected);

    const result = await useCase.execute({ name: 'Graphics Cards', slug: 'graphics-cards' });

    expect(result.slug).toBe('graphics-cards');
    expect(repository.create).toHaveBeenCalledWith(
      expect.objectContaining({ slug: 'graphics-cards', isActive: true }),
    );
  });

  it('throws ConflictException when slug already exists', async () => {
    repository.findBySlug.mockResolvedValue(makeCategory());

    await expect(
      useCase.execute({ name: 'Duplicate', slug: 'graphics-cards' }),
    ).rejects.toThrow(ConflictException);
  });

  it('throws NotFoundException when parentId does not exist', async () => {
    repository.findBySlug.mockResolvedValue(null);
    repository.findById.mockResolvedValue(null);

    await expect(
      useCase.execute({ name: 'Child', slug: 'child', parentId: 'nonexistent-parent' }),
    ).rejects.toThrow(NotFoundException);
  });

  it('creates a child category when parent exists', async () => {
    const parent = makeCategory({ id: 'parent-uuid' });
    repository.findBySlug.mockResolvedValue(null);
    repository.findById.mockResolvedValue(parent);
    const expected = makeCategory({ parentId: 'parent-uuid', slug: 'child-cat' });
    repository.create.mockResolvedValue(expected);

    const result = await useCase.execute({
      name: 'Child',
      slug: 'child-cat',
      parentId: 'parent-uuid',
    });

    expect(result.parentId).toBe('parent-uuid');
  });
});
