/**
 * Identity domain entities.
 * Ownership: users, roles, permissions, API clients.
 */

export interface User {
  id: string;
  email: string;
  passwordHash: string;
  name: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Role {
  id: string;
  name: string;
  description: string | null;
  createdAt: Date;
}

export interface Permission {
  id: string;
  name: string;
  description: string | null;
  module: string;
  action: string;
}

export interface UserRole {
  userId: string;
  roleId: string;
  assignedAt: Date;
}

export interface RolePermission {
  roleId: string;
  permissionId: string;
}

export interface ApiClient {
  id: string;
  name: string;
  keyHash: string;
  userId: string | null;
  isActive: boolean;
  createdAt: Date;
  lastUsedAt: Date | null;
}

/** Safe user representation — never expose passwordHash */
export type UserPublic = Omit<User, 'passwordHash'>;

export interface ApiClientRole {
  apiClientId: string;
  roleId: string;
  assignedAt: Date;
}

export interface UserSession {
  id: string;
  userId: string;
  tokenHash: string;
  deviceInfo: string | null;
  ipAddress: string | null;
  expiresAt: Date;
  createdAt: Date;
  lastUsedAt: Date | null;
  isRevoked: boolean;
}
