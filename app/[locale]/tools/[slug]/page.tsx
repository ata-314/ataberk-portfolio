import { notFound } from "next/navigation";
import { ToolPage, toolMetadata } from "@/components/hub/ToolPages";
import { owns } from "@/components/services/routes";
import { tools, getTool } from "@/content/hub/tools";

export const generateStaticParams = () => tools.map((t) => ({ locale: "en", slug: t.slug.en }));
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const item = owns(locale, "en") ? getTool("en", slug) : undefined;
  return item ? toolMetadata(locale as "en", item) : {};
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!owns(locale, "en")) notFound();
  const item = getTool("en", slug);
  if (!item) notFound();
  return <ToolPage locale={locale} tool={item} />;
}
