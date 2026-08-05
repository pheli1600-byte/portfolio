import { NextResponse } from "next/server";

/**
 * This is a stub. Wire it up to a real provider before deploying:
 *   - Resend (resend.com) — simplest, generous free tier
 *   - Formspree — zero backend code needed, can replace this route entirely
 *   - Nodemailer + your own SMTP
 *
 * For now this just validates input and logs it server-side so the form
 * doesn't silently fail during development.
 */
export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    // TODO: replace with a real email send, e.g.:
    // await resend.emails.send({
    //   from: "portfolio@yourdomain.com",
    //   to: siteConfig.email,
    //   subject: `Portfolio contact from ${name}`,
    //   text: message,
    //   replyTo: email,
    // });
    console.log("Contact form submission:", { name, email, message });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
