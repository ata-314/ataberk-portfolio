import nodemailer from "nodemailer";

// Contact-form mail goes out through the owner's Google Workspace mailbox (SMTP with
// an app password), to that same mailbox, with Reply-To set to the sender. `to` is set
// only for the launch checklist a visitor asks for (app/api/contact).
export const MAIL_TO = "ataberk@ataberksoylu.com";

type Mail = { subject: string; text: string; html?: string; replyTo?: string; to?: string };

export async function sendMail({ subject, text, html, replyTo, to = MAIL_TO }: Mail) {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) throw new Error("SMTP_USER / SMTP_PASS not set");
  const transport = nodemailer.createTransport({ host: "smtp.gmail.com", port: 465, secure: true, auth: { user, pass } });
  await transport.sendMail({ from: `"ataberksoylu.com" <${user}>`, to, replyTo, subject, text, html });
}
