import Link from "next/link";
import { type Search, periodText, qs, readRange } from "../lib/range";
import { load } from "../lib/data";
import { goalVisitors } from "../lib/calc";
import { count, place } from "../model";
import { PageHead } from "../ui";
import { Card, VisitorTable, num } from "../views";

export const dynamic = "force-dynamic";

const KINDS = [
  ["", "Hepsi"], ["tekrar", "Tekrar gelen"], ["iletisim", "İletişime geçen"], ["link", "Kişiye özel link"], ["merkez", "Veri merkezi"],
] as const;
const SORTS = [["son", "Son görülme"], ["sure", "Süre"], ["sayfa", "Sayfa sayısı"]] as const;
const PAGE = 100;
const fold = (s: string) => s.toLocaleLowerCase("tr").normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/ı/g, "i");

// Every browser seen in the period, filterable, each opening its own page.
export default async function Visitors({ searchParams }: { searchParams: Promise<Search> }) {
  const sp = await searchParams;
  const r = readRange(sp);
  const d = await load(r);
  const one = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : "");
  const q = fold(one("q").trim());
  const kind = one("tip");
  const source = one("kaynak");
  const sort = one("sirala") || "son";
  const page = Math.max(1, Number(one("sayfa")) || 1);
  const goals = goalVisitors(d.events);
  const wrote = new Set(d.messages.map((m) => m.visitor).filter(Boolean) as string[]);
  for (const w of wrote) goals.add(w);

  let list = d.list.filter((b) => {
    const first = b.visits[b.visits.length - 1];
    if (kind === "tekrar" && !b.returning) return false;
    if (kind === "iletisim" && !goals.has(b.id)) return false;
    if (kind === "link" && !first.ref) return false;
    if (kind === "merkez" && !b.datacenter) return false;
    if (source && b.source !== source) return false;
    if (q) {
      const hay = fold([d.label(b.id, first.ref), place(first), first.device, first.os, first.browser, b.source, b.id.slice(0, 8), ...b.visits.map((v) => v.path)].join(" "));
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  if (sort === "sure") list = [...list].sort((a, b) => b.total - a.total);
  if (sort === "sayfa") list = [...list].sort((a, b) => b.visits.length - a.visits.length);
  const pages = Math.max(1, Math.ceil(list.length / PAGE));
  const shown = list.slice((page - 1) * PAGE, page * PAGE);
  const sources = count(d.list, (b) => b.source);
  const href = (p: number) => {
    const u = new URLSearchParams();
    for (const [k, v] of Object.entries(sp)) if (typeof v === "string" && k !== "sayfa") u.set(k, v);
    u.set("sayfa", String(p));
    return `/stats/ziyaretciler?${u}`;
  };

  return (
    <>
      <PageHead title="Ziyaretçiler">
        {periodText(r)[0].toLocaleUpperCase("tr") + periodText(r).slice(1)} gelen her tarayıcı bir kişi sayılır. Adı, mesaj gönderdiyse formdaki ad; kişiye özel linkle geldiyse linkin sahibidir.
      </PageHead>

      <form className="filters" action="/stats/ziyaretciler">
        <input type="hidden" name="r" value={r.r} />
        <input className="input" name="q" defaultValue={one("q")} placeholder="Ad, şehir, cihaz, sayfa ara" />
        <select className="input" name="tip" defaultValue={kind} aria-label="Tür">
          {KINDS.map(([k, t]) => <option key={k} value={k}>{t}</option>)}
        </select>
        <select className="input" name="kaynak" defaultValue={source} aria-label="Kaynak">
          <option value="">Tüm kaynaklar</option>
          {sources.map(([k, n]) => <option key={k} value={k}>{`${k} (${n})`}</option>)}
        </select>
        <select className="input" name="sirala" defaultValue={sort} aria-label="Sıralama">
          {SORTS.map(([k, t]) => <option key={k} value={k}>{t}</option>)}
        </select>
        <button className="btn">Uygula</button>
        <a className="btn grow" href={`/stats/ziyaretciler/indir${qs(r)}`}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0-4-4m4 4 4-4M5 19h14" /></svg>CSV indir
        </a>
      </form>

      <Card title={`${num(list.length)} kişi`} hint={list.length !== d.list.length ? `${num(d.list.length)} kişiden filtrelendi` : undefined}
        action={pages > 1 ? (
          <span className="pills" style={{ alignItems: "center" }}>
            {page > 1 && <Link prefetch={false} className="btn sm" href={href(page - 1)}>← Önceki</Link>}
            <span className="muted small">{page} / {pages}</span>
            {page < pages && <Link prefetch={false} className="btn sm" href={href(page + 1)}>Sonraki →</Link>}
          </span>
        ) : undefined}>
        <VisitorTable list={shown} label={d.label} wrote={wrote} now={d.now} />
      </Card>
    </>
  );
}
