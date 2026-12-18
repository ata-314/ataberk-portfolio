import { notFound } from "next/navigation";
import { ResourcePage, resourceMetadata } from "@/components/hub/ResourcePages";
import { owns } from "@/components/services/routes";
import { resources, getResource } from "@/content/hub/resources";

export const generateStaticParams = () => resources.map((r) => ({ locale: "en", slug: r.slug.en }));
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const item = owns(locale, "en") ? getResource("en", slug) : undefined;
  return item ? resourceMetadata(locale as "en", item) : {};
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!owns(locale, "en")) notFound();
  const item = getResource("en", slug);
  if (!item) notFound();
  return <ResourcePage locale={locale} resource={item} />;
}
