import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { AUTH_COOKIE_NAME, parseSessionToken } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminRootPage() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(AUTH_COOKIE_NAME);
  const parsed = sessionCookie?.value ? parseSessionToken(sessionCookie.value) : null;

  if (parsed?.user) {
    redirect("/admin/dashboard");
  } else {
    redirect("/admin/login");
  }
}
