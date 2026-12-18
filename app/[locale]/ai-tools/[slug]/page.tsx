import { notFound } from "next/navigation";
import { AiToolPage, aiToolMetadata } from "@/components/hub/AiToolPages";
import { owns } from "@/components/services/routes";
import { aiTools, getAiTool } from "@/content/hub/ai-tools";

export const generateStaticParams = () => aiTools.map((t) => ({ locale: "en", slug: t.slug }));
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const item = owns(locale, "en") ? getAiTool(slug) : undefined;
  return item ? aiToolMetadata(locale as "en", item) : {};
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!owns(locale, "en")) notFound();
  const item = getAiTool(slug);
  if (!item) notFound();
  return <AiToolPage locale={locale} tool={item} />;
}
