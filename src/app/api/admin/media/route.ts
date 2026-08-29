import { NextResponse } from "next/server";
import { ContentRepository } from "@/lib/cms/cmsRepository";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const search = searchParams.get("search");

  let assets = await ContentRepository.getMediaAssets();

  if (category && category !== "all") {
    assets = assets.filter((a) => a.category === category);
  }

  if (search) {
    const q = search.toLowerCase();
    assets = assets.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.fileName.toLowerCase().includes(q) ||
        a.altText.toLowerCase().includes(q)
    );
  }

  return NextResponse.json({ success: true, data: assets });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, id, updatedData } = body;

    if (action === "checkReferences" && id) {
      const check = await ContentRepository.checkMediaReferences(id);
      return NextResponse.json({ success: true, data: check });
    }

    if (action === "update" && id && updatedData) {
      const updated = await ContentRepository.updateMediaAsset(id, updatedData);
      return NextResponse.json({
        success: true,
        message: "Media metadata updated successfully.",
        data: updated,
      });
    }

    if (action === "archive" && id) {
      const archived = await ContentRepository.archiveMediaAsset(id);
      return NextResponse.json({
        success: true,
        message: "Media asset archived successfully.",
        data: archived,
      });
    }

    if (action === "delete" && id) {
      const deleteResult = await ContentRepository.deleteMediaAsset(id);
      if (!deleteResult.success) {
        return NextResponse.json(
          { success: false, message: deleteResult.message },
          { status: 400 }
        );
      }
      return NextResponse.json({
        success: true,
        message: deleteResult.message,
      });
    }

    return NextResponse.json(
      { success: false, message: "Invalid media action requested." },
      { status: 400 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to process media operation." },
      { status: 500 }
    );
  }
}
