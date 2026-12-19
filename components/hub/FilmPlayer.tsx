"use client";

import { useState } from "react";
import { track } from "@/lib/analytics";

// One film on its watch page: the poster first (nothing heavy on load), the
// film itself with controls and sound after a click.
export function FilmPlayer({ slug, src, poster, title, label, alt }: { slug: string; src: string; poster: string; title: string; label: string; alt: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="fx-frame">
      {playing ? (
        <video
          src={src}
          poster={poster}
          controls
          autoPlay
          playsInline
          aria-label={title}
          onEnded={() => track("video_complete", { film: slug })}
        />
      ) : (
        <button
          type="button"
          onClick={() => {
            setPlaying(true);
            track("video_play", { film: slug, where: "film-page" });
          }}
          aria-label={`${label}: ${title}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={poster} alt={alt} width={720} height={1280} fetchPriority="high" decoding="async" />
          <span className="sub-film-play" aria-hidden>▶</span>
        </button>
      )}
    </div>
  );
}
