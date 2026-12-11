import Link from "next/link";
import { isSignedIn } from "@/lib/track/auth";
import { sql } from "@/lib/track/db";
import { heroTest } from "@/content/ab";
import shots from "../shots.json";
import { type Search, periodText, readRange } from "../lib/range";
import { count } from "../model";
import { type Anchor, type Mode, type Shot, PageMap } from "../pagemap";
import { PageHead } from "../ui";
import { BarList, Card, Empty, Kpi, num, share } from "../views";

export const dynamic = "force-dynamic";

const MODES: [Mode, string][] = [["tik", "Tıklama ısısı"], ["nokta", "Tıklama noktaları"], ["kaydirma", "Kaydırma"], ["dikkat", "Dikkat"]];
const LAYOUTS: [string, string][] = [["d", "Masaüstü"], ["m", "Mobil"]];
const slug = (p: string) => p.replace(/^\/|\/$/g, "").replace(/[^a-z0-9]+/gi, "-") || "root";
const KIND: Record<string, string> = { link: "Link", button: "Buton", field: "Form alanı", media: "Görsel / video", text: "Metin", other: "Boş alan" };

type ClickRow = { x: number; py: number; dead: boolean; label: string | null; kind: string | null; href: string | null; visitor: string; est?: boolean };
type PastRow = { name: string; data: Record<string, string> | null; visitor: string; viewport: string | null };

// Before 28 Nov 2026 15:00 UTC only *which* link or button was clicked was kept, not where.
// Those clicks are placed at their element's spot on the screenshots (estimated).
const POSITIONS_SINCE = "2026-11-28T15:00:00Z";
const PAST = ["nav_click", "outbound", "cta_contact", "whatsapp", "email", "lang_switch", "audit_start", "checklist_start"];
const norm = (h: string | null | undefined) => {
  if (!h) return null;
  let v = h.replace(/^https?:\/\/(www\.)?ataberksoylu\.com/, "");
  if (!v.startsWith("/")) v = v.replace(/^https?:\/\/(www\.)?/, "");
  return v.replace(/\/$/, "") || "/";
};
function place(e: PastRow, anchors: Anchor[]) {
  const href = norm(e.data?.href);
  const text = e.data?.text;
  const byHref = anchors.filter((a) => href && norm(a.href) === href);
  // A link clicked by its text sits only where that same text is; another element
  // with the same target (the mobile menu's "İşler" vs. the hero's "Seçili işler")
  // would be the wrong place, so it stays unplaced.
  const clean = (t: string) => t.replace(/[↗→\s]+/g, " ").trim().toLocaleLowerCase("tr");
  if (text) return byHref.find((a) => clean(a.text) === clean(text)) ?? null;
  return byHref.find((a) => a.track === e.name) ?? byHref[0] ?? anchors.find((a) => a.track === e.name) ?? null;
}
type VisitRow = { attention: number[] | null; viewport: string | null; visitor: string };

// Click heat map, click dots, scroll reach and attention over screenshots of the page.
export default async function Maps({ searchParams }: { searchParams: Promise<Search> }) {
  const sp = await searchParams;
  const r = readRange(sp);
  const all = shots as Record<string, Record<string, Shot>>;
  const paths = Object.keys(all);
  const path = typeof sp.sayfa === "string" && all[sp.sayfa] ? sp.sayfa : paths[0];
  const layout = sp.duzen === "m" ? "m" : "d";
  const mode = (MODES.find(([k]) => k === sp.mod)?.[0] ?? "tik") as Mode;
  const shot = path ? all[path]?.[layout] : undefined;

  // Home page A/B split (content/ab.ts): only that variant's clicks and visits.
  const isHome = path === "/tr" || path === "/en";
  const abv = isHome && (sp.ab === "a" || sp.ab === "b") ? sp.ab : null;
  const abTag = abv ? `${heroTest.id}:${abv}` : null;
  const withPast = sp.gecmis !== "0" && !abv;
  let clicks: ClickRow[] = [];
  let visits: VisitRow[] = [];
  let past: PastRow[] = [];
  if (path && (await isSignedIn())) {
    const since = new Date(r.since).toISOString();
    const wide = layout === "d";
    [clicks, visits, past] = (await Promise.all([
      sql()`select x, py, dead, label, kind, href, visitor from clicks
        where path = ${path} and layout = ${layout} and created_at >= ${since}
          and (${abTag}::text is null or ab = ${abTag}) order by created_at desc limit 8000`,
      sql()`select attention, viewport, visitor from visits
        where path = ${path} and created_at >= ${since} and attention is not null
          and (${abTag}::text is null or ab = ${abTag})
          and (split_part(viewport, 'x', 1)::int >= 900) = ${wide} limit 8000`,
      withPast && since < POSITIONS_SINCE
        ? sql()`select e.name, e.data, e.visitor, (select v.viewport from visits v where v.visitor = e.visitor and v.path = e.path
              and v.created_at <= e.created_at + interval '5 seconds' order by v.created_at desc limit 1) as viewport
            from events e where e.path = ${path} and e.created_at >= ${since} and e.created_at < ${POSITIONS_SINCE}
              and e.name = any(${PAST}) limit 8000`
        : Promise.resolve([]),
    ])) as [ClickRow[], VisitRow[], PastRow[]];
  }
  // The past clicks made in this layout, at their element (unknown layout or element: left out).
  const mine = past.filter((e) => e.viewport && (Number(e.viewport.split("x")[0]) >= 900) === (layout === "d"));
  const anchors = shot?.anchors ?? [];
  let unplaced = past.length - mine.length;
  for (const e of mine) {
    const a = place(e, anchors);
    if (!a) { unplaced++; continue; }
    clicks.push({ x: a.x, py: a.py, dead: false, label: e.data?.text || a.text || null, kind: e.name === "outbound" || e.name === "nav_click" ? "link" : "button", href: a.href, visitor: e.visitor, est: true });
  }
  const estimated = clicks.filter((c) => c.est).length;

  // Reach: how far down each visit saw (the window's middle at its deepest, plus half a window).
  const half = shot ? shot.h / shot.docH / 2 : 0;
  const deepest = visits.map((v) => {
    const a = v.attention ?? [];
    let b = -1;
    a.forEach((s, i) => { if (s > 0) b = i; });
    return b < 0 ? 0 : Math.min(1, (b + 1) / 20 + half);
  });
  const reach = Array.from({ length: 100 }, (_, i) => (deepest.length ? deepest.filter((d) => d >= i / 100).length / deepest.length : 0));
  const attention = Array.from({ length: 20 }, (_, i) => visits.reduce((s, v) => s + (v.attention?.[i] ?? 0), 0));
  const totalAttention = attention.reduce((a, b) => a + b, 0);
  const dead = clicks.filter((c) => c.dead);
  const exact = clicks.filter((c) => !c.est).length;
  const avgDeep = deepest.length ? Math.round((deepest.reduce((a, b) => a + b, 0) / deepest.length) * 100) : null;
  const firstScreen = shot ? attention.slice(0, Math.max(1, Math.round((shot.h / shot.docH) * 20))).reduce((a, b) => a + b, 0) : 0;

  const href = (k: string, v: string) => {
    const p = new URLSearchParams();
    for (const [a, b] of Object.entries(sp)) if (typeof b === "string") p.set(a, b);
    p.set(k, v);
    return `/stats/haritalar?${p}`;
  };
  const seg = (k: string, options: [string, string][], current: string) => (
    <div className="seg">
      {options.map(([v, t]) => (
        <Link prefetch={false} scroll={false} key={v} href={href(k, v)} aria-current={v === current ? "true" : undefined}
          style={v === current ? { background: "var(--thumb)", borderRadius: 9 } : undefined}>{t}</Link>
      ))}
    </div>
  );

  return (
    <>
      <PageHead title="Tıklama ve kaydırma haritası">
        Sayfanın ziyaretçilerin gördüğü hâliyle {periodText(r)} nereye tıklandığı, ne kadar aşağı inildiği ve en çok nerede durulduğu.
      </PageHead>

      {!shot ? (
        <Card><Empty>Henüz sayfa görüntüsü yok. <code>npm run shots:stats</code> ile çekilir.</Empty></Card>
      ) : (
        <>
          <div className="filters">
            <form action="/stats/haritalar" style={{ display: "contents" }}>
              <input type="hidden" name="r" value={r.r} />
              <input type="hidden" name="duzen" value={layout} />
              <input type="hidden" name="mod" value={mode} />
              <select className="input" name="sayfa" defaultValue={path} aria-label="Sayfa">
                {paths.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
              <button className="btn">Göster</button>
            </form>
            {seg("duzen", LAYOUTS, layout)}
            {seg("mod", MODES, mode)}
            {isHome && seg("ab", [["", "A + B"], ["a", "Varyant A"], ["b", "Varyant B"]], abv ?? "")}
            {!abv && seg("gecmis", [["1", "Geçmiş dahil"], ["0", "Yalnız tam konum"]], withPast ? "1" : "0")}
          </div>

          <div className="grid g-kpi">
            <Kpi label="Tıklama" value={num(clicks.length)} hint={estimated ? `${num(estimated)} tanesi geçmişten, tahmini konum` : `${num(new Set(clicks.map((c) => c.visitor)).size)} kişiden`} />
            <Kpi label="Boşa tıklama" value={exact ? share(dead.length, exact) : "–"} hint="tıklanabilir olmayan yere" invert />
            <Kpi label="Ortalama inilen yer" value={avgDeep == null ? "–" : `%${avgDeep}`} hint={`${num(visits.length)} ziyaretten`} />
            <Kpi label="İlk ekranda geçen zaman" value={share(firstScreen, totalAttention)} hint="toplam dikkatin" />
          </div>

          <div className="pm mt">
            <Card title={abv ? `${path} · varyant ${abv.toUpperCase()}` : path} hint={`${layout === "d" ? "Masaüstü 1440 px" : "Mobil 390 px"} · görüntü ${shot.at} · ${shot.frames.length} ekran${abv ? ` · A/B ${new Date(heroTest.since).toLocaleDateString("tr-TR")} sonrası; görüntüde A metni` : ""}`}>
              {(mode === "kaydirma" || mode === "dikkat") && !visits.length ? (
                <Empty>Kaydırma ve dikkat ölçümü 28 Kasım 2026&apos;da başladı; yeni ziyaretlerle dolacak.</Empty>
              ) : (mode === "tik" || mode === "nokta") && !clicks.length ? (
                <Empty>Bu dönem bu sayfada {layout === "d" ? "masaüstünden" : "mobilden"} tıklama yok.</Empty>
              ) : null}
              <PageMap base={`/stats-shots/${slug(path)}/${layout}`} shot={shot} mode={mode}
                clicks={clicks.map((c) => ({ x: c.x, py: c.py, dead: c.dead, est: !!c.est }))} reach={reach} attention={attention} />
            </Card>
            <div className="pm-side">
              <Card title="En çok tıklanan">
                <BarList rows={count(clicks.filter((c) => !c.dead), (c) => c.label || c.href || KIND[c.kind ?? "other"])} limit={10} empty="Henüz yok." />
              </Card>
              <Card title="Tıklanan şeyin türü">
                <BarList rows={count(clicks, (c) => (c.dead ? `${KIND[c.kind ?? "other"]} (tıklanamaz)` : KIND[c.kind ?? "other"]))} empty="Henüz yok." />
              </Card>
              {withPast && (estimated > 0 || unplaced > 0) && (
                <Card title="Geçmiş tıklamalar">
                  <p className="note">
                    28 Kasım 2026&apos;ya kadar yalnızca hangi link ya da butona tıklandığı kaydediliyordu. Bu {num(estimated)} tıklama, o elemanın sayfadaki yerine konuldu (tahmini).
                    {" "}Sabit menüdeki linkler sayfanın başında gösterilir; aslında sayfanın herhangi bir yerinde tıklanmış olabilirler.
                    {unplaced > 0 && ` ${num(unplaced)} tıklama yerleştirilemedi: cihaz bilinmiyor ya da eleman bu görünümde yok (ör. mobil menü).`}
                  </p>
                </Card>
              )}
              <Card title="Okuma rehberi">
                <p className="note">
                  {mode === "tik" && "Kırmızıya doğru ısınan yerler daha çok tıklanır. Boş alana ya da görsele yoğun tıklama, orada bir şeyin tıklanabilir sanıldığını gösterir."}
                  {mode === "nokta" && "Her nokta bir tıklama: lime tıklanabilir bir şeye, kırmızı tıklanamayan bir yere, mavi geçmişten tahmini konuma."}
                  {mode === "kaydirma" && "Koyulaştıkça daha az kişi o kısmı gördü. Çizgiler ziyaretçilerin %75, %50 ve %25'inin nerede bıraktığını gösterir."}
                  {mode === "dikkat" && "Sayfanın her yirmide biri, ekranın ortası orada dururken geçen süreye göre renklenir. Sıcak renk daha uzun bakıldığı anlamına gelir."}
                </p>
              </Card>
            </div>
          </div>
        </>
      )}
    </>
  );
}
