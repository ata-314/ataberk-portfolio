import { isSignedIn } from "@/lib/track/auth";
import { sql } from "@/lib/track/db";
import { type LinkRow, type Message, labeler, place } from "../model";

// ⌘K search: people (by name, city, country, device, source link or id), personal links
// and messages. Signed-in only; nothing is returned otherwise.

export const dynamic = "force-dynamic";

const fold = (s: string) => s.toLocaleLowerCase("tr").normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/ı/g, "i");

export async function GET(request: Request) {
  if (!(await isSignedIn())) return new Response(null, { status: 401 });
  const q = fold(new URL(request.url).searchParams.get("q")?.trim().slice(0, 60) ?? "");
  if (q.length < 2) return Response.json([]);
  const db = sql();
  const [people, links, messages] = (await Promise.all([
    db`select distinct on (visitor) visitor, ref, city, country, device, browser, os, created_at
      from visits order by visitor, created_at desc`,
    db`select slug, label, note, created_at from links`,
    db`select * from messages order by created_at desc limit 500`,
  ])) as [{ visitor: string; ref: string | null; city: string | null; country: string | null; device: string; browser: string; os: string; created_at: string }[], LinkRow[], Message[]];
  const label = labeler(messages, links);
  const hit = (...xs: (string | null | undefined)[]) => xs.some((x) => x && fold(x).includes(q));

  const out = [
    ...messages
      .filter((m) => hit(m.name, m.email, m.company, m.phone, m.message))
      .slice(0, 5)
      .map((m) => ({ kind: "Mesaj", label: m.name, detail: m.email || m.phone || "", href: m.visitor ? `/stats/v/${m.visitor}` : "/stats/mesajlar" })),
    ...links
      .filter((l) => hit(l.label, l.slug, l.note))
      .slice(0, 5)
      .map((l) => ({ kind: "Link", label: l.label, detail: `ataberksoylu.com/${l.slug}`, href: `/stats/linkler#${l.slug}` })),
    ...people
      .sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at))
      .filter((p) => hit(label(p.visitor, p.ref), p.city, p.country, p.device, p.browser, p.os, p.ref, p.visitor.slice(0, 8)))
      .slice(0, 12)
      .map((p) => ({ kind: "Kişi", label: label(p.visitor, p.ref), detail: `${place(p)} · ${p.device} · ${p.browser}`, href: `/stats/v/${p.visitor}` })),
  ];
  return Response.json(out);
}
