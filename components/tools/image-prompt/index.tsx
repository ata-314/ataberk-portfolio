"use client";

import type { Locale } from "@/lib/i18n";
import {
  kitText,
  Btn,
  Chips,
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

const key = "image-prompt";
const initial = { subject: "", scene: "", style: "", framing: "", light: "", avoid: "", ratio: "4:5" };

export default function ImagePrompt({ locale }: { locale: Locale }) {
  const tr = locale === "tr";
  const { state: s, set, replace, reset, shareUrl } = useToolState(key, initial);
  const examples = [
    {
      label: tr ? "Ürün" : "Product",
      value: {
        ...initial,
        subject: tr ? "Kehribar cam parfüm şişesi" : "Amber glass perfume bottle",
        scene: tr ? "Islak bazalt üzerinde" : "On wet basalt",
        light: tr ? "Soldan ince bir ışık şeridi" : "Narrow strip of light from the left",
        framing: tr ? "Etiket göz hizasında" : "Label at eye level",
      },
    },
    {
      label: tr ? "Mimari" : "Architecture",
      value: {
        ...initial,
        ratio: "16:9",
        subject: tr ? "Taş avlulu tek katlı ev" : "Single-storey courtyard house",
        style: tr ? "Mimari fotoğraf" : "Architectural photography",
        light: tr ? "Gün doğumu" : "Sunrise",
        avoid: tr ? "Eğri düşeyler" : "Converging verticals",
      },
    },
  ];
  const text = s.subject.trim()
    ? [
        ...[s.subject, s.scene, s.style, s.framing, s.light].map((v) => v.trim()).filter(Boolean),
        (tr ? "En boy oranı " : "Aspect ratio ") + s.ratio,
        s.avoid.trim() && (tr ? "Kaçınılacak öğeler · " : "Avoid · ") + s.avoid.trim(),
      ]
        .filter(Boolean)
        .join("\n")
    : "";
  return (
    <Workbench
      controls={
        <>
          <Examples locale={locale} items={examples} onPick={replace} />
          <TextArea label={tr ? "Ana konu" : "Subject"} value={s.subject} onChange={(subject) => set({ subject })} />
          <TextInput label={tr ? "Mekân" : "Setting"} value={s.scene} onChange={(scene) => set({ scene })} />
          <TextInput label={tr ? "Görsel tarz" : "Style"} value={s.style} onChange={(style) => set({ style })} />
          <TextInput label={tr ? "Kadraj" : "Framing"} value={s.framing} onChange={(framing) => set({ framing })} />
          <TextInput label={tr ? "Işık ve renk" : "Light and colour"} value={s.light} onChange={(light) => set({ light })} />
          <Chips
            label={tr ? "En boy oranı" : "Aspect ratio"}
            value={s.ratio}
            options={["1:1", "4:5", "9:16", "16:9", "3:2"].map((value) => ({ value, label: value }))}
            onChange={(ratio) => ratio && set({ ratio })}
          />
          <TextInput
            label={tr ? "İstenmeyen öğeler" : "Avoid"}
            value={s.avoid}
            onChange={(avoid) => set({ avoid })}
            optional={kitText[locale].optional}
          />
          <Btn onClick={reset}>{tr ? "Temizle" : "Clear"}</Btn>
          <LocalNote locale={locale} />
        </>
      }
      output={
        <Output
          text={text}
          locale={locale}
          label="Prompt"
          actions={
            <>
              <CopyButton text={text} locale={locale} toolKey={key} />
              <ShareButton url={shareUrl} title="Prompt" locale={locale} toolKey={key} />
            </>
          }
        />
      }
    />
  );
}
