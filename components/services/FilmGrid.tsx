"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { filmClock, type Film } from "@/content/films";
import { trackEvent } from "@/components/track/Tracker";

// The brand films as a grid of posters (lazy images, nothing heavy on load);
// a click swaps the poster for the film itself, with controls and sound.
export function FilmGrid({ locale, items }: { locale: Locale; items: Film[] }) {
  const [playing, setPlaying] = useState<string | null>(null);
  const watch = locale === "tr" ? "Filmi izle" : "Watch the film";
  return (
    <ul className="sub-films">
      {items.map((f, i) => (
        <li key={f.slug} data-rise style={{ ["--rd" as string]: `${(i % 4) * 0.06}s` }}>
          <div className="sub-film-frame">
            {playing === f.slug ? (
              <video src={f.src} poster={f.poster} controls autoPlay playsInline preload="none" aria-label={f.title} />
            ) : (
              <button
                type="button"
                onClick={() => {
                  setPlaying(f.slug);
                  trackEvent("film_play", { film: f.slug, where: "service" });
                }}
                aria-label={`${watch}: ${f.title}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.poster} alt="" width={540} height={960} loading="lazy" decoding="async" />
                <span className="sub-film-play" aria-hidden>▶</span>
              </button>
            )}
          </div>
          <p className="sub-film-meta">
            <span className="text-bone">{f.title}</span>
            <span className="text-bone-dim">{filmClock(f.seconds)}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}
