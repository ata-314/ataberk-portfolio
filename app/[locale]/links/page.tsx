import { notFound } from "next/navigation";
import { isLocale, locales } from "@/lib/i18n";
import { LinksPage, linksMetadata } from "@/components/hub/ResourcePages";

export const generateStaticParams = () => locales.map((locale) => ({ locale }));
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isLocale(locale) ? linksMetadata(locale) : {};
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <LinksPage locale={locale} />;
}
