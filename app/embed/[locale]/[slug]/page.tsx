import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales } from "@/lib/i18n";
import { tools, getTool, toolPath } from "@/content/hub/tools";
import { ToolEmbed } from "@/components/hub/ToolPages";

export const dynamicParams = false;
export const generateStaticParams = () =>
  locales.flatMap((locale) => tools.filter((t) => t.embeddable).map((t) => ({ locale, slug: t.slug[locale] })));

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const tool = isLocale(locale) ? getTool(locale, slug) : undefined;
  if (!tool || !isLocale(locale)) return {};
  return { title: tool.title[locale], robots: { index: false, follow: true }, alternates: { canonical: toolPath(locale, tool) } };
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const tool = getTool(locale, slug);
  if (!tool?.embeddable) notFound();
  return <ToolEmbed locale={locale} tool={tool} />;
}
