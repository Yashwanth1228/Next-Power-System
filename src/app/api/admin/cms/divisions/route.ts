import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { ContentRepository } from "@/lib/cms/cmsRepository";

export async function GET() {
  const divisions = await ContentRepository.getDivisions();
  return NextResponse.json({ success: true, data: divisions });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (Array.isArray(body)) {
      const updatedList = await ContentRepository.saveDivisionsList(body);
      revalidatePath("/");
      revalidatePath("/about");
      return NextResponse.json({
        success: true,
        message: "Divisions list updated successfully.",
        data: updatedList,
      });
    }

    if (body && typeof body === "object" && body.id) {
      const updatedItem = await ContentRepository.updateDivision(body.id, body);
      revalidatePath("/");
      revalidatePath("/about");
      return NextResponse.json({
        success: true,
        message: `Division '${updatedItem.title}' updated successfully.`,
        data: updatedItem,
      });
    }

    return NextResponse.json(
      { success: false, message: "Invalid payload provided for divisions." },
      { status: 400 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to update divisions." },
      { status: 500 }
    );
  }
}
