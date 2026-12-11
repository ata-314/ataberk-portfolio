import Link from "next/link";
import { heroTest } from "@/content/ab";
import { isSignedIn } from "@/lib/track/auth";
import { sql } from "@/lib/track/db";
import { GOALS } from "../lib/data";
import { type Search, periodText, readRange } from "../lib/range";
import { PageHead } from "../ui";
import { Card, Empty, Facts, Kpi, Pill, num, share } from "../views";

export const dynamic = "force-dynamic";

// The home page entrance A/B test (content/ab.ts). Each browser gets A or B before
// first paint and keeps it; page views and clicks carry it in `ab`, actions in
// events.data.ab. A person counts in a variant once they've seen the home page with it.

type V = "a" | "b";
type HomeVisit = { visitor: string; ab: string; scroll_pct: number | null; duration_s: number | null; device: string };
type Ev = { visitor: string; name: string; ab: string; src: string | null };

// Two-sided two-proportion z-test; Abramowitz–Stegun erf.
function pValue(x1: number, n1: number, x2: number, n2: number) {
  if (!n1 || !n2) return null;
  const p = (x1 + x2) / (n1 + n2);
  const se = Math.sqrt(p * (1 - p) * (1 / n1 + 1 / n2));
  if (!se) return null;
  const z = Math.abs(x1 / n1 - x2 / n2) / se / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * z);
  const erf = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-z * z);
  return 1 - erf;
}
const median = (xs: number[]) => {
  if (!xs.length) return null;
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
};
const MIN = 100; // people per variant before a verdict is worth reading

export default async function AbTest({ searchParams }: { searchParams: Promise<Search> }) {
  const r = readRange(await searchParams);
  const since = new Date(Math.max(r.since, +new Date(heroTest.since))).toISOString();
  const like = `${heroTest.id}:%`;
  let visits: HomeVisit[] = [];
  let events: Ev[] = [];
  if (await isSignedIn()) {
    [visits, events] = (await Promise.all([
      sql()`select visitor, ab, scroll_pct, duration_s, device from visits
        where path in ('/tr', '/en') and ab like ${like} and created_at >= ${since} limit 40000`,
      sql()`select visitor, name, data->>'ab' as ab, data->>'from' as src from events
        where data->>'ab' like ${like} and created_at >= ${since} limit 60000`,
    ])) as [HomeVisit[], Ev[]];
  }
  const tagOf = (v: V) => `${heroTest.id}:${v}`;

  const arm = (v: V) => {
    const mine = visits.filter((x) => x.ab === tagOf(v));
    const people = new Set(mine.map((x) => x.visitor));
    const evs = events.filter((e) => e.ab === tagOf(v) && people.has(e.visitor));
    const who = (test: (e: Ev) => boolean) => new Set(evs.filter(test).map((e) => e.visitor)).size;
    // Deepest scroll per person on the home page.
    const deep = new Map<string, number>();
    for (const x of mine) deep.set(x.visitor, Math.max(deep.get(x.visitor) ?? 0, x.scroll_pct ?? 0));
    return {
      n: people.size,
      views: mine.length,
      mobile: new Set(mine.filter((x) => x.device === "Telefon").map((x) => x.visitor)).size,
      heroCta: who((e) => e.name === "cta_contact" && e.src === "hero"),
      heroCard: who((e) => e.name === "builder_open" && e.src === "hero"),
      anyCta: who((e) => e.name === "cta_contact" || e.name === "builder_open" || e.name === "quick_open"),
      formStart: who((e) => e.name === "form_start" || e.name === "builder_start" || e.name === "audit_start"),
      goal: who((e) => GOALS.has(e.name)),
      past: [...deep.values()].filter((s) => s >= 25).length,
      time: median(mine.map((x) => x.duration_s ?? 0).filter((s) => s > 0)),
    };
  };
  const A = arm("a");
  const B = arm("b");

  const rows: { k: string; hint: string; a: number; b: number; goal?: boolean }[] = [
    { k: "Hero butonuna tıkladı", hint: `“${heroTest.variants.tr.a.cta}” / “${heroTest.variants.tr.b.cta}”`, a: A.heroCta, b: B.heroCta },
    { k: "Hero kartından oyunu açtı", hint: "Proje kartı", a: A.heroCard, b: B.heroCard },
    { k: "Herhangi bir iletişim adımı", hint: "Buton, oyun ya da hızlı iletişim", a: A.anyCta, b: B.anyCta },
    { k: "Forma başladı", hint: "Form, oyun ya da inceleme", a: A.formStart, b: B.formStart },
    { k: "Hero'yu geçti", hint: "Sayfanın en az %25'ine indi", a: A.past, b: B.past },
    { k: "Ulaştı", hint: "Form / WhatsApp / e-posta", a: A.goal, b: B.goal, goal: true },
  ];
  const rate = (x: number, n: number) => (n ? x / n : 0);
  const main = rows[2];
  const p = pValue(main.a, A.n, main.b, B.n);
  const enough = A.n >= MIN && B.n >= MIN;
  const lead = rate(main.b, B.n) > rate(main.a, A.n) ? "B" : rate(main.b, B.n) < rate(main.a, A.n) ? "A" : null;
  const verdict = !A.n && !B.n
    ? "Henüz veri yok"
    : !enough
      ? `Erken — her varyantta en az ${MIN} kişi gerekli`
      : p != null && p < 0.05 && lead
        ? `${lead} kazanıyor (%${Math.round((1 - p) * 100)} güven)`
        : "Anlamlı fark yok";

  const pct = (x: number, n: number) => share(x, n);
  const lift = (a: number, b: number) => {
    const ra = rate(a, A.n), rb = rate(b, B.n);
    if (!ra || !A.n || !B.n) return "–";
    const d = Math.round(((rb - ra) / ra) * 100);
    return `${d > 0 ? "+" : ""}${d}%`;
  };
  const conf = (a: number, b: number) => {
    const q = pValue(a, A.n, b, B.n);
    return q == null ? "–" : `%${Math.round((1 - q) * 100)}`;
  };
  const map = (v: V) => `/stats/haritalar?r=${r.r}&sayfa=%2Ftr&ab=${v}`;

  return (
    <>
      <PageHead title="A/B testi: ana sayfa girişi">
        Ana sayfanın ilk ekranında iki farklı metin; her ziyaretçi ilk girişte birini görür ve hep onu görür. {periodText(r)}, test başlangıcından ({new Date(heroTest.since).toLocaleDateString("tr-TR")}) beri.
      </PageHead>

      <div className="grid g-kpi">
        <Kpi label="A gören" value={num(A.n)} hint={`${num(A.views)} görüntüleme · ${num(A.mobile)} telefon`} />
        <Kpi label="B gören" value={num(B.n)} hint={`${num(B.views)} görüntüleme · ${num(B.mobile)} telefon`} />
        <Kpi label="İletişim adımı A → B" value={`${pct(main.a, A.n)} → ${pct(main.b, B.n)}`} hint={`fark ${lift(main.a, main.b)}`} goal />
        <Kpi label="Sonuç" value={verdict} hint={p == null ? "ana ölçü: iletişim adımı" : `p = ${p.toFixed(3)} · ana ölçü: iletişim adımı`} />
      </div>

      <div className="grid g-2 mt">
        {(["a", "b"] as V[]).map((v) => (
          <Card key={v} title={`Varyant ${v.toUpperCase()}`} hint={v === "a" ? "Mevcut giriş (kontrol)" : "Yeni giriş"} action={{ href: map(v), label: "Isı haritası" }}>
            <Facts rows={[
              ["Metin (TR)", heroTest.variants.tr[v].tagline],
              ["Buton (TR)", heroTest.variants.tr[v].cta],
              ["Metin (EN)", heroTest.variants.en[v].tagline],
              ["Buton (EN)", heroTest.variants.en[v].cta],
              ["Ortanca süre", (v === "a" ? A : B).time == null ? "–" : `${(v === "a" ? A : B).time} sn`],
            ]} />
            <p className="note mt">Önizleme: <a className="row-link" href={`https://www.ataberksoylu.com/tr?ab=${v}`} target="_blank" rel="noreferrer">ataberksoylu.com/tr?ab={v}</a></p>
          </Card>
        ))}
      </div>

      <Card title="Karşılaştırma" hint="Her satır kişi sayısı / o varyantı gören kişi; güven = farkın tesadüf olmama ihtimali (iki oran z-testi)" className="mt">
        {!A.n && !B.n ? <Empty>Test {new Date(heroTest.since).toLocaleDateString("tr-TR")} tarihinde başladı; ana sayfaya gelen ziyaretçilerle dolacak.</Empty> : (
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Ölçü</th><th className="n">A</th><th className="n">B</th><th className="n">Fark</th><th className="n">Güven</th></tr></thead>
              <tbody>
                {rows.map((x, k) => (
                  <tr key={x.k} style={{ "--i": k } as React.CSSProperties}>
                    <td>{x.goal ? <Pill tone="g">{x.k}</Pill> : x.k}<br /><span className="note">{x.hint}</span></td>
                    <td className="n nw">{pct(x.a, A.n)} <span className="note">({num(x.a)})</span></td>
                    <td className="n nw">{pct(x.b, B.n)} <span className="note">({num(x.b)})</span></td>
                    <td className="n nw">{lift(x.a, x.b)}</td>
                    <td className="n nw">{conf(x.a, x.b)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Card title="Nasıl okunur" className="mt">
        <p className="note">
          Hipotez: {heroTest.hypothesis} Ana ölçü “herhangi bir iletişim adımı”. Her iki varyant en az {MIN} kişiye ulaşmadan ve güven %95&apos;i geçmeden karar verme; erken bakıp durdurmak yanlış kazanan seçtirir.
          Varyantı değiştirmek ya da yeni test başlatmak için <code>content/ab.ts</code>. Tıklama ve kaydırma farkı için <Link prefetch={false} className="row-link" href={map("b")}>ısı haritasında A/B filtresi</Link> var.
        </p>
      </Card>
    </>
  );
}
