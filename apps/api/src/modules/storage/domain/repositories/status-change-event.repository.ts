import { StatusChangeEvent, StatusTrack } from '../entities/status-change-event.entity';

export interface IStatusChangeEventRepository {
  findByItemId(inventoryItemId: string, track?: StatusTrack): Promise<StatusChangeEvent[]>;
  create(data: Omit<StatusChangeEvent, 'id' | 'createdAt'>): Promise<StatusChangeEvent>;
}

export const STATUS_CHANGE_EVENT_REPOSITORY = Symbol('IStatusChangeEventRepository');
