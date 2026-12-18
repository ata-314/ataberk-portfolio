"use client";

import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { track } from "@/lib/analytics";
import { useRecent } from "@/lib/hub/store";
import "./tools.css";

// The shared workbench every free tool is built from: state that survives a
// reload and can be shared as a link, fields, option chips, the result panel
// and its actions (copy, download, share, regenerate, clear). Tools only
// describe their fields and how a result is made; this file is the look.

export const kitText = {
  tr: {
    copy: "Kopyala", copied: "Kopyalandı", download: "TXT indir", share: "Bağlantıyı paylaş", shared: "Bağlantı kopyalandı",
    regenerate: "Yeniden oluştur", clear: "Temizle", examples: "Örnekle başla", result: "Sonuç", empty: "Alanları doldurdukça sonuç burada oluşur.",
    chars: "karakter", words: "kelime", optional: "isteğe bağlı", random: "Rastgele", reset: "Sıfırla", save: "Kaydet", saved: "Kaydedildi",
    history: "Geçmiş", favorites: "Favoriler", none: "Henüz bir şey yok.", remove: "Sil", local: "Bu araç tarayıcında çalışır; yazdıkların sunucuya gönderilmez.",
  },
  en: {
    copy: "Copy", copied: "Copied", download: "Download TXT", share: "Share link", shared: "Link copied",
    regenerate: "Regenerate", clear: "Clear", examples: "Start from an example", result: "Result", empty: "The result builds here as you fill the fields.",
    chars: "characters", words: "words", optional: "optional", random: "Randomize", reset: "Reset", save: "Save", saved: "Saved",
    history: "History", favorites: "Favourites", none: "Nothing here yet.", remove: "Remove", local: "This tool runs in your browser; nothing you type is sent to a server.",
  },
} as const;

// ── State ─────────────────────────────────────────────────────────────────

const encode = (value: unknown) => {
  const bytes = new TextEncoder().encode(JSON.stringify(value));
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};
const decode = (text: string): unknown => {
  const bin = atob(text.replace(/-/g, "+").replace(/_/g, "/"));
  return JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))));
};

// A tool's fields: restored from a shared link (#s=…) or from the last visit,
// kept in this browser as they change. Only keys the tool knows are accepted
// from a link, and each must keep its type, so a pasted link can't inject
// anything the tool doesn't already render as plain text.
export function useToolState<T extends Record<string, unknown>>(toolKey: string, initial: T) {
  const [state, setState] = useState<T>(initial);
  const first = useRef(initial);
  const ready = useRef(false);
  const { push } = useRecent("tools");

  const accept = useCallback((raw: unknown): T | null => {
    if (!raw || typeof raw !== "object") return null;
    const next = { ...first.current } as Record<string, unknown>;
    for (const key of Object.keys(first.current)) {
      const value = (raw as Record<string, unknown>)[key];
      const base = first.current[key];
      if (value === undefined) continue;
      if (Array.isArray(base) ? Array.isArray(value) && value.every((v) => typeof v === "string") : typeof value === typeof base) {
        next[key] = typeof value === "string" ? value.slice(0, 4000) : value;
      }
    }
    return next as T;
  }, []);

  useEffect(() => {
    push(toolKey);
    track("tool_view", { tool: toolKey }, toolKey);
    let restored: T | null = null;
    try {
      const hash = window.location.hash.match(/[#&]s=([A-Za-z0-9_-]+)/);
      if (hash) restored = accept(decode(hash[1]));
      if (!restored) {
        const kept = localStorage.getItem(`ax:tool:${toolKey}`);
        if (kept) restored = accept(JSON.parse(kept));
      }
    } catch {}
    // Restoring saved fields after mount is the point of this effect.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (restored) setState(restored);
    ready.current = true;
  }, [toolKey, accept, push]);

  useEffect(() => {
    if (!ready.current) return;
    try {
      localStorage.setItem(`ax:tool:${toolKey}`, JSON.stringify(state));
    } catch {}
  }, [toolKey, state]);

  const set = useCallback(
    (patch: Partial<T>) => {
      track("tool_start", { tool: toolKey }, toolKey);
      setState((s) => ({ ...s, ...patch }));
    },
    [toolKey],
  );
  const replace = useCallback(
    (next: T) => {
      track("tool_start", { tool: toolKey }, toolKey);
      setState(next);
    },
    [toolKey],
  );
  const reset = useCallback(() => {
    setState(first.current);
    try {
      localStorage.removeItem(`ax:tool:${toolKey}`);
      history.replaceState(null, "", window.location.pathname + window.location.search);
    } catch {}
  }, [toolKey]);
  // The link carries the fields in the fragment, which browsers never send to a server.
  const shareUrl = useCallback(() => `${window.location.origin}${window.location.pathname}#s=${encode(state)}`, [state]);

  return { state, set, replace, reset, shareUrl };
}

// A counter that re-rolls anything picked with `pick`/`shuffle` below.
export function useSeed() {
  const [seed, setSeed] = useState(1);
  return [seed, () => setSeed((s) => s + 1)] as const;
}

// Small deterministic generator: the same seed gives the same picks, so the
// server render and the first client render agree.
export function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0 || 1;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const pick = <T,>(items: readonly T[], random: () => number) => items[Math.floor(random() * items.length)];
export function shuffle<T>(items: readonly T[], random: () => number) {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// ── Layout ────────────────────────────────────────────────────────────────

// Controls on the left, the result held beside them on wide screens.
export function Workbench({ controls, output, wide }: { controls: ReactNode; output: ReactNode; wide?: boolean }) {
  return (
    <div className={`tk ${wide ? "tk-wide" : ""}`} data-tool>
      <div className="tk-controls">{controls}</div>
      <div className="tk-out">{output}</div>
    </div>
  );
}

export function Group({ title, hint, children, aside }: { title: string; hint?: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <fieldset className="tk-group">
      <legend>
        <span>{title}</span>
        {aside}
      </legend>
      {hint && <p className="tk-hint">{hint}</p>}
      <div className="tk-group-body">{children}</div>
    </fieldset>
  );
}

export function Field({ label, hint, optional, children, htmlFor }: { label: string; hint?: string; optional?: string; children: ReactNode; htmlFor?: string }) {
  return (
    <div className="tk-field">
      <label htmlFor={htmlFor} className="tk-label">
        {label}
        {optional && <span className="tk-optional"> · {optional}</span>}
      </label>
      {children}
      {hint && <p className="tk-hint">{hint}</p>}
    </div>
  );
}

type InputProps = { label: string; value: string; onChange: (value: string) => void; placeholder?: string; hint?: string; optional?: string; maxLength?: number };

export function TextInput({ label, value, onChange, placeholder, hint, optional, maxLength = 200 }: InputProps) {
  const id = useId();
  return (
    <Field label={label} hint={hint} optional={optional} htmlFor={id}>
      <input id={id} className="tk-input" type="text" value={value} maxLength={maxLength} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} autoComplete="off" />
    </Field>
  );
}

export function TextArea({ label, value, onChange, placeholder, hint, optional, maxLength = 2000, rows = 3 }: InputProps & { rows?: number }) {
  const id = useId();
  return (
    <Field label={label} hint={hint} optional={optional} htmlFor={id}>
      <textarea id={id} className="tk-input tk-area" rows={rows} value={value} maxLength={maxLength} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </Field>
  );
}

export type Option<V extends string = string> = { value: V; label: string; note?: string; disabled?: boolean };

export function Select<V extends string>({ label, value, onChange, options, hint }: { label: string; value: V; onChange: (value: V) => void; options: Option<V>[]; hint?: string }) {
  const id = useId();
  return (
    <Field label={label} hint={hint} htmlFor={id}>
      <div className="tk-select">
        <select id={id} value={value} onChange={(e) => onChange(e.target.value as V)}>
          {options.map((o) => (
            <option key={o.value} value={o.value} disabled={o.disabled}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
    </Field>
  );
}

// One choice out of several, as pills. Arrow keys move between them.
export function Chips<V extends string>({ label, value, onChange, options, hint, allowNone }: { label: string; value: V | ""; onChange: (value: V | "") => void; options: Option<V>[]; hint?: string; allowNone?: boolean }) {
  const onKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(e.key)) return;
    const buttons = [...e.currentTarget.querySelectorAll<HTMLButtonElement>("button:not(:disabled)")];
    const at = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (at < 0) return;
    e.preventDefault();
    const next = buttons[(at + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1) + buttons.length) % buttons.length];
    next.focus();
    next.click();
  };
  return (
    <div className="tk-field">
      <span className="tk-label">{label}</span>
      <div className="tk-chips" role="radiogroup" aria-label={label} onKeyDown={onKey}>
        {options.map((o) => {
          const on = o.value === value;
          return (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={on}
              tabIndex={on || (!value && o === options[0]) ? 0 : -1}
              disabled={o.disabled}
              title={o.note}
              className="tk-chip"
              onClick={() => onChange(on && allowNone ? "" : o.value)}
            >
              {o.label}
            </button>
          );
        })}
      </div>
      {hint && <p className="tk-hint">{hint}</p>}
    </div>
  );
}

// Several choices at once.
export function MultiChips<V extends string>({ label, value, onChange, options, hint, max }: { label: string; value: V[]; onChange: (value: V[]) => void; options: Option<V>[]; hint?: string; max?: number }) {
  return (
    <div className="tk-field">
      <span className="tk-label">{label}</span>
      <div className="tk-chips" role="group" aria-label={label}>
        {options.map((o) => {
          const on = value.includes(o.value);
          const full = !on && max !== undefined && value.length >= max;
          return (
            <button
              key={o.value}
              type="button"
              aria-pressed={on}
              disabled={o.disabled || full}
              title={o.note}
              className="tk-chip"
              onClick={() => onChange(on ? value.filter((v) => v !== o.value) : [...value, o.value])}
            >
              {o.label}
            </button>
          );
        })}
      </div>
      {hint && <p className="tk-hint">{hint}</p>}
    </div>
  );
}

export function Slider({ label, value, onChange, min, max, step = 1, unit, hint, marks }: { label: string; value: number; onChange: (value: number) => void; min: number; max: number; step?: number; unit?: string; hint?: string; marks?: [string, string] }) {
  const id = useId();
  return (
    <Field label={label} hint={hint} htmlFor={id}>
      <div className="tk-range">
        <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} style={{ ["--fill" as string]: `${((value - min) / (max - min)) * 100}%` }} />
        <output htmlFor={id}>
          {value}
          {unit}
        </output>
      </div>
      {marks && (
        <div className="tk-marks" aria-hidden>
          <span>{marks[0]}</span>
          <span>{marks[1]}</span>
        </div>
      )}
    </Field>
  );
}

export function NumberInput({ label, value, onChange, min, max, step = 1, unit, hint }: { label: string; value: number; onChange: (value: number) => void; min?: number; max?: number; step?: number; unit?: string; hint?: string }) {
  const id = useId();
  return (
    <Field label={label} hint={hint} htmlFor={id}>
      <div className="tk-number">
        <input
          id={id}
          className="tk-input"
          type="number"
          inputMode="decimal"
          value={Number.isFinite(value) ? value : ""}
          min={min}
          max={max}
          step={step}
          onChange={(e) => {
            const n = Number(e.target.value);
            if (!Number.isFinite(n)) return;
            onChange(Math.min(max ?? n, Math.max(min ?? n, n)));
          }}
        />
        {unit && <span>{unit}</span>}
      </div>
    </Field>
  );
}

export function Switch({ label, checked, onChange, hint }: { label: string; checked: boolean; onChange: (checked: boolean) => void; hint?: string }) {
  return (
    <div className="tk-field">
      <button type="button" role="switch" aria-checked={checked} className="tk-switch" onClick={() => onChange(!checked)}>
        <span className="tk-switch-track" aria-hidden>
          <span />
        </span>
        <span>{label}</span>
      </button>
      {hint && <p className="tk-hint">{hint}</p>}
    </div>
  );
}

// Tabs for a tool with several output formats.
export function Tabs<V extends string>({ value, onChange, options, label }: { value: V; onChange: (value: V) => void; options: Option<V>[]; label: string }) {
  return (
    <div className="tk-tabs" role="tablist" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" role="tab" aria-selected={o.value === value} className="tk-tab" onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

// ── Result ────────────────────────────────────────────────────────────────

export function Btn({ children, onClick, primary, disabled, title }: { children: ReactNode; onClick?: () => void; primary?: boolean; disabled?: boolean; title?: string }) {
  return (
    <button type="button" className={`tk-btn ${primary ? "tk-btn-primary" : ""}`} onClick={onClick} disabled={disabled} title={title}>
      {children}
    </button>
  );
}

async function toClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers and non-secure contexts.
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

// Copies and says so for a moment. `event` names what was copied for the statistics.
export function CopyButton({ text, locale, toolKey, label, primary = true, event = "tool_complete", onCopied }: { text: string; locale: Locale; toolKey: string; label?: string; primary?: boolean; event?: string; onCopied?: () => void }) {
  const t = kitText[locale];
  const [done, setDone] = useState(false);
  const timer = useRef<number>(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return (
    <button
      type="button"
      className={`tk-btn ${primary ? "tk-btn-primary" : ""}`}
      disabled={!text.trim()}
      onClick={async () => {
        if (!(await toClipboard(text))) return;
        setDone(true);
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setDone(false), 1600);
        track(event, { tool: toolKey, action: "copy" });
        onCopied?.();
      }}
    >
      <span aria-live="polite">{done ? t.copied : (label ?? t.copy)}</span>
    </button>
  );
}

export function DownloadButton({ text, filename, locale, toolKey, label, mime = "text/plain" }: { text: string; filename: string; locale: Locale; toolKey: string; label?: string; mime?: string }) {
  return (
    <button
      type="button"
      className="tk-btn"
      disabled={!text.trim()}
      onClick={() => {
        const url = URL.createObjectURL(new Blob([text], { type: `${mime};charset=utf-8` }));
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
        track("prompt_download", { tool: toolKey });
      }}
    >
      {label ?? kitText[locale].download}
    </button>
  );
}

// Shares the tool with its current fields: the system share sheet on phones,
// the clipboard elsewhere.
export function ShareButton({ url, title, locale, toolKey, label }: { url: () => string; title: string; locale: Locale; toolKey: string; label?: string }) {
  const t = kitText[locale];
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="tk-btn"
      onClick={async () => {
        const link = url();
        track("prompt_share", { tool: toolKey });
        if (navigator.share && matchMedia("(pointer: coarse)").matches) {
          await navigator.share({ title, url: link }).catch(() => {});
          return;
        }
        if (await toClipboard(link)) {
          setDone(true);
          window.setTimeout(() => setDone(false), 1600);
        }
      }}
    >
      <span aria-live="polite">{done ? t.shared : (label ?? t.share)}</span>
    </button>
  );
}

// The result panel: a title row, the text, then whatever actions the tool passes.
export function Output({ text, locale, label, actions, children, tabs, note, plain }: { text: string; locale: Locale; label?: string; actions?: ReactNode; children?: ReactNode; tabs?: ReactNode; note?: ReactNode; plain?: boolean }) {
  const t = kitText[locale];
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  return (
    <section className="tk-result" aria-label={label ?? t.result}>
      <header className="tk-result-head">
        <h2>{label ?? t.result}</h2>
        {text.trim() && (
          <span>
            {text.length} {t.chars} · {words} {t.words}
          </span>
        )}
      </header>
      {tabs}
      {children ?? (
        <div className="tk-result-body" aria-live="polite">
          {text.trim() ? <pre className={plain ? "tk-plain" : undefined}>{text}</pre> : <p className="tk-empty">{t.empty}</p>}
        </div>
      )}
      {note && <div className="tk-note">{note}</div>}
      {actions && <div className="tk-actions">{actions}</div>}
    </section>
  );
}

// A list of results, each copied on its own (captions, hooks, titles…).
export function ResultList({ items, locale, toolKey, meta }: { items: string[]; locale: Locale; toolKey: string; meta?: (item: string) => string }) {
  const t = kitText[locale];
  if (!items.length) return <p className="tk-empty">{t.empty}</p>;
  return (
    <ol className="tk-list" aria-live="polite">
      {items.map((item, i) => (
        <li key={`${i}-${item.slice(0, 24)}`}>
          <p>{item}</p>
          <div>
            {meta && <span>{meta(item)}</span>}
            <CopyButton text={item} locale={locale} toolKey={toolKey} primary={false} />
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Examples<T>({ items, onPick, locale }: { items: { label: string; value: T }[]; onPick: (value: T) => void; locale: Locale }) {
  return (
    <div className="tk-examples">
      <span>{kitText[locale].examples}</span>
      <div>
        {items.map((e) => (
          <button key={e.label} type="button" className="tk-example" onClick={() => onPick(e.value)}>
            {e.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// "Runs in your browser" line under a rules-based tool.
export function LocalNote({ locale }: { locale: Locale }) {
  return <p className="tk-local">{kitText[locale].local}</p>;
}
