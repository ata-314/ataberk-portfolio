import { notFound } from "next/navigation";
import { PromptPage, promptMetadata } from "@/components/hub/PromptPages";
import { owns } from "@/components/services/routes";
import { prompts, getPrompt } from "@/content/hub/prompts";

export const generateStaticParams = () => prompts.map((p) => ({ locale: "tr", slug: p.slug.tr }));
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const item = owns(locale, "tr") ? getPrompt("tr", slug) : undefined;
  return item ? promptMetadata(locale as "tr", item) : {};
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!owns(locale, "tr")) notFound();
  const item = getPrompt("tr", slug);
  if (!item) notFound();
  return <PromptPage locale={locale} prompt={item} />;
}
