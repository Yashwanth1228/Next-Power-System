import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ success: false, message: "QA Quality Assurance route removed. Use /api/admin/cms/faq for Questions & Answers." }, { status: 410 });
}
