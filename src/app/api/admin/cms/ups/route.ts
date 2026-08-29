import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { ContentRepository } from "@/lib/cms/cmsRepository";

export async function GET() {
  const data = await ContentRepository.getUPSContent();
  return NextResponse.json({ success: true, data });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, message: "Invalid UPS payload." },
        { status: 400 }
      );
    }

    const updated = await ContentRepository.updateUPSContent(body);
    revalidatePath("/ups-solutions");
    revalidatePath("/");
    return NextResponse.json({
      success: true,
      message: "UPS Solutions content updated successfully.",
      data: updated,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to update UPS solutions content." },
      { status: 500 }
    );
  }
}
