"use client";

import { useEffect, useRef } from "react";
import { track, type EventParams } from "@/lib/analytics";

// Reports once that the reader reached this point (the end of an article).
export function ReadBeacon({ event, params }: { event: string; params: EventParams }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const started = Date.now();
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      track(event, { ...params, seconds: Math.round((Date.now() - started) / 1000) }, JSON.stringify(params));
      observer.disconnect();
    });
    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <span ref={ref} aria-hidden />;
}
