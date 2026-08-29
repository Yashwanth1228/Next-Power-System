import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { ContentRepository } from "@/lib/cms/cmsRepository";

export async function GET() {
  const faqSection = await ContentRepository.getFAQSection();
  return NextResponse.json({ success: true, data: faqSection });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, section, item, itemId } = body || {};

    if (action === "updateSection") {
      if (!section || typeof section !== "object") {
        return NextResponse.json({ success: false, message: "Invalid section payload." }, { status: 400 });
      }
      const updated = await ContentRepository.updateFAQSection(section);
      revalidatePath("/");
      return NextResponse.json({
        success: true,
        message: "Questions & Answers section settings updated successfully.",
        data: updated,
      });
    }

    if (action === "createItem") {
      if (!item || !item.question || !item.answer) {
        return NextResponse.json({ success: false, message: "Question and Answer are required." }, { status: 400 });
      }
      const newItem = await ContentRepository.createFAQItem({
        question: String(item.question).trim(),
        answer: String(item.answer).trim(),
        category: item.category || "General",
        displayOrder: Number(item.displayOrder) || 1,
        active: item.active !== false,
      });
      revalidatePath("/");
      return NextResponse.json({
        success: true,
        message: "FAQ item created successfully.",
        data: newItem,
      });
    }

    if (action === "updateItem") {
      if (!itemId) {
        return NextResponse.json({ success: false, message: "FAQ item ID is required." }, { status: 400 });
      }
      const updated = await ContentRepository.updateFAQItem(itemId, item);
      if (!updated) {
        return NextResponse.json({ success: false, message: "FAQ item not found." }, { status: 404 });
      }
      revalidatePath("/");
      return NextResponse.json({
        success: true,
        message: "FAQ item updated successfully.",
        data: updated,
      });
    }

    if (action === "deleteItem") {
      if (!itemId) {
        return NextResponse.json({ success: false, message: "FAQ item ID is required." }, { status: 400 });
      }
      const deleted = await ContentRepository.deleteFAQItem(itemId);
      revalidatePath("/");
      return NextResponse.json({
        success: deleted,
        message: deleted ? "FAQ item deleted successfully." : "FAQ item not found.",
      });
    }

    return NextResponse.json({ success: false, message: "Invalid FAQ action requested." }, { status: 400 });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to process FAQ section request." },
      { status: 500 }
    );
  }
}
