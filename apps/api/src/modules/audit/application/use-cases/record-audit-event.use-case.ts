import { Injectable, Inject } from '@nestjs/common';
import { IAuditEventRepository, AUDIT_EVENT_REPOSITORY } from '../../domain/repositories/audit-event.repository';
import { AuditEvent } from '../../domain/entities/audit-event.entity';

export interface RecordAuditEventCommand {
  userId?: string | null;
  action: string;
  entityType: string;
  entityId: string;
  changes?: Record<string, unknown> | null;
  metadata?: Record<string, unknown> | null;
  requestId?: string | null;
  correlationId?: string | null;
  performedByActorType?: string | null;
  performedByActorId?: string | null;
}

@Injectable()
export class RecordAuditEventUseCase {
  constructor(
    @Inject(AUDIT_EVENT_REPOSITORY)
    private readonly repository: IAuditEventRepository,
  ) {}

  async execute(command: RecordAuditEventCommand): Promise<AuditEvent> {
    return this.repository.create({
      userId: command.userId ?? null,
      action: command.action,
      entityType: command.entityType,
      entityId: command.entityId,
      changes: command.changes ?? null,
      metadata: command.metadata ?? null,
      requestId: command.requestId ?? null,
      correlationId: command.correlationId ?? null,
      performedByActorType: command.performedByActorType ?? null,
      performedByActorId: command.performedByActorId ?? null,
    });
  }
}
