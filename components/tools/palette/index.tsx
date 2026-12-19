"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { Btn, Chips, CopyButton, DownloadButton, Examples, Group, Output, ShareButton, Tabs, TextInput, Workbench, kitText, useToolState } from "@/components/tools/kit";
import { EXPORTS, HARMONIES, buildPalette, contrast, exportText, imageProblem, inkOn, medianCut, normalizeHex, parseLocks, ramp, slugName, wcagLevel, type ExportKind, type Harmony, type WcagLevel } from "./logic";
import "./style.css";

// Colour palette generator: harmonies in OKLCH, a 50-950 ramp, WCAG contrast
// and exports. All of it is arithmetic in the browser (see logic.ts).

const KEY = "palette";
const FALLBACK = "#4f6df5";

const text = {
  tr: {
    base: "Ana renk", picker: "Seç", hex: "HEX kodu", hexHint: "Örnek: #4f6df5 ya da 4f6df5", invalid: "Geçerli bir HEX yaz: #4f6df5 gibi.", random: "Rastgele renk",
    harmony: "Uyum", harmonyHint: "Tonlar OKLCH uzayında döndürülür; adımlar göze eşit görünür.",
    harmonies: { complementary: "Tamamlayıcı", analogous: "Analog", triadic: "Üçlü", split: "Bölünmüş tamamlayıcı", tetradic: "Dörtlü", monochrome: "Tek renk", image: "Görselden" },
    contrast: "Kontrast", bg: "Arka plan rengi", bgHint: "Her renk beyaza, siyaha ve bu arka plana karşı ölçülür.",
    image: "Görselden palet çıkar", imageHint: "PNG, JPEG ya da WebP, en fazla 8 MB. Görsel cihazından çıkmaz: renkler tarayıcında, bir canvas üzerinde hesaplanır.", upload: "Görsel seç",
    errors: { type: "Yalnızca PNG, JPEG ya da WebP yükleyebilirsin.", size: "Dosya 8 MB sınırını aşıyor.", read: "Görsel okunamadı. Başka bir dosya dener misin?" },
    exportGroup: "Dışa aktarma", name: "Palet adı", nameHint: "Değişken adlarında kullanılır:",
    result: "Palet", ramp: "Açık ve koyu tonlar (50-950)", white: "Beyaza karşı", black: "Siyaha karşı", onBg: "Arka plana karşı",
    levels: { AAA: "AAA", AA: "AA", "AA-large": "AA büyük metin", fail: "Yetersiz" } as Record<WcagLevel, string>,
    lock: "Kilitle", locked: "Kilitli", isBase: "Ana renk", copyHex: "kopyala", copied: "kopyalandı", exports: "Dışa aktarma biçimi",
    tabs: { hex: "HEX", css: "CSS", tailwind: "Tailwind v4", json: "JSON", svg: "SVG" } as Record<ExportKind, string>, svg: "SVG indir",
    examples: [["Laym", "#c8ff3e"], ["Okyanus", "#1d6fd8"], ["Kiremit", "#c4623a"], ["Orman", "#2f7d4f"], ["Mor", "#7a4ff0"]],
  },
  en: {
    base: "Base colour", picker: "Pick", hex: "HEX code", hexHint: "For example #4f6df5 or 4f6df5", invalid: "Type a valid HEX, like #4f6df5.", random: "Random colour",
    harmony: "Harmony", harmonyHint: "Hues are rotated in OKLCH, so the steps look even to the eye.",
    harmonies: { complementary: "Complementary", analogous: "Analogous", triadic: "Triadic", split: "Split complementary", tetradic: "Tetradic", monochrome: "Monochrome", image: "From image" },
    contrast: "Contrast", bg: "Background colour", bgHint: "Every colour is measured against white, black and this background.",
    image: "Extract a palette from an image", imageHint: "PNG, JPEG or WebP, up to 8 MB. The image never leaves your device: the colours are worked out in your browser on a canvas.", upload: "Choose an image",
    errors: { type: "Only PNG, JPEG or WebP files can be used.", size: "The file is over the 8 MB limit.", read: "The image could not be read. Try another file." },
    exportGroup: "Export", name: "Palette name", nameHint: "Used in the variable names:",
    result: "Palette", ramp: "Tints and shades (50-950)", white: "On white", black: "On black", onBg: "On background",
    levels: { AAA: "AAA", AA: "AA", "AA-large": "AA large text", fail: "Fails" } as Record<WcagLevel, string>,
    lock: "Lock", locked: "Locked", isBase: "Base colour", copyHex: "copy", copied: "copied", exports: "Export format",
    tabs: { hex: "HEX", css: "CSS", tailwind: "Tailwind v4", json: "JSON", svg: "SVG" } as Record<ExportKind, string>, svg: "Download SVG",
    examples: [["Lime", "#c8ff3e"], ["Ocean", "#1d6fd8"], ["Terracotta", "#c4623a"], ["Forest", "#2f7d4f"], ["Violet", "#7a4ff0"]],
  },
} as const;

type State = { base: string; harmony: string; seed: number; locks: string[]; bg: string; name: string; picked: string[]; tab: string };
const initial: State = { base: FALLBACK, harmony: "complementary", seed: 1, locks: [], bg: "#ffffff", name: "brand", picked: [], tab: "css" };

const isHarmony = (v: string): v is Harmony => (HARMONIES as readonly string[]).includes(v);
const isExport = (v: string): v is ExportKind => (EXPORTS as readonly string[]).includes(v);

function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (hex: string) => void }) {
  const id = useId();
  return (
    <label className="pl-pick" htmlFor={id}>
      {label}
      <input id={id} type="color" value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

export default function PaletteTool({ locale }: { locale: Locale }) {
  const t = text[locale];
  const k = kitText[locale];
  const { state, set, replace, reset, shareUrl } = useToolState<State>(KEY, initial);
  const [error, setError] = useState<"" | "type" | "size" | "read">("");
  const [copied, setCopied] = useState("");
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const base = normalizeHex(state.base) ?? FALLBACK;
  const bg = normalizeHex(state.bg) ?? "#ffffff";
  const picked = state.picked.map((p) => normalizeHex(p)).filter((p): p is string => Boolean(p)).slice(0, 5);
  const fromImage = state.harmony === "image" && picked.length > 0;
  const kind: Harmony = isHarmony(state.harmony) ? state.harmony : "complementary";
  const palette = fromImage ? picked : buildPalette(base, kind, state.seed, state.locks);
  const locks = parseLocks(state.locks);
  const steps = ramp(base);
  const tab: ExportKind = isExport(state.tab) ? state.tab : "css";
  const out = exportText(tab, { name: state.name, palette, ramp: steps });

  const copy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(hex);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(""), 1600);
    } catch {}
  };
  const toggleLock = (i: number, hex: string) => {
    const others = state.locks.filter((l) => !l.startsWith(`${i}:`));
    set({ locks: locks[i] ? others : [...others, `${i}:${hex}`] });
  };
  // A typed or picked base leaves the image palette for a harmony again.
  const setBase = (hex: string) => set({ base: hex, harmony: fromImage ? "complementary" : state.harmony });
  const randomBase = () => setBase(`#${Math.floor(Math.random() * 0x1000000).toString(16).padStart(6, "0")}`);
  const onFile = async (file: File | undefined) => {
    if (!file) return;
    const problem = imageProblem(file.type, file.size);
    if (problem) return setError(problem);
    try {
      const bitmap = await createImageBitmap(file);
      const scale = Math.min(1, 96 / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) throw new Error("no canvas");
      ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      bitmap.close();
      const colours = medianCut(ctx.getImageData(0, 0, canvas.width, canvas.height).data, 5);
      if (!colours.length) throw new Error("empty");
      setError("");
      set({ picked: colours, harmony: "image", base: colours[0], locks: [] });
    } catch {
      setError("read");
    }
  };

  const rows = (hex: string) => [
    { label: t.white, ratio: contrast(hex, "#ffffff") },
    { label: t.black, ratio: contrast(hex, "#000000") },
    { label: t.onBg, ratio: contrast(hex, bg) },
  ];

  return (
    <Workbench
      wide
      controls={
        <>
          <Examples locale={locale} items={t.examples.map(([label, value]) => ({ label, value }))} onPick={(hex) => replace({ ...initial, base: hex, bg: state.bg, name: state.name, tab: state.tab })} />
          <Group title={t.base} aside={<Btn onClick={randomBase}>{t.random}</Btn>}>
            <div className="pl-base">
              <ColorField label={t.picker} value={base} onChange={setBase} />
              <TextInput label={t.hex} value={state.base} onChange={setBase} placeholder={FALLBACK} hint={normalizeHex(state.base) ? t.hexHint : t.invalid} maxLength={7} />
            </div>
            <Chips
              label={t.harmony}
              hint={t.harmonyHint}
              value={fromImage ? "image" : kind}
              onChange={(v) => v && set({ harmony: v })}
              options={[...HARMONIES.map((h) => ({ value: h as string, label: t.harmonies[h] })), ...(picked.length ? [{ value: "image", label: t.harmonies.image }] : [])]}
            />
          </Group>
          <Group title={t.contrast}>
            <div className="pl-base">
              <ColorField label={t.picker} value={bg} onChange={(hex) => set({ bg: hex })} />
              <TextInput label={t.bg} value={state.bg} onChange={(v) => set({ bg: v })} placeholder="#ffffff" hint={normalizeHex(state.bg) ? t.bgHint : t.invalid} maxLength={7} />
            </div>
          </Group>
          <Group title={t.image} hint={t.imageHint}>
            <div className="pl-row">
              <label className="tk-btn pl-file">
                {t.upload}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={(e) => {
                    void onFile(e.target.files?.[0]);
                    e.target.value = "";
                  }}
                />
              </label>
            </div>
            <p className="pl-error" role="alert">
              {error ? t.errors[error] : ""}
            </p>
          </Group>
          <Group title={t.exportGroup}>
            <TextInput label={t.name} value={state.name} onChange={(v) => set({ name: v })} placeholder="brand" hint={`${t.nameHint} --${slugName(state.name)}-500`} maxLength={32} />
          </Group>
          <p className="tk-local">{k.local}</p>
        </>
      }
      output={
        <Output
          text={out}
          locale={locale}
          label={t.result}
          actions={
            <>
              <CopyButton text={out} locale={locale} toolKey={KEY} label={`${k.copy}: ${t.tabs[tab]}`} />
              {tab === "svg" ? (
                <DownloadButton text={out} filename={`${slugName(state.name)}-palette.svg`} locale={locale} toolKey={KEY} label={t.svg} mime="image/svg+xml" />
              ) : (
                <DownloadButton text={out} filename={`${slugName(state.name)}-palette.txt`} locale={locale} toolKey={KEY} />
              )}
              <Btn onClick={() => set({ seed: state.seed + 1 })} disabled={fromImage}>
                {k.regenerate}
              </Btn>
              <ShareButton url={shareUrl} title={t.result} locale={locale} toolKey={KEY} />
              <Btn
                onClick={() => {
                  setError("");
                  reset();
                }}
              >
                {k.clear}
              </Btn>
            </>
          }
        >
          <ul className="pl-swatches">
            {palette.map((hex, i) => (
              <li key={i} className="pl-swatch">
                <button type="button" className="pl-chip" style={{ background: hex, color: inkOn(hex) }} onClick={() => copy(hex)} aria-label={`${hex.toUpperCase()}, ${t.copyHex}`}>
                  {hex.toUpperCase()}
                </button>
                <dl className="pl-contrast">
                  {rows(hex).map((r) => {
                    const level = wcagLevel(r.ratio);
                    return (
                      <div key={r.label}>
                        <dt>{r.label}</dt>
                        <dd data-level={level}>
                          {r.ratio.toFixed(2)} · {t.levels[level]}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
                {fromImage ? null : i === 0 ? (
                  <span className="pl-lock-note">{t.isBase}</span>
                ) : (
                  <button type="button" className="pl-lock" aria-pressed={Boolean(locks[i])} onClick={() => toggleLock(i, hex)}>
                    {locks[i] ? t.locked : t.lock}
                  </button>
                )}
              </li>
            ))}
          </ul>
          <p className="pl-sub">{t.ramp}</p>
          <ol className="pl-ramp">
            {steps.map((s) => (
              <li key={s.step}>
                <button type="button" style={{ background: s.hex, color: inkOn(s.hex) }} onClick={() => copy(s.hex)} aria-label={`${s.step}: ${s.hex.toUpperCase()}, ${t.copyHex}`} title={s.hex.toUpperCase()}>
                  {s.step}
                </button>
              </li>
            ))}
          </ol>
          <p className="pl-status" aria-live="polite">
            {copied ? `${copied.toUpperCase()} ${t.copied}` : ""}
          </p>
          <Tabs label={t.exports} value={tab} onChange={(v) => set({ tab: v })} options={EXPORTS.map((e) => ({ value: e, label: t.tabs[e] }))} />
          <div className="tk-result-body pl-export">
            <pre>{out}</pre>
          </div>
        </Output>
      }
    />
  );
}
