import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../shared/database/prisma.service';
import { ILifecycleStatusDefinitionRepository } from '../../domain/repositories/lifecycle-status-definition.repository';
import { LifecycleStatusDefinition } from '../../domain/entities/lifecycle-status-definition.entity';

@Injectable()
export class PrismaLifecycleStatusDefinitionRepository implements ILifecycleStatusDefinitionRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByCode(_code: string): Promise<LifecycleStatusDefinition | null> {
    throw new Error('Not implemented');
  }

  async findAll(_onlyActive?: boolean): Promise<LifecycleStatusDefinition[]> {
    throw new Error('Not implemented');
  }
}
