import { type Search, periodText, readRange } from "../lib/range";
import { load } from "../lib/data";
import { type Visit, count, groupBy } from "../model";
import { PageHead } from "../ui";
import { BarList, Card, Empty, Vital, num, share } from "../views";

export const dynamic = "force-dynamic";

const p75 = (ns: number[]) => {
  if (!ns.length) return null;
  const s = [...ns].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.floor(s.length * 0.75))];
};
const ms = (v: number | null) => (v == null ? "–" : v >= 1000 ? `${(v / 1000).toLocaleString("tr-TR", { maximumFractionDigits: 1 })} sn` : `${v} ms`);

// How fast the site opens for real visitors, and what they open it on.
export default async function Performance({ searchParams }: { searchParams: Promise<Search> }) {
  const r = readRange(await searchParams);
  const d = await load(r);
  const nums = (vs: Visit[], k: "ttfb_ms" | "dom_ms" | "lcp_ms") => vs.map((v) => v[k]).filter((n): n is number => typeof n === "number" && n > 0 && n < 60_000); // older rows held background-tab waits (capped at 120 s)
  const lasts = d.list.map((b) => b.visits[0]);
  const measured = lasts.filter((v) => v.scheme);
  const pick = (f: (v: Visit) => boolean) => measured.filter(f).length;
  const devices = [...groupBy(d.visits, (v) => v.device).entries()].map(([device, vs]) => ({
    device, lcp: p75(nums(vs, "lcp_ms")), ttfb: p75(nums(vs, "ttfb_ms")), dom: p75(nums(vs, "dom_ms")), n: nums(vs, "lcp_ms").length,
  })).sort((a, b) => b.n - a.n);
  const pages = [...groupBy(d.visits, (v) => v.path).entries()].map(([path, vs]) => ({ path, lcp: p75(nums(vs, "lcp_ms")), n: nums(vs, "lcp_ms").length }))
    .filter((p) => p.n >= 2).sort((a, b) => (b.lcp ?? 0) - (a.lcp ?? 0));
  const firsts = d.list.map((b) => b.visits[b.visits.length - 1]);
  const width = (v: Visit) => {
    const w = Number(v.viewport?.split("x")[0]);
    if (!w) return null;
    return w < 480 ? "Telefon (480 px altı)" : w < 900 ? "Küçük tablet (480–900)" : w < 1280 ? "Tablet / küçük ekran (900–1280)" : w < 1700 ? "Dizüstü (1280–1700)" : "Geniş ekran (1700+)";
  };

  return (
    <>
      <PageHead title="Hız ve cihaz">
        Sitenin gerçek ziyaretçilerde {periodText(r)} ne kadar hızlı açıldığı (75. yüzdelik, Google&apos;ın Web Vitals ölçütüyle) ve hangi cihazlarla gezildiği.
      </PageHead>

      <div className="grid g-12">
        <Card title="Açılış hızı" hint="Ziyaretlerin %75'i bu sürede ya da daha hızlı açıldı">
          {nums(d.visits, "lcp_ms").length + nums(d.visits, "ttfb_ms").length === 0 ? <Empty>Bu dönem ölçüm yok.</Empty> : (
            <div className="vitals">
              <Vital label="En büyük görsel (LCP)" hint="ana içeriğin görünmesi" values={nums(d.visits, "lcp_ms")} good={2500} poor={4000} />
              <Vital label="İlk bayt (TTFB)" hint="sunucunun yanıtı" values={nums(d.visits, "ttfb_ms")} good={800} poor={1800} />
              <Vital label="Sayfa hazır" hint="HTML işlendi" values={nums(d.visits, "dom_ms")} good={2000} poor={4000} />
            </div>
          )}
        </Card>
        <Card title="Cihaza göre" hint="75. yüzdelik">
          {devices.length === 0 ? <Empty /> : (
            <div className="tbl-wrap">
              <table className="tbl">
                <thead><tr><th>Cihaz</th><th className="n">LCP</th><th className="n">TTFB</th><th className="n">Sayfa hazır</th><th className="n">Ölçüm</th></tr></thead>
                <tbody>
                  {devices.map((x, k) => (
                    <tr key={x.device} style={{ "--i": k } as React.CSSProperties}>
                      <td>{x.device}</td><td className="n">{ms(x.lcp)}</td><td className="n">{ms(x.ttfb)}</td><td className="n">{ms(x.dom)}</td><td className="n muted">{num(x.n)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {pages.length > 0 && (
            <>
              <h3 style={{ margin: "34px 0 10px", fontSize: 14, fontWeight: 600 }}>En yavaş açılan sayfalar</h3>
              <BarList rows={pages.slice(0, 6).map((p) => ({ k: p.path, n: p.lcp ?? 0 }))} unit="ms" plain />
            </>
          )}
        </Card>
      </div>

      <div className="grid g-3 mt">
        <Card title="Cihaz"><BarList rows={count(firsts, (v) => v.device)} /></Card>
        <Card title="İşletim sistemi"><BarList rows={count(firsts, (v) => v.os)} /></Card>
        <Card title="Tarayıcı"><BarList rows={count(firsts, (v) => v.browser)} limit={6} /></Card>
        <Card title="Pencere genişliği"><BarList rows={count(firsts, width)} /></Card>
        <Card title="Ekran çözünürlüğü"><BarList rows={count(firsts, (v) => v.screen)} limit={6} /></Card>
        <Card title="Bağlantı"><BarList rows={count(measured, (v) => v.connection)} empty="Tarayıcılar bildirmedi." /></Card>
      </div>

      <Card title="Tercihler ve donanım" hint={measured.length ? `${num(measured.length)} kişiden` : undefined} className="mt">
        {measured.length === 0 ? <Empty /> : (
          <div className="grid g-3">
            <BarList rows={[["Karanlık mod", pick((v) => v.scheme === "dark")], ["Açık mod", pick((v) => v.scheme === "light")]]} total={measured.length} />
            <BarList rows={[["Dokunmatik", pick((v) => v.pointer === "coarse")], ["Fare / trackpad", pick((v) => v.pointer === "fine")], ["Hareket azaltma açık", pick((v) => !!v.reduced_motion)]]} total={measured.length} />
            <BarList rows={[
              ["Retina (2x ve üstü)", pick((v) => (v.dpr ?? 1) >= 2)],
              ["8 GB+ bellek", pick((v) => (v.memory_gb ?? 0) >= 8)],
              ["8+ çekirdek", pick((v) => (v.cores ?? 0) >= 8)],
            ]} total={measured.length} />
          </div>
        )}
        <p className="note" style={{ marginTop: 16 }}>Paylar, bu bilgiyi bildiren tarayıcılara göredir ({share(measured.length, d.list.length)} ziyaretçi). Safari bellek ve bağlantı bildirmez.</p>
      </Card>
    </>
  );
}
