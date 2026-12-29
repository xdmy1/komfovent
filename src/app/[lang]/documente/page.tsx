import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Cta from "@/components/Cta";
import { byType, sheetPdf } from "@/lib/catalog";
import { isLocale } from "@/lib/i18n";

const L = {
  ro: { title: "Documente Domekt — Komfovent Moldova", h: "Documente", p: "Fișele tehnice oficiale pentru toate modelele Domekt, broșura seriei și manualul panoului de comandă.", gen: "Pentru toată seria", book: "Broșura Domekt", c6: "Panoul C6: instrucțiune de montaj și utilizare", sheets: "Fișe tehnice", see: "Vezi și distribuie" },
  ru: { title: "Документы Domekt — Komfovent Молдова", h: "Документы", p: "Официальные технические описания всех моделей Domekt, буклет серии и инструкция к пульту управления.", gen: "Для всей серии", book: "Буклет Domekt", c6: "Пульт C6: инструкция по монтажу и эксплуатации", sheets: "Технические описания", see: "Открыть и поделиться" },
} as const;

export async function generateMetadata({ params }: PageProps<"/[lang]/documente">): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? { title: L[lang].title, description: L[lang].p } : {};
}

export default async function Docs({ params }: PageProps<"/[lang]/documente">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = L[lang];
  return (
    <main>
      <header className="top wrap"><h1>{c.h}</h1><p className="lead">{c.p}</p></header>
      <div className="wrap docs">
        <section>
          <h2>{c.gen}</h2>
          <ul className="files">
            <li><a href="/docs/Domekt_booklet_RU.pdf" target="_blank" rel="noopener">{c.book}<span>PDF, RU</span></a></li>
            <li><a href="/docs/C6_manual_RU.pdf" target="_blank" rel="noopener">{c.c6}<span>PDF, RU</span></a></li>
          </ul>
        </section>
        {(["R", "CF", "S"] as const).map((k) => (
          <section key={k}>
            <h2>{c.sheets} Domekt {k}</h2>
            <ul className="files files-2">
              {byType(k).map((m) => (
                <li key={m.slug}><a href={sheetPdf(m)} target="_blank" rel="noopener">{m.name}<span>PDF, EN</span></a><Link href={`/${lang}/domekt/${m.slug}/fisa`} className="link">{c.see}</Link></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <Cta lang={lang} />
    </main>
  );
}
