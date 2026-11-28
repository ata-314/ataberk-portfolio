import { type Search, periodText, readRange } from "../lib/range";
import { load } from "../lib/data";
import { EVENT_NAMES, avg, count, filmName, secs, when } from "../model";
import { Columns } from "../charts";
import { series, time } from "../lib/series";
import { PageHead } from "../ui";
import { BarList, Card, Empty, Kpi, num, share } from "../views";

export const dynamic = "force-dynamic";

// What people did on the pages besides reading: films, lab toys, links, copying, errors.
export default async function Interaction({ searchParams }: { searchParams: Promise<Search> }) {
  const r = readRange(await searchParams);
  const d = await load(r);
  const named = (n: string, es = d.events) => es.filter((e) => e.name === n);
  const val = (e: { data: Record<string, unknown> | null }, k: string) => (e.data?.[k] == null ? null : String(e.data[k]));
  const meaningful = d.events.filter((e) => e.name !== "section_view" && e.name !== "tab_return");
  const prevMeaningful = d.prevEvents.filter((e) => e.name !== "section_view" && e.name !== "tab_return");
  const engaged = new Set(meaningful.map((e) => e.visitor)).size;
  const watched = avg(named("film_close").map((e) => Number(e.data?.watched) || 0));
  const s = series(r, meaningful, time, (rows) => rows.length);
  const errors = [...new Map(named("js_error").map((e) => [`${val(e, "msg")}|${e.path}`, e])).values()].map((e) => ({
    e, n: named("js_error").filter((x) => val(x, "msg") === val(e, "msg") && x.path === e.path).length,
  })).sort((a, b) => b.n - a.n);

  return (
    <>
      <PageHead title="Etkileşim" grouping>
        Ziyaretçilerin {periodText(r)} sayfalarda yaptıkları: film izleme, lab deneyleri, tıklanan linkler, kopyalanan metin ve sayfa hataları.
      </PageHead>

      <div className="grid g-kpi">
        <Kpi label="Hareket" value={num(meaningful.length)} now={meaningful.length} prev={prevMeaningful.length} spark={s.now} hint="bölüm görme hariç" />
        <Kpi label="Bir şey yapan kişi" value={num(engaged)} hint={`ziyaretçilerin ${share(engaged, d.list.length)}`} />
        <Kpi label="Film oynatma" value={num(named("film_play").length)} now={named("film_play").length} prev={named("film_play", d.prevEvents).length} hint={watched != null ? `ort. ${secs(watched)} açık` : undefined} />
        <Kpi label="Sayfa hatası" value={num(named("js_error").length)} now={named("js_error").length} prev={named("js_error", d.prevEvents).length} invert />
      </div>

      <Card title="Hareketler zamanla" className="mt">
        <Columns points={s.slots.map((x, k) => ({ label: x.label, long: x.long, value: s.now[k] }))} name="Hareket" />
      </Card>

      <div className="grid g-3 mt">
        <Card title="Tüm hareketler" hint="adet">
          <BarList rows={count(d.events, (e) => EVENT_NAMES[e.name] ?? e.name)} limit={10} />
        </Card>
        <Card title="Dış linkler" hint="tıklama">
          <BarList rows={count(named("outbound"), (e) => val(e, "href")?.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")).map(([k, n]) => ({ k, n, href: `https://${k}`, external: true }))} empty="Dış linke tıklanmadı." />
        </Card>
        <Card title="Site içi tıklamalar" hint="metin → hedef">
          <BarList rows={count(named("nav_click"), (e) => `${val(e, "text") || "(metinsiz)"} → ${val(e, "href") ?? ""}`)} limit={8} />
        </Card>
        <Card title="Filmler" hint={watched != null ? `ortalama ${secs(watched)} açık kaldı` : "oynatma"}>
          <BarList rows={count(named("film_play"), (e) => filmName(val(e, "film")))} empty="Film oynatılmadı." />
        </Card>
        <Card title="Lab deneyleri" hint="dokunuş ve ayar">
          <BarList rows={count([...named("lab_touch"), ...named("lab_control")], (e) => val(e, "lab"))} empty="Lab'a dokunulmadı." />
        </Card>
        <Card title="Dikkat" hint="sekmeye dönüş ve kopyalama">
          <BarList rows={[
            ["Sekmeye geri döndü", new Set(named("tab_return").map((e) => e.visitor)).size],
            ["Metin kopyaladı", new Set(named("copy").map((e) => e.visitor)).size],
            ["Dil değiştirdi", new Set(named("lang_switch").map((e) => e.visitor)).size],
          ]} unit="kişi" />
        </Card>
      </div>

      <Card title="Sayfa hataları" hint="Sitenin kendi kodundan gelen hatalar; tarayıcı eklentilerininkiler alınmaz" className="mt">
        {errors.length === 0 ? <Empty>Bu dönem hata yok.</Empty> : (
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Hata</th><th>Sayfa</th><th>Kaynak</th><th className="n">Adet</th><th className="n">Son</th></tr></thead>
              <tbody>
                {errors.slice(0, 20).map(({ e, n }, k) => (
                  <tr key={k} style={{ "--i": k } as React.CSSProperties}>
                    <td className="trunc" title={val(e, "msg") ?? ""}><code>{val(e, "msg")}</code></td>
                    <td className="nw">{e.path}</td>
                    <td className="trunc muted" title={val(e, "src") ?? ""}>{val(e, "src") ?? "–"}</td>
                    <td className="n">{n}</td>
                    <td className="n muted">{when(e.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </>
  );
}
