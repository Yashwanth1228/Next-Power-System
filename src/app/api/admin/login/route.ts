import { NextResponse } from "next/server";
import { createSessionToken, AUTH_COOKIE_NAME, sanitizeAdminUser } from "@/lib/auth";
import { verifyPassword } from "@/lib/password";
import { ContentRepository } from "@/lib/cms/cmsRepository";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { success: false, message: "Please provide both email and password." },
        { status: 400 }
      );
    }

    const user = await ContentRepository.getAdminUserByEmail(email);

    if (!user || user.status !== "active") {
      return NextResponse.json(
        { success: false, message: "Invalid email or password." },
        { status: 401 }
      );
    }

    const isMatch = await verifyPassword(password, user.passwordHash || "");

    if (!isMatch) {
      return NextResponse.json(
        { success: false, message: "Invalid email or password." },
        { status: 401 }
      );
    }

    await ContentRepository.updateAdminLastLogin(user.id);
    const safeUser = sanitizeAdminUser(user);

    const token = createSessionToken(safeUser as any);
    const response = NextResponse.json({
      success: true,
      message: "Authentication successful.",
      user: safeUser,
    });

    // Set secure HTTP-Only session cookie
    response.cookies.set({
      name: AUTH_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24, // 24 hours
      path: "/",
    });

    return response;
  } catch {
    return NextResponse.json(
      { success: false, message: "An unexpected authentication error occurred." },
      { status: 500 }
    );
  }
}
