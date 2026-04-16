import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../shared/database/prisma.service';
import { ISaleStatusDefinitionRepository } from '../../domain/repositories/sale-status-definition.repository';
import { SaleStatusDefinition } from '../../domain/entities/sale-status-definition.entity';

@Injectable()
export class PrismaSaleStatusDefinitionRepository implements ISaleStatusDefinitionRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByCode(_code: string): Promise<SaleStatusDefinition | null> {
    throw new Error('Not implemented');
  }

  async findAll(_onlyActive?: boolean): Promise<SaleStatusDefinition[]> {
    throw new Error('Not implemented');
  }
}
