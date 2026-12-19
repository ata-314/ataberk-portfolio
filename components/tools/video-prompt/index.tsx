"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { videoModel, videoModels } from "@/content/hub/video-models";
import { aiErrorText, runAi, useAiStatus } from "@/lib/ai/client";
import { useSaved } from "@/lib/hub/store";
import {
  Btn, Chips, CopyButton, DownloadButton, Group, LocalNote, MultiChips, Output, Select, ShareButton, Slider, Switch, Tabs, TextArea, TextInput, Workbench,
  rng, useSeed, useToolState, type Option,
} from "@/components/tools/kit";
import { FORMATS, LENSES, LIGHTING, MOODS, OUTPUTS, STYLES, TIMES, WEATHER, initialVideoPrompt, type OutputKind, type VideoPromptState } from "./state";
import { buildPrompt, capitalize, durationOf, fitModel, hasTurkish, negativeItems, phrases, promptLang, shotList } from "./builder";
import { applyPreset, presets, randomSetup } from "./presets";
import { MovePicker, ModelPanel, SavedList, SceneList, Section } from "./parts";
import { text } from "./text";
import "./style.css";

// The AI video prompt generator. The prompt is composed in the browser by the
// rules in builder.ts; the chosen model only changes what the data in
// content/hub/video-models.ts says it supports. A language model is involved
// only when the visitor presses "Polish with AI" and the server offers it.

const RESOLUTIONS = ["720p", "1080p", "4K"];
const RATES = ["24", "25", "30", "60"];
const union = (base: readonly string[], extra: readonly (string | number)[]) => [...base, ...extra.map(String).filter((v) => !base.includes(v))];

type Note = { id: string; tone: "info" | "warn"; body: string; quote?: string; fix?: { label: string; apply: () => void } };

export default function VideoPromptTool({ locale, seedance = false }: { locale: Locale; seedance?: boolean }) {
  const KEY = seedance ? "seedance-prompt" : "video-prompt";
  const initial = seedance ? { ...initialVideoPrompt, model: "seedance" } : initialVideoPrompt;
  const t = text[locale];
  const names = phrases[locale];
  const { state: savedState, set, replace, reset, shareUrl } = useToolState<VideoPromptState>(KEY, initial);
  const state = seedance ? { ...savedState, model: "seedance" } : savedState;
  const [seed, reroll] = useSeed();
  const ai = useAiStatus();
  const saved = useSaved(KEY);
  const [polished, setPolished] = useState<{ source: string; text: string } | null>(null);
  const [aiState, setAiState] = useState<{ busy: boolean; error: string }>({ busy: false, error: "" });
  const [outSeen, setOutSeen] = useState(false);
  const outRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const model = videoModel(state.model);
  const modelName = model ? `${model.name} ${model.version}`.trim() : null;
  const kind: OutputKind = (OUTPUTS as readonly string[]).includes(state.output) ? (state.output as OutputKind) : "detailed";
  const lang = promptLang(state);
  const fit = fitModel(state, model);
  const rules = buildPrompt(state, model, kind);
  const fromModel = polished !== null && polished.source === rules;
  const shown = fromModel ? polished.text : rules;
  const shots = shotList(state);
  const duration = durationOf(state);
  const tabName: Record<OutputKind, string> = { detailed: t.tDetailed, paragraph: t.tParagraph, short: t.tShort, multi: t.tMulti, json: t.tJson, negative: t.tNegative };
  const canPolish = ai.available && ai.tasks.includes("polish-prompt") && kind !== "json" && kind !== "negative";

  // The phone bar offers "Preview" until the prompt panel is on screen.
  useEffect(() => {
    const el = outRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const watch = new IntersectionObserver(([entry]) => setOutSeen(entry.isIntersecting), { threshold: 0.3 });
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  const remember = () => saved.add(shown, [tabName[kind], modelName ?? t.generic].join(" · "));
  const jump = () => (outSeen ? topRef.current : outRef.current)?.scrollIntoView({ block: "start" });
  const polish = async () => {
    setAiState({ busy: true, error: "" });
    const source = rules;
    const res = await runAi("polish-prompt", locale, { prompt: source, language: lang });
    if (res.ok && res.text.trim()) setPolished({ source, text: res.text.trim() });
    setAiState({ busy: false, error: res.ok ? "" : aiErrorText[locale][res.error] });
  };

  const opts = (ids: readonly string[], table: Record<string, { name: string; phrase?: string }>): Option[] =>
    ids.map((id) => ({ value: id, label: table[id] ? capitalize(table[id].name, locale) : id, note: table[id]?.phrase }));
  const withNone = (options: Option[]): Option[] => [{ value: "", label: t.none }, ...options];
  const modelOptions: Option[] = [{ value: "generic", label: t.generic }, ...videoModels.map((m) => ({ value: m.key, label: `${m.name} ${m.version}`.trim() }))];

  // What the reader should know about this prompt and this model.
  const notes: Note[] = [];
  if (modelName) {
    for (const issue of fit.issues) {
      const apply = () =>
        issue.field === "duration" ? set({ duration: Number(issue.nearest) }) : issue.field === "format" ? set({ format: issue.nearest }) : issue.field === "resolution" ? set({ resolution: issue.nearest }) : set({ fps: issue.nearest });
      notes.push({ id: issue.field, tone: "warn", body: t.issue[issue.field](issue.value, modelName), fix: { label: t.use(issue.field === "duration" ? `${issue.nearest} s` : issue.nearest), apply } });
    }
  }
  if (state.endFrame.trim() && !fit.endFrameDocumented) notes.push({ id: "end", tone: "warn", body: t.nEnd(modelName) });
  if (state.reference.trim() && !fit.referencesDocumented) notes.push({ id: "refs", tone: "info", body: t.nRefs(modelName) });
  if (negativeItems(state, lang).length) notes.push({ id: "neg", tone: "info", body: fit.negativeSeparate && modelName ? t.nNegSeparate(modelName) : t.nNegFolded(modelName) });
  if (state.sound.trim()) notes.push(fit.audioInPrompt && modelName ? { id: "sound", tone: "info", body: t.nSoundIn(modelName) } : { id: "sound", tone: "info", body: t.nSoundPost(modelName), quote: state.sound.trim() });
  if (lang === "en" && hasTurkish([state.subject, state.action, state.environment, state.background, state.startFrame, state.endFrame, state.reference, ...state.scenes].join(" "))) {
    notes.push({ id: "tr", tone: "info", body: t.nTurkish });
  }
  notes.push({ id: "intent", tone: "info", body: t.nIntent });
  const issueOf = (field: string) => notes.find((n) => n.id === field && n.tone === "warn")?.body;

  const filled = [state.subject, state.action, state.environment, state.background].filter((v) => v.trim()).length;
  const picked = [state.timeOfDay, state.weather, state.mood, state.style].filter((v) => v).length;
  const camera = state.camera.filter((m) => m in names.moves).slice(0, 3);
  const sum = {
    scene: filled + picked ? `${filled + picked} / 8` : t.sumEmpty,
    camera: [...camera.map((m) => names.moves[m].name), names.lenses[state.lens]?.name].filter(Boolean).join(", ") || t.sumEmpty,
    light: [...state.lighting.filter((l) => l in names.lighting).map((l) => names.lighting[l].name), state.format].filter(Boolean).join(", "),
    settings: [`${duration} s`, state.resolution, state.fps && `${state.fps} fps`].filter(Boolean).join(", "),
    continuity:
      [state.characterConsistency && t.character, state.architecturalConsistency && t.architectural, state.objectConsistency && t.object, state.startFrame.trim() && t.startFrame, state.endFrame.trim() && t.endFrame]
        .filter(Boolean).join(", ") || t.sumEmpty,
    avoid: [state.negative.trim() && t.negative, state.sound.trim() && t.sound].filter(Boolean).join(", ") || t.sumEmpty,
    multi: state.multiScene ? t.sumScenes(state.scenes.length) : t.sumEmpty,
    saved: saved.list.length ? t.sumSaved(saved.list.length) : "",
  };

  const controls = (
    <>
      <div ref={topRef} className="vp-bar">
        <div className="vp-bar-head">
          <span className="tk-label">{t.presets}</span>
          <div className="vp-bar-actions">
            <Btn
              onClick={() => {
                replace(randomSetup(rng(seed * 7919 + 13), state, initialVideoPrompt));
                reroll();
              }}
            >
              {t.randomize}
            </Btn>
            <Btn onClick={reset}>{t.reset}</Btn>
          </div>
        </div>
        <div className="vp-presets">
          {presets.map((p) => (
            <button key={p.id} type="button" className="tk-example" onClick={() => replace(applyPreset(p, state, initialVideoPrompt))}>
              {p.label[locale]}
            </button>
          ))}
        </div>
        <p className="tk-hint">{t.presetsHint}</p>
      </div>

      <Group title={seedance ? "Seedance" : locale === "tr" ? "Üretim ayarları" : "Generation settings"}>
        <div className="tk-cols">
          {!seedance && <Select label={t.model} value={model ? state.model : "generic"} onChange={(v) => set({ model: v })} options={modelOptions} />}
          <Chips label={t.language} value={lang} onChange={(v) => v && set({ language: v })} options={[{ value: "en", label: t.english }, { value: "tr", label: t.turkish }]} />
        </div>
        <ModelPanel model={model} known={videoModels.length} locale={locale} t={t} />
      </Group>

      <div className="vp-secs">
        <Section title={t.scene} summary={sum.scene} defaultOpen>
          <TextInput label={t.subject} value={state.subject} onChange={(subject) => set({ subject })} placeholder={t.subjectPh} maxLength={300} />
          <TextInput label={t.action} value={state.action} onChange={(action) => set({ action })} placeholder={t.actionPh} maxLength={300} />
          <div className="tk-cols">
            <TextInput label={t.environment} value={state.environment} onChange={(environment) => set({ environment })} placeholder={t.environmentPh} maxLength={300} />
            <TextInput label={t.background} value={state.background} onChange={(background) => set({ background })} placeholder={t.backgroundPh} maxLength={300} />
          </div>
          <p className="tk-hint">{t.freeHint}</p>
          <div className="tk-cols">
            <Select label={t.time} value={state.timeOfDay} onChange={(timeOfDay) => set({ timeOfDay })} options={withNone(opts(TIMES, names.times))} />
            <Select label={t.weather} value={state.weather} onChange={(weather) => set({ weather })} options={withNone(opts(WEATHER, names.weather))} />
            <Select label={t.mood} value={state.mood} onChange={(mood) => set({ mood })} options={withNone(opts(MOODS, names.moods))} />
            <Select label={t.style} value={state.style} onChange={(style) => set({ style })} options={withNone(opts(STYLES, names.styles))} />
          </div>
        </Section>

        <Section title={t.camera} summary={sum.camera} defaultOpen>
          <MovePicker value={state.camera} onChange={(next) => set({ camera: next })} locale={locale} t={t} />
          <Chips label={t.speed} value={state.cameraSpeed} onChange={(v) => v && set({ cameraSpeed: v })} options={[{ value: "slow", label: t.slow }, { value: "medium", label: t.medium }, { value: "fast", label: t.fast }]} />
          <Chips label={t.lens} value={state.lens} onChange={(lens) => set({ lens })} allowNone options={opts(LENSES, names.lenses)} hint={names.lenses[state.lens]?.phrase ?? t.lensNone} />
        </Section>

        <Section title={t.light} summary={sum.light}>
          <MultiChips label={t.lighting} value={state.lighting} onChange={(lighting) => set({ lighting })} options={opts(LIGHTING, names.lighting)} />
          <Chips
            label={t.format}
            value={state.format}
            onChange={(v) => v && set({ format: v })}
            options={union(FORMATS, model?.aspectRatios ?? []).map((f) => ({ value: f, label: f }))}
            hint={issueOf("format") ?? t.formatHint}
          />
        </Section>

        <Section title={t.settings} summary={sum.settings}>
          <Slider label={t.duration} value={duration} onChange={(v) => set({ duration: v })} min={1} max={60} unit=" s" hint={issueOf("duration")} />
          {model && model.durations.length > 0 && (
            <div className="vp-offered">
              <span>{t.offered}</span>
              {model.durations.map((d) => (
                <button key={d} type="button" className="tk-chip" aria-pressed={d === duration} onClick={() => set({ duration: d })}>
                  {d} s
                </button>
              ))}
            </div>
          )}
          <div className="tk-cols">
            <Chips label={t.resolution} value={state.resolution} onChange={(resolution) => set({ resolution })} allowNone options={union(RESOLUTIONS, model?.resolutions ?? []).map((r) => ({ value: r, label: r }))} hint={issueOf("resolution")} />
            <Chips label={t.fps} value={state.fps} onChange={(fps) => set({ fps })} allowNone options={union(RATES, model?.fps ?? []).map((r) => ({ value: r, label: `${r} fps` }))} hint={issueOf("fps")} />
          </div>
          <p className="tk-hint">{t.intentHint}</p>
          <div className="tk-cols">
            <Slider label={t.motion} value={state.motion} onChange={(motion) => set({ motion })} min={1} max={5} marks={[t.motionMarks[0], t.motionMarks[1]]} />
            <Slider label={t.realism} value={state.realism} onChange={(realism) => set({ realism })} min={1} max={5} marks={[t.realismMarks[0], t.realismMarks[1]]} />
          </div>
        </Section>

        <Section title={t.continuity} summary={sum.continuity}>
          <Switch label={t.character} checked={state.characterConsistency} onChange={(v) => set({ characterConsistency: v })} hint={t.characterHint} />
          <Switch label={t.architectural} checked={state.architecturalConsistency} onChange={(v) => set({ architecturalConsistency: v })} hint={t.architecturalHint} />
          <Switch label={t.object} checked={state.objectConsistency} onChange={(v) => set({ objectConsistency: v })} hint={t.objectHint} />
          <TextInput label={t.reference} value={state.reference} onChange={(reference) => set({ reference })} placeholder={t.referencePh} maxLength={300} hint={state.reference.trim() && !fit.referencesDocumented ? t.nRefs(modelName) : undefined} />
          <div className="tk-cols">
            <TextInput label={t.startFrame} value={state.startFrame} onChange={(startFrame) => set({ startFrame })} placeholder={t.startPh} maxLength={300} />
            <TextInput label={t.endFrame} value={state.endFrame} onChange={(endFrame) => set({ endFrame })} placeholder={t.endPh} maxLength={300} hint={state.endFrame.trim() && !fit.endFrameDocumented ? t.nEnd(modelName) : undefined} />
          </div>
        </Section>

        <Section title={t.avoidSound} summary={sum.avoid}>
          <TextArea label={t.negative} value={state.negative} onChange={(negative) => set({ negative })} placeholder={t.negativePh} maxLength={600} rows={2} hint={t.negativeHint} />
          <TextArea label={t.sound} value={state.sound} onChange={(sound) => set({ sound })} placeholder={t.soundPh} maxLength={400} rows={2} hint={state.sound.trim() ? (fit.audioInPrompt && modelName ? t.nSoundIn(modelName) : t.nSoundPost(modelName).replace(/:$/, ".")) : undefined} />
        </Section>

        <Section title={t.multi} summary={sum.multi}>
          <Switch label={t.multiOn} checked={state.multiScene} onChange={(on) => set(on && state.scenes.length === 0 ? { multiScene: true, scenes: ["", ""] } : { multiScene: on })} hint={t.multiHint} />
          {state.multiScene && <SceneList scenes={state.scenes} onChange={(scenes) => set({ scenes })} shots={shots} total={duration} locale={locale} t={t} />}
        </Section>

        <Section title={t.saved} summary={sum.saved}>
          <SavedList list={saved.list} star={saved.star} remove={saved.remove} clear={saved.clear} locale={locale} t={t} />
        </Section>
      </div>
      <LocalNote locale={locale} />
    </>
  );

  const output = (
    <div ref={outRef} className="vp-out">
      <Output
        text={shown}
        locale={locale}
        label={t.prompt}
        tabs={<Tabs label={t.tabs} value={kind} onChange={(v) => set({ output: v })} options={OUTPUTS.map((o) => ({ value: o, label: tabName[o] }))} />}
        note={
          <>
            {fromModel && <p className="vp-ai">{t.aiLabel}</p>}
            {aiState.error && (
              <p className="vp-ai" role="alert">
                {aiState.error}
              </p>
            )}
            <details className="vp-notes" open>
              <summary>
                {t.notes} · {notes.length}
              </summary>
              <ul>
                {notes.map((n) => (
                  <li key={n.id} data-tone={n.tone}>
                    <span>
                      {n.body}
                      {n.quote && <q>{n.quote}</q>}
                    </span>
                    {n.fix && (
                      <button type="button" className="tk-btn" onClick={n.fix.apply}>
                        {n.fix.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </details>
            <p className="vp-quiet">{t.autosave}</p>
          </>
        }
        actions={
          <>
            <CopyButton text={shown} locale={locale} toolKey={KEY} label={t.copy} onCopied={remember} />
            <span className="vp-wrap" onClickCapture={remember}>
              {kind === "json" ? (
                <DownloadButton text={shown} filename="video-prompt.json" locale={locale} toolKey={KEY} label={t.downloadJson} mime="application/json" />
              ) : (
                <DownloadButton text={shown} filename={`video-prompt-${kind}.txt`} locale={locale} toolKey={KEY} label={t.downloadTxt} />
              )}
            </span>
            <ShareButton url={shareUrl} title={t.prompt} locale={locale} toolKey={KEY} />
            {canPolish && !fromModel && (
              <Btn onClick={polish} disabled={aiState.busy || !rules.trim()} title={t.polishTitle}>
                {aiState.busy ? t.polishing : t.polish}
              </Btn>
            )}
            {fromModel && <Btn onClick={() => setPolished(null)}>{t.back}</Btn>}
          </>
        }
      >
        <div className="tk-result-body vp-body" aria-live="polite" tabIndex={0} data-ai={fromModel ? "" : undefined}>
          {shown.trim() ? <pre>{shown}</pre> : <p className="tk-empty">{kind === "negative" ? t.emptyNegative : t.empty}</p>}
        </div>
      </Output>
    </div>
  );

  return (
    <div className="vp">
      <Workbench wide controls={controls} output={output} />
      <div className="vp-dock" role="group" aria-label={t.dock}>
        <CopyButton text={shown} locale={locale} toolKey={KEY} label={t.copy} onCopied={remember} />
        <button type="button" className="tk-btn" onClick={jump}>
          {outSeen ? t.toFields : t.preview}
        </button>
      </div>
    </div>
  );
}
