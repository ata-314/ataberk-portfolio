import { type Search, periodText, readRange } from "../lib/range";
import { load } from "../lib/data";
import { goalVisitors } from "../lib/calc";
import { provinceName } from "../lib/scale";
import { count, countryName, groupBy, place } from "../model";
import { TurkeyMap, WorldMap } from "../charts";
import { PageHead } from "../ui";
import { BarList, Card, Empty, num, share } from "../views";

export const dynamic = "force-dynamic";

// Where visitors are: countries and cities on a world map, Türkiye by province.
// Location is Vercel's IP estimate at city level; no IP is stored.
export default async function Geo({ searchParams }: { searchParams: Promise<Search> }) {
  const r = readRange(await searchParams);
  const d = await load(r);
  const goals = goalVisitors(d.events);
  for (const m of d.sent) if (m.visitor) goals.add(m.visitor);
  const firsts = d.list.map((b) => b.visits[b.visits.length - 1]);
  const people = (vs: { visitor: string }[]) => new Set(vs.map((v) => v.visitor));
  const byCountry = [...groupBy(firsts, (v) => v.country ?? "").entries()].filter(([c]) => c).map(([code, vs]) => {
    const p = people(vs);
    return { code, name: countryName(code), n: p.size, goals: [...p].filter((x) => goals.has(x)).length };
  }).sort((a, b) => b.n - a.n);
  const located = [...groupBy(firsts.filter((v) => v.latitude != null && v.longitude != null), (v) => `${v.city}|${v.country}`).values()];
  const points = located.map((vs) => ({ lat: vs[0].latitude!, lon: vs[0].longitude!, n: vs.length, title: place(vs[0]) }));
  const tr = firsts.filter((v) => v.country === "TR" && v.region);
  const provinces = [...groupBy(tr, (v) => v.region!).entries()].map(([code, vs]) => {
    const p = people(vs);
    return { code, n: p.size, goals: [...p].filter((x) => goals.has(x)).length };
  }).sort((a, b) => b.n - a.n);
  const trTotal = firsts.filter((v) => v.country === "TR").length;
  const cities = [...groupBy(firsts.filter((v) => v.city), (v) => place(v)).entries()].map(([k, vs]) => ({
    k, n: vs.length, goals: vs.filter((v) => goals.has(v.visitor)).length,
    time: Math.round(d.list.filter((b) => vs.some((v) => v.visitor === b.id)).reduce((s, b) => s + b.total, 0) / vs.length),
  })).sort((a, b) => b.n - a.n);

  return (
    <>
      <PageHead title="Konum">
        Ziyaretçilerin {periodText(r)} nerede olduğu. Konum IP adresinden şehir düzeyinde tahmin edilir; IP saklanmaz.
      </PageHead>

      <Card title="Dünya" hint={`${num(byCountry.length)} ülke, ${num(located.length)} şehir · noktalar şehirler`}>
        <WorldMap countries={byCountry} points={points} />
      </Card>

      <div className="grid g-21 mt">
        <Card title="Türkiye" hint={`${num(trTotal)} ziyaretçi · ${num(provinces.length)} il`}>
          {provinces.length ? <TurkeyMap rows={provinces} /> : <Empty>Bu dönem Türkiye&apos;den il bilgisi gelen ziyaret yok.</Empty>}
        </Card>
        <Card title="İller">
          <BarList rows={provinces.map((p) => ({ k: provinceName(p.code), n: p.n }))} total={trTotal} limit={12} />
        </Card>
      </div>

      <div className="grid g-2 mt">
        <Card title="Ülkeler">
          <BarList rows={byCountry.map((c) => ({ k: c.name, n: c.n }))} total={d.list.length} limit={10} />
        </Card>
        <Card title="Şehirler" hint="Kişi, kişi başı süre ve iletişime geçen">
          {cities.length === 0 ? <Empty /> : (
            <div className="tbl-wrap">
              <table className="tbl">
                <thead><tr><th>Şehir</th><th className="n">Kişi</th><th className="n">Süre / kişi</th><th className="n">İletişime geçen</th></tr></thead>
                <tbody>
                  {cities.slice(0, 15).map((c, k) => (
                    <tr key={c.k} style={{ "--i": k } as React.CSSProperties}>
                      <td>{c.k}</td>
                      <td className="n">{num(c.n)}</td>
                      <td className="n">{c.time < 60 ? `${c.time} sn` : `${Math.floor(c.time / 60)}:${String(c.time % 60).padStart(2, "0")} dk`}</td>
                      <td className="n">{c.goals ? `${c.goals} · ${share(c.goals, c.n)}` : <span className="muted">–</span>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>

      <Card title="Saat dilimi" hint="Tarayıcının bildirdiği; VPN kullananlarda IP konumundan farklı olabilir" className="mt">
        <BarList rows={count(firsts, (v) => v.tz)} limit={8} />
      </Card>
    </>
  );
}
