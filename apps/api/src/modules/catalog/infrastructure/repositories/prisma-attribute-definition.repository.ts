import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../shared/database/prisma.service';
import {
  IAttributeDefinitionRepository,
  FindAttributeDefinitionsOptions,
} from '../../domain/repositories/attribute-definition.repository';
import { AttributeDefinition, AttributeOption } from '../../domain/entities/catalog.entities';

@Injectable()
export class PrismaAttributeDefinitionRepository implements IAttributeDefinitionRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(_id: string): Promise<AttributeDefinition | null> {
    throw new Error('Not implemented');
  }

  async findByCode(_categoryId: string, _code: string): Promise<AttributeDefinition | null> {
    throw new Error('Not implemented');
  }

  async findAll(_options?: FindAttributeDefinitionsOptions): Promise<{ items: AttributeDefinition[]; total: number }> {
    throw new Error('Not implemented');
  }

  async create(_data: Omit<AttributeDefinition, 'id' | 'createdAt' | 'updatedAt'>): Promise<AttributeDefinition> {
    throw new Error('Not implemented');
  }

  async update(_id: string, _data: Partial<Omit<AttributeDefinition, 'id' | 'createdAt' | 'updatedAt'>>): Promise<AttributeDefinition> {
    throw new Error('Not implemented');
  }

  async delete(_id: string): Promise<void> {
    throw new Error('Not implemented');
  }

  async findOptionsForDefinition(_definitionId: string): Promise<AttributeOption[]> {
    throw new Error('Not implemented');
  }
}
