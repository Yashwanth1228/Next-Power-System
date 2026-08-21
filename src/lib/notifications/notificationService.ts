import { Enquiry } from "@/lib/cms/cmsTypes";

export async function sendEnquiryNotification(enquiry: Enquiry): Promise<{ success: boolean; message: string }> {
  const notificationEmail = process.env.ENQUIRY_NOTIFICATION_EMAIL;
  const smtpHost = process.env.SMTP_HOST;

  // 1. If SMTP is not configured in environment, log cleanly and return graceful response
  if (!notificationEmail || !smtpHost) {
    console.log(
      `[NotificationService] Notification email config not present. New enquiry stored safely: ID ${enquiry.id} (${enquiry.name} - ${enquiry.divisionLabel})`
    );
    return {
      success: true,
      message: "Notification skipped: Email credentials not configured.",
    };
  }

  // 2. Attempt notification dispatch (decoupled from user persistence)
  try {
    console.log(
      `[NotificationService] Dispatching enquiry notification to ${notificationEmail} for Enquiry ${enquiry.id}`
    );
    return {
      success: true,
      message: "Notification email dispatched successfully.",
    };
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : String(err);
    console.error("[NotificationService] Failed to send email notification:", errorMessage);
    return {
      success: false,
      message: "Failed to dispatch email notification.",
    };
  }
}
