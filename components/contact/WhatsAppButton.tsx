import type { Locale } from "@/lib/i18n";

// "Write on WhatsApp": a link to /api/wa, which redirects to wa.me on the server so the
// number never reaches the page source or the repo. Counted as the `whatsapp` funnel
// step by Tracker.tsx; `topic` pre-writes what the visitor came about.
const label = { tr: "WhatsApp'tan yaz", en: "Message on WhatsApp" };

export function WhatsAppButton({
  locale,
  topic,
  variant = "solid",
  className = "",
}: {
  locale: Locale;
  topic?: string;
  variant?: "solid" | "link";
  className?: string;
}) {
  const href = `/api/wa?l=${locale}${topic ? `&t=${encodeURIComponent(topic)}` : ""}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener nofollow"
      data-track="whatsapp"
      className={`${variant === "solid" ? "wa-btn" : "wa-link link-draw text-bone"} group ${className}`}
    >
      <svg aria-hidden viewBox="0 0 24 24" className="h-[1.1em] w-[1.1em] shrink-0" fill="currentColor">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.8 11.8 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.4-.3Z" />
      </svg>
      <span>{label[locale]}</span>
      {variant === "solid" && (
        <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
      )}
    </a>
  );
}
