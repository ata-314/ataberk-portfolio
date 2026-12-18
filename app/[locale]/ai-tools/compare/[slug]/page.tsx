import { notFound } from "next/navigation";
import { ComparisonPage, comparisonMetadata } from "@/components/hub/AiToolPages";
import { owns } from "@/components/services/routes";
import { comparisons, getComparison } from "@/content/hub/ai-tools";

export const generateStaticParams = () => comparisons.map((c) => ({ locale: "en", slug: c.slug.en }));
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const item = owns(locale, "en") ? getComparison("en", slug) : undefined;
  return item ? comparisonMetadata(locale as "en", item) : {};
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!owns(locale, "en")) notFound();
  const item = getComparison("en", slug);
  if (!item) notFound();
  return <ComparisonPage locale={locale} comparison={item} />;
}
