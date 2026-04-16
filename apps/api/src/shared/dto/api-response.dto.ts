/**
 * Standard API response envelopes.
 *
 * Single resource:  { data: T }
 * Collection:       { data: T[], meta: PaginationMeta }
 * Error:            { statusCode, error, message, requestId, timestamp, path }
 *                   (handled by HttpExceptionFilter)
 */

export interface ApiResponse<T> {
  data: T;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApiCollectionResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

export function wrapOne<T>(data: T): ApiResponse<T> {
  return { data };
}

export function wrapMany<T>(
  items: T[],
  total: number,
  page: number,
  limit: number,
): ApiCollectionResponse<T> {
  return {
    data: items,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
}
