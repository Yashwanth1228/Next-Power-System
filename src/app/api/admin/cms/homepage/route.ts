import { NextResponse } from "next/server";
import { ContentRepository } from "@/lib/cms/cmsRepository";

export async function GET() {
  const content = ContentRepository.getHomepageContent();
  return NextResponse.json({ success: true, data: content });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, message: "Invalid payload provided." },
        { status: 400 }
      );
    }

    const updated = ContentRepository.updateHomepageContent(body);
    return NextResponse.json({
      success: true,
      message: "Homepage content updated successfully.",
      data: updated,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to update homepage content." },
      { status: 500 }
    );
  }
}
