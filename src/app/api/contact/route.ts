import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const { name, email, service, message } = await request.json();

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    if (process.env.NODE_ENV === "development") {
      console.log("📨 Attempting to send email (development). SMTP host/port visible in development only.");
      console.log("SMTP_HOST:", process.env.SMTP_HOST);
      console.log("SMTP_PORT:", process.env.SMTP_PORT);
    }

    // Configure email transporter with more options
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: parseInt(process.env.SMTP_PORT || "587"),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD
      },
      // Additional options for Gmail
      tls: {
        rejectUnauthorized: false
      },
      connectionTimeout: 10000 // 10 seconds
    });

    // Verify connection config
    await transporter.verify();

    if (process.env.NODE_ENV === "development") console.log("✅ SMTP Connection verified");

    // Email content
    const mailOptions = {
      from:
        process.env.SMTP_FROM ||
        `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_EMAIL || "mr.aashishpathak.official@gmail.com",
      subject: `New Contact Form Submission from ${name}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: linear-gradient(135deg, #10b981, #059669); color: white; padding: 20px; border-radius: 8px 8px 0 0; }
              .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
              .field { margin-bottom: 20px; }
              .label { font-weight: bold; color: #374151; display: block; margin-bottom: 5px; }
              .value { background: white; padding: 10px; border-radius: 4px; border: 1px solid #e5e7eb; }
              .badge { display: inline-block; background: #10b981; color: white; padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: bold; }
              .footer { margin-top: 20px; font-size: 12px; color: #6b7280; text-align: center; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h2 style="margin: 0;">✨ New Contact Form Submission</h2>
                <p style="margin: 5px 0 0; opacity: 0.9;">Portfolio Contact</p>
              </div>
              <div class="content">
                <div class="field">
                  <span class="label">👤 Name</span>
                  <div class="value">${name}</div>
                </div>
                <div class="field">
                  <span class="label">📧 Email</span>
                  <div class="value"><a href="mailto:${email}">${email}</a></div>
                </div>
                ${
                  service
                    ? `
                  <div class="field">
                    <span class="label">🔧 Service Type</span>
                    <div class="value"><span class="badge">${service}</span></div>
                  </div>
                `
                    : ""
                }
                <div class="field">
                  <span class="label">💬 Message</span>
                  <div class="value" style="white-space: pre-wrap;">${message}</div>
                </div>
                <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
                  <p style="margin: 0; font-size: 14px; color: #6b7280;">
                    <strong>📅 Submitted:</strong> ${new Date().toLocaleString(
                      "en-US",
                      {
                        timeZone: "Asia/Kolkata",
                        dateStyle: "full",
                        timeStyle: "long"
                      }
                    )}
                  </p>
                </div>
              </div>
              <div class="footer">
                <p>This message was sent from your portfolio contact form.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `
        New Contact Form Submission
        
        Name: ${name}
        Email: ${email}
        ${service ? `Service: ${service}` : ""}
        Message: ${message}
        
        Submitted: ${new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" })}
      `
    };

    // Send email
    if (process.env.NODE_ENV === "development") console.log("📤 Sending main email...");
    await transporter.sendMail(mailOptions);
    if (process.env.NODE_ENV === "development") console.log("✅ Main email sent");

    // Send auto-reply to the user
    const autoReplyOptions = {
      from:
        process.env.SMTP_FROM || `"Aashish Pathak" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "Thank you for reaching out!",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: linear-gradient(135deg, #10b981, #059669); color: white; padding: 20px; border-radius: 8px 8px 0 0; }
              .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
              .signature { margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h2 style="margin: 0;">👋 Thanks for reaching out!</h2>
              </div>
              <div class="content">
                <p>Hi ${name},</p>
                <p>Thank you for getting in touch. I've received your message and will get back to you within <strong>24-48 hours</strong>.</p>
                <p>Here's a copy of what you sent:</p>
                <div style="background: white; padding: 15px; border-radius: 4px; border: 1px solid #e5e7eb; margin: 15px 0;">
                  <p style="margin: 0; white-space: pre-wrap;">${message}</p>
                </div>
                <div class="signature">
                  <p style="margin: 0;"><strong>Aashish Pathak</strong></p>
                  <p style="margin: 0; color: #6b7280; font-size: 14px;">Full-Stack Developer & AI Enthusiast</p>
                  <p style="margin: 0; color: #6b7280; font-size: 14px;">
                    <a href="https://aashishpathak.dev" style="color: #10b981; text-decoration: none;">Portfolio</a> • 
                    <a href="https://linkedin.com/in/aashish-pathak" style="color: #10b981; text-decoration: none;">LinkedIn</a>
                  </p>
                </div>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `
        Thanks for reaching out, ${name}!
        
        I've received your message and will get back to you within 24-48 hours.
        
        Your message:
        ${message}
        
        Best regards,
        Aashish Pathak
        Full-Stack Developer & AI Enthusiast
      `
    };

    if (process.env.NODE_ENV === "development") console.log("📤 Sending auto-reply...");
    await transporter.sendMail(autoReplyOptions);
    if (process.env.NODE_ENV === "development") console.log("✅ Auto-reply sent");

    return NextResponse.json(
      { message: "Email sent successfully" },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error("❌ Contact form error:", error);

    // Normalize unknown error to an object with optional code/message
    const err =
      typeof error === "object" && error !== null
        ? (error as { code?: string; message?: string })
        : { message: String(error) };

    // Return more specific error message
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

    const responseBody: { error: string; details?: string } = { error: errorMessage };
    if (process.env.NODE_ENV === "development") {
      responseBody.details = err.message ?? String(err);
    }

    return NextResponse.json(responseBody, { status: 500 });
  }
}
