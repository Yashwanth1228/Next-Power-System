import bcrypt from "bcryptjs";
import { AdminUser } from "@/types/admin";

export const AUTH_COOKIE_NAME = "nps_admin_session";

export interface SessionPayload {
  user: AdminUser;
  expiresAt: number;
}

export const defaultAdminUser: AdminUser = {
  id: "admin-dhanraj-01",
  name: "Dhanraj R.N.",
  email: "admin@nextpowersystem.com",
  role: "SUPER_ADMIN",
  roleTitle: "Owner & Super Admin",
  createdAt: "2026-01-01T00:00:00Z",
  lastLoginAt: new Date().toISOString(),
};

/**
 * Strong password hashing using bcryptjs (10 salt rounds)
 */
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

/**
 * Compare plain-text password against bcrypt hash
 */
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  if (!password || !hash) return false;
  try {
    return await bcrypt.compare(password, hash);
  } catch {
    return false;
  }
}

/**
 * Validate password requirements:
 * - Minimum 8 characters
 * - Non-empty
 * - Matches confirmation if provided
 */
export function validatePasswordRequirements(
  password: string,
  confirmPassword?: string
): { valid: boolean; message?: string } {
  if (!password || password.trim().length === 0) {
    return { valid: false, message: "Password cannot be empty." };
  }
  if (password.length < 8) {
    return { valid: false, message: "Password must be at least 8 characters in length." };
  }
  if (confirmPassword !== undefined && password !== confirmPassword) {
    return { valid: false, message: "Passwords do not match." };
  }
  return { valid: true };
}

/**
 * Strip sensitive credentials (passwordHash, password) before returning user objects to the client.
 */
export function sanitizeAdminUser<T extends Record<string, any>>(user: T): Omit<T, "passwordHash" | "password"> {
  const { passwordHash, password, ...safeUser } = user;
  return safeUser as Omit<T, "passwordHash" | "password">;
}

/**
 * Creates session payload string for HTTP-only cookie storage.
 */
export function createSessionToken(user: AdminUser): string {
  const safeUser = sanitizeAdminUser(user) as AdminUser;
  const expiresAt = Date.now() + 24 * 60 * 60 * 1000; // 24 hours
  const payload: SessionPayload = { user: safeUser, expiresAt };
  return Buffer.from(JSON.stringify(payload)).toString("base64");
}

/**
 * Decodes and verifies session token from cookie value.
 */
export function parseSessionToken(token: string): SessionPayload | null {
  try {
    const jsonStr = Buffer.from(token, "base64").toString("utf-8");
    const payload: SessionPayload = JSON.parse(jsonStr);

    if (payload && payload.expiresAt > Date.now()) {
      return payload;
    }
    return null;
  } catch {
    return null;
  }
}
