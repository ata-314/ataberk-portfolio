import { type Search, periodText, readRange } from "../lib/range";
import { load } from "../lib/data";
import { cohorts, hoursGrid, sessionsWithEvents, sourceTable } from "../lib/calc";
import { count, host, minutes, sourceOf } from "../model";
import { PageHead } from "../ui";
import { BarList, Card, Cohort, Empty, Hours, Pill, num, share } from "../views";

export const dynamic = "force-dynamic";

// Where visitors come from and which sources bring people who stay and reach out.
export default async function Traffic({ searchParams }: { searchParams: Promise<Search> }) {
  const r = readRange(await searchParams);
  const d = await load(r);
  const sources = sourceTable(d);
  const firsts = d.list.map((b) => b.visits[b.visits.length - 1]);
  const sessions = sessionsWithEvents(d.list, d.events);
  const searchEntries = new Map<string, { source: string; path: string; visits: number; enquiries: number }>();
  for (const session of sessions) {
    const entry = session.views[0];
    const source = sourceOf(entry);
    if (source !== "Google" && source !== "ChatGPT") continue;
    const key = source + ":" + entry.path;
    const row = searchEntries.get(key) ?? { source, path: entry.path, visits: 0, enquiries: 0 };
    row.visits++;
    if (session.events.some((e) => ["builder_sent", "quick_sent", "form_sent"].includes(e.name))) row.enquiries++;
    searchEntries.set(key, row);
  }
  const fresh = d.list.filter((b) => !b.returning).length;
  const labels = new Map(d.links.map((l) => [l.slug, l.label]));
  const lang = (l: string | null) => {
    if (!l) return null;
    try { return new Intl.DisplayNames("tr", { type: "language" }).of(l.split("-")[0]) ?? l; } catch { return l; }
  };

  return (
    <>
      <PageHead title="Trafik kaynakları">
        Ziyaretçilerin {periodText(r)} nereden geldiği. Kaynak; kampanya etiketi, yönlendiren site ya da açıldığı uygulamadan (Instagram, LinkedIn) çıkarılır.
      </PageHead>

      <Card title="Kaynak karşılaştırması" hint="Her kaynağın getirdiği kişiler ne kadar kaldı, ne kadar kaydırdı, kaçı iletişime geçti">
        {sources.length === 0 ? <Empty /> : (
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Kaynak</th><th className="n">Kişi</th><th className="n">Pay</th><th className="n">Sayfa / kişi</th><th className="n">Süre / kişi</th><th className="n">Ort. kaydırma</th><th className="n">Tekrar gelen</th><th className="n">İletişime geçen</th></tr></thead>
              <tbody>
                {sources.map((s, k) => (
                  <tr key={s.source} style={{ "--i": k } as React.CSSProperties}>
                    <td><b>{s.source}</b></td>
                    <td className="n">{num(s.people)}</td>
                    <td className="n">{share(s.people, d.list.length)}<span className="meter"><i style={{ width: `${(s.people / sources[0].people) * 100}%` }} /></span></td>
                    <td className="n">{(s.views / s.people).toLocaleString("tr-TR", { maximumFractionDigits: 1 })}</td>
                    <td className="n">{minutes(s.time)}</td>
                    <td className="n">{s.scroll == null ? "–" : `%${s.scroll}`}</td>
                    <td className="n">{share(s.returning, s.people)}</td>
                    <td className="n">{s.reached ? <Pill tone="g">{`${s.reached} · ${share(s.reached, s.people)}`}</Pill> : <span className="muted">–</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Card title="Google ve ChatGPT üzerinden gelen talepler" hint="Oturumun ilk sayfasına göre, proje kartı veya iletişim formu başarıyla gönderilen oturumlar.">
        {searchEntries.size === 0 ? <Empty /> : (
          <div className="tbl-wrap"><table className="tbl">
            <thead><tr><th>Kaynak</th><th>Giriş sayfası</th><th className="n">Oturum</th><th className="n">Talep gelen oturum</th></tr></thead>
            <tbody>{[...searchEntries.entries()].sort(([, a], [, b]) => b.enquiries - a.enquiries || b.visits - a.visits).map(([key, row]) => (
              <tr key={key}><td>{row.source}</td><td>{row.path}</td><td className="n">{num(row.visits)}</td><td className="n">{num(row.enquiries)}</td></tr>
            ))}</tbody>
          </table></div>
        )}
      </Card>

      <div className="grid g-3 mt">
        <Card title="Yönlendiren siteler" hint="Tam adres, kişi sayısıyla">
          <BarList rows={count(firsts.filter((v) => v.referrer), (v) => host(v.referrer))} empty="Bu dönem yönlendiren site yok." />
        </Card>
        <Card title="Kampanya etiketleri" hint="utm_source, reklam tıklama kimlikleri">
          <BarList rows={count(firsts.filter((v) => v.utm), (v) => v.utm)} empty="Etiketli ziyaret yok." />
        </Card>
        <Card title="Kişiye özel linkler" hint="Bu dönem açılan linkler">
          <BarList rows={count(firsts.filter((v) => v.ref), (v) => labels.get(v.ref!) ?? v.ref)} goal empty="Bu dönem link açılmadı." />
        </Card>
        <Card title="Giriş sayfası" hint="Oturumun ilk sayfası">
          <BarList rows={count(sessions, (s) => s.views[0].path)} />
        </Card>
        <Card title="Yeni ve tekrar gelen">
          <BarList rows={[["İlk kez gelen", fresh], ["Tekrar gelen", d.list.length - fresh]]} total={d.list.length} />
          <p className="note" style={{ marginTop: 14 }}>
            {num(sessions.length)} oturum, kişi başı {(sessions.length / Math.max(1, d.list.length)).toLocaleString("tr-TR", { maximumFractionDigits: 2 })}. Oturum, 30 dakika sessizlikle biter.
          </p>
        </Card>
        <Card title="Tarayıcı dili">
          <BarList rows={count(firsts, (v) => lang(v.lang))} limit={6} />
        </Card>
      </div>

      <div className="grid g-2 mt">
        <Card title="Gün ve saat" hint="Ziyaretlerin haftanın günü ve saatine dağılımı (İstanbul saati)">
          <Hours cells={hoursGrid(d.visits)} />
        </Card>
        <Card title="Geri dönenler" hint="İlk kez gelinen haftaya göre gruplar; sonraki haftalarda dönenlerin payı (yüklenen dönem içinde)">
          <Cohort rows={cohorts(d)} weeks={8} />
        </Card>
      </div>
    </>
  );
}
