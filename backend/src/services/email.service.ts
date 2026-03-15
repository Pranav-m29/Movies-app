import nodemailer from "nodemailer";
import { env } from "../config/env.js";

const transporter = env.smtpHost && env.smtpUser && env.smtpPass
  ? nodemailer.createTransport({
      host: env.smtpHost,
      port: env.smtpPort,
      auth: {
        user: env.smtpUser,
        pass: env.smtpPass
      }
    })
  : null;

export async function sendPlatformEmail(to: string, subject: string, html: string) {
  if (!transporter) {
    console.info(`[email stub] to=${to} subject=${subject}`);
    console.info(html);
    return;
  }

  await transporter.sendMail({
    from: env.emailFrom,
    to,
    subject,
    html
  });
}
