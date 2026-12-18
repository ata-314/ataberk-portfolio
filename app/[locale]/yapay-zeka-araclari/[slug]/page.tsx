import { notFound } from "next/navigation";
import { AiToolPage, aiToolMetadata } from "@/components/hub/AiToolPages";
import { owns } from "@/components/services/routes";
import { aiTools, getAiTool } from "@/content/hub/ai-tools";

export const generateStaticParams = () => aiTools.map((t) => ({ locale: "tr", slug: t.slug }));
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const item = owns(locale, "tr") ? getAiTool(slug) : undefined;
  return item ? aiToolMetadata(locale as "tr", item) : {};
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!owns(locale, "tr")) notFound();
  const item = getAiTool(slug);
  if (!item) notFound();
  return <AiToolPage locale={locale} tool={item} />;
}
