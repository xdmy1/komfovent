import Link from "next/link";
import Logo from "@/components/Logo";
import { company } from "@/data/company";
import type { Locale } from "@/lib/i18n";

const copy = {
  ro: {
    lockup: "Moldova · distribuitor oficial",
    tag: "Distribuitor oficial Komfovent în Republica Moldova. Proiectare, confecție, montaj și import de sisteme de ventilație.",
    eq: "Echipamente",
    co: "Companie",
    services: "Servicii",
    solutions: "Soluții",
    contact: "Contact",
    rights: "Toate drepturile rezervate.",
    brand: "Komfovent este marcă înregistrată a UAB Komfovent.",
  },
  ru: {
    lockup: "Молдова · официальный дистрибьютор",
    tag: "Официальный дистрибьютор Komfovent в Республике Молдова. Проектирование, изготовление, монтаж и импорт систем вентиляции.",
    eq: "Оборудование",
    co: "Компания",
    services: "Услуги",
    solutions: "Решения",
    contact: "Контакты",
    rights: "Все права защищены.",
    brand: "Komfovent — зарегистрированная торговая марка UAB Komfovent.",
  },
} as const;

const tel = (n: string) => `tel:${n.replace(/[^+\d]/g, "")}`;

export default function Footer({ lang }: { lang: Locale }) {
  const c = copy[lang];
  const address = company.address[lang];
  const hours = company.hours[lang];
  // the contact column exists only when there is something true to put in it
  const hasContact = Boolean(company.phone || company.phone2 || company.email || address || hours);

  return (
    <footer className="bg-black">
      <div className="wrap">
        <span className="hairline" />

        <div className="ftr-mark-box pt-[clamp(40px,5vw,84px)]">
          <Link href={`/${lang}`} aria-label="Komfovent Moldova" className="ftr-mark">
            <Logo />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-[clamp(24px,7vw,128px)] gap-y-10 pt-[clamp(32px,4vw,64px)] pb-[clamp(44px,6vw,96px)] md:grid-flow-col md:grid-cols-[1fr] md:auto-cols-max md:gap-y-12">
          <div className="max-md:col-span-2">
            <p className="label">{c.lockup}</p>
            <p className="mt-5 max-w-[26em] text-[15px] leading-[1.65] text-stone">{c.tag}</p>
          </div>

          <nav className="flex flex-col items-start gap-3 whitespace-nowrap" aria-label={c.eq}>
            <p className="label mb-3 text-ash">{c.eq}</p>
            <Link className="ftr-link link-quiet" href={`/${lang}/domekt`}>Domekt</Link>
            <Link className="ftr-link link-quiet" href={`/${lang}/verso-standard`}>Verso Standard</Link>
          </nav>

          <nav className="flex flex-col items-start gap-3 whitespace-nowrap" aria-label={c.co}>
            <p className="label mb-3 text-ash">{c.co}</p>
            <Link className="ftr-link link-quiet" href={`/${lang}/#servicii`}>{c.services}</Link>
            <Link className="ftr-link link-quiet" href={`/${lang}/#solutii`}>{c.solutions}</Link>
            <Link className="ftr-link link-quiet" href={`/${lang}/contact`}>{c.contact}</Link>
          </nav>

          {hasContact && (
            <div className="flex max-w-[260px] flex-col items-start gap-3 max-md:col-span-2">
              <p className="label mb-3 text-ash">{c.contact}</p>
              {company.phone && <a className="ftr-link link-quiet tabular-nums" href={tel(company.phone)}>{company.phone}</a>}
              {company.phone2 && <a className="ftr-link link-quiet tabular-nums" href={tel(company.phone2)}>{company.phone2}</a>}
              {company.email && <a className="ftr-link link-quiet" href={`mailto:${company.email}`}>{company.email}</a>}
              {address && <p className="text-[15px] leading-[1.6] text-stone">{address}</p>}
              {hours && <p className="text-[15px] text-stone">{hours}</p>}
            </div>
          )}
        </div>

        <span className="hairline" />
        <div className="flex flex-col gap-2 py-7 text-[13px] text-ash md:flex-row md:justify-between">
          <p>© 2026 {company.legalName ?? "Komfovent Moldova"}. {c.rights}</p>
          <p>{c.brand}</p>
        </div>
      </div>
    </footer>
  );
}
