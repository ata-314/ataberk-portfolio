import type { Locale } from "@/lib/i18n";
import { builder } from "@/content/builder";
import { BuilderGame } from "./BuilderGame";
import "./builder.css";

// The home section of the project game: a centred headline over the game
// (BuilderGame). The same game opens as a popup from the first screen.
export function ProjectBuilder({ locale }: { locale: Locale }) {
  const t = builder[locale];
  return (
    <section id="proje-kur" data-section="builder" className="pb">
      <header className="pb-head">
        <h2 className="pb-title">{t.title}</h2>
        <p className="pb-lead">{t.lead}</p>
      </header>
      <div className="pb-body">
        <BuilderGame locale={locale} where="section" />
      </div>
    </section>
  );
}
