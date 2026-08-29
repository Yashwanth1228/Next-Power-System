import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { ContentRepository } from "@/lib/cms/cmsRepository";

export async function GET() {
  const products = await ContentRepository.getGarmentProducts();
  const categories = await ContentRepository.getGarmentCategories();
  return NextResponse.json({
    success: true,
    data: { products, categories },
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (body && Array.isArray(body.products)) {
      await ContentRepository.saveGarmentProducts(body.products);
    }

    if (body && Array.isArray(body.categories)) {
      await ContentRepository.saveGarmentCategories(body.categories);
    }

    revalidatePath("/garments");
    revalidatePath("/");
    return NextResponse.json({
      success: true,
      message: "Garment products and categories updated successfully.",
      data: {
        products: await ContentRepository.getGarmentProducts(),
        categories: await ContentRepository.getGarmentCategories(),
      },
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to update garments content." },
      { status: 500 }
    );
  }
}
