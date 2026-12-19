"use client";

import { useId, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import type { VideoModel, Support } from "@/content/hub/video-models";
import type { Saved } from "@/lib/hub/store";
import { CopyButton, Tabs } from "@/components/tools/kit";
import { CAMERA_MOVES } from "./state";
import { MAX_SCENES, capitalize, formatScene, parseScene, phrases, timecode, type Shot } from "./builder";
import { moveHelp, type Text } from "./text";

// The generator's own pieces, built on the kit's classes: a collapsible
// group, the ordered camera move picker, the scene list, the model's support
// panel and the saved prompts.

const KEY = "video-prompt";

// A group of fields that folds away. Its header says what is set inside, so a
// closed group still reads.
export function Section({ title, summary, defaultOpen, children }: { title: string; summary?: string; defaultOpen?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(Boolean(defaultOpen));
  return (
    <details className="vp-sec" open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>
        <span className="vp-sec-title">{title}</span>
        {summary && <span className="vp-sec-sum">{summary}</span>}
        <span className="vp-sec-mark" aria-hidden />
      </summary>
      <div className="vp-sec-body">{children}</div>
    </details>
  );
}

function IconButton({ label, onClick, disabled, children, pressed }: { label: string; onClick: () => void; disabled?: boolean; children: ReactNode; pressed?: boolean }) {
  return (
    <button type="button" className="vp-icon" aria-label={label} title={label} aria-pressed={pressed} disabled={disabled} onClick={onClick}>
      <span aria-hidden>{children}</span>
    </button>
  );
}

const swap = <T,>(items: T[], from: number, to: number) => {
  const next = [...items];
  [next[from], next[to]] = [next[to], next[from]];
  return next;
};

// Camera moves: up to three, kept in the order they were picked. The line
// under the grid explains the move under the pointer or the focus.
export function MovePicker({ value, onChange, locale, t }: { value: string[]; onChange: (value: string[]) => void; locale: Locale; t: Text }) {
  const [hint, setHint] = useState("");
  const helpId = useId();
  const names = phrases[locale].moves;
  const help = moveHelp[locale];
  const chosen = value.filter((m) => m in names).slice(0, 3);
  const full = chosen.length >= 3;
  const shown = hint || chosen[chosen.length - 1] || "";
  return (
    <div className="tk-field">
      <span className="tk-label">{t.moves}</span>
      <div className="vp-moves" role="group" aria-label={t.moves} onMouseLeave={() => setHint("")}>
        {CAMERA_MOVES.map((id) => {
          const at = chosen.indexOf(id);
          const on = at >= 0;
          return (
            <button
              key={id}
              type="button"
              className="tk-chip vp-move"
              aria-pressed={on}
              aria-describedby={helpId}
              disabled={!on && full}
              title={help[id]}
              onMouseEnter={() => setHint(id)}
              onFocus={() => setHint(id)}
              onBlur={() => setHint("")}
              onClick={() => onChange(on ? chosen.filter((m) => m !== id) : [...chosen, id])}
            >
              {on && <span className="vp-move-n">{at + 1}</span>}
              {capitalize(names[id].name, locale)}
            </button>
          );
        })}
      </div>
      <p id={helpId} className="vp-move-help">
        {shown ? (
          <>
            <strong>{capitalize(names[shown].name, locale)}.</strong> {help[shown]}
          </>
        ) : full ? (
          t.movesFull
        ) : (
          t.movesHint
        )}
      </p>
      {chosen.length > 1 && (
        <ol className="vp-order" aria-label={t.order}>
          {chosen.map((id, i) => (
            <li key={id}>
              <span className="vp-order-n">{i + 1}</span>
              <span className="vp-order-name">{capitalize(names[id].name, locale)}</span>
              <IconButton label={`${t.earlier}: ${names[id].name}`} disabled={i === 0} onClick={() => onChange(swap(chosen, i, i - 1))}>↑</IconButton>
              <IconButton label={`${t.later}: ${names[id].name}`} disabled={i === chosen.length - 1} onClick={() => onChange(swap(chosen, i, i + 1))}>↓</IconButton>
              <IconButton label={`${t.remove}: ${names[id].name}`} onClick={() => onChange(chosen.filter((m) => m !== id))}>×</IconButton>
            </li>
          ))}
        </ol>
      )}
      <details className="vp-legend">
        <summary>{t.legend}</summary>
        <dl>
          {CAMERA_MOVES.map((id) => (
            <div key={id}>
              <dt>{capitalize(names[id].name, locale)}</dt>
              <dd>{help[id]}</dd>
            </div>
          ))}
        </dl>
      </details>
    </div>
  );
}

// The scenes of multi-scene mode: add, remove, reorder; each has a
// description and, if wanted, a camera move of its own.
export function SceneList({ scenes, onChange, shots, total, locale, t }: { scenes: string[]; onChange: (scenes: string[]) => void; shots: Shot[]; total: number; locale: Locale; t: Text }) {
  const uid = useId();
  const names = phrases[locale].moves;
  const rows = scenes.slice(0, MAX_SCENES).map(parseScene);
  const write = (next: typeof rows) => onChange(next.map(formatScene));
  // Timecodes belong to the scenes that have something in them, as in the prompt.
  let used = 0;
  const live = rows.some((r) => r.text.trim() || r.move);
  return (
    <div className="vp-scenes">
      <ol>
        {rows.map((row, i) => {
          const shot = live && (row.text.trim() || row.move) ? shots[used++] : undefined;
          return (
            <li key={i} className="vp-scene">
              <div className="vp-scene-head">
                <span className="vp-scene-n">
                  {t.sceneN} {i + 1}
                </span>
                <span className="vp-scene-time">{shot ? `${timecode(shot.start)} - ${timecode(shot.end)}` : ""}</span>
                <IconButton label={`${t.earlier}: ${t.sceneN} ${i + 1}`} disabled={i === 0} onClick={() => write(swap(rows, i, i - 1))}>↑</IconButton>
                <IconButton label={`${t.later}: ${t.sceneN} ${i + 1}`} disabled={i === rows.length - 1} onClick={() => write(swap(rows, i, i + 1))}>↓</IconButton>
                <IconButton label={`${t.remove}: ${t.sceneN} ${i + 1}`} onClick={() => write(rows.filter((_, at) => at !== i))}>×</IconButton>
              </div>
              <label className="sr-only" htmlFor={`${uid}-t${i}`}>
                {t.sceneText} ({t.sceneN} {i + 1})
              </label>
              <textarea
                id={`${uid}-t${i}`}
                className="tk-input tk-area vp-scene-text"
                rows={2}
                maxLength={400}
                value={row.text}
                placeholder={t.scenePh}
                onChange={(e) => write(rows.map((r, at) => (at === i ? { ...r, text: e.target.value } : r)))}
              />
              <div className="tk-select">
                <label className="sr-only" htmlFor={`${uid}-m${i}`}>
                  {t.sceneMove} ({t.sceneN} {i + 1})
                </label>
                <select id={`${uid}-m${i}`} value={row.move} onChange={(e) => write(rows.map((r, at) => (at === i ? { ...r, move: e.target.value } : r)))}>
                  <option value="">
                    {t.sceneMove}: {t.sceneAuto}
                  </option>
                  {CAMERA_MOVES.map((id) => (
                    <option key={id} value={id}>
                      {capitalize(names[id].name, locale)}
                    </option>
                  ))}
                </select>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="vp-scenes-foot">
        <button type="button" className="tk-btn" disabled={rows.length >= MAX_SCENES} onClick={() => write([...rows, { move: "", text: "" }])}>
          {t.addScene}
        </button>
        <p className="vp-split" aria-live="polite">
          {live ? t.split(shots.length, total, String(Math.round((total / shots.length) * 10) / 10)) : t.splitEmpty}
        </p>
      </div>
    </div>
  );
}

// What the chosen model supports, straight from content/hub/video-models.ts.
// Anything the data leaves open reads "not stated".
export function ModelPanel({ model, known, locale, t }: { model: VideoModel | undefined; known: number; locale: Locale; t: Text }) {
  if (!model) {
    return (
      <div className="vp-model">
        <p className="vp-model-title">{t.supportsGeneric}</p>
        <p className="tk-hint">{t.genericNote}</p>
        {known === 0 && <p className="tk-hint">{t.noModels}</p>}
      </div>
    );
  }
  const many = (items: (string | number)[], unit = "") => (items.length ? items.map((i) => `${i}${unit}`).join(", ") : null);
  const support = (value: Support) => (value === true ? t.yes : value === false ? t.no : null);
  const facts: [string, string | null][] = [
    [t.fDurations, many(model.durations, " s")],
    [t.fRatios, many(model.aspectRatios)],
    [t.fResolutions, many(model.resolutions)],
    [t.fFps, many(model.fps, " fps")],
    [t.fText, support(model.textToVideo)],
    [t.fImage, support(model.imageToVideo)],
    [t.fEnd, support(model.endFrame)],
    [t.fRefs, support(model.referenceImages)],
    [t.fAudio, support(model.nativeAudio)],
    [t.fNegative, support(model.negativePrompt)],
    [t.fMulti, support(model.multiShot)],
    [t.fCamera, model.cameraControl === "native" ? t.native : model.cameraControl === "prompt" ? t.viaPrompt : null],
  ];
  const notes = model.notes?.[locale] ?? [];
  return (
    <div className="vp-model">
      <p className="vp-model-title">
        {t.supports}
        <span>
          {model.name} {model.version} · {t.by} {model.maker}
        </span>
      </p>
      <dl className="vp-facts">
        {facts.map(([label, value]) => (
          <div key={label} data-open={value === null ? "" : undefined}>
            <dt>{label}</dt>
            <dd>{value ?? t.notStated}</dd>
          </div>
        ))}
      </dl>
      {(model.access?.[locale] || model.promptGuide?.[locale] || notes.length > 0) && (
        <details className="vp-legend">
          <summary>
            {t.guide} · {t.limits}
          </summary>
          <dl>
            {model.access?.[locale] && (
              <div>
                <dt>{t.access}</dt>
                <dd>{model.access[locale]}</dd>
              </div>
            )}
            {model.promptGuide?.[locale] && (
              <div>
                <dt>{t.guide}</dt>
                <dd>{model.promptGuide[locale]}</dd>
              </div>
            )}
            {notes.map((note) => (
              <div key={note}>
                <dt>{t.limits}</dt>
                <dd>{note}</dd>
              </div>
            ))}
          </dl>
        </details>
      )}
      <p className="vp-model-src">
        {t.checked} <time dateTime={model.checked}>{model.checked}</time>
        {model.sources.length > 0 && <> · {t.sources}: </>}
        {model.sources.map((s, i) => (
          <span key={s.url}>
            {i > 0 && ", "}
            <a href={s.url} target="_blank" rel="noopener" className="link-draw">
              {s.label}
            </a>
          </span>
        ))}
      </p>
    </div>
  );
}

// Prompts that were copied or downloaded, and the starred ones among them.
export function SavedList({ list, star, remove, clear, locale, t }: { list: Saved[]; star: (id: string) => void; remove: (id: string) => void; clear: () => void; locale: Locale; t: Text }) {
  const [view, setView] = useState<"history" | "favourites">("history");
  const items = view === "favourites" ? list.filter((s) => s.fav) : list;
  const day = (at: number) => new Date(at).toLocaleDateString(locale === "tr" ? "tr-TR" : "en-GB", { day: "numeric", month: "short" });
  return (
    <div className="vp-saved">
      <Tabs
        label={t.saved}
        value={view}
        onChange={setView}
        options={[
          { value: "history", label: `${t.history} · ${list.length}` },
          { value: "favourites", label: `${t.favourites} · ${list.filter((s) => s.fav).length}` },
        ]}
      />
      {items.length === 0 ? (
        <p className="tk-hint">{view === "favourites" ? t.favEmpty : t.historyEmpty}</p>
      ) : (
        <ul>
          {items.map((s) => (
            <li key={s.id}>
              <p className="vp-saved-meta">
                <span>{s.label ?? t.prompt}</span>
                <time dateTime={new Date(s.at).toISOString()}>{day(s.at)}</time>
              </p>
              <p className="vp-saved-text">{s.text}</p>
              <div className="vp-saved-actions">
                <CopyButton text={s.text} locale={locale} toolKey={KEY} primary={false} event="prompt_copy" />
                <IconButton label={s.fav ? t.unstar : t.star} pressed={Boolean(s.fav)} onClick={() => star(s.id)}>{s.fav ? "★" : "☆"}</IconButton>
                <IconButton label={t.remove} onClick={() => remove(s.id)}>×</IconButton>
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="vp-saved-foot">
        <p className="tk-hint">{t.historyHint}</p>
        {view === "history" && list.some((s) => !s.fav) && (
          <button type="button" className="tk-btn" onClick={clear}>
            {t.clear}
          </button>
        )}
      </div>
    </div>
  );
}
