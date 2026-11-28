import Link from "next/link";
import { load } from "../lib/data";
import { readRange } from "../lib/range";
import { type Visit, countryName, groupBy, place, secs, timeline } from "../model";
import { Columns, WorldMap } from "../charts";
import { AutoRefresh, PageHead } from "../ui";
import { Card, Empty, Feed, Pill, num, visitorHref } from "../views";

export const dynamic = "force-dynamic";

const MIN = 60_000;

// Who is on the site right now, the last hour minute by minute, and the live stream.
// A browser counts as here while its open page keeps reporting (every 30 s) or it acted
// in the last three minutes.
export default async function Live() {
  const d = await load(readRange({ r: "bugun" }));
  const now = d.now;
  const t = (x: { created_at: string }) => +new Date(x.created_at);
  const lastSeen = (v: Visit) => t(v) + (v.duration_s ?? 0) * 1000;
  const recentEvents = d.events.filter((e) => t(e) > now - 3 * MIN);
  const here = new Map<string, Visit>();
  for (const v of d.visits) {
    if (t(v) < now - 30 * MIN) break;
    if (lastSeen(v) > now - 90_000 && !here.has(v.visitor)) here.set(v.visitor, v);
  }
  for (const e of recentEvents) {
    if (here.has(e.visitor)) continue;
    const v = d.visits.find((x) => x.visitor === e.visitor);
    if (v) here.set(e.visitor, v);
  }
  const active = [...here.values()];
  const hour = d.visits.filter((v) => t(v) > now - 60 * MIN);
  const minutes = Array.from({ length: 60 }, (_, k) => {
    const from = now - (60 - k) * MIN;
    const at = new Date(from + MIN);
    const label = new Intl.DateTimeFormat("tr-TR", { timeZone: "Europe/Istanbul", hour: "2-digit", minute: "2-digit" }).format(at);
    return { label, long: label, value: new Set(hour.filter((v) => t(v) >= from && t(v) < from + MIN).map((v) => v.visitor)).size };
  });
  const today = new Set(d.visits.map((v) => v.visitor)).size;
  const located = [...groupBy(d.visits.filter((v) => v.latitude != null && v.longitude != null), (v) => `${v.city}|${v.country}`).values()];
  const points = located.map((vs) => ({
    lat: vs[0].latitude!, lon: vs[0].longitude!, n: new Set(vs.map((v) => v.visitor)).size, title: place(vs[0]),
    live: vs.some((v) => here.has(v.visitor)),
  }));
  const countries = [...groupBy(d.visits, (v) => v.country ?? "").entries()].filter(([c]) => c).map(([code, vs]) => ({
    code, name: countryName(code), n: new Set(vs.map((v) => v.visitor)).size, goals: 0,
  }));

  return (
    <>
      <PageHead title="Canlı" range={false} aside={<AutoRefresh every={10} />}>
        Şu an sitede olanlar ve son bir saat. Sayfa kendini yeniler; açık sayfalar 30 saniyede bir haber verir.
      </PageHead>

      <div className="grid g-12">
        <Card title="Şu an sitede">
          <div className="live-big">
            <span className="big tnum">{num(active.length)}</span>
            <span className="muted">kişi · bugün {num(today)}</span>
          </div>
          <div style={{ marginTop: 18 }}>
            {active.length === 0 ? <Empty>Şu an kimse yok.</Empty> : (
              <ul className="bars">
                {active.map((v) => (
                  <li key={v.visitor} style={{ display: "block" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                      <Link prefetch={false} className="row-link" href={visitorHref(v.visitor)}>{d.who(v.visitor).label}</Link>
                      <span className="muted small">{secs(Math.round((now - t(v)) / 1000))} önce açtı</span>
                    </div>
                    <div className="muted small" style={{ marginTop: 2 }}>{v.path} · {place(v)} · {v.device}</div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Card>
        <Card title="Bugün nereden" hint="Nabız atan noktalar şu an sitede">
          <WorldMap countries={countries} points={points} />
        </Card>
      </div>

      <Card title="Son 60 dakika" hint="Dakika başına ziyaretçi" className="mt">
        <Columns points={minutes} name="Ziyaretçi" height={170} />
      </Card>

      <Card title="Akış" hint="Bugünün sayfa görüntülemeleri ve hareketleri" className="mt"
        action={<span className="pills"><Pill tone="d">hareket</Pill><Pill tone="g">iletişim</Pill><Pill tone="b">hata</Pill></span>}>
        <Feed items={timeline(d.visits, d.events)} who={d.who} now={now} max={150} />
      </Card>
    </>
  );
}
