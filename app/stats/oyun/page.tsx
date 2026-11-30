import Link from "next/link";
import { builder, KINDS, type Kind } from "@/content/builder";
import { type Search, periodText, readRange } from "../lib/range";
import { load } from "../lib/data";
import { series, time, people } from "../lib/series";
import { type Event, groupBy, place, reach, when } from "../model";
import { Trend } from "../charts";
import { PageHead } from "../ui";
import { BarList, Card, Empty, Funnel, Kpi, Pill, num, share, visitorHref } from "../views";

export const dynamic = "force-dynamic";

// The project game (components/builder/BuilderGame.tsx): who opened it, how far each
// person got through the four questions and the send screen, what they picked, and
// every card that was sent. Answers arrive as builder_step events (one per question).

const STEPS = ["kind", "pieces", "goal", "when"] as const;
const STEP_TR: Record<string, string> = { kind: "Tür", pieces: "Parçalar", goal: "Hedef", when: "Zaman", send: "Gönderim ekranı", sent: "Gönderdi" };
const FROM_TR: Record<string, string> = { hero: "Hero kartı", quick: "Hızlı iletişim", section: "Ana sayfa bölümü", popup: "Açılır pencere" };
const ERR_TR: Record<string, string> = { badReach: "Telefon / e-posta geçersiz", error: "Sunucu hatası", fast: "Çok hızlı gönderim (spam filtresi)" };
const tr = builder.tr;
const en = builder.en;

// English answers shown with their Turkish label, so both locales land in one bar.
const toTr = (list: string[], enList: string[], v: string) => (enList.includes(v) ? list[enList.indexOf(v)] : v);
const kindName = (k: string) => (KINDS.includes(k as Kind) ? tr.kinds[k as Kind].name : k);
const pieceName = (p: string) => {
  for (const k of KINDS) if (en.pieces[k].includes(p)) return tr.pieces[k][en.pieces[k].indexOf(p)];
  return p;
};
const goalName = (g: string) => toTr(tr.goals, en.goals, g);
const whenName = (w: string) => toTr(tr.whens, en.whens, w);
const val = (e: Event, k: string) => String(e.data?.[k] ?? "");

export default async function Game({ searchParams }: { searchParams: Promise<Search> }) {
  const r = readRange(await searchParams);
  const d = await load(r);
  const game = d.events.filter((e) => e.name.startsWith("builder_"));
  const prevGame = d.prevEvents.filter((e) => e.name.startsWith("builder_"));
  const who = (es: Event[], name: string, test: (e: Event) => boolean = () => true) =>
    new Set(es.filter((e) => e.name === name && test(e)).map((e) => e.visitor));

  const cards = d.sent.filter((m) => m.intent === tr.intent || m.intent === en.intent);
  const sent = who(game, "builder_sent");
  for (const m of cards) if (m.visitor) sent.add(m.visitor);
  const prevSent = who(prevGame, "builder_sent").size;
  const opened = who(game, "builder_open");
  const started = who(game, "builder_start");
  const randoms = who(game, "builder_random");
  const done = who(game, "builder_done");
  const atStep = (s: string) => who(game, "builder_step", (e) => val(e, "step") === s);
  const reached = STEPS.map((s) => atStep(s));
  // Older rows (before builder_step existed) only have start/done: done implies every step.
  for (const set of reached) for (const v of done) set.add(v);
  const atSend = new Set([...done, ...randoms]);
  const typed = who(game, "builder_field", (e) => val(e, "field") === "reach");

  // Furthest point each person reached, for the drop-off card and the table.
  const byVisitor = groupBy(game, (e) => e.visitor);
  const furthest = (v: string) => (sent.has(v) ? "sent" : atSend.has(v) ? "send" : [...STEPS].reverse().find((_, k) => reached[3 - k].has(v)) ?? "start");
  const stoppers = [...started].filter((v) => !sent.has(v));
  const stops = [...groupBy(stoppers, furthest).entries()].map(([k, vs]) => ({
    k: k === "start" ? "Hiç cevap vermeden" : `${STEP_TR[k]} sonrası`, n: vs.length,
  })).sort((a, z) => z.n - a.n);

  const answers = (step: string) => game.filter((e) => e.name === "builder_step" && val(e, "step") === step);
  const pieceRows = answers("pieces").flatMap((e) => val(e, "value").split(" | ").map((p) => ({ visitor: e.visitor, p: pieceName(p) })));
  const errors = game.filter((e) => e.name === "builder_error");
  const sentSeries = series(r, game.filter((e) => e.name === "builder_sent"), time, people, prevGame.filter((e) => e.name === "builder_sent"));
  const startSeries = series(r, game.filter((e) => e.name === "builder_start"), time, people);
  const randomShare = share([...sent].filter((v) => randoms.has(v) && !done.has(v)).length, sent.size);

  const players = [...started].map((v) => {
    const es = byVisitor.get(v) ?? [];
    const fin = es.find((e) => e.name === "builder_done");
    // Latest answer to a question, else what builder_done carried.
    const get = (step: string) => {
      const e = es.find((x) => x.name === "builder_step" && val(x, "step") === step);
      return e ? val(e, "value") : fin ? val(fin, step) : "";
    };
    return {
      v, at: es[0]?.created_at, stop: furthest(v), random: randoms.has(v),
      kind: kindName(get("kind")),
      pieces: get("pieces").split(" | ").filter(Boolean).map(pieceName),
      goal: goalName(get("goal")),
      when: whenName(get("when")),
      where: val(es[es.length - 1], "where"),
    };
  }).sort((a, z) => +new Date(z.at ?? 0) - +new Date(a.at ?? 0));

  return (
    <>
      <PageHead title="Proje oyunu" grouping>
        “30 saniyede projeni kur” kartı: {periodText(r)} kim açtı, kaçıncı soruda bıraktı, neler seçildi ve gönderilen kartlar.
      </PageHead>

      <div className="grid g-kpi">
        <Kpi label="Oyuna başlayan" value={num(started.size)} now={started.size} prev={who(prevGame, "builder_start").size} spark={startSeries.now} />
        <Kpi label="Kartı tamamlayan" value={num(atSend.size)} hint={`başlayanların ${share(atSend.size, started.size)}`} />
        <Kpi label="Kartı gönderen" value={num(sent.size)} now={sent.size} prev={prevSent} goal spark={sentSeries.now} />
        <Kpi label="Tamamlayıp göndermeyen" value={num(Math.max(0, atSend.size - sent.size))} hint={`${num(typed.size)} kişi iletişim alanına girdi`} invert />
      </div>

      <div className="grid g-12 mt">
        <Card title="Doldurma hunisi" hint={`${num(d.list.length)} ziyaretçiden; her satırda bir önceki adımdan kayıp`}>
          <Funnel base={d.list.length} rows={[
            { k: "Oyunu açtı (popup)", n: opened.size },
            { k: "Başladı", n: started.size },
            ...STEPS.map((s, k) => ({ k: `${k + 1}. ${STEP_TR[s]} seçti`, n: reached[k].size })),
            { k: "Gönderim ekranına geldi", n: atSend.size },
            { k: "İletişim alanına yazdı", n: typed.size },
            { k: "Kartı gönderdi", n: sent.size, goal: true },
          ]} empty="Bu dönem ziyaretçi yok." />
        </Card>
        <Card title="Zamanla" hint="Kişi sayısı; kesikli çizgi önceki dönemin gönderenleri">
          <Trend slots={sentSeries.slots} height={300} lines={[
            { key: "s", name: "Gönderen", color: "var(--goal)", values: sentSeries.now, prev: sentSeries.prev, total: num(sent.size) },
            { key: "b", name: "Başlayan", color: "var(--data)", values: startSeries.now, total: num(started.size) },
          ]} />
        </Card>
      </div>

      <div className="grid g-3 mt">
        <Card title="Nerede bıraktı" hint="Göndermeden çıkanların son adımı">
          <BarList rows={stops} unit="kişi" empty="Bırakan yok." />
        </Card>
        <Card title="Nereden açıldı" hint="Popup'ı açan buton">
          <BarList rows={reach(game.filter((e) => e.name === "builder_open"), (e) => FROM_TR[val(e, "from")] ?? (val(e, "from") || "Bilinmiyor"))} unit="kişi" empty="Popup açılmadı." />
        </Card>
        <Card title="Nerede oynandı" hint="Başlayan · gönderen">
          <BarList rows={["section", "popup"].map((w) => ({
            k: `${FROM_TR[w]} · ${num(who(game, "builder_sent", (e) => val(e, "where") === w).size)} gönderdi`,
            n: who(game, "builder_start", (e) => val(e, "where") === w).size,
          }))} unit="kişi" empty="Henüz yok." />
        </Card>
        <Card title="Tür" hint="1. soru">
          <BarList rows={reach(answers("kind"), (e) => kindName(val(e, "value")))} unit="kişi" empty="Henüz cevap yok." />
        </Card>
        <Card title="Parçalar" hint="2. soru · en çok seçilenler">
          <BarList rows={reach(pieceRows, (x) => x.p)} limit={10} unit="kişi" empty="Henüz cevap yok." />
        </Card>
        <Card title="Hedef" hint="3. soru">
          <BarList rows={reach(answers("goal"), (e) => goalName(val(e, "value")))} unit="kişi" empty="Henüz cevap yok." />
        </Card>
        <Card title="Zaman" hint="4. soru">
          <BarList rows={reach(answers("when"), (e) => whenName(val(e, "value")))} unit="kişi" empty="Henüz cevap yok." />
        </Card>
        <Card title="Kısayollar" hint="Kişi">
          <BarList rows={[
            ["Rastgele kurdu", randoms.size],
            ["Kartı indirdi", who(game, "builder_download").size],
            ["İsim alanına girdi", who(game, "builder_field", (e) => val(e, "field") === "name").size],
          ]} empty="Henüz yok." />
          <p className="muted" style={{ marginTop: 12, fontSize: 13 }}>Rastgele kartla gönderenler: {randomShare}</p>
        </Card>
        <Card title="Gönderim hataları" hint="Deneme sayısı">
          <BarList rows={[...groupBy(errors, (e) => ERR_TR[val(e, "reason")] ?? val(e, "reason")).entries()].map(([k, es]) => [k, es.length] as [string, number])} empty="Hata yok." />
        </Card>
      </div>

      <Card title="Oynayanlar" hint="Son durum ve seçtikleri" className="mt">
        {players.length === 0 ? <Empty>Bu dönem oyunu oynayan yok.</Empty> : (
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Kişi</th><th>Durum</th><th>Tür</th><th>Parçalar</th><th>Hedef</th><th>Zaman</th><th>Yer</th><th className="n">Ne zaman</th></tr></thead>
              <tbody>
                {players.slice(0, 200).map((p, k) => {
                  const v = d.list.find((b) => b.id === p.v);
                  return (
                    <tr key={p.v} style={{ "--i": k } as React.CSSProperties}>
                      <td><Link prefetch={false} className="row-link" href={visitorHref(p.v)}>{d.label(p.v, v?.visits[0]?.ref)}</Link></td>
                      <td className="nw">
                        <span className="pills">
                          <Pill tone={p.stop === "sent" ? "g" : p.stop === "send" ? "w" : undefined}>{p.stop === "start" ? "Cevapsız" : STEP_TR[p.stop]}</Pill>
                          {p.random && <Pill>Rastgele</Pill>}
                        </span>
                      </td>
                      <td className="nw">{p.kind || "–"}</td>
                      <td>{p.pieces.join(", ") || "–"}</td>
                      <td className="nw">{p.goal || "–"}</td>
                      <td className="nw">{p.when || "–"}</td>
                      <td className="nw">{v ? place(v.visits[0]) : FROM_TR[p.where] ?? "–"}</td>
                      <td className="n muted">{p.at ? when(p.at) : "–"}</td>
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
