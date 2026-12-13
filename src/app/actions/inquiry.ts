"use server";

import { Resend } from "resend";

export type InquiryTrack = "B2B" | "B2C";

export interface InquiryState {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Partial<Record<"name" | "email" | "details" | "company", string>>;
}

const resend = new Resend(process.env.RESEND_API_KEY);

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function submitInquiryAction(
  _prevState: InquiryState,
  formData: FormData
): Promise<InquiryState> {
  const botTrap = String(formData.get("website_url") ?? "").trim();
  if (botTrap.length > 0) {
    return { status: "success", message: "Thank you. Your request has been received." };
  }

  const track = (formData.get("track") === "B2C" ? "B2C" : "B2B") as InquiryTrack;
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const company = String(formData.get("company") ?? "").trim();
  const topic = String(formData.get("topic") ?? "").trim();
  const budgetOrPlan = String(formData.get("budgetOrPlan") ?? "").trim();
  const details = String(formData.get("details") ?? "").trim();

  const fieldErrors: InquiryState["fieldErrors"] = {};

  if (name.length < 2) {
    fieldErrors.name = "Please enter your full name.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    fieldErrors.email = "Please enter a valid work or personal email.";
  }
  if (track === "B2B" && company.length < 2) {
    fieldErrors.company = "Please provide your company or organization name.";
  }
  if (details.length < 15) {
    fieldErrors.details = "Please share a few details (at least 15 characters).";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Please review the highlighted fields below.",
      fieldErrors,
    };
  }

  const fromAddress =
    process.env.RESEND_FROM_EMAIL ?? "TekPillars Services <onboarding@resend.dev>";
  const internalRecipient =
    track === "B2B"
      ? process.env.B2B_INBOX_EMAIL ?? "solutions@tekpillars.com"
      : process.env.B2C_INBOX_EMAIL ?? "support@tekpillars.com";

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeCompany = escapeHtml(company);
  const safeTopic = escapeHtml(topic);
  const safeScope = escapeHtml(budgetOrPlan);
  const safeDetails = escapeHtml(details).replace(/\n/g, "<br />");

  const internalSubject =
    track === "B2B"
      ? `[B2B Lead] ${company} — ${topic}`
      : `[Client Product] ${topic} — ${budgetOrPlan}`;

  const internalHtml = `
    <div style="font-family: Arial, sans-serif; color: #0f172a; line-height: 1.6;">
      <h2 style="margin-bottom: 8px;">New ${track} Inquiry — TekPillars Services</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
        <tr><td style="padding: 6px 0; font-weight: bold;">Track:</td><td>${track}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Name:</td><td>${safeName}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Email:</td><td>${safeEmail}</td></tr>
        ${
          track === "B2B"
            ? `<tr><td style="padding: 6px 0; font-weight: bold;">Company:</td><td>${safeCompany}</td></tr>`
            : ""
        }
        <tr><td style="padding: 6px 0; font-weight: bold;">${
          track === "B2B" ? "Solution Area" : "Client Platform"
        }:</td><td>${safeTopic}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">${
          track === "B2B" ? "Engagement Model" : "Request Type"
        }:</td><td>${safeScope}</td></tr>
      </table>
      <hr style="margin: 16px 0; border: none; border-top: 1px solid #e2e8f0;" />
      <p style="font-weight: bold; margin-bottom: 4px;">Details:</p>
      <p style="background: #f8fafc; padding: 12px; border-radius: 6px;">${safeDetails}</p>
    </div>
  `;

  const confirmationHtml = `
    <div style="font-family: Arial, sans-serif; color: #0f172a; line-height: 1.6;">
      <p>Hi ${safeName},</p>
      <p>Thank you for reaching out to <strong>TekPillars Services</strong> regarding <strong>${safeTopic}</strong>.</p>
      <p>${
        track === "B2B"
          ? "Our solutions architecture team has received your project brief and will respond within one business day."
          : "Our product team has received your request and will follow up shortly."
      }</p>
      <p style="margin-top: 20px;">Best regards,<br /><strong>TekPillars Services Team</strong></p>
    </div>
  `;

  try {
    const [teamEmailResult] = await Promise.allSettled([
      resend.emails.send({
        from: fromAddress,
        to: [internalRecipient],
        replyTo: email,
        subject: internalSubject,
        html: internalHtml,
      }),
      resend.emails.send({
        from: fromAddress,
        to: [email],
        subject: `We received your ${track === "B2B" ? "consultation request" : "inquiry"} — TekPillars Services`,
        html: confirmationHtml,
      }),
    ]);

    if (
      teamEmailResult.status === "rejected" ||
      teamEmailResult.value.error
    ) {
      throw new Error(
        teamEmailResult.status === "rejected"
          ? String(teamEmailResult.reason)
          : teamEmailResult.value.error?.message
      );
    }

    return {
      status: "success",
      message:
        track === "B2B"
          ? "Thank you. Our solutions architecture team will review your brief and respond within 1 business day."
          : "Thank you. Our product team has received your message and will follow up shortly.",
    };
  } catch (err) {
    console.error("[Resend Inquiry Error]", err);
    return {
      status: "error",
      message: "Unable to send your inquiry right now. Please try again shortly.",
    };
  }
}
