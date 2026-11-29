"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { builder, KINDS, SLOTS, type Kind } from "@/content/builder";
import { privacy, privacyPath } from "@/content/privacy";
import { trackEvent } from "@/components/track/Tracker";
import { splitReach } from "@/components/sections/ContactForm";
import { quickSend } from "@/components/contact/quickSend";
import { drawField, exportCard, seedOf } from "./card-art";
import "@/components/sections/contact.css";
import "./builder.css";

// The home page game: four picks (what, three must-haves, goal, when) build a
// project card beside them, live; the last move sends it as a message through
// /api/contact (intent "Proje kartı"). A lower step than "tell me about your
// project": the visitor plays first, and the brief writes itself.
// Module-level so the hooks linter reads them as event-time calls, not render.
const now = () => Date.now();
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];
const shuffle = <T,>(list: T[]) => [...list].sort(() => Math.random() - 0.5);

type Status = "idle" | "sending" | "sent" | "error" | "fast" | "badReach";

export function ProjectBuilder({ locale }: { locale: Locale }) {
  const t = builder[locale];
  const [step, setStep] = useState(0);
  const [kind, setKind] = useState<Kind | null>(null);
  const [pieces, setPieces] = useState<string[]>([]);
  const [goal, setGoal] = useState<string | null>(null);
  const [when, setWhen] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const opened = useRef(0);
  const art = useRef<HTMLCanvasElement>(null);

  const seed = useMemo(() => seedOf([kind, ...pieces, goal, when].filter(Boolean).join("|")), [kind, pieces, goal, when]);
  const number = String(seed % 10000).padStart(4, "0");
  const filled = (kind ? 1 : 0) + pieces.length + (goal ? 1 : 0) + (when ? 1 : 0);

  useEffect(() => {
    if (art.current) drawField(art.current, seed, filled / (SLOTS + 3));
  }, [seed, filled]);

  const touch = () => {
    if (opened.current) return;
    opened.current = now();
    trackEvent("builder_start");
  };
  const go = (n: number) => {
    setStep(n);
    if (n === 4) trackEvent("builder_done", { kind: kind ?? "" });
  };
  const pickKind = (k: Kind) => {
    touch();
    if (k !== kind) setPieces([]);
    setKind(k);
    go(1);
  };
  const togglePiece = (p: string) => {
    touch();
    const next = pieces.includes(p) ? pieces.filter((x) => x !== p) : pieces.length < SLOTS ? [...pieces, p] : pieces;
    setPieces(next);
    if (next.length === SLOTS && !pieces.includes(p)) window.setTimeout(() => go(2), 380);
  };
  const random = () => {
    touch();
    const k = pick(KINDS);
    const pool = shuffle(t.pieces[k]);
    setKind(k);
    setPieces(pool.slice(0, SLOTS));
    setGoal(pick(t.goals));
    setWhen(pick(t.whens));
    trackEvent("builder_random");
    go(4);
  };
  const reset = () => {
    setKind(null);
    setPieces([]);
    setGoal(null);
    setWhen(null);
    setStatus("idle");
    setStep(0);
  };

  const summary = [
    `${t.cardLabel} No. ${number}`,
    kind ? t.kinds[kind].name : "",
    ...pieces.map((p) => `+ ${p}`),
    goal ? `${t.goalLabel}: ${goal}` : "",
    when ? `${t.whenLabel}: ${when}` : "",
  ].filter(Boolean);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const back = splitReach(String(data.reach ?? ""));
    if (!back) return setStatus("badReach");
    setStatus("sending");
    const out = await quickSend(
      { ...back, name: String(data.name ?? ""), intent: t.intent, message: summary.join("\n"), website: data.website, locale },
      opened.current,
    );
    setStatus(out);
    if (out === "sent") trackEvent("builder_sent", { kind: kind ?? "" });
  }

  const download = () => {
    const a = document.createElement("a");
    a.href = exportCard({ seed, number, label: t.cardLabel, kind: kind ? t.kinds[kind].name : "", pieces, goal, when, goalLabel: t.goalLabel, whenLabel: t.whenLabel });
    a.download = `proje-karti-${number}.png`;
    a.click();
    trackEvent("builder_download");
  };

  const tabs = [t.steps.kind, t.steps.pieces, t.steps.goal, t.steps.when];
  const message = status === "badReach" ? t.badReach : status === "error" || status === "fast" ? t.error : null;
  const note = privacy[locale].formNote;

  return (
    <section id="proje-kur" data-section="builder" className="pb-band">
      <div className="pb-inner">
        <header className="pb-head">
          <h2 className="pb-title">{t.title}</h2>
          <p className="pb-lead">{t.lead}</p>
        </header>

        <div className="pb-play">
          <nav className="pb-tabs" aria-label={t.title}>
            {tabs.map((label, i) => {
              const done = [kind, pieces.length === SLOTS, goal, when][i];
              const open = i === 0 || (i === 1 && kind) || (i === 2 && pieces.length === SLOTS) || (i === 3 && goal);
              return (
                <button key={label} type="button" disabled={!open} data-on={step === i || undefined} data-done={done ? true : undefined} onClick={() => go(i)} className="pb-tab">
                  {label}
                </button>
              );
            })}
          </nav>

          <div className="pb-board" key={step}>
            {step === 0 && (
              <div className="pb-kinds">
                {KINDS.map((k) => (
                  <button key={k} type="button" data-on={kind === k || undefined} onClick={() => pickKind(k)} className="pb-kind">
                    <span className="pb-kind-name">{t.kinds[k].name}</span>
                    <span className="pb-kind-line">{t.kinds[k].line}</span>
                  </button>
                ))}
              </div>
            )}
            {step === 1 && kind && (
              <>
                <p className="pb-count" aria-live="polite">{t.slotsLeft(SLOTS - pieces.length)}</p>
                <div className="pb-pieces">
                  {t.pieces[kind].map((p) => {
                    const on = pieces.includes(p);
                    return (
                      <button key={p} type="button" aria-pressed={on} disabled={!on && pieces.length >= SLOTS} onClick={() => togglePiece(p)} className="pb-piece">
                        {p}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
            {step === 2 && (
              <div className="pb-pieces pb-big">
                {t.goals.map((g) => (
                  <button key={g} type="button" aria-pressed={goal === g} onClick={() => { setGoal(g); go(3); }} className="pb-piece">{g}</button>
                ))}
              </div>
            )}
            {step === 3 && (
              <div className="pb-pieces pb-big">
                {t.whens.map((w) => (
                  <button key={w} type="button" aria-pressed={when === w} onClick={() => { setWhen(w); go(4); }} className="pb-piece">{w}</button>
                ))}
              </div>
            )}
            {step === 4 && status !== "sent" && (
              <form onSubmit={submit} className="pb-send" noValidate>
                <label className="cf-well">
                  <span className="pb-label">{t.reach}</span>
                  <input name="reach" maxLength={200} autoComplete="on" placeholder={t.reachHint} className="cf-input" autoFocus />
                </label>
                <label className="cf-well">
                  <span className="pb-label">{t.name}</span>
                  <input name="name" maxLength={120} autoComplete="name" placeholder={t.nameHint} className="cf-input" />
                </label>
                <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-px w-px opacity-0" />
                <button type="submit" disabled={status === "sending"} className="cf-send group w-full">
                  {status === "sending" ? `${t.sending}…` : t.send}
                  <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                </button>
                {message && <p role="alert" className="text-center text-sm text-bone-dim">{message}</p>}
                <p className="text-center text-xs text-bone-dim">
                  {note.before}
                  <Link href={privacyPath(locale)} target="_blank" className="link-draw text-bone">{note.link}</Link>
                  {note.after}
                </p>
              </form>
            )}
            {step === 4 && status === "sent" && (
              <div role="status" className="pb-sent">
                <p className="pb-sent-title">{t.sentTitle}</p>
                <p className="mt-3 text-bone-dim">{t.sentBody}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href={`/api/wa?l=${locale}&t=${encodeURIComponent(summary.join(" · "))}`} target="_blank" rel="noopener nofollow" data-track="whatsapp" className="hero-cta">
                    {t.whatsapp} <span aria-hidden>↗</span>
                  </a>
                  <button type="button" onClick={download} className="pb-ghost">{t.download}</button>
                </div>
              </div>
            )}
          </div>

          <div className="pb-foot">
            <button type="button" onClick={random} className="pb-ghost">{t.random}</button>
            {filled > 0 && <button type="button" onClick={reset} className="pb-link">{t.reset}</button>}
          </div>
        </div>

        <figure className="pb-card" data-filled={filled} aria-label={t.cardLabel}>
          <canvas ref={art} className="pb-art" aria-hidden />
          <div className="pb-card-top">
            <span>{t.cardLabel}</span>
            <span className="pb-no">No. {number}</span>
          </div>
          <div className="pb-card-body">
            <p className="pb-card-kind">{kind ? t.kinds[kind].name : t.cardEmpty}</p>
            <ul className="pb-slots">
              {Array.from({ length: SLOTS }, (_, i) => (
                <li key={i} data-on={pieces[i] ? true : undefined}>{pieces[i] ?? t.slot}</li>
              ))}
            </ul>
            <dl className="pb-meta">
              <div><dt>{t.goalLabel}</dt><dd>{goal ?? "—"}</dd></div>
              <div><dt>{t.whenLabel}</dt><dd>{when ?? "—"}</dd></div>
            </dl>
          </div>
          {status === "sent" && <span className="pb-stamp" aria-hidden>Ataberk ✓</span>}
        </figure>
      </div>
    </section>
  );
}
