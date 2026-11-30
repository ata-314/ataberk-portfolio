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
import "./game.css";
import "./holo.css";

// The project game: the holographic card beside one question at a time. Each
// answer slides the next question in; a short bar shows how far along. Four
// picks build the card, the fifth screen sends it through /api/contact as
// intent "Proje kartı". Used in the home section and in the popup (GameDialog).
const now = () => Date.now();
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];
const shuffle = <T,>(list: T[]) => [...list].sort(() => Math.random() - 0.5);

type Status = "idle" | "sending" | "sent" | "error" | "fast" | "badReach";
const KEYS = ["kind", "pieces", "goal", "when", "send"] as const;

export function BuilderGame({ locale, where }: { locale: Locale; where: "section" | "popup" }) {
  const t = builder[locale];
  const [step, setStep] = useState(0);
  const [kind, setKind] = useState<Kind | null>(null);
  const [pieces, setPieces] = useState<string[]>([]);
  const [goal, setGoal] = useState<string | null>(null);
  const [when, setWhen] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const opened = useRef(0);

  const seed = useMemo(() => seedOf([kind, ...pieces, goal, when].filter(Boolean).join("|")), [kind, pieces, goal, when]);
  const number = String(seed % 10000).padStart(4, "0");
  const filled = (kind ? 1 : 0) + pieces.length + (goal ? 1 : 0) + (when ? 1 : 0);
  const reached = [true, Boolean(kind), pieces.length === SLOTS, Boolean(goal), Boolean(when)];

  const touch = () => {
    if (opened.current) return;
    opened.current = now();
    trackEvent("builder_start", { where });
  };
  const next = (n: number) => window.setTimeout(() => setStep(n), 260);
  // One event per answered question, so /stats/oyun can show where people stop.
  const answered = (step: (typeof KEYS)[number], value: string) => trackEvent("builder_step", { step, value, where });

  const chooseKind = (k: Kind) => {
    touch();
    if (k !== kind) setPieces([]);
    setKind(k);
    answered("kind", k);
    next(1);
  };
  const togglePiece = (p: string) => {
    touch();
    const has = pieces.includes(p);
    const list = has ? pieces.filter((x) => x !== p) : pieces.length < SLOTS ? [...pieces, p] : pieces;
    setPieces(list);
    if (!has && list.length === SLOTS) {
      answered("pieces", list.join(" | "));
      next(2);
    }
  };
  const chooseGoal = (g: string) => {
    touch();
    setGoal(g);
    answered("goal", g);
    next(3);
  };
  const chooseWhen = (w: string) => {
    touch();
    setWhen(w);
    answered("when", w);
    trackEvent("builder_done", { kind: kind ?? "", pieces: pieces.join(" | "), goal: goal ?? "", when: w, where });
    next(4);
  };
  const random = () => {
    touch();
    const k = pick(KINDS);
    setKind(k);
    setPieces(shuffle(t.pieces[k]).slice(0, SLOTS));
    setGoal(pick(t.goals));
    setWhen(pick(t.whens));
    setStep(4);
    trackEvent("builder_random", { where });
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
    if (!back) {
      trackEvent("builder_error", { reason: "badReach", where });
      return setStatus("badReach");
    }
    setStatus("sending");
    const out = await quickSend(
      { ...back, name: String(data.name ?? ""), intent: t.intent, message: summary.join("\n"), website: data.website, locale },
      opened.current,
    );
    setStatus(out);
    if (out === "sent") trackEvent("builder_sent", { kind: kind ?? "", where });
    else trackEvent("builder_error", { reason: out, where });
  }

  const download = () => {
    const a = document.createElement("a");
    a.href = exportCard({ seed, number, label: t.cardLabel, kind: kind ? t.kinds[kind].name : "", pieces, goal, when, goalLabel: t.goalLabel, whenLabel: t.whenLabel });
    a.download = `proje-karti-${number}.png`;
    a.click();
    trackEvent("builder_download", { where });
  };

  const message = status === "badReach" ? t.badReach : status === "error" || status === "fast" ? t.error : null;
  const note = privacy[locale].formNote;
  const q = (k: (typeof KEYS)[number]) => (
    <h3 className="bg-q"><strong>{t.steps[k][0]}</strong> {t.steps[k][1]}</h3>
  );

  return (
    <div className={`bg bg-${where}`}>
      <div className="bg-card">
        <HoloCard
          seed={seed} fill={filled / (SLOTS + 3)} number={number} sealed={status === "sent"}
          label={t.cardLabel} title={kind ? t.kinds[kind].name : null} placeholder={t.cardEmpty} lines={pieces}
          meta={[{ label: t.goalLabel, value: goal }, { label: t.whenLabel, value: when }]}
        />
      </div>

      <div className="bg-panel">
        <div className="bg-bar">
          <button type="button" onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0 || status === "sent"} className="bg-back" aria-label={t.back}>‹</button>
          <ol className="bg-progress" aria-label={`${step + 1}/${KEYS.length}`}>
            {KEYS.map((k, i) => (
              <li key={k}>
                <button type="button" disabled={!reached[i] || status === "sent"} onClick={() => setStep(i)} data-on={i <= step || undefined} aria-label={t.steps[k][0]} />
              </li>
            ))}
          </ol>
          {status !== "sent" && <button type="button" onClick={random} className="bg-random">{t.random}</button>}
        </div>

        <div className="bg-view">
          <div className="bg-track" style={{ transform: `translateX(${-step * 100}%)` }}>
            <section className="bg-slide" inert={step !== 0}>
              {q("kind")}
              <div className="bg-grid bg-2">
                {KINDS.map((k) => (
                  <button key={k} type="button" aria-pressed={kind === k} onClick={() => chooseKind(k)} className="bg-tile">
                    <span className="bg-name">{t.kinds[k].name}</span>
                    <span className="bg-line">{t.kinds[k].line}</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="bg-slide" inert={step !== 1}>
              <div className="flex items-baseline justify-between gap-4">
                {q("pieces")}
                <span className="bg-count">{pieces.length}/{SLOTS}</span>
              </div>
              <div className="bg-chips">
                {(kind ? t.pieces[kind] : t.pieces.web).map((p) => {
                  const on = pieces.includes(p);
                  return (
                    <button key={p} type="button" aria-pressed={on} disabled={!on && pieces.length >= SLOTS} onClick={() => togglePiece(p)} className="bg-chip">
                      {p}
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="bg-slide" inert={step !== 2}>
              {q("goal")}
              <div className="bg-grid bg-2">
                {t.goals.map((g) => (
                  <button key={g} type="button" aria-pressed={goal === g} onClick={() => chooseGoal(g)} className="bg-tile bg-short">
                    <span className="bg-name">{g}</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="bg-slide" inert={step !== 3}>
              {q("when")}
              <div className="bg-grid bg-3">
                {t.whens.map((w) => (
                  <button key={w} type="button" aria-pressed={when === w} onClick={() => chooseWhen(w)} className="bg-tile bg-short">
                    <span className="bg-name">{w}</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="bg-slide" inert={step !== 4}>
              {status === "sent" ? (
                <div role="status">
                  <h3 className="bg-done">{t.sentTitle}</h3>
                  <p className="mt-2 text-bone-dim">{t.sentBody}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href={`/api/wa?l=${locale}&t=${encodeURIComponent(summary.join(" · "))}`} target="_blank" rel="noopener nofollow" data-track="whatsapp" className="bg-buy">
                      {t.whatsapp}
                    </a>
                    <button type="button" onClick={download} className="bg-ghost">{t.download}</button>
                  </div>
                </div>
              ) : (
                <>
                  {q("send")}
                  <form onSubmit={submit} className="grid gap-2.5" noValidate>
                    <label className="bg-field">
                      <span>{t.reach}</span>
                      <input name="reach" onFocus={() => trackEvent("builder_field", { field: "reach", where })} maxLength={200} autoComplete="on" placeholder={t.reachHint} />
                    </label>
                    <label className="bg-field">
                      <span>{t.name}</span>
                      <input name="name" onFocus={() => trackEvent("builder_field", { field: "name", where })} maxLength={120} autoComplete="name" placeholder={t.nameHint} />
                    </label>
                    <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-px w-px opacity-0" />
                    <button type="submit" disabled={status === "sending"} className="bg-buy">
                      {status === "sending" ? `${t.sending}…` : t.send}
                    </button>
                    {message && <p role="alert" className="text-sm text-bone-dim">{message}</p>}
                    <p className="text-xs text-bone-dim">
                      {note.before}
                      <Link href={privacyPath(locale)} target="_blank" className="text-bone underline underline-offset-4">{note.link}</Link>
                      {note.after}
                    </p>
                  </form>
                </>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
