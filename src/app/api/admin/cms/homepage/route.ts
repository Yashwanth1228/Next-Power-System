import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { ContentRepository } from "@/lib/cms/cmsRepository";

export async function GET() {
  const content = await ContentRepository.getHomepageContent();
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

    const updated = await ContentRepository.updateHomepageContent(body);
    revalidatePath("/");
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
