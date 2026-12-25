import { notFound } from "next/navigation";
import { preload } from "react-dom";
import { isLocale } from "@/lib/i18n";
import { site } from "@/content/site";
import { contactPage, contactPath } from "@/content/contact";
import { heroTest } from "@/content/ab";
import StageLoader from "@/components/gl/StageLoader";
import { Hero } from "@/components/hero/Hero";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Reveal } from "@/components/motion/Reveal";
import { Manifesto } from "@/components/sections/Manifesto";
import { WorkSection } from "@/components/sections/WorkSection";
import { Services } from "@/components/sections/Services";
import { ClientStrip } from "@/components/sections/ClientStrip";
import { Strip } from "@/components/sections/Strip";
import { Voyage } from "@/components/sections/Voyage";
import { AISystems } from "@/components/sections/AISystems";
import { FlightGap } from "@/components/sections/FlightGap";
import { InlineCta } from "@/components/sections/InlineCta";
import { AuditOffer } from "@/components/contact/AuditOffer";
import { TemplateWall } from "@/components/sections/TemplateWall";
import { templates, templatePath } from "@/content/hub/templates";
import { ProjectBuilder } from "@/components/builder/ProjectBuilder";
import {
  AboutPreview,
  ContactFinale,
  Discover,
  Footer,
} from "@/components/sections/HomeSections";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = site[locale];
  // Nine screens fill the wall; the brightest one stands in the middle.
  const wall = [...templates].sort((a, b) => Number(b.key === "soda") - Number(a.key === "soda")).slice(0, 9);
  // The stage waits for the bird bake before its first frame; start the
  // download with the page instead of after the stage's script has run.
  preload("/models/bird-bake.bin", { as: "fetch", crossOrigin: "anonymous", fetchPriority: "low" });

  return (
    <SmoothScroll>
      <main id="content">
        <StageLoader />
        <Reveal />
        <Hero
          t={{
            name: t.name,
            heading:
              locale === "tr"
                ? "Ataberk Soylu: yapay zeka uzmanı, web ve grafik tasarımcı"
                : "Ataberk Soylu: AI specialist, web and graphic designer",
            title: t.roles,
            tagline: t.tagline,
            ctaContact: contactPage[locale].cta,
            // A/B test B copy (content/ab.ts); A is the two lines above.
            taglineB: heroTest.variants[locale].b.tagline,
            ctaContactB: heroTest.variants[locale].b.cta,
            contactHref: contactPath(locale),
            ctaWork: locale === "tr" ? "Seçili işler" : "Selected work",
            ctaAbout: t.nav.about,
            locale,
          }}
        />
        <Strip locale={locale} />
        <Voyage locale={locale} />
        <Services locale={locale} />
        <ProjectBuilder locale={locale} />
        <ClientStrip locale={locale} />
        <FlightGap />
        <AboutPreview locale={locale} t={t.aboutPreview} about={t.about} />
        <FlightGap />
        <WorkSection locale={locale} />
        <InlineCta locale={locale} after="work" />
        <AuditOffer locale={locale} />
        <FlightGap />
        <TemplateWall
          locale={locale}
          total={templates.length}
          hub={templatePath(locale)}
          tiles={wall.map((x) => ({ key: x.key, name: x.name[locale], href: templatePath(locale, x) }))}
        />
        <FlightGap size="lg" />
        <Manifesto line={t.manifesto.line} sub={t.manifesto.sub} />
        <FlightGap size="lg" />
        <AISystems locale={locale} t={t.aiSystems} />
        <Discover locale={locale} />
        <FlightGap size="lg" />
        <ContactFinale locale={locale} t={t.contact} />
        <Footer t={t.footer} name={t.name} locale={locale} />
      </main>
    </SmoothScroll>
  );
}
