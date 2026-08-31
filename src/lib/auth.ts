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
