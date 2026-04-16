/**
 * Location — physical storage location in the warehouse.
 * Replaces the old StorageLocation entity.
 *
 * Hierarchy example: Zone → Area → Shelf → Bin
 */
export type LocationType = 'zone' | 'area' | 'shelf' | 'bin' | 'room';

export interface Location {
  id: string;
  code: string; // e.g. "A-01-03" — unique, human-readable
  name: string;
  description: string | null;
  parentId: string | null;
  locationType: LocationType;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
