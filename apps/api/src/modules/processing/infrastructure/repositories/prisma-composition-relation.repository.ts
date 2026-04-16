import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../shared/database/prisma.service';
import { ICompositionRelationRepository } from '../../domain/repositories/composition-relation.repository';
import { CompositionRelation } from '../../domain/entities/composition-relation.entity';

@Injectable()
export class PrismaCompositionRelationRepository implements ICompositionRelationRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(_id: string): Promise<CompositionRelation | null> {
    throw new Error('Not implemented');
  }

  async findByParentItemId(_parentItemId: string): Promise<CompositionRelation[]> {
    throw new Error('Not implemented');
  }

  async findByChildItemId(_childItemId: string): Promise<CompositionRelation[]> {
    throw new Error('Not implemented');
  }

  async create(_data: Omit<CompositionRelation, 'id' | 'createdAt'>): Promise<CompositionRelation> {
    throw new Error('Not implemented');
  }

  async delete(_id: string): Promise<void> {
    throw new Error('Not implemented');
  }
}
