import { notFound } from "next/navigation";
import { ResourcePage, resourceMetadata } from "@/components/hub/ResourcePages";
import { owns } from "@/components/services/routes";
import { resources, getResource } from "@/content/hub/resources";

export const generateStaticParams = () => resources.map((r) => ({ locale: "tr", slug: r.slug.tr }));
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const item = owns(locale, "tr") ? getResource("tr", slug) : undefined;
  return item ? resourceMetadata(locale as "tr", item) : {};
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!owns(locale, "tr")) notFound();
  const item = getResource("tr", slug);
  if (!item) notFound();
  return <ResourcePage locale={locale} resource={item} />;
}
