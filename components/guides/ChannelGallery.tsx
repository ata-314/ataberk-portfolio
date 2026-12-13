"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import type { ChannelVideo } from "@/lib/channel-videos";

// The YouTube half of the media page: long videos on a stage with the rest
// of them as a playlist beside it, Shorts as a sideways rail of phone-shaped
// cards. Nothing loads from YouTube until a video is played (privacy-enhanced
// embed); before that only the thumbnails are fetched.

const CHANNEL = "https://www.youtube.com/@AtaberkSoylu";
// Trailing hashtags read as noise in a headline; one inside the sentence
// ("#reklam değil…") keeps its word. The full title stays on the player.
const clean = (title: string) =>
  title.replace(/(?:\s*#[^\s#]+)+\s*$/u, "").replace(/#([^\s#]+)/gu, "$1").replace(/\s+/g, " ").trim().replace(/^\p{Ll}/u, (c) => c.toLocaleUpperCase("tr")) || title;
const embed = (id: string) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;

function Player({ id, title }: { id: string; title: string }) {
  return (
    <iframe className="mx-frame" title={title} src={embed(id)}
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin" />
  );
}

export function VideoStage({ videos, locale }: { videos: ChannelVideo[]; locale: Locale }) {
  const tr = locale === "tr";
  const [current, setCurrent] = useState(videos[0]);
  const [playing, setPlaying] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  if (!current) return null;
  const pick = (video: ChannelVideo) => {
    setCurrent(video);
    setPlaying(true);
    if (stage.current && stage.current.getBoundingClientRect().top < 0) stage.current.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <section className="mx-section" id={tr ? "videolar" : "videos"} aria-labelledby="mx-videos-title">
      <div className="mx-head">
        <h2 id="mx-videos-title">{tr ? "Videolar" : "Videos"}</h2>
        <p>{tr ? "Yapay zekâ, tasarım ve teknoloji üzerine anlattıklarım." : "Talks on artificial intelligence, design and technology."}</p>
        <a href={CHANNEL} className="mx-link">{tr ? "YouTube kanalı" : "YouTube channel"} <span aria-hidden="true">↗</span></a>
      </div>
      <div className="mx-theatre">
        <div className="mx-stage" ref={stage}>
          <div className="mx-screen">
            {playing ? <Player key={current.id} id={current.id} title={current.title} /> : (
              <button type="button" className="mx-poster" onClick={() => setPlaying(true)} aria-label={`${tr ? "Oynat" : "Play"}: ${clean(current.title)}`}>
                <Image unoptimized src={`https://i.ytimg.com/vi/${current.id}/hq720.jpg`} alt="" fill sizes="(max-width: 900px) 100vw, 60vw" />
                <span className="mx-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" /></svg></span>
              </button>
            )}
          </div>
          <div className="mx-stage-copy">
            <h3>{clean(current.title)}</h3>
            <p className="mx-meta">{current.duration}<span>·</span><a href={`https://www.youtube.com/watch?v=${current.id}`}>{tr ? "YouTube’da aç" : "Open on YouTube"} ↗</a></p>
          </div>
        </div>
        <ol className="mx-playlist" aria-label={tr ? "Tüm videolar" : "All videos"}>
          {videos.map((video) => (
            <li key={video.id}>
              <button type="button" aria-current={video.id === current.id ? "true" : undefined} onClick={() => pick(video)}>
                <span className="mx-pl-thumb">
                  <Image unoptimized src={`https://i.ytimg.com/vi/${video.id}/mqdefault.jpg`} alt="" fill sizes="9rem" loading="lazy" />
                  <span className="mx-badge">{video.duration}</span>
                </span>
                <span className="mx-pl-title">{clean(video.title)}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ShortsRail({ videos, locale }: { videos: ChannelVideo[]; locale: Locale }) {
  const tr = locale === "tr";
  const [playing, setPlaying] = useState("");
  const rail = useRef<HTMLUListElement>(null);
  const step = (dir: 1 | -1) => {
    const el = rail.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  if (!videos.length) return null;
  return (
    <section className="mx-section mx-shorts" id="shorts" aria-labelledby="mx-shorts-title">
      <div className="mx-head">
        <h2 id="mx-shorts-title">Shorts</h2>
        <p>{tr ? `${videos.length} kısa video: AI denemeleri, tasarım ipuçları, bir de mizah.` : `${videos.length} short videos: AI experiments, design tips and some humour.`}</p>
        <div className="mx-arrows">
          <button type="button" onClick={() => step(-1)} aria-label={tr ? "Önceki" : "Previous"}>←</button>
          <button type="button" onClick={() => step(1)} aria-label={tr ? "Sonraki" : "Next"}>→</button>
        </div>
      </div>
      <ul className="mx-rail" ref={rail}>
        {videos.map((video) => (
          <li key={video.id}>
            <div className="mx-short">
              {playing === video.id ? <Player id={video.id} title={video.title} /> : (
                <button type="button" onClick={() => setPlaying(video.id)} aria-label={`${tr ? "Oynat" : "Play"}: ${clean(video.title)}`}>
                  <Image unoptimized src={`https://i.ytimg.com/vi/${video.id}/oardefault.jpg`} alt="" fill sizes="15rem" loading="lazy" />
                  <span className="mx-badge">{video.duration}</span>
                  <span className="mx-play mx-play-sm" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" /></svg></span>
                </button>
              )}
            </div>
            <p>{clean(video.title)}</p>
          </li>
        ))}
        <li className="mx-rail-end">
          <a href={`${CHANNEL}/shorts`}>{tr ? "Tümü YouTube’da" : "All on YouTube"} <span aria-hidden="true">↗</span></a>
        </li>
      </ul>
    </section>
  );
}
