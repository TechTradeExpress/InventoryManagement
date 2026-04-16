import { AuditEvent } from '../entities/audit-event.entity';

export interface FindAuditEventsOptions {
  entityType?: string;
  entityId?: string;
  userId?: string;
  action?: string;
  correlationId?: string;
  performedByActorType?: string;
  performedByActorId?: string;
  fromDate?: Date;
  toDate?: Date;
  page?: number;
  limit?: number;
}

export interface IAuditEventRepository {
  create(data: Omit<AuditEvent, 'id' | 'createdAt'>): Promise<AuditEvent>;
  findAll(options?: FindAuditEventsOptions): Promise<{ items: AuditEvent[]; total: number }>;
  findByEntity(entityType: string, entityId: string): Promise<AuditEvent[]>;
}

export const AUDIT_EVENT_REPOSITORY = Symbol('IAuditEventRepository');
