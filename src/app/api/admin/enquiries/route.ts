import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { AUTH_COOKIE_NAME, parseSessionToken } from "@/lib/auth";
import { ContentRepository } from "@/lib/cms/cmsRepository";

async function verifyAdmin() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(AUTH_COOKIE_NAME);
  const session = sessionCookie?.value ? parseSessionToken(sessionCookie.value) : null;
  return session && session.user ? session.user : null;
}

export async function GET(request: Request) {
  const user = await verifyAdmin();
  if (!user) {
    return NextResponse.json({ success: false, message: "Unauthorized." }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search") || undefined;
  const status = searchParams.get("status") || undefined;
  const division = searchParams.get("division") || undefined;
  const priority = searchParams.get("priority") || undefined;
  const page = parseInt(searchParams.get("page") || "1", 10);
  const limit = parseInt(searchParams.get("limit") || "20", 10);

  const result = await ContentRepository.getEnquiries({
    search,
    status,
    division,
    priority,
    page,
    limit,
  });

  const counts = await ContentRepository.getEnquiryCounts();

  return NextResponse.json({
    success: true,
    data: {
      items: result.items,
      total: result.total,
      page: result.page,
      totalPages: result.totalPages,
      counts,
    },
  });
}

export async function POST(request: Request) {
  const user = await verifyAdmin();
  if (!user) {
    return NextResponse.json({ success: false, message: "Unauthorized." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { action, id, status, priority, noteText } = body;

    if (!id) {
      return NextResponse.json({ success: false, message: "Enquiry ID required." }, { status: 400 });
    }

    if (action === "updateStatus" && status) {
      const updated = await ContentRepository.updateEnquiryStatus(id, status);
      return NextResponse.json({
        success: true,
        message: `Status updated to ${status}.`,
        data: updated,
      });
    }

    if (action === "updatePriority" && priority) {
      const updated = await ContentRepository.updateEnquiryPriority(id, priority);
      return NextResponse.json({
        success: true,
        message: `Priority updated to ${priority}.`,
        data: updated,
      });
    }

    if (action === "addNote" && noteText) {
      const updated = await ContentRepository.addEnquiryNote(id, noteText, user.name || "Admin");
      return NextResponse.json({
        success: true,
        message: "Internal note added successfully.",
        data: updated,
      });
    }

    if (action === "archive") {
      const updated = await ContentRepository.archiveEnquiry(id);
      return NextResponse.json({
        success: true,
        message: "Enquiry archived successfully.",
        data: updated,
      });
    }

    return NextResponse.json({ success: false, message: "Invalid action requested." }, { status: 400 });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to update enquiry." },
      { status: 500 }
    );
  }
}
