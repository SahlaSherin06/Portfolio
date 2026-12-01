import { NextResponse } from "next/server";
import { portfolioData } from "@/app/data/portfolio";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const subject = body.subject?.trim() || "Portfolio Inquiry";
  const message = body.message?.trim() ?? "";

  if (name.length < 2) {
    return NextResponse.json(
      { error: "Please enter your name (at least 2 characters)." },
      { status: 400 }
    );
  }

  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  if (message.length < 10) {
    return NextResponse.json(
      { error: "Please enter a message of at least 10 characters." },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const recipientEmail = process.env.CONTACT_TO_EMAIL || portfolioData.profile.email;

  if (resendApiKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
          to: [recipientEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject} — ${name}`,
          text: `From: ${name} (${email})\n\n${message}`,
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          { error: "Email delivery service rejected the request." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        delivered: true,
        message: "Your message has been sent successfully.",
      });
    } catch {
      return NextResponse.json(
        { error: "Failed to reach the email delivery service." },
        { status: 502 }
      );
    }
  }

  // Fallback preview response when RESEND_API_KEY is not configured yet
  return NextResponse.json({
    ok: true,
    delivered: false,
    message:
      "Message validated. Set RESEND_API_KEY in .env.local for automated email delivery, or email directly using the address on the left.",
  });
}
