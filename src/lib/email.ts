import nodemailer from "nodemailer";

type SendContactEmailInput = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Sends a portfolio contact email via server-only SMTP environment variables.
 */
export async function sendContactEmail({
  name,
  email,
  subject,
  message,
}: SendContactEmailInput): Promise<void> {
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASSWORD;
  const contactRecipient =
    process.env.CONTACT_EMAIL || "mr.aashishpathak.official@gmail.com";

  if (!smtpUser || !smtpPass) {
    throw new Error("Email transport is not configured.");
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number.parseInt(process.env.SMTP_PORT || "587", 10),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
    connectionTimeout: 10000,
  });

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject || "General enquiry");
  const safeMessage = escapeHtml(message);

  await transporter.sendMail({
    from: process.env.SMTP_FROM || `"Portfolio Contact" <${smtpUser}>`,
    to: contactRecipient,
    replyTo: email,
    subject: `[Portfolio] ${subject || "New enquiry"} — ${name}`,
    text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || "General enquiry"}\n\n${message}`,
    html: `
      <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 600px; margin: 0 auto; color: #151b27;">
        <h2 style="margin-bottom: 16px;">New Portfolio Contact</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Subject:</strong> ${safeSubject}</p>
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
        <p style="white-space: pre-wrap; line-height: 1.6;">${safeMessage}</p>
      </div>
    `,
  });
}
