import { deleteLink } from "../actions";
import { load } from "../lib/data";
import { readRange } from "../lib/range";
import { groupBy, people, secs, when } from "../model";
import { CopyLink, NewLink, PageHead } from "../ui";
import { Card, Empty, People, Pill, num } from "../views";

export const dynamic = "force-dynamic";

// Personal links (ataberksoylu.com/<name>): who opened each, on how many devices, and
// whether it looks forwarded. Covers every visit ever, not just the period.
export default async function Links() {
  const d = await load(readRange({ r: "30" }));
  const byRef = groupBy(d.tagged, (v) => v.ref!);
  const known = new Set(d.links.map((l) => l.slug));
  const unknown = [...byRef.keys()].filter((r) => !known.has(r));
  const wrote = new Set(d.messages.map((m) => m.ref).filter(Boolean));
  const opened = d.links.filter((l) => byRef.has(l.slug)).length;
  return (
    <>
      <PageHead title="Kişiye özel linkler" range={false}>
        Herkese ayrı link: kimin açtığı, kaç cihazda açıldığı ve başkasına iletilmiş olabileceği. Tüm zamanları kapsar.
      </PageHead>
      <Card title="Yeni link" hint={`${num(d.links.length)} link · ${num(opened)} tanesi açıldı (%${d.links.length ? Math.round((opened / d.links.length) * 100) : 0})`}>
        <NewLink />
      </Card>
      <Card className="mt" title="Linkler">
        {d.links.length === 0 && <Empty>Henüz link yok.</Empty>}
        {d.links.map((l) => {
          const vs = byRef.get(l.slug) ?? [];
          const total = vs.reduce((s, v) => s + (v.duration_s ?? 0), 0);
          const ps = people(vs);
          const forwarded = ps.filter((p) => p.verdict === "maybe" || p.verdict === "likely").length;
          return (
            <details key={l.slug} id={l.slug} className="acc">
              <summary>
                <span className={`dotc ${vs.length ? "on" : ""}`} />
                <b>{l.label}</b>
                {l.note && <span className="muted small">{l.note}</span>}
                {wrote.has(l.slug) && <Pill tone="g">Form gönderdi</Pill>}
                {ps.length > 1 && <Pill tone={forwarded ? "w" : undefined}>{forwarded ? `${ps.length} kişi · iletilmiş olabilir` : `${ps.length} cihaz`}</Pill>}
                <span className="grow muted small">
                  {vs.length ? `${vs.length} sayfa · ${secs(total)} · son: ${when(vs[0].created_at)}` : `Henüz açılmadı · oluşturuldu: ${when(l.created_at)}`}
                </span>
              </summary>
              <div className="body">
                <div className="pills" style={{ alignItems: "center", marginBottom: vs.length ? 16 : 0 }}>
                  <code>ataberksoylu.com/{l.slug}</code>
                  <CopyLink slug={l.slug} />
                  <form action={deleteLink} className="grow">
                    <input type="hidden" name="slug" value={l.slug} />
                    <button className="btn sm bad">Linki sil</button>
                  </form>
                </div>
                {vs.length > 0 && <People visits={vs} />}
              </div>
            </details>
          );
        })}
        {unknown.map((r) => (
          <details key={r} className="acc dashed">
            <summary><b>{r}</b><span className="muted small">listede olmayan ya da silinmiş link</span></summary>
            <div className="body"><People visits={byRef.get(r)!} /></div>
          </details>
        ))}
      </Card>
    </>
  );
}
