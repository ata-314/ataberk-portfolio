import { type Search, periodText, readRange } from "../lib/range";
import { load } from "../lib/data";
import { sessionsWithEvents } from "../lib/calc";
import { HOME_SECTIONS, avg, count, groupBy, isHome, minutes, reach } from "../model";
import { PageHead } from "../ui";
import { BarList, Card, Empty, Reach, num, share } from "../views";

export const dynamic = "force-dynamic";

// Every page: how many saw it, how long and how far they read, and where people left.
export default async function Pages({ searchParams }: { searchParams: Promise<Search> }) {
  const r = readRange(await searchParams);
  const d = await load(r);
  const sessions = sessionsWithEvents(d.list, d.events);
  const exits = new Map(count(sessions, (s) => s.views[s.views.length - 1].path));
  const entries = new Map(count(sessions, (s) => s.views[0].path));
  const pages = [...groupBy(d.visits, (v) => v.path).entries()].map(([path, vs]) => ({
    path,
    views: vs.length,
    people: new Set(vs.map((v) => v.visitor)).size,
    time: avg(vs.map((v) => v.duration_s).filter((n): n is number => n != null)),
    scroll: avg(vs.map((v) => v.scroll_pct).filter((n): n is number => n != null)),
    entries: entries.get(path) ?? 0,
    exits: exits.get(path) ?? 0,
  })).sort((a, b) => b.views - a.views);
  const top = pages[0]?.views ?? 1;

  const homeBase = new Set(d.visits.filter((v) => isHome(v.path) && v.session_n != null).map((v) => v.visitor)).size;
  const sectionReach = new Map(reach(d.events.filter((e) => e.name === "section_view" && isHome(e.path)), (e) => String(e.data?.section ?? "")));
  const scrolls = d.visits.map((v) => v.scroll_pct).filter((n): n is number => n != null);
  const band = (lo: number, hi: number) => scrolls.filter((s) => s >= lo && s < hi).length;
  const cases = count(d.events.filter((e) => e.name === "case_open"), (e) => String(e.data?.case ?? ""));
  const langs = count(d.visits, (v) => (v.path.startsWith("/en") ? "İngilizce (/en)" : v.path.startsWith("/tr") ? "Türkçe (/tr)" : "Diğer"));

  return (
    <>
      <PageHead title="Sayfalar">
        Hangi sayfaların {periodText(r)} okunduğu: görüntüleme, kişi başına süre, ne kadar aşağı inildiği ve ziyaretlerin nerede bittiği.
      </PageHead>

      <Card title="Tüm sayfalar" hint="Çıkış oranı: o sayfada biten oturumların sayfanın görüntülemesine oranı">
        {pages.length === 0 ? <Empty /> : (
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Sayfa</th><th className="n">Görüntüleme</th><th className="n">Kişi</th><th className="n">Ort. süre</th><th className="n">Ort. kaydırma</th><th className="n">Giriş</th><th className="n">Çıkış oranı</th></tr></thead>
              <tbody>
                {pages.slice(0, 40).map((p, k) => (
                  <tr key={p.path} style={{ "--i": k } as React.CSSProperties}>
                    <td className="trunc" title={p.path}>{p.path}</td>
                    <td className="n">{num(p.views)}<span className="meter"><i style={{ width: `${(p.views / top) * 100}%` }} /></span></td>
                    <td className="n">{num(p.people)}</td>
                    <td className="n">{minutes(p.time)}</td>
                    <td className="n">{p.scroll == null ? "–" : `%${p.scroll}`}</td>
                    <td className="n">{num(p.entries)}</td>
                    <td className="n">{share(p.exits, p.views)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <div className="grid g-2 mt">
        <Card title="Ana sayfada nereye kadar indiler" hint={homeBase ? `Ana sayfayı açan ${num(homeBase)} kişiden, bölümü ekranın ortasında görenler` : undefined}>
          <Reach base={homeBase} rows={HOME_SECTIONS.map(([k, t]) => ({ k: t, n: sectionReach.get(k) ?? 0 }))} />
        </Card>
        <div className="grid">
          <Card title="Kaydırma derinliği" hint={`${num(scrolls.length)} sayfa görüntülemesinde en derin nokta`}>
            <BarList rows={[["%0–25", band(0, 25)], ["%25–50", band(25, 50)], ["%50–75", band(50, 75)], ["%75–100", band(75, 101)]]} />
          </Card>
          <Card title="Açılan projeler" hint="Proje sayfasına geçişler">
            <BarList rows={cases} limit={6} empty="Bu dönem proje açılmadı." />
          </Card>
          <Card title="Dil">
            <BarList rows={langs} />
          </Card>
        </div>
      </div>
    </>
  );
}
