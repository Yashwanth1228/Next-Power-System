import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { AUTH_COOKIE_NAME, parseSessionToken } from "@/lib/auth";
import { validatePasswordRequirements, hashPassword } from "@/lib/password";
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
    const { action, id, name, email, password, confirmPassword, role, status } = body;

    if (action === "create") {
      if (!hasPermission(user.role, "users.create")) {
        return NextResponse.json({ success: false, message: "Forbidden: You cannot create user accounts." }, { status: 403 });
      }

      if (!name || !email || !role || !password) {
        return NextResponse.json({ success: false, message: "Name, email, password, and role are required." }, { status: 400 });
      }

      const passCheck = validatePasswordRequirements(password, confirmPassword);
      if (!passCheck.valid) {
        return NextResponse.json({ success: false, message: passCheck.message }, { status: 400 });
      }

      const result = await ContentRepository.createAdminUser({
        name,
        email,
        password,
        role,
        status: status || "active",
      });

      return NextResponse.json(result, { status: result.success ? 200 : 400 });
    }

    if (action === "update") {
      if (!hasPermission(user.role, "users.update")) {
        return NextResponse.json({ success: false, message: "Forbidden: You cannot update user accounts." }, { status: 403 });
      }

      if (!id) {
        return NextResponse.json({ success: false, message: "User ID is required." }, { status: 400 });
      }

      const updatesObj: Record<string, any> = { name, email, role, status };

      if (password && password.trim().length > 0) {
        const passCheck = validatePasswordRequirements(password, confirmPassword);
        if (!passCheck.valid) {
          return NextResponse.json({ success: false, message: passCheck.message }, { status: 400 });
        }
        updatesObj.passwordHash = await hashPassword(password);
      }

      const result = await ContentRepository.updateAdminUser(id, updatesObj, user.id);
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
