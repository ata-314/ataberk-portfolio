"use client";

import type { Locale } from "@/lib/i18n";

// PENDING: replaced by the real tool.
export default function Tool({ locale }: { locale: Locale }) {
  return <div data-pending={locale} />;
}
