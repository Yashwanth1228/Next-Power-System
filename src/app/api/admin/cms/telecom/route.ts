import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { ContentRepository } from "@/lib/cms/cmsRepository";

export async function GET() {
  const units = await ContentRepository.getTelecomUnits();
  const services = await ContentRepository.getTelecomServices();
  return NextResponse.json({
    success: true,
    data: { units, services },
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (body && Array.isArray(body.units)) {
      await ContentRepository.saveTelecomUnits(body.units);
    }

    if (body && Array.isArray(body.services)) {
      await ContentRepository.saveTelecomServices(body.services);
    }

    revalidatePath("/telecom-services");
    revalidatePath("/");
    return NextResponse.json({
      success: true,
      message: "Telecom PIU units and services updated successfully.",
      data: {
        units: await ContentRepository.getTelecomUnits(),
        services: await ContentRepository.getTelecomServices(),
      },
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to update telecom services." },
      { status: 500 }
    );
  }
}
