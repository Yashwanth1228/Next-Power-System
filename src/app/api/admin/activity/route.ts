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

  if (!hasPermission(user.role, "activity.view")) {
    return NextResponse.json({ success: false, message: "Forbidden: Access restricted for your role." }, { status: 403 });
  }

  const logs = await ContentRepository.getActivityLogs();
  return NextResponse.json({ success: true, data: logs });
}
