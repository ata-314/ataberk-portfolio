"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { Btn, Chips, CopyButton, DownloadButton, Examples, Group, LocalNote, Output, ResultList, Select, ShareButton, Switch, TextInput, Workbench, kitText, useToolState } from "@/components/tools/kit";
import { CAMERA_MOVES, LENSES, type CameraMove } from "@/components/tools/video-prompt/state";
import { FRAMINGS, GOALS, MOVES, SCENES, SPEEDS, type Framing, type Goal, type Scene, type Speed } from "./data";
import { buildVariants, isGoal, isMove, isScene, suggest } from "./logic";
import "./style.css";

// Cinematic camera movement generator: what each move is and does, a ready
// prompt phrase in three strengths, and a move suggestion by goal and scene.
// Everything comes from the tables in data.ts.

const KEY = "camera-moves";

const text = {
  tr: {
    mode: "Ne yapmak istiyorsun?", explore: "Bir hareketi incele", suggest: "Bana hareket öner",
    move: "Kamera hareketi", shot: "Plan", subject: "Özne", subjectPh: "mat siyah bir spor otomobil", subjectHint: "Prompt İngilizce kurulur; özneyi yazdığın gibi kullanır, çevirmez. En iyi sonuç için İngilizce yaz.",
    speed: "Hız", speeds: { slow: "Yavaş", medium: "Orta", fast: "Hızlı" } as Record<Speed, string>,
    lens: "Lens", lensNone: "Belirtme", lensNames: { anamorphic: "Anamorfik", macro: "Makro" } as Record<string, string>,
    start: "Başlangıç kadrajı", end: "Bitiş kadrajı", none: "Belirtme",
    framings: { "extreme-wide": "Çok geniş plan", wide: "Geniş plan", medium: "Orta plan", "medium-close": "Orta yakın plan", close: "Yakın plan", detail: "Detay" } as Record<Framing, string>,
    goal: "Amaç", scene: "Sahne türü",
    goals: { "reveal-scale": "Ölçeği göster", tension: "Gerilim kur", "product-detail": "Ürün detayını göster", follow: "Özneyi takip et", establish: "Mekânı tanıt", "end-logo": "Logoda bitir", energy: "Enerji ve hız" } as Record<Goal, string>,
    scenes: { architecture: "Mimari", product: "Ürün", person: "İnsan", vehicle: "Araç", landscape: "Manzara" } as Record<Scene, string>,
    animate: "Şemayı oynat", diagram: "Hareket şeması",
    what: "Nedir?", feel: "Ne hissettirir?", use: "Ne zaman kullanılır?", avoid: "Ne zaman kullanılmaz?", prompts: "Hazır prompt cümleleri",
    levels: { subtle: "Hafif", standard: "Standart", dramatic: "Dramatik" }, suggested: "Önerilen hareketler", open: "Bu hareketi aç", fits: "Bu sahne türüne özellikle uyar",
    copyStandard: "Standart cümleyi kopyala",
    examples: [
      { label: "Ürün çevresinde orbit", value: { move: "orbit", subject: "a matte ceramic perfume bottle on a stone plinth", speed: "slow", lens: "85mm", start: "medium", end: "close" } },
      { label: "Villa açılış planı", value: { move: "drone-descending", subject: "a modern white villa on a cliff above the sea", speed: "slow", lens: "24mm", start: "extreme-wide", end: "wide" } },
      { label: "Portrede push in", value: { move: "push-in", subject: "a woman looking out of a rain-streaked window", speed: "slow", lens: "50mm", start: "medium", end: "medium-close" } },
      { label: "Otomobil takip", value: { move: "tracking", subject: "a black sports car on a coastal road", speed: "fast", lens: "35mm", start: "wide", end: "" } },
    ],
  },
  en: {
    mode: "What do you want to do?", explore: "Explore a move", suggest: "Suggest a move",
    move: "Camera move", shot: "Shot", subject: "Subject", subjectPh: "a matte black sports car", subjectHint: "The phrase is written in English and uses your subject exactly as typed.",
    speed: "Speed", speeds: { slow: "Slow", medium: "Medium", fast: "Fast" } as Record<Speed, string>,
    lens: "Lens", lensNone: "Not specified", lensNames: { anamorphic: "Anamorphic", macro: "Macro" } as Record<string, string>,
    start: "Start framing", end: "End framing", none: "Not specified",
    framings: { "extreme-wide": "Extreme wide shot", wide: "Wide shot", medium: "Medium shot", "medium-close": "Medium close-up", close: "Close-up", detail: "Detail" } as Record<Framing, string>,
    goal: "Goal", scene: "Scene type",
    goals: { "reveal-scale": "Reveal scale", tension: "Build tension", "product-detail": "Show a product detail", follow: "Follow a subject", establish: "Establish a location", "end-logo": "End on the logo", energy: "Energy and speed" } as Record<Goal, string>,
    scenes: { architecture: "Architecture", product: "Product", person: "Person", vehicle: "Vehicle", landscape: "Landscape" } as Record<Scene, string>,
    animate: "Play the diagram", diagram: "Movement diagram",
    what: "What it is", feel: "What it does emotionally", use: "When to use it", avoid: "When not to", prompts: "Ready prompt phrases",
    levels: { subtle: "Subtle", standard: "Standard", dramatic: "Dramatic" }, suggested: "Suggested moves", open: "Open this move", fits: "A particularly good fit for this kind of scene",
    copyStandard: "Copy the standard phrase",
    examples: [
      { label: "Product orbit", value: { move: "orbit", subject: "a matte ceramic perfume bottle on a stone plinth", speed: "slow", lens: "85mm", start: "medium", end: "close" } },
      { label: "Villa opening shot", value: { move: "drone-descending", subject: "a modern white villa on a cliff above the sea", speed: "slow", lens: "24mm", start: "extreme-wide", end: "wide" } },
      { label: "Portrait push-in", value: { move: "push-in", subject: "a woman looking out of a rain-streaked window", speed: "slow", lens: "50mm", start: "medium", end: "medium-close" } },
      { label: "Car tracking shot", value: { move: "tracking", subject: "a black sports car on a coastal road", speed: "fast", lens: "35mm", start: "wide", end: "" } },
    ],
  },
} as const;

type State = { mode: string; move: string; subject: string; speed: string; lens: string; start: string; end: string; goal: string; scene: string; animate: boolean };
const initial: State = { mode: "explore", move: "dolly-in", subject: "", speed: "slow", lens: "", start: "", end: "", goal: "reveal-scale", scene: "architecture", animate: true };

// The move as the viewfinder sees it: a frame, the subject, a far layer, the
// ground and a near layer. The motion itself is CSS (style.css), keyed by data-move.
function Diagram({ move, label, play }: { move: CameraMove; label: string; play: boolean }) {
  const clip = useId();
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const columns = [-4, -3, -2, -1, 0, 1, 2, 3, 4, 5];
  return (
    <div ref={ref} className="cm-stage" data-move={move} data-live={play && seen} role="img" aria-label={label}>
      <svg viewBox="0 0 320 180" aria-hidden focusable="false">
        <defs>
          <clipPath id={clip}>
            <rect x="9" y="9" width="302" height="162" rx="5" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clip})`}>
          <g className="cm-world">
            <g className="cm-far">
              <line x1="-640" y1="112" x2="960" y2="112" />
              {columns.map((i) => (
                <path key={i} d={`M${i * 160 + 14} 112v-30h26v30M${i * 160 + 62} 112v-18h20v18M${i * 160 + 106} 112v-42h18v42`} />
              ))}
            </g>
            <g className="cm-mid">
              {[1, 2, 4, 8, 16, 32, 64].map((d) => (
                <line key={d} x1="-640" y1={112 + d} x2="960" y2={112 + d} vectorEffect="non-scaling-stroke" />
              ))}
              {[-320, -80, 40, 160, 280, 400, 640].map((x) => (
                <line key={x} x1="160" y1="112" x2={x} y2="180" vectorEffect="non-scaling-stroke" />
              ))}
            </g>
            <g className="cm-sub">
              <rect x="142" y="70" width="36" height="50" rx="3" />
              <line x1="150" y1="84" x2="170" y2="84" />
            </g>
            <g className="cm-b">
              <circle cx="480" cy="96" r="20" />
            </g>
            <g className="cm-near">
              {[-616, -296, 24, 344, 664].map((x) => (
                <rect key={x} x={x} y="-40" width="16" height="260" />
              ))}
            </g>
          </g>
        </g>
        <rect className="cm-frame" x="9" y="9" width="302" height="162" rx="5" />
      </svg>
    </div>
  );
}

export default function CameraMovesTool({ locale }: { locale: Locale }) {
  const t = text[locale];
  const k = kitText[locale];
  const { state, set, reset, shareUrl } = useToolState<State>(KEY, initial);
  const move: CameraMove = isMove(state.move) ? state.move : "dolly-in";
  const info = MOVES[move];
  const suggesting = state.mode === "suggest";
  const variants = buildVariants(state);
  const standard = variants[1].text;
  const goal: Goal = isGoal(state.goal) ? state.goal : "reveal-scale";
  const scene: Scene = isScene(state.scene) ? state.scene : "architecture";
  const picks = suggest(goal, scene);
  const framingOptions = [{ value: "", label: t.none }, ...FRAMINGS.map((f) => ({ value: f as string, label: t.framings[f] }))];

  const sheet = suggesting
    ? [`${t.goals[goal]} · ${t.scenes[scene]}`, "", ...picks.map((p) => `${MOVES[p.move].name[locale]}: ${p.why[locale]}`)].join("\n")
    : [info.name[locale], "", `${t.what} ${info.what[locale]}`, `${t.feel} ${info.feel[locale]}`, `${t.use} ${info.use[locale]}`, `${t.avoid} ${info.avoid[locale]}`, "", ...variants.map((v) => `${t.levels[v.intensity]}: ${v.text}`)].join("\n");

  return (
    <Workbench
      controls={
        <>
          <Chips label={t.mode} value={suggesting ? "suggest" : "explore"} onChange={(v) => v && set({ mode: v })} options={[{ value: "explore", label: t.explore }, { value: "suggest", label: t.suggest }]} />
          {suggesting ? (
            <Group title={t.suggest}>
              <Chips label={t.goal} value={goal} onChange={(v) => v && set({ goal: v })} options={GOALS.map((g) => ({ value: g as string, label: t.goals[g] }))} />
              <Chips label={t.scene} value={scene} onChange={(v) => v && set({ scene: v })} options={SCENES.map((s) => ({ value: s as string, label: t.scenes[s] }))} />
            </Group>
          ) : (
            <>
              <Examples locale={locale} items={t.examples.map((e) => ({ label: e.label, value: e.value }))} onPick={(v) => set({ ...v, mode: "explore" })} />
              <Group title={t.move}>
                <Chips label={t.move} value={move} onChange={(v) => v && set({ move: v })} options={CAMERA_MOVES.map((m) => ({ value: m as string, label: MOVES[m].name[locale] }))} />
              </Group>
              <Group title={t.shot}>
                <TextInput label={t.subject} value={state.subject} onChange={(subject) => set({ subject })} placeholder={t.subjectPh} hint={t.subjectHint} optional={k.optional} maxLength={160} />
                <Chips label={t.speed} value={state.speed} onChange={(v) => v && set({ speed: v })} options={SPEEDS.map((s) => ({ value: s as string, label: t.speeds[s] }))} />
                <Select label={t.lens} value={state.lens} onChange={(lens) => set({ lens })} options={[{ value: "", label: t.lensNone }, ...LENSES.map((l) => ({ value: l as string, label: t.lensNames[l] ?? l }))]} />
                <div className="tk-cols">
                  <Select label={t.start} value={state.start} onChange={(start) => set({ start })} options={framingOptions} />
                  <Select label={t.end} value={state.end} onChange={(end) => set({ end })} options={framingOptions} />
                </div>
              </Group>
            </>
          )}
          <Switch label={t.animate} checked={state.animate} onChange={(animate) => set({ animate })} />
          <LocalNote locale={locale} />
        </>
      }
      output={
        <Output
          text={suggesting ? sheet : standard}
          locale={locale}
          label={suggesting ? t.suggested : info.name[locale]}
          actions={
            <>
              <CopyButton text={suggesting ? sheet : standard} locale={locale} toolKey={KEY} label={suggesting ? undefined : t.copyStandard} />
              <DownloadButton text={sheet} filename={`camera-${suggesting ? "suggestions" : move}.txt`} locale={locale} toolKey={KEY} />
              <ShareButton url={shareUrl} title={suggesting ? t.suggested : info.name[locale]} locale={locale} toolKey={KEY} />
              <Btn onClick={reset}>{k.clear}</Btn>
            </>
          }
        >
          {suggesting ? (
            <ol className="cm-cards" aria-live="polite">
              {picks.map((p) => (
                <li key={p.move} className="cm-card">
                  <Diagram move={p.move} label={`${t.diagram}: ${MOVES[p.move].name[locale]}`} play={state.animate} />
                  <div>
                    <h3>{MOVES[p.move].name[locale]}</h3>
                    <p>{p.why[locale]}</p>
                    {p.fits && <small>{t.fits}</small>}
                    <Btn onClick={() => set({ mode: "explore", move: p.move })}>{t.open}</Btn>
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <>
              <Diagram move={move} label={`${t.diagram}: ${info.name[locale]}`} play={state.animate} />
              <dl className="cm-facts" aria-live="polite">
                <div>
                  <dt>{t.what}</dt>
                  <dd>{info.what[locale]}</dd>
                </div>
                <div>
                  <dt>{t.feel}</dt>
                  <dd>{info.feel[locale]}</dd>
                </div>
                <div>
                  <dt>{t.use}</dt>
                  <dd>{info.use[locale]}</dd>
                </div>
                <div>
                  <dt>{t.avoid}</dt>
                  <dd>{info.avoid[locale]}</dd>
                </div>
              </dl>
              <p className="cm-sub-title">{t.prompts}</p>
              <ResultList items={variants.map((v) => v.text)} locale={locale} toolKey={KEY} meta={(item) => t.levels[variants.find((v) => v.text === item)?.intensity ?? "standard"]} />
            </>
          )}
        </Output>
      }
    />
  );
}
