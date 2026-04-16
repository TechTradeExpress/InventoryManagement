/**
 * @inventory/shared-types
 * Common utility types with no business logic.
 */

/** Make specific keys of T required (rest stay as-is) */
export type RequireKeys<T, K extends keyof T> = T & Required<Pick<T, K>>;

/** Make specific keys of T optional */
export type PartialKeys<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/** Branded type for type-safe IDs */
export type Brand<T, B extends string> = T & { readonly _brand: B };

export type UUID = Brand<string, 'UUID'>;
export type Slug = Brand<string, 'Slug'>;
export type ISODate = Brand<string, 'ISODate'>;

/** Deep partial */
export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};

/** Awaited return type helper */
export type Awaited<T> = T extends Promise<infer U> ? U : T;

/** Nullable shorthand */
export type Nullable<T> = T | null;

/** Non-empty array */
export type NonEmptyArray<T> = [T, ...T[]];
