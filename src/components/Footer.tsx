import Link from "next/link";
import Logo from "@/components/Logo";
import { company } from "@/data/company";
import type { Locale } from "@/lib/i18n";

const copy = {
  ro: {
    tag: "Distribuitor oficial Komfovent în Republica Moldova. Proiectare, confecție, montaj și import de sisteme de ventilație.",
    links: [["Unități Domekt", "/domekt"], ["Calculator", "/calculator"], ["Cum lucrăm", "/#servicii"], ["Documente", "/documente"], ["Contact", "/contact"]],
    brand: "Komfovent este marcă înregistrată a UAB Komfovent.",
  },
  ru: {
    tag: "Официальный дистрибьютор Komfovent в Республике Молдова. Проектирование, изготовление, монтаж и импорт систем вентиляции.",
    links: [["Установки Domekt", "/domekt"], ["Калькулятор", "/calculator"], ["Как мы работаем", "/#servicii"], ["Документы", "/documente"], ["Контакты", "/contact"]],
    brand: "Komfovent — зарегистрированная торговая марка UAB Komfovent.",
  },
} as const;

const tel = (n: string) => `tel:${n.replace(/[^+\d]/g, "")}`;

export default function Footer({ lang }: { lang: Locale }) {
  const c = copy[lang];
  const lines = [
    company.phone && <a key="p" href={tel(company.phone)}>{company.phone}</a>,
    company.phone2 && <a key="p2" href={tel(company.phone2)}>{company.phone2}</a>,
    company.email && <a key="e" href={`mailto:${company.email}`}>{company.email}</a>,
    company.address[lang] && <span key="a">{company.address[lang]}</span>,
    company.hours[lang] && <span key="h">{company.hours[lang]}</span>,
  ].filter(Boolean);
  return (
    <footer className="ftr">
      <div className="wrap ftr-grid">
        <div>
          <Logo className="ftr-logo" />
          <p>{c.tag}</p>
        </div>
        <nav>{c.links.map(([l, h]) => <Link key={h} href={`/${lang}${h}`}>{l}</Link>)}</nav>
        {lines.length > 0 && <div className="ftr-co">{lines}</div>}
      </div>
      <p className="wrap ftr-end">{company.legalName && `${company.legalName}. `}{c.brand}</p>
    </footer>
  );
}
