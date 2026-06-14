import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { gifts } from "@/lib/gifts";
import { generateGiftEmailHTML } from "@/lib/email-template";

export async function GET(request: NextRequest) {
  // Verify the request is from Vercel Cron
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Use IST (UTC+5:30) to determine the current date in India
  const nowUTC = new Date();
  const istOffset = 5.5 * 60 * 60 * 1000;
  const nowIST = new Date(nowUTC.getTime() + istOffset);

  const year = nowIST.getUTCFullYear();
  const month = nowIST.getUTCMonth(); // 0-indexed → June = 5
  const day = nowIST.getUTCDate();

  // Only send emails June 15–19, 2026
  if (year !== 2026 || month !== 5 || day < 15 || day > 19) {
    return NextResponse.json({
      message: "Not a gift day",
      debug: { year, month, day },
    });
  }

  const giftIndex = day - 15; // 0–4
  const gift = gifts[giftIndex];

  if (!gift) {
    return NextResponse.json({ message: "No gift found for today" });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL_FROM || "Birthday Surprise <onboarding@resend.dev>",
      to: "aaishakhan8840@gmail.com",
      subject: `🎁 Gift ${gift.day} Delivered Successfully! 💕`,
      html: generateGiftEmailHTML(gift),
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: `Gift ${gift.day} email sent!`,
      emailId: data?.id,
    });
  } catch (err) {
    console.error("Failed to send email:", err);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}
