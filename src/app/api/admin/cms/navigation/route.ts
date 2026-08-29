import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { ContentRepository } from "@/lib/cms/cmsRepository";

export async function GET() {
  const navigation = await ContentRepository.getNavigation();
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

    const updated = await ContentRepository.updateNavigation(body);
    revalidatePath("/", "layout");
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
