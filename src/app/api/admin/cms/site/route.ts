import { NextResponse } from "next/server";
import { ContentRepository } from "@/lib/cms/cmsRepository";

export async function GET() {
  const settings = ContentRepository.getSiteSettings();
  return NextResponse.json({ success: true, data: settings });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, message: "Invalid site settings payload." },
        { status: 400 }
      );
    }

    const updated = ContentRepository.updateSiteSettings(body);
    return NextResponse.json({
      success: true,
      message: "Site settings updated successfully.",
      data: updated,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to update site settings." },
      { status: 500 }
    );
  }
}
