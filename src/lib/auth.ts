import { AdminUser } from "@/types/admin";

export const AUTH_COOKIE_NAME = "nps_admin_session";

export interface SessionPayload {
  user: AdminUser;
  expiresAt: number;
}

// Configured default admin credentials (overridden by env variables in production)
const DEFAULT_ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@nextpowersystem.com";
const DEFAULT_ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";

export const defaultAdminUser: AdminUser = {
  id: "admin-dhanraj-01",
  name: "Dhanraj R.N.",
  email: DEFAULT_ADMIN_EMAIL,
  role: "SUPER_ADMIN",
  roleTitle: "Owner & Super Admin",
  createdAt: "2026-01-01T00:00:00Z",
  lastLoginAt: new Date().toISOString(),
};

/**
 * Validates provided credentials against server environment configuration.
 * Never exposes credentials to client-side code.
 */
export function verifyCredentials(emailInput: string, passwordInput: string): AdminUser | null {
  const cleanEmail = emailInput.trim().toLowerCase();
  const targetEmail = DEFAULT_ADMIN_EMAIL.toLowerCase();

  if (cleanEmail === targetEmail && passwordInput === DEFAULT_ADMIN_PASSWORD) {
    return {
      ...defaultAdminUser,
      lastLoginAt: new Date().toISOString(),
    };
  }

  return null;
}

/**
 * Creates session payload string for HTTP-only cookie storage.
 */
export function createSessionToken(user: AdminUser): string {
  const expiresAt = Date.now() + 24 * 60 * 60 * 1000; // 24 hours
  const payload: SessionPayload = { user, expiresAt };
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
