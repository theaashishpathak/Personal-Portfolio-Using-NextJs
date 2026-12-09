import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const service =
      typeof body?.service === "string" ? body.service.trim() : "";
    const message =
      typeof body?.message === "string" ? body.message.trim() : "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email) || email.length > 254) {
      return NextResponse.json(
        { error: "Please provide a valid email address" },
        { status: 400 }
      );
    }

    if (name.length > 100 || service.length > 100 || message.length > 500) {
      return NextResponse.json(
        { error: "Input exceeds allowed length" },
        { status: 400 }
      );
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeService = escapeHtml(service);
    const safeMessage = escapeHtml(message);

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: parseInt(process.env.SMTP_PORT || "587", 10),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD
      },
      connectionTimeout: 10000
    });

    await transporter.verify();

    const submittedAt = new Date().toLocaleString("en-US", {
      timeZone: "Asia/Kolkata",
      dateStyle: "full",
      timeStyle: "long"
    });

    const mailOptions = {
      from:
        process.env.SMTP_FROM ||
        `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_EMAIL || "mr.aashishpathak.official@gmail.com",
      replyTo: sanitizeHeader(email),
      subject: `New Portfolio Brief from ${sanitizeHeader(name)}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #18181b; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: #09090b; color: #fafafa; padding: 20px; border-radius: 12px 12px 0 0; }
              .content { background: #fafafa; padding: 28px; border: 1px solid #e4e4e7; border-top: 0; border-radius: 0 0 12px 12px; }
              .field { margin-bottom: 18px; }
              .label { font-weight: bold; color: #52525b; display: block; margin-bottom: 4px; font-size: 12px; text-transform: uppercase; }
              .value { background: #ffffff; padding: 10px 12px; border-radius: 8px; border: 1px solid #e4e4e7; }
              .footer { margin-top: 18px; font-size: 12px; color: #71717a; text-align: center; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h2 style="margin: 0;">New Contact Brief</h2>
                <p style="margin: 4px 0 0; opacity: 0.8; font-size: 13px;">Aashish Pathak Portfolio</p>
              </div>
              <div class="content">
                <div class="field">
                  <span class="label">Name</span>
                  <div class="value">${safeName}</div>
                </div>
                <div class="field">
                  <span class="label">Email</span>
                  <div class="value"><a href="mailto:${safeEmail}">${safeEmail}</a></div>
                </div>
                ${
                  safeService
                    ? `<div class="field">
                        <span class="label">Topic</span>
                        <div class="value">${safeService}</div>
                      </div>`
                    : ""
                }
                <div class="field">
                  <span class="label">Message</span>
                  <div class="value" style="white-space: pre-wrap;">${safeMessage}</div>
                </div>
                <p style="margin: 16px 0 0; font-size: 12px; color: #71717a;">
                  Submitted: ${escapeHtml(submittedAt)}
                </p>
              </div>
              <div class="footer">
                <p>Sent from your portfolio contact form.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `New Portfolio Brief\n\nName: ${name}\nEmail: ${email}\n${
        service ? `Topic: ${service}\n` : ""
      }Message:\n${message}\n\nSubmitted: ${submittedAt}`
    };

    await transporter.sendMail(mailOptions);

    // Safe confirmation reply without echoing raw untrusted message body
    const autoReplyOptions = {
      from:
        process.env.SMTP_FROM || `"Aashish Pathak" <${process.env.SMTP_USER}>`,
      to: sanitizeHeader(email),
      subject: "Thanks for reaching out — Aashish Pathak",
      html: `
        <!DOCTYPE html>
        <html>
          <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #18181b;">
            <div style="max-width: 560px; margin: 0 auto; padding: 20px;">
              <h2 style="margin: 0 0 12px;">Thanks for reaching out, ${safeName}.</h2>
              <p>I've received your message and will get back to you within 24 hours.</p>
              <p style="margin-top: 24px; color: #52525b; font-size: 14px;">
                Best regards,<br />
                <strong>Aashish Pathak</strong><br />
                Software &amp; WordPress Developer
              </p>
            </div>
          </body>
        </html>
      `,
      text: `Thanks for reaching out, ${name}.\n\nI've received your message and will get back to you within 24 hours.\n\nBest regards,\nAashish Pathak\nSoftware & WordPress Developer`
    };

    try {
      await transporter.sendMail(autoReplyOptions);
    } catch (replyError) {
      if (process.env.NODE_ENV === "development") {
        console.warn("Auto-reply email failed:", replyError);
      }
    }

    return NextResponse.json(
      { message: "Email sent successfully" },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error("Contact form error:", error);

    const err =
      typeof error === "object" && error !== null
        ? (error as { code?: string; message?: string })
        : { message: String(error) };

    let errorMessage = "Failed to send email";
    if (err.code === "EAUTH") {
      errorMessage =
        "Email authentication failed. Please check your SMTP credentials.";
    } else if (err.code === "ESOCKET") {
      errorMessage =
        "Network connection failed. Please check your internet connection.";
    } else if (err.code === "ECONNECTION") {
      errorMessage =
        "Could not connect to email server. Please check your SMTP settings.";
    }

    const responseBody: { error: string; details?: string } = {
      error: errorMessage
    };
    if (process.env.NODE_ENV === "development") {
      responseBody.details = err.message ?? String(err);
    }

    return NextResponse.json(responseBody, { status: 500 });
  }
}
