"use client";

import type { Locale } from "@/lib/i18n";
import VideoPromptTool from "../video-prompt";

export default function SeedancePrompt({ locale }: { locale: Locale }) {
  return <VideoPromptTool locale={locale} seedance />;
}
