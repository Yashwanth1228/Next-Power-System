import { NextResponse } from "next/server";
import { ContentRepository } from "@/lib/cms/cmsRepository";

export async function GET() {
  const products = ContentRepository.getGarmentProducts();
  const categories = ContentRepository.getGarmentCategories();
  return NextResponse.json({
    success: true,
    data: { products, categories },
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (body && Array.isArray(body.products)) {
      ContentRepository.saveGarmentProducts(body.products);
    }

    if (body && Array.isArray(body.categories)) {
      ContentRepository.saveGarmentCategories(body.categories);
    }

    return NextResponse.json({
      success: true,
      message: "Garment products and categories updated successfully.",
      data: {
        products: ContentRepository.getGarmentProducts(),
        categories: ContentRepository.getGarmentCategories(),
      },
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to update garments content." },
      { status: 500 }
    );
  }
}
