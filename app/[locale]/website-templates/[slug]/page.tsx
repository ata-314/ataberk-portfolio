import { notFound } from "next/navigation";
import { TemplatePage, templateMetadata } from "@/components/hub/TemplatePages";
import { owns } from "@/components/services/routes";
import { templates, getTemplate } from "@/content/hub/templates";

export const generateStaticParams = () => templates.map((t) => ({ locale: "en", slug: t.slug.en }));
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const item = owns(locale, "en") ? getTemplate("en", slug) : undefined;
  return item ? templateMetadata(locale as "en", item) : {};
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!owns(locale, "en")) notFound();
  const item = getTemplate("en", slug);
  if (!item) notFound();
  return <TemplatePage locale={locale} template={item} />;
}
