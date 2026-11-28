import Link from "next/link";
import { notFound } from "next/navigation";
import { isSignedIn } from "@/lib/track/auth";
import { sql } from "@/lib/track/db";
import {
  type Event, type LinkRow, type Message, type Visit, browsers, clock, countryName, labeler, median, place, secs, sessionsOf, sourceOf, timeline,
  visitorSource, when,
} from "../../model";
import { WorldMap } from "../../charts";
import { PageHead } from "../../ui";
import { Card, Empty, Facts, Kpi, MessageBody, Pill, num, visitorHref } from "../../views";

export const dynamic = "force-dynamic";

const UUID = /^[0-9a-f-]{36}$/i;
const yes = (b: boolean | null | undefined) => (b == null ? null : b ? "Evet" : "Hayır");

// One visitor (one browser): everything known about them and their whole journey,
// session by session.
export default async function VisitorPage({ params }: { params: Promise<{ visitor: string }> }) {
  if (!(await isSignedIn())) return null;
  const { visitor } = await params;
  if (!UUID.test(visitor)) notFound();

  const db = sql();
  const [visits, events, messages, links] = (await Promise.all([
    db`select * from visits where visitor = ${visitor} order by created_at asc limit 5000`,
    db`select * from events where visitor = ${visitor} order by created_at asc limit 5000`,
    db`select * from messages where visitor = ${visitor} order by created_at desc`,
    db`select slug, label, note, created_at from links`,
  ])) as [Visit[], Event[], Message[], LinkRow[]];
  if (!visits.length && !events.length) notFound();

  const nets = [...new Set(visits.map((v) => v.network).filter(Boolean) as string[])];
  const peers = nets.length
    ? ((await db`select visitor, max(created_at) as last, count(*)::int as n from visits
        where network = any(${nets}) and visitor <> ${visitor} group by visitor order by last desc limit 20`) as { visitor: string; last: string; n: number }[])
    : [];

  const first = visits[0];
  const last = visits[visits.length - 1];
  const ref = visits.find((v) => v.ref)?.ref ?? events.find((e) => e.ref)?.ref ?? null;
  const label = labeler(messages, links)(visitor, ref);
  const link = links.find((l) => l.slug === ref);
  const latest = <K extends keyof Visit>(k: K) => [...visits].reverse().find((v) => v[k] != null)?.[k] ?? null;
  const nums = (k: keyof Visit) => visits.map((v) => v[k]).filter((n): n is number => typeof n === "number");
  const total = visits.reduce((s, v) => s + (v.duration_s ?? 0), 0);
  const sessions = sessionsOf(visits);
  const lat = latest("latitude");
  const lon = latest("longitude");
  const b = visits.length ? browsers([...visits].reverse())[0] : null;

  // Each action belongs to the session it happened in (the last one begun before it).
  const starts = sessions.map((s) => +new Date(s[0].created_at));
  const bySession = sessions.map(() => [] as Event[]);
  for (const e of events) {
    const t = +new Date(e.created_at);
    let i = 0;
    while (i + 1 < starts.length && starts[i + 1] <= t) i++;
    bySession[i]?.push(e);
  }

  return (
    <>
      <PageHead title={label} range={false} back={{ href: "/stats/ziyaretciler", label: "Ziyaretçiler" }}>
        {last ? `${place(last)} · ${last.device} · ${last.os} · ${last.browser}` : undefined}
      </PageHead>
      <div className="pills" style={{ marginTop: -10, marginBottom: 20 }}>
        {link && <Pill tone="g">{`Kişiye özel link: ${link.label}`}</Pill>}
        {messages.length > 0 && <Pill tone="g">Form gönderdi</Pill>}
        {first && <Pill tone="d">{visitorSource(visits)}</Pill>}
        {sessions.length > 1 && <Pill tone="d">{`${sessions.length} kez geldi`}</Pill>}
        {peers.length > 0 && <Pill>{`Aynı ağdan ${peers.length} kişi daha`}</Pill>}
        {b?.datacenter && <Pill tone="w">Veri merkezi · muhtemelen otomatik tarama</Pill>}
      </div>

      <div className="grid g-kpi">
        <Kpi label="Oturum" value={num(sessions.length)} hint={first ? `ilk: ${when(first.created_at)}` : undefined} />
        <Kpi label="Sayfa" value={num(visits.length)} hint={last ? `son: ${when(last.created_at)}` : undefined} />
        <Kpi label="Toplam süre" value={secs(total)} />
        <Kpi label="Hareket" value={num(events.filter((e) => e.name !== "section_view").length)} hint={`${events.filter((e) => e.name === "section_view").length} bölüm görme`} />
      </div>

      <div className="grid g-2 mt">
        <Card title="Nereden geldi">
          <Facts rows={[
            ["Kaynak", first ? visitorSource(visits) : null],
            ["Geldiği adres", first?.referrer],
            ["Kampanya", visits.find((v) => v.utm)?.utm],
            ["Kişiye özel link", link ? `${link.label} (ataberksoylu.com/${link.slug})` : ref],
            ["İlk açtığı sayfa", first?.path],
            ["Ağ", nets.length ? `${nets.length} farklı ağ (IP saklanmaz, yalnızca karşılaştırma için özet)` : null],
            ["Aynı ağdan", peers.length ? (
              <span className="pills">
                {peers.map((p) => <Link prefetch={false} key={p.visitor} className="pill d" href={visitorHref(p.visitor)}>{`${p.visitor.slice(0, 4).toUpperCase()} · ${p.n} sayfa`}</Link>)}
              </span>
            ) : null],
          ]} />
        </Card>
        <Card title="Konum" hint="IP'den, şehir düzeyinde">
          {lat != null && lon != null && (
            <div style={{ marginBottom: 16 }}>
              <WorldMap countries={latest("country") ? [{ code: String(latest("country")), name: countryName(latest("country") as string), n: 1, goals: 0 }] : []}
                points={[{ lat: lat as number, lon: lon as number, n: 1, title: place(last), live: false }]}
                initial={latest("country") === "TR" ? "turkiye" : (lat as number) > 34 && (lat as number) < 72 && (lon as number) > -25 && (lon as number) < 45 ? "avrupa" : "dunya"} />
            </div>
          )}
          <Facts rows={[
            ["Şehir", latest("city")],
            ["Ülke", latest("country") ? countryName(latest("country") as string) : null],
            ["Posta kodu", latest("postal")],
            ["Yaklaşık nokta", lat != null && lon != null ? (
              <a href={`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=11/${lat}/${lon}`} target="_blank" rel="noreferrer">
                {`${Number(lat).toFixed(2)}, ${Number(lon).toFixed(2)} · haritada aç`}
              </a>
            ) : null],
            ["Saat dilimi", latest("tz")],
            ["Dil", latest("lang")],
          ]} />
        </Card>
        <Card title="Cihaz">
          <Facts rows={[
            ["Cihaz", last ? `${last.device} · ${last.os} · ${last.browser}` : null],
            ["Ekran", latest("screen")],
            ["Pencere", latest("viewport")],
            ["Piksel yoğunluğu", latest("dpr") != null ? `${latest("dpr")}x` : null],
            ["Giriş", latest("pointer") === "coarse" ? "Dokunmatik" : latest("pointer") === "fine" ? "Fare / trackpad" : latest("pointer")],
            ["Tema", latest("scheme") === "dark" ? "Karanlık" : latest("scheme") === "light" ? "Açık" : null],
            ["Hareket azaltma", yes(latest("reduced_motion"))],
            ["Bağlantı", latest("connection")],
            ["Bellek", latest("memory_gb") != null ? `${latest("memory_gb")} GB ve üzeri` : null],
            ["İşlemci çekirdeği", latest("cores")],
          ]} />
        </Card>
        <Card title="Hız" hint="Bu kişinin açılışları, medyan">
          <Facts rows={[
            ["İlk bayt", nums("ttfb_ms").length ? `${median(nums("ttfb_ms"))} ms` : null],
            ["Sayfa hazır", nums("dom_ms").length ? `${median(nums("dom_ms"))} ms` : null],
            ["En büyük görsel (LCP)", nums("lcp_ms").length ? `${median(nums("lcp_ms"))} ms` : null],
            ["Ortalama kaydırma", nums("scroll_pct").length ? `%${Math.round(nums("scroll_pct").reduce((a, c) => a + c, 0) / nums("scroll_pct").length)}` : null],
          ]} />
        </Card>
      </div>

      {messages.map((m) => (
        <Card key={m.id} className="mt" title={`Mesaj${m.intent ? ` · ${m.intent}` : ""}`} hint={when(m.created_at)}>
          <MessageBody m={m} />
        </Card>
      ))}

      <h2 style={{ margin: "36px 0 14px", fontSize: 22, fontWeight: 600, letterSpacing: "-.02em" }}>Yolculuk</h2>
      {!sessions.length && <Empty>Sayfa görüntülemesi yok.</Empty>}
      <div className="grid">
        {sessions
          .map((s, i) => ({ s, i, items: timeline(s, bySession[i]).reverse() }))
          .reverse()
          .map(({ s, i, items }) => {
            const time = s.reduce((t, v) => t + (v.duration_s ?? 0), 0);
            const src = sourceOf(s[0]);
            return (
              <Card key={s[0].id} title={`${i + 1}. oturum · ${when(s[0].created_at)}`} hint={`${s.length} sayfa · ${secs(time)}${src ? ` · ${src}` : ""} · giriş ${s[0].path} · çıkış ${s[s.length - 1].path}`}>
                <ol className="timeline">
                  {items.map((it, j) => (
                    <li key={j}>
                      <span className={`dot ${it.tone}`} aria-hidden="true" />
                      <time>{clock(it.at)}</time>
                      {it.tone === "view" ? (
                        <><b>{it.path}</b>{it.bits && <span className="muted">{` · ${it.bits}`}</span>}</>
                      ) : (
                        <span style={{ color: "var(--ink-2)" }}>{it.what}{it.path && <span className="muted small">{` · ${it.path}`}</span>}</span>
                      )}
                    </li>
                  ))}
                </ol>
              </Card>
            );
          })}
      </div>
    </>
  );
}
