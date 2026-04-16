import { Module } from '@nestjs/common';
import { AuditController } from './api/audit.controller';
import { RecordAuditEventUseCase } from './application/use-cases/record-audit-event.use-case';
import { AUDIT_EVENT_REPOSITORY } from './domain/repositories/audit-event.repository';
// TODO: import PrismaAuditEventRepository when implemented

@Module({
  controllers: [AuditController],
  providers: [
    RecordAuditEventUseCase,
    // {
    //   provide: AUDIT_EVENT_REPOSITORY,
    //   useClass: PrismaAuditEventRepository,
    // },
  ],
  exports: [
    // Export so other modules can record audit events
    RecordAuditEventUseCase,
  ],
})
export class AuditModule {}
