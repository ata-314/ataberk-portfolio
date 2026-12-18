"use client";

import { trackEvent } from "@/components/track/Tracker";

// One call for every product event. It goes to the site's own statistics
// (components/track/Tracker.tsx → /api/t) and, when Google Analytics was
// loaded with the visitor's consent (components/track/Analytics.tsx), to GA4
// under the same name. Nothing personal is ever sent: values that look like an
// address or a number, and long free text (a visitor's own prompt), are dropped.
//
// Event names and their parameters are listed in docs/ANALYTICS-SETUP.md.

export type EventParams = Record<string, string | number | boolean | undefined>;

const PERSONAL = /@|\d{7,}/;
const once = new Set<string>();

function clean(params: EventParams) {
  const out: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined) continue;
    if (typeof value === "string" && (value.length > 80 || PERSONAL.test(value))) continue;
    out[key] = value;
  }
  return out;
}

// `dedupe`: a key under which the event is sent at most once per page load
// (a tool's "start", an article's "read"), so a re-render or a second click
// never counts twice.
export function track(name: string, params: EventParams = {}, dedupe?: string) {
  if (typeof window === "undefined") return;
  if (dedupe) {
    const key = `${name}:${dedupe}`;
    if (once.has(key)) return;
    once.add(key);
  }
  const data = clean(params);
  trackEvent(name, data);
  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag === "function") gtag("event", name, data);
}
