import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

type LeadPayload = {
  name: string;
  email: string;
  company?: string;
  service?: string;
  timeline?: string;
  message: string;
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function normalizePayload(data: unknown): LeadPayload | null {
  if (!data || typeof data !== "object") {
    return null;
  }

  const input = data as Record<string, unknown>;
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim() : "";
  const company = typeof input.company === "string" ? input.company.trim() : "";
  const service = typeof input.service === "string" ? input.service.trim() : "";
  const timeline = typeof input.timeline === "string" ? input.timeline.trim() : "";
  const message = typeof input.message === "string" ? input.message.trim() : "";

  if (!name || !message || !isValidEmail(email)) {
    return null;
  }

  return { name, email, company, service, timeline, message };
}

function getSmtpConfig() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || "587");
  const secure = process.env.SMTP_SECURE === "true";
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || user;

  if (!host || !user || !pass || !to || !from || Number.isNaN(port)) {
    return null;
  }

  return { host, port, secure, user, pass, to, from };
}

async function pushToSheetsWebhook(payload: LeadPayload, submittedAt: string) {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  const dashboardKey = process.env.GOOGLE_SHEETS_DASHBOARD_KEY;
  if (!webhookUrl) {
    return;
  }

  try {
    await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...payload,
        submittedAt,
        dashboardKey,
      }),
    });
  } catch (error) {
    // Do not fail the lead if sheets logging fails.
    console.error("[lead-agent] sheets webhook failed", error);
  }
}

export async function POST(req: NextRequest) {
  const payload = normalizePayload(await req.json());
  if (!payload) {
    return NextResponse.json({ error: "Missing or invalid required fields." }, { status: 400 });
  }

  const smtpConfig = getSmtpConfig();
  if (!smtpConfig) {
    return NextResponse.json(
      { error: "Contact form email is not configured yet on the server." },
      { status: 500 }
    );
  }

  const transporter = nodemailer.createTransport({
    host: smtpConfig.host,
    port: smtpConfig.port,
    secure: smtpConfig.secure,
    auth: {
      user: smtpConfig.user,
      pass: smtpConfig.pass,
    },
  });

  const subject = `New website inquiry from ${payload.name}`;
  const submittedAt = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
  const textBody = [
    "You received a new inquiry from your portfolio website.",
    "",
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Company: ${payload.company || "Not provided"}`,
    `Service Needed: ${payload.service || "Not provided"}`,
    `Preferred Timeline: ${payload.timeline || "Not provided"}`,
    `Submitted At (IST): ${submittedAt}`,
    "",
    "Message:",
    payload.message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family:Segoe UI,Arial,sans-serif;line-height:1.55;color:#0f172a;max-width:640px;">
      <h2 style="margin-bottom:8px;">New Portfolio Inquiry</h2>
      <p style="margin-top:0;margin-bottom:16px;color:#475569;">A visitor has submitted the contact form.</p>
      <table style="width:100%;border-collapse:collapse;margin-bottom:16px;">
        <tr><td style="padding:6px 0;font-weight:600;">Name</td><td style="padding:6px 0;">${payload.name}</td></tr>
        <tr><td style="padding:6px 0;font-weight:600;">Email</td><td style="padding:6px 0;">${payload.email}</td></tr>
        <tr><td style="padding:6px 0;font-weight:600;">Company</td><td style="padding:6px 0;">${payload.company || "Not provided"}</td></tr>
        <tr><td style="padding:6px 0;font-weight:600;">Service Needed</td><td style="padding:6px 0;">${payload.service || "Not provided"}</td></tr>
        <tr><td style="padding:6px 0;font-weight:600;">Preferred Timeline</td><td style="padding:6px 0;">${payload.timeline || "Not provided"}</td></tr>
        <tr><td style="padding:6px 0;font-weight:600;">Submitted At (IST)</td><td style="padding:6px 0;">${submittedAt}</td></tr>
      </table>
      <div style="padding:12px;border:1px solid #cbd5e1;border-radius:8px;background:#f8fafc;white-space:pre-wrap;">${payload.message}</div>
    </div>
  `;

  try {
    await pushToSheetsWebhook(payload, submittedAt);

    await transporter.sendMail({
      from: smtpConfig.from,
      to: smtpConfig.to,
      replyTo: payload.email,
      subject,
      text: textBody,
      html: htmlBody,
    });

    return NextResponse.json({
      message: `Thank you, ${payload.name}! Your message was sent successfully. I will contact you within 24 hours.`,
    });
  } catch (error) {
    console.error("[lead-agent] email send failed", error);
    return NextResponse.json(
      { error: "We could not send your inquiry email right now. Please try again shortly." },
      { status: 500 }
    );
  }
}
