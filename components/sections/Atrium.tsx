import type { Locale } from "@/lib/i18n";

// The end of the home page: an open screen over the page's own grain field.
// As it arrives the stage gathers every grain into a turning brain, its
// neuron network firing inside, that throws off sparks and ripples to the
// cursor (RawStage, globe; the grains are drawn by the sculpture layer).

export function Atrium({ locale }: { locale: Locale }) {
  const tr = locale === "tr";
  return (
    <section
      aria-label={tr ? "Tüm tanecikler nöron ağlarıyla dönen bir beyne toplanıyor" : "Every grain gathers into a turning brain with its neuron network"}
      className="atrium relative z-20 h-[100svh] min-h-[560px] w-full"
    >
      {/* The page's grain field melts into the footer's ink. */}
      <div aria-hidden className="atrium-foot pointer-events-none absolute inset-x-0 bottom-0 h-[22%]" />
    </section>
  );
}
