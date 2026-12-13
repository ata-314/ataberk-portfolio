"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Locale } from "@/lib/i18n";

export type MediaStory = {
  href: string;
  title: string;
  description: string;
  topic: string;
  topicKey: string;
  minutes: string;
  image: string;
};

// The article index as an editorial list: one row per article, filtered by
// topic (also from a #konu-<key> / #topic-<key> link elsewhere on the page).
// On a mouse, the hovered row's cover follows the pointer; on touch every row
// carries its own small cover instead.
export function MediaArchive({ locale, stories, id }: { locale: Locale; stories: MediaStory[]; id: string }) {
  const tr = locale === "tr";
  const prefix = tr ? "konu-" : "topic-";
  const [selected, setSelected] = useState("");
  const [hovered, setHovered] = useState(-1);
  const preview = useRef<HTMLDivElement>(null);
  const topics = [...new Map(stories.map((s) => [s.topicKey, s.topic])).entries()];
  const visible = selected ? stories.filter((s) => s.topicKey === selected) : stories;

  useEffect(() => {
    const read = () => {
      const hash = decodeURIComponent(location.hash.slice(1));
      if (!hash.startsWith(prefix)) return;
      setSelected(hash.slice(prefix.length));
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    read();
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
  }, [id, prefix]);

  // Pointer-follow with easing, one rAF loop only while a row is hovered.
  useEffect(() => {
    const el = preview.current;
    if (!el || hovered < 0 || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, first = true;
    const move = (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY;
      if (first || reduce) { x = tx; y = ty; first = false; }
    };
    const tick = () => {
      x += (tx - x) * 0.16; y += (ty - y) * 0.16;
      el.style.transform = `translate3d(${x + 28}px, ${y - el.offsetHeight / 2}px, 0) rotate(${Math.max(-6, Math.min(6, (tx - x) * 0.04))}deg)`;
      raf = requestAnimationFrame(tick);
    };
    addEventListener("pointermove", move);
    raf = requestAnimationFrame(tick);
    return () => { removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, [hovered]);

  return (
    <section id={id} className="mx-section mx-archive" aria-labelledby="mx-archive-title">
      <div className="mx-head">
        <h2 id="mx-archive-title">{tr ? "Yazılar" : "Articles"}</h2>
        <p>{tr ? "Projeye başlamadan önce sorulan sorulara uzun ve net cevaplar." : "Long, plain answers to the questions asked before a project starts."}</p>
      </div>
      <div className="mx-filters" role="group" aria-label={tr ? "Konuya göre süz" : "Filter by topic"}>
        {[["", tr ? "Tümü" : "All"], ...topics].map(([key, label]) => (
          <button type="button" key={key} aria-pressed={selected === key} onClick={() => setSelected(key)}>
            {label}
            <span>{key ? stories.filter((s) => s.topicKey === key).length : stories.length}</span>
          </button>
        ))}
      </div>
      <span role="status" className="sr-only">{visible.length} {tr ? "yazı" : "articles"}</span>
      <ul className="mx-rows" onPointerLeave={() => setHovered(-1)}>
        {visible.map((story) => {
          const index = stories.indexOf(story);
          return (
            <li key={story.href}>
              <Link href={story.href} onPointerEnter={() => setHovered(index)} onFocus={() => setHovered(-1)}>
                <span className="mx-row-thumb"><Image src={story.image} alt="" fill sizes="6rem" /></span>
                <span className="mx-row-meta"><span>{story.topic}</span><span>{story.minutes}</span></span>
                <span className="mx-row-text">
                  <span className="mx-row-title">{story.title}</span>
                  <span className="mx-row-desc">{story.description}</span>
                </span>
                <span className="mx-row-arrow" aria-hidden="true">↗</span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="mx-preview" ref={preview} data-on={hovered >= 0 || undefined} aria-hidden="true">
        {stories.map((story, i) => (
          <Image key={story.href} src={story.image} alt="" fill sizes="22rem" data-on={i === hovered || undefined} />
        ))}
      </div>
    </section>
  );
}
