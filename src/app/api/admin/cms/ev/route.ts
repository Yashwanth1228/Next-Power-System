import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { ContentRepository } from "@/lib/cms/cmsRepository";

export async function GET() {
  const data = await ContentRepository.getEVContent();
  return NextResponse.json({ success: true, data });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, message: "Invalid EV conversion payload." },
        { status: 400 }
      );
    }

    const updated = await ContentRepository.updateEVContent(body);
    revalidatePath("/ev-conversion");
    revalidatePath("/");
    return NextResponse.json({
      success: true,
      message: "EV Conversion content updated successfully.",
      data: updated,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to update EV conversion content." },
      { status: 500 }
    );
  }
}
