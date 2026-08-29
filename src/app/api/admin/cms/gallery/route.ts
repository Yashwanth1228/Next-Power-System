import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { ContentRepository } from "@/lib/cms/cmsRepository";

export async function GET() {
  const items = await ContentRepository.getGalleryItems();
  return NextResponse.json({ success: true, data: items });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!Array.isArray(body)) {
      return NextResponse.json(
        { success: false, message: "Gallery payload must be an array of gallery items." },
        { status: 400 }
      );
    }

    const updated = await ContentRepository.saveGalleryItems(body);
    revalidatePath("/gallery");
    return NextResponse.json({
      success: true,
      message: "Gallery items updated successfully.",
      data: updated,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to update gallery items." },
      { status: 500 }
    );
  }
}
