import { load } from "../lib/data";
import { readRange, type Search } from "../lib/range";
import { count, when } from "../model";
import { PageHead } from "../ui";
import { BarList, Card, Empty, MessageBody, Pill } from "../views";

export const dynamic = "force-dynamic";

// Every contact-form message, newest first, tied to the visitor and personal link it came from.
export default async function Messages({ searchParams }: { searchParams: Promise<Search> }) {
  const d = await load(readRange(await searchParams));
  const labels = new Map(d.links.map((l) => [l.slug, l.label]));
  const failed = d.messages.filter((m) => !m.emailed).length;
  return (
    <>
      <PageHead title="Mesajlar" range={false}>
        Sitedeki formlardan gelen her mesaj. Mail gönderilemese bile burada saklanır.
      </PageHead>
      <div className="grid g-21">
        <Card title={`${d.messages.length} mesaj`} hint={failed ? `${failed} tanesi mail olarak gitmedi` : undefined}>
          {d.messages.length === 0 ? <Empty>Henüz mesaj yok.</Empty> : d.messages.map((m) => (
            <details key={m.id} className="acc">
              <summary>
                <b>{m.name}</b>
                {m.intent && <Pill>{m.intent}</Pill>}
                {m.ref && <Pill tone="g">{`Link: ${labels.get(m.ref) ?? m.ref}`}</Pill>}
                {!m.emailed && <Pill tone="b">Mail gitmedi</Pill>}
                <span className="grow muted small">{when(m.created_at)}</span>
              </summary>
              <div className="body"><MessageBody m={m} /></div>
            </details>
          ))}
        </Card>
        <div className="grid" style={{ alignContent: "start" }}>
          <Card title="Konu"><BarList rows={count(d.messages, (m) => m.intent ?? "Belirtilmedi")} /></Card>
          <Card title="Şehir"><BarList rows={count(d.messages, (m) => m.city ?? "Bilinmiyor")} /></Card>
          <Card title="Cihaz"><BarList rows={count(d.messages, (m) => m.device ?? "Bilinmiyor")} /></Card>
        </div>
      </div>
    </>
  );
}
