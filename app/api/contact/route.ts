import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  spend?: string;
  service?: string;
  message?: string;
}

const TARGET_EMAIL = process.env.CONTACT_TO_EMAIL || "info@adyguru.com";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request): Promise<NextResponse> {
  try {
    const body = (await request.json()) as ContactPayload;

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const company = body.company?.trim() ?? "";
    const spend = body.spend?.trim() ?? "10k-25k";
    const service = body.service?.trim() ?? "meta-ads";
    const message = body.message?.trim() ?? "";

    if (!name || !email || !company || !message) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const smtpUser = process.env.SMTP_USER || TARGET_EMAIL;
    const smtpPass = process.env.SMTP_PASS;

    if (!smtpPass) {
      return NextResponse.json(
        {
          error:
            "Email service is not configured yet. Please set SMTP_PASS (Gmail App Password) in .env.local.",
        },
        { status: 500 }
      );
    }

    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const refId = `ADY-${Math.floor(100000 + Math.random() * 900000)}`;

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone || "Not provided");
    const safeCompany = escapeHtml(company);
    const safeService = escapeHtml(service);
    const safeSpend = escapeHtml(spend);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

    await transporter.sendMail({
      from: `"AdyGuru Website" <${smtpUser}>`,
      to: TARGET_EMAIL,
      replyTo: email,
      subject: `[${refId}] New Growth Inquiry from ${name} (${company})`,
      text: [
        `Reference ID: ${refId}`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || "Not provided"}`,
        `Company / Website: ${company}`,
        `Primary Service: ${service}`,
        `Monthly Ad Budget: $${spend}/mo`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #09090d; color: #f5f5f7; border: 1px solid #d4af37; border-radius: 12px; padding: 24px;">
          <h2 style="color: #f3d993; margin: 0 0 8px;">New Growth Inquiry — ${refId}</h2>
          <p style="color: #b8b8c4; font-size: 13px; margin: 0 0 20px;">Submitted via AdyGuru Contact Form</p>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 8px 0; color: #a1a1aa; width: 160px;">Name</td><td style="padding: 8px 0; color: #ffffff; font-weight: 600;">${safeName}</td></tr>
            <tr><td style="padding: 8px 0; color: #a1a1aa;">Email</td><td style="padding: 8px 0;"><a href="mailto:${safeEmail}" style="color: #f3d993;">${safeEmail}</a></td></tr>
            <tr><td style="padding: 8px 0; color: #a1a1aa;">Phone</td><td style="padding: 8px 0; color: #ffffff;">${safePhone}</td></tr>
            <tr><td style="padding: 8px 0; color: #a1a1aa;">Company / Website</td><td style="padding: 8px 0; color: #ffffff;">${safeCompany}</td></tr>
            <tr><td style="padding: 8px 0; color: #a1a1aa;">Primary Service</td><td style="padding: 8px 0; color: #ffffff;">${safeService}</td></tr>
            <tr><td style="padding: 8px 0; color: #a1a1aa;">Monthly Ad Budget</td><td style="padding: 8px 0; color: #f3d993; font-weight: 600;">$${safeSpend}/mo</td></tr>
          </table>
          <div style="margin-top: 20px; padding: 16px; background: #121218; border-radius: 8px; border: 1px solid rgba(212,175,55,0.25);">
            <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; color: #e5c77a; margin-bottom: 8px;">Message</div>
            <div style="font-size: 14px; line-height: 1.6; color: #e4e4ec;">${safeMessage}</div>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ ok: true, refId });
  } catch (error) {
    console.error("Contact form email error:", error);
    return NextResponse.json(
      { error: "Unable to send message right now. Please try again or email info@adyguru.com directly." },
      { status: 500 }
    );
  }
}
