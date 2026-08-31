import bcrypt from "bcryptjs";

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
