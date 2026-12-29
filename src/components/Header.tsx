"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "@/components/Logo";
import type { Locale } from "@/lib/i18n";

const nav = {
  ro: [["Unități Domekt", "/domekt"], ["Calculator", "/calculator"], ["Cum lucrăm", "/#servicii"], ["Documente", "/documente"], ["Contact", "/contact"]],
  ru: [["Установки Domekt", "/domekt"], ["Калькулятор", "/calculator"], ["Как мы работаем", "/#servicii"], ["Документы", "/documente"], ["Контакты", "/contact"]],
} as const;

const copy = {
  ro: { role: "Distribuitor oficial în Moldova", menu: "Meniu", close: "Închide", cta: "Cere o consultație" },
  ru: { role: "Официальный дистрибьютор в Молдове", menu: "Меню", close: "Закрыть", cta: "Получить консультацию" },
} as const;

export default function Header({ lang, phone }: { lang: Locale; phone?: string | null }) {
  const pathname = usePathname() ?? `/${lang}`;
  const [open, setOpen] = useState(false);
  const c = copy[lang];
  const other: Locale = lang === "ro" ? "ru" : "ro";
  const shut = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1240 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const links = nav[lang].map(([label, href]) => (
    <Link key={href} href={`/${lang}${href}`} onClick={shut} aria-current={!href.includes("#") && pathname.startsWith(`/${lang}${href}`) ? "page" : undefined}>
      {label}
    </Link>
  ));

  return (
    <header className={`hdr${open ? " is-open" : ""}`}>
      <div className="wrap hdr-row">
        <Link href={`/${lang}`} className="hdr-brand" onClick={shut} aria-label={`Komfovent. ${c.role}`}>
          <Logo />
          <span>{c.role}</span>
        </Link>
        <nav className="hdr-nav">{links}</nav>
        <div className="hdr-end">
          {phone && <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="hdr-tel">{phone}</a>}
          <Link href={pathname.replace(/^\/(ro|ru)/, `/${other}`)} hrefLang={other} className="hdr-lang" onClick={shut} aria-label={other === "ru" ? "Русский" : "Română"}>
            {other.toUpperCase()}
          </Link>
          <Link href={`/${lang}/contact`} className="btn hdr-cta" onClick={shut}>{c.cta}</Link>
          <button type="button" className="hdr-burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((v) => !v)}>{open ? c.close : c.menu}</button>
        </div>
      </div>
      <div id="menu" className="menu" inert={!open}>
        <nav className="wrap">
          {links}
          <Link href={`/${lang}/contact`} className="btn" onClick={shut}>{c.cta}</Link>
        </nav>
      </div>
    </header>
  );
}
