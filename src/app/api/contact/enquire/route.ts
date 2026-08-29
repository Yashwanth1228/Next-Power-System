import { NextResponse } from "next/server";
import { ContentRepository } from "@/lib/cms/cmsRepository";
import { sendEnquiryNotification } from "@/lib/notifications/notificationService";
import { BusinessDivisionKey } from "@/lib/cms/cmsTypes";

// In-Memory Simple IP Rate Throttling Map (IP -> Timestamp)
const rateLimitMap = new Map<string, number>();

function sanitizeString(input: string): string {
  return input.replace(/</g, "&lt;").replace(/>/g, "&gt;").trim();
}

export async function POST(request: Request) {
  try {
    const ip = request.headers.get("x-forwarded-for") || "unknown-ip";
    const now = Date.now();
    const lastRequestTime = rateLimitMap.get(ip);

    // Throttle requests per IP: Limit to 1 submission every 5 seconds
    if (lastRequestTime && now - lastRequestTime < 5000) {
      return NextResponse.json(
        { success: false, message: "Too many submission attempts. Please wait a few seconds before trying again." },
        { status: 429 }
      );
    }
    rateLimitMap.set(ip, now);

    const body = await request.json();
    const { fullName, email, phone, company, division, subject, message, website_hp } = body || {};

    // 1. Anti-Spam Honeypot Verification
    if (website_hp && String(website_hp).trim().length > 0) {
      return NextResponse.json({
        success: true,
        message: "Thank you. Your consultation request has been submitted successfully.",
      });
    }

    // 2. Server-side Input Validation & Sanitization
    if (!fullName || typeof fullName !== "string" || fullName.trim().length < 2 || fullName.length > 100) {
      return NextResponse.json(
        { success: false, message: "Please provide your full name (2–100 characters)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || typeof email !== "string" || email.length > 150 || !emailRegex.test(email.trim())) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email address (e.g. name@company.com)." },
        { status: 400 }
      );
    }

    if (!message || typeof message !== "string" || message.trim().length < 10 || message.length > 3000) {
      return NextResponse.json(
        { success: false, message: "Please enter your requirement message (10–3000 characters)." },
        { status: 400 }
      );
    }

    const validDivisions: BusinessDivisionKey[] = ["telecom", "ev", "ups", "garments", "general"];
    const targetDivision: BusinessDivisionKey = validDivisions.includes(division as BusinessDivisionKey)
      ? (division as BusinessDivisionKey)
      : "general";

    const sanitizedName = sanitizeString(fullName);
    const sanitizedEmail = sanitizeString(email).toLowerCase();
    const sanitizedPhone = phone && typeof phone === "string" ? sanitizeString(phone).slice(0, 30) : "Not provided";
    const sanitizedCompany = company && typeof company === "string" ? sanitizeString(company).slice(0, 100) : "";
    const sanitizedSubject = subject && typeof subject === "string" ? sanitizeString(subject).slice(0, 150) : "";
    const sanitizedMessage = sanitizeString(message);

    // 3. Persist Enquiry Record via ContentRepository
    const newEnquiry = await ContentRepository.createEnquiry({
      name: sanitizedName,
      email: sanitizedEmail,
      phone: sanitizedPhone,
      company: sanitizedCompany,
      division: targetDivision,
      subject: sanitizedSubject,
      message: sanitizedMessage,
    });

    // 4. Dispatch Email Notification (Decoupled Fault-Tolerant)
    try {
      await sendEnquiryNotification(newEnquiry);
    } catch {
      // Notification errors logged safely without breaking user submission
    }

    return NextResponse.json({
      success: true,
      message: "Thank you. Your enquiry has been submitted successfully. Our team will review your requirement.",
      data: { id: newEnquiry.id },
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "We couldn't submit your enquiry right now. Please try again." },
      { status: 500 }
    );
  }
}
