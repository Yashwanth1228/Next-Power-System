import { NextResponse } from "next/server";
import { ContentRepository } from "@/lib/cms/cmsRepository";

export async function GET() {
  const units = ContentRepository.getTelecomUnits();
  const services = ContentRepository.getTelecomServices();
  return NextResponse.json({
    success: true,
    data: { units, services },
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (body && Array.isArray(body.units)) {
      ContentRepository.saveTelecomUnits(body.units);
    }

    if (body && Array.isArray(body.services)) {
      ContentRepository.saveTelecomServices(body.services);
    }

    return NextResponse.json({
      success: true,
      message: "Telecom PIU units and services updated successfully.",
      data: {
        units: ContentRepository.getTelecomUnits(),
        services: ContentRepository.getTelecomServices(),
      },
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to update telecom services." },
      { status: 500 }
    );
  }
}
