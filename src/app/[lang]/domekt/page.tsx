import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Catalog, { CatalogFromUrl } from "@/components/Catalog";
import Cta from "@/components/Cta";
import { models, toCard } from "@/lib/catalog";
import { isLocale } from "@/lib/i18n";

const L = {
  ro: { title: "Unități de ventilație Domekt — Komfovent Moldova", h: "Unități Domekt", p: "Unități de ventilație cu recuperare de căldură pentru case și apartamente, cu automatizare integrată. Fiecare model are fișa tehnică oficială Komfovent." },
  ru: { title: "Вентиляционные установки Domekt — Komfovent Молдова", h: "Установки Domekt", p: "Вентиляционные установки с рекуперацией тепла для домов и квартир, со встроенной автоматикой. К каждой модели есть официальное техническое описание Komfovent." },
} as const;

export async function generateMetadata({ params }: PageProps<"/[lang]/domekt">): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? { title: L[lang].title, description: L[lang].p } : {};
}

export default async function Domekt({ params }: PageProps<"/[lang]/domekt">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = L[lang];
  const cards = models.map(toCard);
  return (
    <main>
      <header className="top wrap"><h1>{c.h}</h1><p className="lead">{c.p}</p></header>
      <div className="wrap">
        <Suspense fallback={<Catalog lang={lang} cards={cards} />}><CatalogFromUrl lang={lang} cards={cards} /></Suspense>
      </div>
      <Cta lang={lang} />
    </main>
  );
}
