import Link from "next/link";
import { type Search, periodText, qs, readRange } from "./lib/range";
import { load } from "./lib/data";
import { bounce, insights, trendLines } from "./lib/calc";
import { avg, count, countryName, minutes, place, timeline, when } from "./model";
import { Trend } from "./charts";
import { PageHead } from "./ui";
import { BarList, Card, Empty, Feed, Funnel, Kpi, Pill, num, share, visitorHref } from "./views";

export const dynamic = "force-dynamic";

export default async function Overview({ searchParams }: { searchParams: Promise<Search> }) {
  const r = readRange(await searchParams);
  const d = await load(r);
  const t = trendLines(d);
  const b = bounce(d.list, d.events);
  const pb = bounce(d.prevList, d.prevEvents);
  const returning = d.list.filter((x) => x.returning).length;
  const prevReturning = d.prevList.filter((x) => x.returning).length;
  const avgTime = avg(d.list.map((x) => x.total)) ?? 0;
  const prevAvg = avg(d.prevList.map((x) => x.total)) ?? 0;
  const conv = (g: number, v: number) => (v ? Math.round((g / v) * 1000) : 0);
  const firsts = d.list.map((x) => x.visits[x.visits.length - 1]);
  const reach = (name: string) => new Set(d.events.filter((e) => e.name === name).map((e) => e.visitor)).size;
  const started = new Set(d.events.filter((e) => e.name.endsWith("_start")).map((e) => e.visitor)).size;
  const notes = insights(d);
  const q = qs(r);

  return (
    <>
      <PageHead title="Genel bakış" grouping>
        Siteye {periodText(r)} kaç kişinin geldiği, ne kadar kaldığı ve kaçının iletişime geçtiği. Oklar aynı uzunluktaki önceki dönemle karşılaştırır.
      </PageHead>

      <div className="grid g-kpi">
        <Kpi label="Ziyaretçi" value={num(d.list.length)} now={d.list.length} prev={d.prevList.length} spark={t.visitors} />
        <Kpi label="Sayfa görüntüleme" value={num(d.visits.length)} now={d.visits.length} prev={d.before.length} spark={t.views} />
        <Kpi label="Kişi başı süre" value={minutes(avgTime)} now={avgTime} prev={prevAvg} spark={t.avgTime} />
        <Kpi label="Hemen çıkma" value={share(b.bounces, b.sessions)} now={conv(b.bounces, b.sessions)} prev={conv(pb.bounces, pb.sessions)} invert hint="10 sn altı, tek sayfa" />
        <Kpi label="Tekrar gelen" value={share(returning, d.list.length)} now={returning} prev={prevReturning} hint={`${returning} kişi`} />
        <Kpi label="İletişime geçen" value={num(d.goalPeople)} now={d.goalPeople} prev={d.prevGoalPeople} goal spark={t.goals} hint="form, WhatsApp, e-posta" />
        <Kpi label="Gelen mesaj" value={num(d.sent.length)} now={d.sent.length} prev={d.prevSent.length} goal />
        <Kpi label="Dönüşüm oranı" value={share(d.goalPeople, d.list.length)} now={conv(d.goalPeople, d.list.length)} prev={conv(d.prevGoalPeople, d.prevList.length)} goal />
      </div>

      <Card title="Ziyaretçiler" hint={`${r.label} · ${r.unit === "hour" ? "saatlik" : r.unit === "week" ? "haftalık" : r.unit === "month" ? "aylık" : "günlük"} · seriye tıklayıp aç/kapat`} className="mt">
        <Trend
          slots={t.slots}
          lines={[
            { key: "v", name: "Ziyaretçi", color: "var(--data)", values: t.visitors, prev: t.prevVisitors, total: num(d.list.length) },
            { key: "p", name: "Görüntüleme", color: "var(--ink-3)", values: t.views, total: num(d.visits.length), off: true },
            { key: "g", name: "İletişime geçen", color: "var(--goal)", values: t.goals, total: num(d.goalPeople) },
          ]}
        />
      </Card>

      <div className="grid g-3 mt">
        <Card title="Trafik kaynağı" action={{ href: `/stats/trafik${q}`, label: "Detay" }}>
          <BarList rows={count(d.list, (x) => x.source)} total={d.list.length} limit={6} />
        </Card>
        <Card title="Ülke ve şehir" action={{ href: `/stats/konum${q}`, label: "Harita" }}>
          <BarList rows={count(firsts, (v) => (v.city ? place(v) : countryName(v.country)))} total={d.list.length} limit={6} />
        </Card>
        <Card title="Cihaz" action={{ href: `/stats/performans${q}`, label: "Hız ve cihaz" }}>
          <BarList rows={count(firsts, (v) => v.device)} total={d.list.length} />
          <div style={{ marginTop: 14 }}>
            <BarList rows={count(firsts, (v) => v.os)} total={d.list.length} limit={4} />
          </div>
        </Card>
      </div>

      <div className="grid g-2 mt">
        <Card title="Öne çıkanlar" hint="Bu dönemin verisinden otomatik çıkarılır">
          {notes.length ? (
            <ul className="bars">
              {notes.map((n, k) => (
                <li key={k} style={{ alignItems: "flex-start", justifyContent: "flex-start" }}>
                  <span className={`dot ${n.tone === "g" ? "goal" : n.tone === "w" ? "error" : "act"}`} style={{ marginTop: 6, flex: "none" }} />
                  <span style={{ lineHeight: 1.5 }}>{n.text}</span>
                </li>
              ))}
            </ul>
          ) : <Empty>Bir şey söyleyecek kadar veri birikmedi.</Empty>}
        </Card>
        <Card title="Dönüşüm yolu" hint={`${num(d.list.length)} ziyaretçiden`} action={{ href: `/stats/donusum${q}`, label: "Detay" }}>
          <Funnel
            base={d.list.length}
            rows={[
              { k: "İletişim butonuna bastı", n: reach("cta_contact") },
              { k: "Bir formu doldurmaya başladı", n: started },
              { k: "İletişime geçti", n: d.goalPeople, goal: true },
            ]}
          />
        </Card>
      </div>

      <div className="grid g-32 mt">
        <Card title="Son hareketler" action={{ href: `/stats/canli${q}`, label: "Canlı" }}>
          <Feed items={timeline(d.visits.slice(0, 200), d.events.slice(0, 300))} who={d.who} now={d.now} max={14} />
        </Card>
        <Card title="Son mesajlar" action={{ href: `/stats/mesajlar${q}`, label: "Tümü" }}>
          {d.messages.length === 0 ? <Empty>Henüz mesaj yok.</Empty> : (
            <ul className="bars">
              {d.messages.slice(0, 6).map((m) => (
                <li key={m.id} style={{ display: "block" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                    {m.visitor ? <Link prefetch={false} className="row-link" href={visitorHref(m.visitor)}>{m.name}</Link> : <b>{m.name}</b>}
                    <span className="muted small">{when(m.created_at)}</span>
                  </div>
                  <div className="muted small" style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", marginTop: 2 }}>{m.message}</div>
                  {!m.emailed && <Pill tone="b">Mail gitmedi</Pill>}
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </>
  );
}
