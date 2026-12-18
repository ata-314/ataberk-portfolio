import { notFound } from "next/navigation";
import { ToolPage, toolMetadata } from "@/components/hub/ToolPages";
import { owns } from "@/components/services/routes";
import { tools, getTool } from "@/content/hub/tools";

export const generateStaticParams = () => tools.map((t) => ({ locale: "tr", slug: t.slug.tr }));
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const item = owns(locale, "tr") ? getTool("tr", slug) : undefined;
  return item ? toolMetadata(locale as "tr", item) : {};
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!owns(locale, "tr")) notFound();
  const item = getTool("tr", slug);
  if (!item) notFound();
  return <ToolPage locale={locale} tool={item} />;
}
