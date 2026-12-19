import { notFound } from "next/navigation";
import { films } from "@/content/films";
import { FilmPage, filmMetadata, getFilm } from "@/components/hub/FilmPages";
import { owns } from "@/components/services/routes";

export const dynamicParams = false;
export const generateStaticParams = () => films("en").map((f) => ({ locale: "en", slug: f.slug }));

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const film = owns(locale, "en") ? getFilm(locale, slug) : undefined;
  return film && owns(locale, "en") ? filmMetadata(locale, film) : {};
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!owns(locale, "en")) notFound();
  const film = getFilm(locale, slug);
  if (!film) notFound();
  return <FilmPage locale={locale} film={film} />;
}
