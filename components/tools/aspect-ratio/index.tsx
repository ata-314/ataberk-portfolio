"use client";

import type { Locale } from "@/lib/i18n";
import { Btn, Chips, CopyButton, Group, LocalNote, NumberInput, Output, ShareButton, TextInput, Workbench, kitText, useToolState } from "@/components/tools/kit";

// Aspect ratio and resolution calculator: pure arithmetic, in the browser.

const KEY = "aspect-ratio";
const RATIOS = ["9:16", "16:9", "1:1", "4:5", "21:9", "4:3", "3:2", "2.39:1"] as const;

const text = {
  tr: {
    ratio: "Oran", preset: "Hazır oranlar", custom: "Kendi oranın", customHint: "Örnek: 2.39:1, 3:4 ya da 1920x1080",
    known: "Bildiğin kenar", side: "Kenar", width: "Genişlik", height: "Yükseklik", value: "Değer", round: "Yuvarlama", roundHint: "Çoğu kodek çift sayılı kenar ister; bazı modeller 8 ya da 16'nın katlarıyla çalışır.",
    none: "Yok", result: "Hesap", resolution: "Çözünürlük", simplified: "Sade oran", megapixels: "Megapiksel", orientation: "Yön", actual: "Gerçek oran",
    portrait: "Dikey", landscape: "Yatay", square: "Kare", table: "Aynı oranın yaygın çözünürlükleri", invalid: "Geçerli bir oran yaz: 16:9 ya da 1920x1080 gibi.",
    frame: "Kadraj önizlemesi",
  },
  en: {
    ratio: "Ratio", preset: "Preset ratios", custom: "Your own ratio", customHint: "For example 2.39:1, 3:4 or 1920x1080",
    known: "The side you know", side: "Side", width: "Width", height: "Height", value: "Value", round: "Rounding", roundHint: "Most codecs need even dimensions; some models work in multiples of 8 or 16.",
    none: "None", result: "Calculation", resolution: "Resolution", simplified: "Reduced ratio", megapixels: "Megapixels", orientation: "Orientation", actual: "True ratio",
    portrait: "Portrait", landscape: "Landscape", square: "Square", table: "Common resolutions of the same ratio", invalid: "Type a valid ratio, like 16:9 or 1920x1080.",
    frame: "Frame preview",
  },
} as const;

type State = { ratio: string; custom: string; side: "width" | "height"; value: number; round: "1" | "2" | "8" | "16" };
const initial: State = { ratio: "9:16", custom: "", side: "width", value: 1080, round: "2" };

// "16:9", "2.39:1", "1920x1080" → [w, h]
export function parseRatio(input: string): [number, number] | null {
  const m = input.trim().replace(",", ".").match(/^(\d+(?:\.\d+)?)\s*[:x×/]\s*(\d+(?:\.\d+)?)$/i);
  if (!m) return null;
  const w = Number(m[1]);
  const h = Number(m[2]);
  return w > 0 && h > 0 && w / h <= 20 && h / w <= 20 ? [w, h] : null;
}

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);

// Whole-number form of a ratio (1920:1080 → 16:9); decimals like 2.39:1 stay as they are.
export function reduce(w: number, h: number) {
  if (!Number.isInteger(w) || !Number.isInteger(h)) return `${Number((w / h).toFixed(2))}:1`;
  const d = gcd(w, h);
  return `${w / d}:${h / d}`;
}

export function solve(ratio: [number, number], side: "width" | "height", value: number, multiple: number) {
  const [rw, rh] = ratio;
  const snap = (n: number) => Math.max(multiple, Math.round(n / multiple) * multiple);
  const width = side === "width" ? snap(value) : snap((value * rw) / rh);
  const height = side === "height" ? snap(value) : snap((value * rh) / rw);
  return { width, height, megapixels: (width * height) / 1e6, actual: width / height };
}

export default function AspectRatioTool({ locale }: { locale: Locale }) {
  const t = text[locale];
  const k = kitText[locale];
  const { state, set, reset, shareUrl } = useToolState<State>(KEY, initial);
  const ratio = parseRatio(state.custom || state.ratio);
  const multiple = Number(state.round);
  const value = Math.min(16000, Math.max(16, state.value || 0));
  const out = ratio ? solve(ratio, state.side, value, multiple) : null;
  const orientation = !out ? "" : out.width === out.height ? t.square : out.width > out.height ? t.landscape : t.portrait;
  const label = ratio ? reduce(ratio[0], ratio[1]) : "";

  // The same ratio at the usual short-edge sizes.
  const ladder = ratio ? [720, 1080, 1440, 2160].map((short) => solve(ratio, ratio[0] >= ratio[1] ? "height" : "width", short, multiple)) : [];
  const summary = out
    ? [`${t.resolution}: ${out.width} × ${out.height} px`, `${t.simplified}: ${label}`, `${t.megapixels}: ${out.megapixels.toFixed(2)} MP`, `${t.orientation}: ${orientation}`, "", `${t.table}:`, ...ladder.map((r) => `${r.width} × ${r.height}`)].join("\n")
    : "";

  return (
    <Workbench
      controls={
        <>
          <Group title={t.ratio}>
            <Chips label={t.preset} value={state.custom ? "" : state.ratio} onChange={(v) => v && set({ ratio: v, custom: "" })} options={RATIOS.map((r) => ({ value: r, label: r }))} />
            <TextInput label={t.custom} value={state.custom} onChange={(custom) => set({ custom })} placeholder="2.39:1" hint={state.custom && !ratio ? t.invalid : t.customHint} optional={k.optional} maxLength={20} />
          </Group>
          <Group title={t.known}>
            <div className="tk-cols">
              <Chips label={t.side} value={state.side} onChange={(v) => v && set({ side: v })} options={[{ value: "width", label: t.width }, { value: "height", label: t.height }]} />
              <NumberInput label={t.value} value={state.value} onChange={(v) => set({ value: v })} min={16} max={16000} unit="px" />
            </div>
            <Chips label={t.round} value={state.round} onChange={(v) => v && set({ round: v })} hint={t.roundHint} options={[{ value: "1", label: t.none }, { value: "2", label: "2" }, { value: "8", label: "8" }, { value: "16", label: "16" }]} />
          </Group>
          <LocalNote locale={locale} />
        </>
      }
      output={
        <Output
          text={summary}
          locale={locale}
          label={t.result}
          actions={
            <>
              <CopyButton text={out ? `${out.width}x${out.height}` : ""} locale={locale} toolKey={KEY} label={out ? `${k.copy}: ${out.width}×${out.height}` : k.copy} />
              <CopyButton text={summary} locale={locale} toolKey={KEY} primary={false} label={t.table} />
              <ShareButton url={shareUrl} title={t.result} locale={locale} toolKey={KEY} />
              <Btn onClick={reset}>{k.clear}</Btn>
            </>
          }
        >
          {out ? (
            <>
              <dl className="tk-stats">
                <div className="tk-stat tk-stat-wide" data-accent>
                  <dt>{t.resolution}</dt>
                  <dd>
                    {out.width} × {out.height}
                  </dd>
                </div>
                <div className="tk-stat">
                  <dt>{t.simplified}</dt>
                  <dd>{label}</dd>
                </div>
                <div className="tk-stat">
                  <dt>{t.megapixels}</dt>
                  <dd>{out.megapixels.toFixed(2)}</dd>
                </div>
                <div className="tk-stat">
                  <dt>{t.orientation}</dt>
                  <dd>{orientation}</dd>
                </div>
                <div className="tk-stat">
                  <dt>{t.actual}</dt>
                  <dd>{out.actual.toFixed(3)}:1</dd>
                </div>
              </dl>
              <div className="ar-frame" aria-label={t.frame} role="img">
                <div style={{ aspectRatio: `${out.width} / ${out.height}` }}>
                  <span>{label}</span>
                </div>
              </div>
              <table className="ar-table">
                <caption>{t.table}</caption>
                <tbody>
                  {ladder.map((r) => (
                    <tr key={`${r.width}x${r.height}`}>
                      <th scope="row">
                        {r.width} × {r.height}
                      </th>
                      <td>{r.megapixels.toFixed(2)} MP</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          ) : (
            <p className="tk-empty">{t.invalid}</p>
          )}
        </Output>
      }
    />
  );
}
