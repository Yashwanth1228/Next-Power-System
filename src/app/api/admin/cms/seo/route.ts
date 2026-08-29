import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { AUTH_COOKIE_NAME, parseSessionToken } from "@/lib/auth";
import { ContentRepository } from "@/lib/cms/cmsRepository";

async function verifyAdmin() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(AUTH_COOKIE_NAME);
  const session = sessionCookie?.value ? parseSessionToken(sessionCookie.value) : null;
  return session && session.user ? session.user : null;
}

export async function GET(request: Request) {
  const user = await verifyAdmin();
  if (!user) {
    return NextResponse.json({ success: false, message: "Unauthorized." }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const pageKey = searchParams.get("pageKey");

  if (pageKey) {
    const item = await ContentRepository.getSEOSettingByPageKey(pageKey);
    return NextResponse.json({ success: true, data: item });
  }

  const items = await ContentRepository.getSEOSettings();
  return NextResponse.json({ success: true, data: items });
}

export async function POST(request: Request) {
  const user = await verifyAdmin();
  if (!user) {
    return NextResponse.json({ success: false, message: "Unauthorized." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { pageKey, updatedData } = body;

    if (!pageKey || !updatedData) {
      return NextResponse.json({ success: false, message: "pageKey and updatedData are required." }, { status: 400 });
    }

    const updated = await ContentRepository.updateSEOSetting(pageKey, updatedData);
    revalidatePath("/", "layout");

    return NextResponse.json({
      success: true,
      message: `SEO settings for '${updated.pageName}' updated successfully.`,
      data: updated,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to update SEO settings." },
      { status: 500 }
    );
  }
}
