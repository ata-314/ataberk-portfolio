import Link from "next/link";
import { type Search, periodText, readRange } from "../lib/range";
import { GOALS, load, stepPeople } from "../lib/data";
import { goalVisitors, sourceTable } from "../lib/calc";
import { series, time, people } from "../lib/series";
import { EVENT_NAMES, count, groupBy, median, place, reach, secs, sessionsOf, when } from "../model";
import { Trend } from "../charts";
import { PageHead } from "../ui";
import { BarList, Card, Empty, Funnel, Kpi, Pill, num, share, visitorHref } from "../views";

export const dynamic = "force-dynamic";

// From visit to contact: the steps, which sources and pages convert, how long it takes,
// and everyone who reached out.
export default async function Conversion({ searchParams }: { searchParams: Promise<Search> }) {
  const r = readRange(await searchParams);
  const d = await load(r);
  const steps = stepPeople(d.events);
  const at = (n: string) => steps.get(n) ?? 0;
  const goals = goalVisitors(d.events);
  for (const m of d.sent) if (m.visitor) goals.add(m.visitor);
  const started = new Set(d.events.filter((e) => e.name.endsWith("_start")).map((e) => e.visitor)).size;
  const sources = sourceTable(d).filter((s) => s.people >= 2);
  const byVisitor = groupBy(d.events, (e) => e.visitor);

  // Time and sessions from someone's first visit to their first goal.
  const journeys = d.list.filter((b) => goals.has(b.id)).map((b) => {
    const visits = [...b.visits].reverse();
    const firstGoal = (byVisitor.get(b.id) ?? []).filter((e) => GOALS.has(e.name)).map(time).sort((a, z) => a - z)[0]
      ?? d.sent.filter((m) => m.visitor === b.id).map(time).sort((a, z) => a - z)[0];
    const before = visits.filter((v) => time(v) <= (firstGoal ?? Infinity));
    return { b, seconds: firstGoal ? Math.round((firstGoal - time(visits[0])) / 1000) : null, sessions: sessionsOf(before).length, pages: before.length, at: firstGoal };
  }).sort((a, z) => (z.at ?? 0) - (a.at ?? 0));
  const span = (s: number | null) => (s == null ? "–" : s < 3600 ? secs(s) : s < 86400 ? `${Math.round(s / 3600)} saat` : `${Math.round(s / 86400)} gün`);
  const goalSeries = series(r, d.events.filter((e) => GOALS.has(e.name)), time, people, d.prevEvents.filter((e) => GOALS.has(e.name)));
  const ctaSeries = series(r, d.events.filter((e) => e.name === "cta_contact"), time, people);
  const entries = d.list.filter((b) => goals.has(b.id)).map((b) => b.visits[b.visits.length - 1].path);
  const devices = [...groupBy(d.list, (b) => b.visits[0].device).entries()].map(([k, bs]) => ({ k, n: bs.length, g: bs.filter((b) => goals.has(b.id)).length }));

  return (
    <>
      <PageHead title="Dönüşüm" grouping>
        Ziyaretten iletişime: adımlar, hangi kaynak ve sayfaların dönüştürdüğü, ne kadar sürdüğü ve {periodText(r)} iletişime geçen herkes.
      </PageHead>

      <div className="grid g-kpi">
        <Kpi label="İletişime geçen" value={num(goals.size)} now={goals.size} prev={d.prevGoalPeople} goal spark={goalSeries.now} />
        <Kpi label="Dönüşüm oranı" value={share(goals.size, d.list.length)} hint="iletişime geçen / ziyaretçi" goal />
        <Kpi label="İlk ziyaretten iletişime" value={span(median(journeys.map((j) => j.seconds).filter((n): n is number => n != null)))} hint="medyan" />
        <Kpi label="Formu yarıda bırakan" value={num(Math.max(0, started - (at("form_sent") + at("audit_sent") + at("checklist_sent"))))} hint={`${num(started)} kişi başladı`} invert />
      </div>

      <div className="grid g-12 mt">
        <Card title="Huni" hint={`${num(d.list.length)} ziyaretçiden; her satırda bir önceki adımdan kayıp`}>
          <Funnel base={d.list.length} rows={[
            { k: "İletişim butonuna bastı", n: at("cta_contact") },
            { k: "Bir formu doldurmaya başladı", n: started },
            { k: "Form ya da istek gönderdi", n: new Set(d.events.filter((e) => ["form_sent", "audit_sent", "checklist_sent"].includes(e.name)).map((e) => e.visitor)).size, goal: true },
          ]} />
          <h3 style={{ margin: "26px 0 10px", fontSize: 14, fontWeight: 600 }}>Kanala göre</h3>
          <BarList goal rows={[...GOALS].map((g) => [EVENT_NAMES[g] ?? g, at(g)] as [string, number])} unit="kişi" />
        </Card>
        <Card title="Zamanla" hint="Kişi sayısı; kesikli çizgi önceki dönemin iletişime geçenleri">
          <Trend slots={goalSeries.slots} height={300} lines={[
            { key: "g", name: "İletişime geçen", color: "var(--goal)", values: goalSeries.now, prev: goalSeries.prev, total: num(goals.size) },
            { key: "c", name: "Butona basan", color: "var(--data)", values: ctaSeries.now, total: num(at("cta_contact")) },
          ]} />
        </Card>
      </div>

      <div className="grid g-3 mt">
        <Card title="Kaynağa göre dönüşüm" hint="En az 2 kişi getiren kaynaklar">
          <BarList goal rows={sources.filter((s) => s.reached).map((s) => ({ k: `${s.source} · ${share(s.reached, s.people)}`, n: s.reached }))} unit="kişi" empty="Bu dönem kaynaklardan iletişim yok." />
        </Card>
        <Card title="Cihaza göre">
          <BarList goal rows={devices.filter((x) => x.g).map((x) => ({ k: `${x.k} · ${share(x.g, x.n)}`, n: x.g }))} unit="kişi" empty="Henüz yok." />
        </Card>
        <Card title="Butona basılan sayfa" hint="İletişim butonu">
          <BarList rows={count(d.events.filter((e) => e.name === "cta_contact"), (e) => e.path)} limit={6} />
        </Card>
        <Card title="Dönüşenlerin giriş sayfası">
          <BarList goal rows={count(entries, (p) => p)} empty="Henüz yok." />
        </Card>
        <Card title="Form alanları" hint="Alana giren kişi">
          <BarList rows={reach(d.events.filter((e) => e.name === "field_focus"), (e) => String(e.data?.field ?? ""))} unit="kişi" empty="Forma girilmedi." />
        </Card>
        <Card title="İletişimden önce" hint="Medyan">
          <BarList rows={[
            ["Oturum", median(journeys.map((j) => j.sessions)) ?? 0],
            ["Sayfa", median(journeys.map((j) => j.pages)) ?? 0],
          ]} empty="Henüz yok." />
        </Card>
      </div>

      <Card title="İletişime geçenler" className="mt">
        {journeys.length === 0 ? <Empty>Bu dönem iletişime geçen yok.</Empty> : (
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Kişi</th><th>Ne yaptı</th><th>Yer</th><th>Kaynak</th><th className="n">Süre</th><th className="n">Ne zaman</th></tr></thead>
              <tbody>
                {journeys.map((j, k) => {
                  const did = [...new Set((byVisitor.get(j.b.id) ?? []).filter((e) => GOALS.has(e.name)).map((e) => EVENT_NAMES[e.name] ?? e.name))];
                  if (d.sent.some((m) => m.visitor === j.b.id) && !did.length) did.push("Mesaj");
                  const first = j.b.visits[j.b.visits.length - 1];
                  return (
                    <tr key={j.b.id} style={{ "--i": k } as React.CSSProperties}>
                      <td><Link prefetch={false} className="row-link" href={visitorHref(j.b.id)}>{d.label(j.b.id, first.ref)}</Link></td>
                      <td><span className="pills">{did.map((x) => <Pill key={x} tone="g">{x}</Pill>)}</span></td>
                      <td className="nw">{place(first)}</td>
                      <td className="nw">{j.b.source}</td>
                      <td className="n">{span(j.seconds)}</td>
                      <td className="n muted">{j.at ? when(new Date(j.at).toISOString()) : "–"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </>
  );
}
