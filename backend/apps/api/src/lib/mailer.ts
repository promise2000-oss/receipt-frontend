import nodemailer from "nodemailer";
import { env } from "./env";

export async function sendPasswordResetEmail(email: string, resetUrl: string): Promise<void> {
  if (
    env.mailDriver !== "smtp" ||
    !env.smtp.host ||
    !env.smtp.user ||
    !env.smtp.pass
  ) {
    throw new Error("SMTP email delivery is not configured.");
  }

  const transporter = nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.secure,
    auth: { user: env.smtp.user, pass: env.smtp.pass },
  });

  await transporter.sendMail({
    from: env.mailFrom,
    to: email,
    subject: "Reset your Folio password",
    text: [
      "We received a request to reset your Folio password.",
      "",
      "Use this secure, single-use link within 30 minutes:",
      resetUrl,
      "",
      "If you did not request this, you can safely ignore this email.",
    ].join("\n"),
    html: `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#17211d">
      <h1 style="font-size:24px">Reset your Folio password</h1>
      <p>We received a request to reset the password for your Folio account.</p>
      <p><a href="${resetUrl}" style="display:inline-block;padding:13px 20px;background:#087f5b;color:#fff;text-decoration:none;border-radius:8px">Reset password</a></p>
      <p>This link expires in 30 minutes and can only be used once.</p>
      <p>If you did not request this, you can safely ignore this email.</p>
    </div>`,
  });
}