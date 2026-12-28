import type { User } from '~~/shared/types/auth';
export interface StoredUser {
  user: User;
  password: string;
}
// Plain in-memory "database" (lost when server restarts — perfect for a demo)
export const users: Array<StoredUser> = [];
export const sessions = new Map<string, string>(); // session token → user.id
