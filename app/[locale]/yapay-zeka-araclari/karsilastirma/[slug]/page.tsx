import { notFound } from "next/navigation";
import { ComparisonPage, comparisonMetadata } from "@/components/hub/AiToolPages";
import { owns } from "@/components/services/routes";
import { comparisons, getComparison } from "@/content/hub/ai-tools";

export const generateStaticParams = () => comparisons.map((c) => ({ locale: "tr", slug: c.slug.tr }));
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const item = owns(locale, "tr") ? getComparison("tr", slug) : undefined;
  return item ? comparisonMetadata(locale as "tr", item) : {};
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!owns(locale, "tr")) notFound();
  const item = getComparison("tr", slug);
  if (!item) notFound();
  return <ComparisonPage locale={locale} comparison={item} />;
}
