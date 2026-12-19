"use client";

import type { Locale } from "@/lib/i18n";
import {
  kitText,
  Btn,
  CopyButton,
  Examples,
  LocalNote,
  Output,
  ShareButton,
  TextArea,
  TextInput,
  Workbench,
  useToolState,
} from "../kit";

const key = "seo-meta";
const initial = { topic: "", benefit: "", brand: "", summary: "", action: "", brandFirst: false };
const escapeHtml = (s: string) => s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

export default function SeoMeta({ locale }: { locale: Locale }) {
  const tr = locale === "tr";
  const { state: s, set, replace, reset, shareUrl } = useToolState(key, initial);
  const topic = s.topic.trim();
  const main = [topic, s.benefit.trim()].filter(Boolean).join(" · ");
  const parts = [main, s.brand.trim()].filter(Boolean);
  const title = topic ? (s.brandFirst ? parts.reverse() : parts).join(" | ") : "";
  const description = topic
    ? [s.summary.trim() || main, s.action.trim()]
        .filter(Boolean)
        .map((v) => (/[.!?…]$/.test(v) ? v : v + "."))
        .join(" ")
    : "";
  const html = title ? `<title>${escapeHtml(title)}</title>\n<meta name="description" content="${escapeHtml(description)}">` : "";
  const example = {
    ...initial,
    topic: tr ? "Kamera hareketleri" : "Camera movements",
    benefit: tr ? "Çekim örnekleri" : "Shot examples",
    brand: "ATABERX",
    summary: tr ? "Kameranın konumu değiştiğinde kadrajın nasıl değiştiğini gör" : "See how camera position changes the composition",
    action: tr ? "Bir hareket seç ve çekim planını oluştur" : "Choose a move and build a shot plan",
  };
  return (
    <Workbench
      controls={
        <>
          <Examples items={[{ label: example.topic, value: example }]} locale={locale} onPick={replace} />
          <TextInput label={tr ? "Sayfanın konusu" : "Page topic"} value={s.topic} onChange={(topic) => set({ topic })} />
          <TextInput
            label={tr ? "Ayırt edici özellik" : "Distinctive feature"}
            value={s.benefit}
            onChange={(benefit) => set({ benefit })}
            optional={kitText[locale].optional}
          />
          <TextInput
            label={tr ? "Marka" : "Brand"}
            value={s.brand}
            onChange={(brand) => set({ brand })}
            optional={kitText[locale].optional}
          />
          <TextArea label={tr ? "Sayfa özeti" : "Page summary"} value={s.summary} onChange={(summary) => set({ summary })} />
          <TextInput
            label={tr ? "Eylem çağrısı" : "Call to action"}
            value={s.action}
            onChange={(action) => set({ action })}
            optional={kitText[locale].optional}
          />
          <Btn disabled={!s.brand.trim()} onClick={() => set({ brandFirst: !s.brandFirst })}>
            {tr ? "Markanın yerini değiştir" : "Swap brand position"}
          </Btn>
          <Btn onClick={reset}>{tr ? "Temizle" : "Clear"}</Btn>
          <LocalNote locale={locale} />
        </>
      }
      output={
        <Output
          text={title ? title + "\n\n" + description : ""}
          plain
          locale={locale}
          label={tr ? "Önizleme" : "Preview"}
          note={
            title && (
              <p>
                {tr ? "Başlık" : "Title"} · {Array.from(title).length} / 55 · {tr ? "Açıklama" : "Description"} ·{" "}
                {Array.from(description).length} / 160
              </p>
            )
          }
          actions={
            <>
              <CopyButton text={title} label={tr ? "Başlık" : "Title"} locale={locale} toolKey={key} />
              <CopyButton text={description} label={tr ? "Açıklama" : "Description"} locale={locale} toolKey={key} />
              <CopyButton text={html} label="HTML" locale={locale} toolKey={key} />
              <ShareButton url={shareUrl} title="SEO" locale={locale} toolKey={key} />
            </>
          }
        />
      }
    />
  );
}
