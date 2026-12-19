"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { contactPath } from "@/content/contact";
import { track } from "@/lib/analytics";

// "Send this scope for a quote": copies the summary, says so, then opens the
// contact page so it can be pasted into the form. Shared by the two cost
// calculators. Nothing is sent anywhere by this button itself.

const text = {
  tr: { send: "Bu kapsamı teklif için gönder", copied: "Özet panoya kopyalandı. İletişim sayfası açılıyor; mesaj alanına yapıştır.", failed: "Kopyalanamadı. Özeti elle kopyalayıp iletişim sayfasına yapıştırabilirsin.", hint: "Tıkladığında özet panoya kopyalanır ve iletişim sayfası açılır; formdaki mesaj alanına yapıştırman yeterli." },
  en: { send: "Send this scope for a quote", copied: "The summary is on your clipboard. Opening the contact page; paste it into the message field.", failed: "Copying failed. You can copy the summary by hand and paste it on the contact page.", hint: "Clicking copies the summary to your clipboard and opens the contact page; paste it into the message field of the form." },
};

async function copy(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = value;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

export function QuoteButton({ summary, locale, toolKey }: { summary: string; locale: Locale; toolKey: string }) {
  const t = text[locale];
  const router = useRouter();
  const [status, setStatus] = useState<"" | "copied" | "failed">("");
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return (
    <>
      <button
        type="button"
        className="tk-btn tk-btn-primary"
        disabled={!summary.trim() || status === "copied"}
        onClick={async () => {
          const ok = await copy(summary);
          setStatus(ok ? "copied" : "failed");
          track("tool_complete", { tool: toolKey, action: "quote" });
          // Long enough to read the line before the page changes.
          timer.current = window.setTimeout(() => router.push(contactPath(locale)), ok ? 1600 : 2600);
        }}
      >
        {t.send}
      </button>
      <p className="tk-hint" role="status" style={{ flexBasis: "100%" }}>
        {status === "copied" ? t.copied : status === "failed" ? t.failed : t.hint}
      </p>
    </>
  );
}
