import { sql } from "@/lib/track/db";
import { networkOf } from "@/lib/track/network";
import { isBot } from "@/lib/track/ua";
import { sendMail } from "@/lib/mail";
import { BASE_URL } from "@/lib/url";
import { hashToken, newToken, subscribeOn } from "@/lib/subscribe";

// Email sign-up (components/hub/Newsletter.tsx). Double opt-in: the address is
// stored unconfirmed and a link is mailed to it; nothing is sent to an address
// until its owner opens that link. Answers `ok` only when the confirmation
// mail really went out, `off` when the site has no database or mailbox set.

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
const SOURCE = /^[a-z0-9-]{1,40}$/;

const mail = {
  tr: (confirm: string) => ({
    subject: "Aboneliğini onayla: ataberksoylu.com",
    text: `Merhaba,\n\nataberksoylu.com'daki yeni prompt, araç ve kaynak haberleri için bu adresle kayıt istendi.\nOnaylamak için bağlantıyı aç:\n${confirm}\n\nBu isteği sen yapmadıysan bu e-postayı yok sayabilirsin; adresin listeye eklenmez.\n\nAtaberk Soylu`,
  }),
  en: (confirm: string) => ({
    subject: "Confirm your subscription: ataberksoylu.com",
    text: `Hello,\n\nSomeone asked to receive news of new prompts, tools and resources from ataberksoylu.com at this address.\nOpen the link to confirm:\n${confirm}\n\nIf this was not you, ignore this email and the address will not be added.\n\nAtaberk Soylu`,
  }),
};

export async function POST(request: Request) {
  if (!subscribeOn()) return Response.json({ error: "off" }, { status: 503 });
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "bad" }, { status: 400 });
  }
  const ua = request.headers.get("user-agent") ?? "";
  // Bots: the hidden field, and a form sent faster than anyone types.
  if (isBot(ua) || (typeof body.website === "string" && body.website)) return Response.json({ ok: true });
  if (!(Number(body.elapsed) >= 1500)) return Response.json({ error: "fast" }, { status: 429 });

  const email = typeof body.email === "string" ? body.email.trim().slice(0, 200) : "";
  if (!EMAIL.test(email)) return Response.json({ error: "invalid" }, { status: 400 });
  const locale = body.locale === "en" ? "en" : "tr";
  const source = typeof body.source === "string" && SOURCE.test(body.source) ? body.source : null;
  const network = networkOf(request);

  try {
    if (network) {
      const [{ n }] = (await sql()`select count(*)::int as n from subscribers
        where network = ${network} and created_at > now() - interval '1 hour'`) as { n: number }[];
      if (n >= 3) return Response.json({ error: "limit" }, { status: 429 });
    }
    const existing = (await sql()`select confirmed_at, unsubscribed_at, created_at from subscribers
      where lower(email) = ${email.toLowerCase()}`) as { confirmed_at: string | null; unsubscribed_at: string | null; created_at: string }[];
    // Already confirmed: say the same thing, send nothing (the form cannot be used to probe or mail others).
    if (existing[0]?.confirmed_at && !existing[0].unsubscribed_at) return Response.json({ ok: true });
    // One confirmation mail to an address per hour.
    if (existing[0] && Date.now() - new Date(existing[0].created_at).getTime() < 3600_000 && !existing[0].unsubscribed_at) {
      return Response.json({ ok: true });
    }
    const token = newToken();
    await sql()`insert into subscribers (email, locale, source, token_hash, network)
      values (${email}, ${locale}, ${source}, ${hashToken(token)}, ${network})
      on conflict (lower(email)) do update set
        token_hash = excluded.token_hash, locale = excluded.locale, source = excluded.source, network = excluded.network,
        created_at = now(), confirmed_at = null, unsubscribed_at = null`;
    const { subject, text } = mail[locale](`${BASE_URL}/api/subscribe/confirm?token=${token}`);
    await sendMail({ to: email, subject, text });
    return Response.json({ ok: true });
  } catch (error) {
    // A missing table (migration 010 not applied) or a mail failure: the form says so instead of claiming success.
    console.error("subscribe failed", error instanceof Error ? error.message : error);
    return Response.json({ error: "error" }, { status: 500 });
  }
}
