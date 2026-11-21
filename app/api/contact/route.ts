import { sql } from "@/lib/track/db";
import { networkOf } from "@/lib/track/network";
import { isBot, parseUa } from "@/lib/track/ua";
import { sendMail } from "@/lib/mail";
import { whatsappUrl } from "@/lib/whatsapp";
import { checklistMail, CHECKLIST_INTENT } from "@/content/checklist";

// Contact form (components/sections/ContactForm.tsx), the site review offer
// (components/contact/AuditOffer.tsx) and the launch checklist
// (components/contact/ChecklistOffer.tsx, kind "checklist": the list is mailed to the
// visitor). Every message is stored first, then mailed; a failed mail is recorded on
// the row and still shows in /stats.

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
const UUID = /^[0-9a-f-]{36}$/i;
const REF = /^[a-z0-9-]{1,64}$/;
const field = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");
// The quick forms don't ask for a name.
const NO_NAME = "—";

export async function POST(request: Request) {
  const ua = request.headers.get("user-agent") ?? "";
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "bad" }, { status: 400 });
  }

  // Bots: a hidden field people never see, and a form sent faster than anyone types.
  const elapsed = Number(body.elapsed);
  if (isBot(ua) || field(body.website, 200)) return Response.json({ ok: true });
  if (!(elapsed >= 3000)) return Response.json({ error: "fast" }, { status: 429 });

  const checklist = body.kind === "checklist";
  const name = field(body.name, 120) || NO_NAME;
  const email = field(body.email, 200);
  const company = field(body.company, 200) || null;
  const phone = field(body.phone, 40).replace(/[^\d+()\s-]/g, "") || null;
  const intent = checklist ? CHECKLIST_INTENT : field(body.intent, 80) || null;
  const message = field(body.message, 5000);
  const locale = field(body.locale, 5) || null;
  // One way back (email or a phone of 7+ digits); the checklist needs the email it is
  // sent to. Name and message are optional.
  const emailOk = EMAIL.test(email);
  if ((email && !emailOk) || (!emailOk && (checklist || (phone?.replace(/\D/g, "").length ?? 0) < 7))) {
    return Response.json({ error: "invalid" }, { status: 400 });
  }
  const ref = typeof body.ref === "string" && REF.test(body.ref) ? body.ref : null;
  const visitor = typeof body.visitor === "string" && UUID.test(body.visitor) ? body.visitor : null;

  const network = networkOf(request);
  if (network) {
    const [{ n }] = (await sql()`select count(*)::int as n from messages
      where network = ${network} and created_at > now() - interval '1 hour'`) as { n: number }[];
    if (n >= 5) return Response.json({ error: "limit" }, { status: 429 });
  }
  // The checklist goes to one address once a day, so the form can't be used to mail others.
  if (checklist) {
    const [{ n }] = (await sql()`select count(*)::int as n from messages
      where lower(email) = ${email.toLowerCase()} and intent = ${intent} and created_at > now() - interval '1 day'`) as { n: number }[];
    if (n >= 1) return Response.json({ ok: true });
  }
  const cityRaw = request.headers.get("x-vercel-ip-city");
  const city = cityRaw ? decodeURIComponent(cityRaw) : null;
  const country = request.headers.get("x-vercel-ip-country");
  const { device, os, browser } = parseUa(ua);
  const deviceLabel = `${device} · ${os} · ${browser}`;

  const [{ id }] = (await sql()`insert into messages
      (name, email, company, phone, intent, message, locale, ref, visitor, network, city, country, device)
    values (${name}, ${email}, ${company}, ${phone}, ${intent}, ${message}, ${locale}, ${ref}, ${visitor}, ${network},
      ${city}, ${country}, ${deviceLabel})
    returning id`) as { id: string }[];

  const label = ref
    ? (((await sql()`select label from links where slug = ${ref}`) as { label: string }[])[0]?.label ?? ref)
    : null;
  const lines: (string | null)[] = [
    email ? `${name} <${email}>` : name,
    checklist ? "Kontrol listesini istedi; liste bu adrese otomatik gönderildi." : null,
    company && `Şirket / site: ${company}`,
    phone && `Telefon: ${phone}`,
    intent && `Konu: ${intent}`,
    "",
    message,
    "",
    "—",
    label ? `Kişiye özel link: ${label} (ataberksoylu.com/${ref})` : "Kişiye özel link yok",
    `Yer: ${[city, country].filter(Boolean).join(", ") || "bilinmiyor"} · ${deviceLabel} · dil: ${locale ?? "?"}`,
    "Ziyaret geçmişi: https://www.ataberksoylu.com/stats",
  ];

  if (checklist) {
    try {
      await sendMail({ to: email, ...checklistMail(locale === "en" ? "en" : "tr") });
    } catch (e) {
      lines.push(`Liste GÖNDERİLEMEDİ: ${String(e).slice(0, 200)}`);
    }
  }

  try {
    await sendMail({
      subject: `Portfolyo formu: ${intent ?? "Mesaj"} — ${name === NO_NAME ? email || phone : name}`,
      text: lines.filter((l) => l !== null).join("\n"),
      replyTo: email || undefined,
    });
    await sql()`update messages set emailed = true where id = ${id}`;
  } catch (e) {
    await sql()`update messages set mail_error = ${String(e).slice(0, 300)} where id = ${id}`;
  }
  return Response.json({ ok: true, whatsapp: whatsappLink(name, intent, locale) });
}

// After a send, the reply on WhatsApp opens with who wrote and about what.
function whatsappLink(name: string, intent: string | null, locale: string | null) {
  const who = name && name !== NO_NAME;
  return whatsappUrl(
    locale === "en"
      ? `Hi Ataberk${who ? `, I'm ${name}` : ""}. I've just sent the form on your site${intent ? ` about: ${intent}` : ""}.`
      : `Merhaba Ataberk${who ? `, ben ${name}` : ""}. Sitendeki formu az önce gönderdim${intent ? ` (${intent})` : ""}.`,
  );
}
