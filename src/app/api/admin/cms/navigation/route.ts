import { NextResponse } from "next/server";
import { ContentRepository } from "@/lib/cms/cmsRepository";

export async function GET() {
  const navigation = ContentRepository.getNavigation();
  return NextResponse.json({ success: true, data: navigation });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!Array.isArray(body)) {
      return NextResponse.json(
        { success: false, message: "Navigation data must be an array." },
        { status: 400 }
      );
    }

    const updated = ContentRepository.updateNavigation(body);
    return NextResponse.json({
      success: true,
      message: "Navigation items updated successfully.",
      data: updated,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to update navigation settings." },
      { status: 500 }
    );
  }
}
