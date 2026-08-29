import { Resend } from "resend";
import { Enquiry } from "@/lib/cms/cmsTypes";

const resendApiKey = process.env.RESEND_API_KEY || "";
const resendClient = resendApiKey ? new Resend(resendApiKey) : null;

const clientBusinessEmail =
  process.env.CONTACT_EMAIL || process.env.ENQUIRY_NOTIFICATION_EMAIL || "";

const fromEmail =
  process.env.FROM_EMAIL ||
  process.env.RESEND_FROM_EMAIL ||
  "Next Power System <onboarding@resend.dev>";

export async function sendEnquiryNotification(
  enquiry: Enquiry
): Promise<{ success: boolean; message: string }> {
  if (!resendClient) {
    console.log(
      `[NotificationService] RESEND_API_KEY not configured in environment. Enquiry stored safely in MongoDB: ID ${enquiry.id} (${enquiry.name} - ${enquiry.divisionLabel})`
    );
    return {
      success: true,
      message: "Notification skipped: RESEND_API_KEY environment variable not configured.",
    };
  }

  try {
    // 1. Send Notification Email to Client's Business Email Inbox
    if (clientBusinessEmail) {
      const res1 = await resendClient.emails.send({
        from: fromEmail,
        to: [clientBusinessEmail],
        subject: `New Enquiry — Next Power System`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #0F172A; border: 1px solid #E2E8F0; border-radius: 12px; padding: 24px;">
            <div style="border-bottom: 2px solid #EA580C; padding-bottom: 12px; margin-bottom: 20px;">
              <h2 style="color: #0F172A; margin: 0; font-size: 20px;">New Website Enquiry Received</h2>
              <p style="color: #64748B; font-size: 12px; margin-top: 4px;">Next Power System — Public Contact Form</p>
            </div>
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr>
                <td style="padding: 8px 0; font-weight: bold; width: 140px; color: #475569;">Customer Name:</td>
                <td style="padding: 8px 0;">${enquiry.name}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #475569;">Email Address:</td>
                <td style="padding: 8px 0;"><a href="mailto:${enquiry.email}" style="color: #EA580C; text-decoration: none;">${enquiry.email}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #475569;">Phone Number:</td>
                <td style="padding: 8px 0;">${enquiry.phone || "Not provided"}</td>
              </tr>
              ${
                enquiry.company
                  ? `<tr>
                <td style="padding: 8px 0; font-weight: bold; color: #475569;">Company:</td>
                <td style="padding: 8px 0;">${enquiry.company}</td>
              </tr>`
                  : ""
              }
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #475569;">Division:</td>
                <td style="padding: 8px 0;"><span style="background: #FFF7ED; color: #C2410C; border: 1px solid #FFEDD5; padding: 2px 8px; border-radius: 6px; font-size: 12px; font-weight: bold;">${enquiry.divisionLabel}</span></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #475569;">Submission Date:</td>
                <td style="padding: 8px 0;">${new Date(enquiry.createdAt).toLocaleString()}</td>
              </tr>
            </table>
            <div style="margin-top: 20px; background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 16px;">
              <p style="margin: 0 0 8px 0; font-weight: bold; font-size: 13px; color: #334155;">Requirement Details / Message:</p>
              <p style="margin: 0; font-size: 14px; white-space: pre-wrap; color: #0F172A;">${enquiry.message}</p>
            </div>
            <p style="margin-top: 24px; font-size: 12px; color: #64748B; border-top: 1px solid #E2E8F0; padding-top: 12px;">
              Please contact the customer at your earliest convenience.
            </p>
          </div>
        `,
      });

      if (res1.error) {
        console.error("[NotificationService] Resend Client Business Email Error:", res1.error);
      } else {
        console.log(`[NotificationService] Sent client business notification to ${clientBusinessEmail}`);
      }
    }

    // 2. Send Automated Confirmation Email to Customer
    if (enquiry.email) {
      const res2 = await resendClient.emails.send({
        from: fromEmail,
        to: [enquiry.email],
        subject: `We've Received Your Enquiry — Next Power System`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #0F172A; border: 1px solid #E2E8F0; border-radius: 12px; padding: 24px;">
            <div style="border-bottom: 2px solid #EA580C; padding-bottom: 12px; margin-bottom: 20px;">
              <h2 style="color: #0F172A; margin: 0; font-size: 20px;">Next Power System</h2>
              <p style="color: #64748B; font-size: 12px; margin-top: 4px;">Technical Engineering & Power Services</p>
            </div>
            <p style="font-size: 15px; margin-bottom: 16px;">Hello ${enquiry.name},</p>
            <p style="font-size: 14px; line-height: 1.6; color: #334155;">
              Thank you for contacting Next Power System. We've received your enquiry successfully regarding <strong>${enquiry.divisionLabel}</strong>.
            </p>
            <p style="font-size: 14px; line-height: 1.6; color: #334155;">
              Our technical team will review your requirement details and get in touch with you shortly.
            </p>
            <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #E2E8F0; color: #64748B; font-size: 13px;">
              <p style="margin: 0; font-weight: bold; color: #0F172A;">Regards,</p>
              <p style="margin: 4px 0 0 0;">Next Power System</p>
              <p style="margin: 2px 0 0 0; font-size: 11px; color: #94A3B8;">Proprietor: Dhanraj R.N.</p>
            </div>
          </div>
        `,
      });

      if (res2.error) {
        console.error("[NotificationService] Resend Customer Email Error:", res2.error);
      } else {
        console.log(`[NotificationService] Sent customer confirmation to ${enquiry.email}`);
      }
    }

    return {
      success: true,
      message: "Notification & customer confirmation emails dispatched via Resend.",
    };
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : String(err);
    console.error("[NotificationService] Resend email dispatch failed:", errorMessage);
    return {
      success: false,
      message: `Failed to dispatch email notification: ${errorMessage}`,
    };
  }
}
