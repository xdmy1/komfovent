import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ShareSheet from "@/components/ShareSheet";
import { getModel, models, sheetImg, sheetPdf } from "@/lib/catalog";
import { isLocale, locales } from "@/lib/i18n";

/* The page people land on from a shared link: the official data sheet, readable at once on a phone. */
export const instant = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => models.map((m) => ({ lang, slug: m.slug })));
}

const L = {
  ro: { h: "Fișa tehnică", dl: "Descarcă PDF", page: "Vezi produsul", offer: "Cere o ofertă", flow: "debit maxim", eff: "recuperare", u: "m³/h" },
  ru: { h: "Техническое описание", dl: "Скачать PDF", page: "Смотреть модель", offer: "Получить предложение", flow: "макс. расход", eff: "рекуперация", u: "м³/ч" },
} as const;

export async function generateMetadata({ params }: PageProps<"/[lang]/domekt/[slug]/fisa">): Promise<Metadata> {
  const { lang, slug } = await params;
  const m = getModel(slug);
  if (!isLocale(lang) || !m) return {};
  const c = L[lang];
  const title = `${m.name}: ${c.h.toLowerCase()}`;
  const description = `${c.flow} ${m.flowMax} ${c.u}${m.eff != null ? `, ${c.eff} ${m.eff}%` : ""}. Komfovent Moldova`;
  return { title, description, alternates: { canonical: `/${lang}/domekt/${slug}` }, openGraph: { title, description, images: [{ url: `/og/${m.slug}-${lang}.jpg`, width: 1200, height: 630 }] } };
}

export default async function SheetPage({ params }: PageProps<"/[lang]/domekt/[slug]/fisa">) {
  const { lang, slug } = await params;
  const m = getModel(slug);
  if (!isLocale(lang) || !m) notFound();
  const c = L[lang];
  const pdf = sheetPdf(m);
  return (
    <main className="wrap fisa">
      <div className="fisa-side">
        <h1>{m.name}</h1>
        <p className="lead">{c.h} (PDF, EN, {m.sheet.kb} KB)</p>
        <div className="pd-acts">
          <a href={pdf} download className="btn">{c.dl}</a>
          <ShareSheet lang={lang} name={m.name} path={`/${lang}/domekt/${m.slug}/fisa`} pdf={pdf} image={`/og/${m.slug}-${lang}-post.jpg`} />
        </div>
        <p className="fisa-links">
          <Link href={`/${lang}/domekt/${m.slug}`} className="link">{c.page}</Link>
          <Link href={`/${lang}/contact?model=${encodeURIComponent(m.name)}`} className="link">{c.offer}</Link>
        </p>
      </div>
      <a href={pdf} target="_blank" rel="noopener" className="sheet-img"><Image src={sheetImg(m)} alt={`${c.h} ${m.name}`} width={1406} height={1988} priority sizes="(min-width:1000px) 62vw, 100vw" /></a>
    </main>
  );
}
