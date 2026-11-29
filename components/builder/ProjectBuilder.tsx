"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { builder, KINDS, SLOTS, type Kind } from "@/content/builder";
import { privacy, privacyPath } from "@/content/privacy";
import { trackEvent } from "@/components/track/Tracker";
import { splitReach } from "@/components/sections/ContactForm";
import { quickSend } from "@/components/contact/quickSend";
import { exportCard, seedOf } from "./card-art";
import { HoloCard } from "./HoloCard";
import "@/components/sections/contact.css";
import "./builder.css";
import "./holo.css";

// The home page game, laid out like a product configurator: the holographic
// card held on the left, every question stacked on the right (later ones wait
// dimmed until the one above is answered). Four picks build the card; sending
// it is the last move, through /api/contact as intent "Proje kartı".
const now = () => Date.now();
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];
const shuffle = <T,>(list: T[]) => [...list].sort(() => Math.random() - 0.5);

type Status = "idle" | "sending" | "sent" | "error" | "fast" | "badReach";
type StepKey = "kind" | "pieces" | "goal" | "when" | "send";
const stepEl = (key: StepKey) => document.querySelector<HTMLElement>(`#proje-kur [data-step="${key}"]`);

export function ProjectBuilder({ locale }: { locale: Locale }) {
  const t = builder[locale];
  const [kind, setKind] = useState<Kind | null>(null);
  const [pieces, setPieces] = useState<string[]>([]);
  const [goal, setGoal] = useState<string | null>(null);
  const [when, setWhen] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const opened = useRef(0);

  const seed = useMemo(() => seedOf([kind, ...pieces, goal, when].filter(Boolean).join("|")), [kind, pieces, goal, when]);
  const number = String(seed % 10000).padStart(4, "0");
  const filled = (kind ? 1 : 0) + pieces.length + (goal ? 1 : 0) + (when ? 1 : 0);
  const ready = Boolean(kind && pieces.length === SLOTS && goal && when);

  const touch = () => {
    if (opened.current) return;
    opened.current = now();
    trackEvent("builder_start");
  };
  // After an answer, bring the next question up (phones mostly).
  const advance = (key: StepKey) =>
    window.setTimeout(() => stepEl(key)?.scrollIntoView({ behavior: "smooth", block: "start" }), 320);

  const chooseKind = (k: Kind) => {
    touch();
    if (k !== kind) setPieces([]);
    setKind(k);
    advance("pieces");
  };
  const togglePiece = (p: string) => {
    touch();
    const has = pieces.includes(p);
    const next = has ? pieces.filter((x) => x !== p) : pieces.length < SLOTS ? [...pieces, p] : pieces;
    setPieces(next);
    if (!has && next.length === SLOTS) advance("goal");
  };
  const chooseGoal = (g: string) => {
    touch();
    setGoal(g);
    advance("when");
  };
  const chooseWhen = (w: string) => {
    touch();
    setWhen(w);
    trackEvent("builder_done", { kind: kind ?? "" });
    advance("send");
  };
  const random = () => {
    touch();
    const k = pick(KINDS);
    setKind(k);
    setPieces(shuffle(t.pieces[k]).slice(0, SLOTS));
    setGoal(pick(t.goals));
    setWhen(pick(t.whens));
    trackEvent("builder_random");
  };
  const reset = () => {
    setKind(null);
    setPieces([]);
    setGoal(null);
    setWhen(null);
    setStatus("idle");
    stepEl("kind")?.scrollIntoView({ behavior: "smooth", block: "start" });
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

  const message = status === "badReach" ? t.badReach : status === "error" || status === "fast" ? t.error : null;
  const note = privacy[locale].formNote;
  const head = (k: StepKey, aside?: React.ReactNode) => (
    <div className="pb-q">
      <h3><strong>{t.steps[k][0]}</strong> {t.steps[k][1]}</h3>
      {aside}
    </div>
  );

  return (
    <section id="proje-kur" data-section="builder" className="pb">
      <header className="pb-head">
        <h2 className="pb-title">{t.title}</h2>
        <p className="pb-lead">{t.lead}</p>
      </header>

      <div className="pb-grid">
        <div className="pb-hold">
          <HoloCard
            seed={seed} fill={filled / (SLOTS + 3)} sealed={status === "sent"} label={t.cardLabel} number={number}
            kind={kind ? t.kinds[kind].name : null} empty={t.cardEmpty} slots={pieces} slot={t.slot}
            goalLabel={t.goalLabel} whenLabel={t.whenLabel} goal={goal} when={when}
          />
          <div className="pb-tools">
            <button type="button" onClick={random} className="pb-text">{t.random}</button>
            {filled > 0 && <button type="button" onClick={reset} className="pb-text">{t.reset}</button>}
          </div>
        </div>

        <div className="pb-steps">
          <fieldset data-step="kind" className="pb-step">
            {head("kind")}
            <div className="pb-tiles pb-2">
              {KINDS.map((k) => (
                <button key={k} type="button" aria-pressed={kind === k} onClick={() => chooseKind(k)} className="pb-tile">
                  <span className="pb-tile-name">{t.kinds[k].name}</span>
                  <span className="pb-tile-line">{t.kinds[k].line}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset data-step="pieces" className="pb-step" disabled={!kind}>
            {head("pieces", <span className="pb-count" aria-live="polite">{t.slotsLeft(SLOTS - pieces.length)}</span>)}
            <div className="pb-tiles pb-2">
              {(kind ? t.pieces[kind] : t.pieces.web).map((p) => {
                const on = pieces.includes(p);
                return (
                  <button key={p} type="button" aria-pressed={on} disabled={!on && pieces.length >= SLOTS} onClick={() => togglePiece(p)} className="pb-tile pb-sm">
                    <span className="pb-tile-name">{p}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset data-step="goal" className="pb-step" disabled={pieces.length < SLOTS}>
            {head("goal")}
            <div className="pb-tiles pb-2">
              {t.goals.map((g) => (
                <button key={g} type="button" aria-pressed={goal === g} onClick={() => chooseGoal(g)} className="pb-tile pb-sm">
                  <span className="pb-tile-name">{g}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset data-step="when" className="pb-step" disabled={!goal}>
            {head("when")}
            <div className="pb-tiles pb-3">
              {t.whens.map((w) => (
                <button key={w} type="button" aria-pressed={when === w} onClick={() => chooseWhen(w)} className="pb-tile pb-sm">
                  <span className="pb-tile-name">{w}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset data-step="send" className="pb-step" disabled={!ready}>
            {status === "sent" ? (
              <div role="status">
                <h3 className="pb-done">{t.sentTitle}</h3>
                <p className="mt-3 text-bone-dim">{t.sentBody}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href={`/api/wa?l=${locale}&t=${encodeURIComponent(summary.join(" · "))}`} target="_blank" rel="noopener nofollow" data-track="whatsapp" className="pb-buy">
                    {t.whatsapp}
                  </a>
                  <button type="button" onClick={download} className="pb-ghost">{t.download}</button>
                </div>
              </div>
            ) : (
              <>
                {head("send")}
                <form onSubmit={submit} className="grid gap-3" noValidate>
                  <label className="pb-field">
                    <span>{t.reach}</span>
                    <input name="reach" maxLength={200} autoComplete="on" placeholder={t.reachHint} />
                  </label>
                  <label className="pb-field">
                    <span>{t.name}</span>
                    <input name="name" maxLength={120} autoComplete="name" placeholder={t.nameHint} />
                  </label>
                  <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-px w-px opacity-0" />
                  <button type="submit" disabled={status === "sending"} className="pb-buy">
                    {status === "sending" ? `${t.sending}…` : t.send}
                  </button>
                  {message && <p role="alert" className="text-sm text-bone-dim">{message}</p>}
                  <p className="text-xs text-bone-dim">
                    {note.before}
                    <Link href={privacyPath(locale)} target="_blank" className="link-draw text-bone">{note.link}</Link>
                    {note.after}
                  </p>
                </form>
              </>
            )}
          </fieldset>
        </div>
      </div>
    </section>
  );
}
