import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { AUTH_COOKIE_NAME, parseSessionToken } from "@/lib/auth";
import { ContentRepository } from "@/lib/cms/cmsRepository";
import { hasPermission } from "@/config/permissions";

async function verifyAdmin() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(AUTH_COOKIE_NAME);
  const session = sessionCookie?.value ? parseSessionToken(sessionCookie.value) : null;
  return session && session.user ? session.user : null;
}

export async function GET() {
  const user = await verifyAdmin();
  if (!user) {
    return NextResponse.json({ success: false, message: "Unauthorized." }, { status: 401 });
  }

  if (!hasPermission(user.role, "users.view")) {
    return NextResponse.json({ success: false, message: "Forbidden: Access restricted for your role." }, { status: 403 });
  }

  const users = await ContentRepository.getAdminUsers();
  return NextResponse.json({ success: true, data: users });
}

export async function POST(request: Request) {
  const user = await verifyAdmin();
  if (!user) {
    return NextResponse.json({ success: false, message: "Unauthorized." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { action, id, name, email, role, status } = body;

    if (action === "create") {
      if (!hasPermission(user.role, "users.create")) {
        return NextResponse.json({ success: false, message: "Forbidden: You cannot create user accounts." }, { status: 403 });
      }

      if (!name || !email || !role) {
        return NextResponse.json({ success: false, message: "Name, email, and role are required." }, { status: 400 });
      }

      const result = await ContentRepository.createAdminUser({
        name,
        email,
        role,
        status: status || "active",
      });

      return NextResponse.json(result, { status: result.success ? 200 : 400 });
    }

    if (action === "update") {
      if (!hasPermission(user.role, "users.update")) {
        return NextResponse.json({ success: false, message: "Forbidden: You cannot update user roles." }, { status: 403 });
      }

      if (!id) {
        return NextResponse.json({ success: false, message: "User ID is required." }, { status: 400 });
      }

      const result = await ContentRepository.updateAdminUser(id, { name, email, role, status }, user.id);
      return NextResponse.json(result, { status: result.success ? 200 : 400 });
    }

    if (action === "toggleStatus") {
      if (!hasPermission(user.role, "users.status")) {
        return NextResponse.json({ success: false, message: "Forbidden: You cannot toggle account status." }, { status: 403 });
      }

      if (!id) {
        return NextResponse.json({ success: false, message: "User ID is required." }, { status: 400 });
      }

      const result = await ContentRepository.toggleAdminUserStatus(id, user.id);
      return NextResponse.json(result, { status: result.success ? 200 : 400 });
    }

    return NextResponse.json({ success: false, message: "Invalid action requested." }, { status: 400 });
  } catch {
    return NextResponse.json({ success: false, message: "Failed to process user operation." }, { status: 500 });
  }
}
