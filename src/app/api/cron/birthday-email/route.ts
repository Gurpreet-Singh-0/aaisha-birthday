import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { generateBirthdayEmailHTML } from "@/lib/birthday-email-template";

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    const { data, error } = await resend.emails.send({
      from:
        process.env.EMAIL_FROM ||
        "Birthday Surprise <onboarding@resend.dev>",
      to: "aaishakhan8840@gmail.com",
      subject: "🎂 Happy Birthday Aaisha! 🎉💕",
      html: generateBirthdayEmailHTML(),
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: "Birthday email sent!",
      emailId: data?.id,
    });
  } catch (err) {
    console.error("Failed to send birthday email:", err);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}
