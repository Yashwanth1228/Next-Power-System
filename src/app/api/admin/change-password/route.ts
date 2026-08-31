import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { AUTH_COOKIE_NAME, parseSessionToken } from "@/lib/auth";
import { verifyPassword, hashPassword, validatePasswordRequirements } from "@/lib/password";
import { ContentRepository } from "@/lib/cms/cmsRepository";

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get(AUTH_COOKIE_NAME);

    if (!sessionCookie?.value) {
      return NextResponse.json(
        { success: false, message: "Unauthorized. Session cookie missing." },
        { status: 401 }
      );
    }

    const sessionPayload = parseSessionToken(sessionCookie.value);
    if (!sessionPayload?.user?.id) {
      return NextResponse.json(
        { success: false, message: "Unauthorized. Invalid or expired session." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { currentPassword, newPassword, confirmPassword } = body;

    if (!currentPassword || !newPassword || !confirmPassword) {
      return NextResponse.json(
        { success: false, message: "Please fill in all password fields." },
        { status: 400 }
      );
    }

    // Validate new password requirements
    const validation = validatePasswordRequirements(newPassword, confirmPassword);
    if (!validation.valid) {
      return NextResponse.json(
        { success: false, message: validation.message },
        { status: 400 }
      );
    }

    if (currentPassword === newPassword) {
      return NextResponse.json(
        { success: false, message: "New password must differ from your current password." },
        { status: 400 }
      );
    }

    // Fetch live user record with passwordHash from MongoDB Atlas
    const liveUser = await ContentRepository.getAdminUserByEmail(sessionPayload.user.email);
    if (!liveUser || !liveUser.passwordHash) {
      return NextResponse.json(
        { success: false, message: "Admin account record not found." },
        { status: 404 }
      );
    }

    // Verify current password against stored bcrypt hash
    const isCurrentValid = await verifyPassword(currentPassword, liveUser.passwordHash);
    if (!isCurrentValid) {
      return NextResponse.json(
        { success: false, message: "Current password is incorrect." },
        { status: 400 }
      );
    }

    // Hash new password and persist to MongoDB Atlas
    const newPasswordHash = await hashPassword(newPassword);
    const updateResult = await ContentRepository.updateAdminPassword(liveUser.id, newPasswordHash);

    if (!updateResult.success) {
      return NextResponse.json(
        { success: false, message: "Failed to update password in MongoDB Atlas." },
        { status: 500 }
      );
    }

    // Log administrative security activity
    await ContentRepository.logActivity({
      actorName: liveUser.name,
      actorRole: liveUser.role,
      action: "Changed Account Password",
      entityType: "AdminUser",
      entityTitle: `${liveUser.name} (${liveUser.email})`,
    });

    return NextResponse.json({
      success: true,
      message: "Password changed successfully.",
    });
  } catch (err) {
    console.error("[Auth] Change password error:", err);
    return NextResponse.json(
      { success: false, message: "An unexpected error occurred while changing password." },
      { status: 500 }
    );
  }
}
