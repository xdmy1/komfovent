"use client";

import Link from "next/link";
import Logo from "@/components/Logo";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";

const nav = {
  ro: [
    ["Domekt", "/domekt"],
    ["Verso Standard", "/verso-standard"],
    ["Servicii", "/#servicii"],
    ["Soluții", "/#solutii"],
    ["Contact", "/contact"],
  ],
  ru: [
    ["Domekt", "/domekt"],
    ["Verso Standard", "/verso-standard"],
    ["Услуги", "/#servicii"],
    ["Решения", "/#solutii"],
    ["Контакты", "/contact"],
  ],
} as const;

const copy = {
  ro: { place: "Moldova", role: "distribuitor oficial", menu: "Meniu", close: "Închide", cta: "Consultație" },
  ru: { place: "Молдова", role: "официальный дистрибьютор", menu: "Меню", close: "Закрыть", cta: "Консультация" },
} as const;

const tel = (n: string) => `tel:${n.replace(/[^+\d]/g, "")}`;

export default function Header({ lang, phone }: { lang: Locale; phone?: string | null }) {
  const pathname = usePathname() ?? `/${lang}`;
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const c = copy[lang];
  const other: Locale = lang === "ro" ? "ru" : "ro";
  const otherHref = pathname.replace(/^\/(ro|ru)/, `/${other}`);
  const isCurrent = (href: string) => !href.includes("#") && pathname.startsWith(`/${lang}${href}`);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1280 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const langSwitch = (
    <div className="lang">
      <span aria-current="true">{lang}</span>
      <Link href={otherHref} hrefLang={other} aria-label={other === "ru" ? "Русский" : "Română"} onClick={() => setOpen(false)}>
        {other}
      </Link>
    </div>
  );

  return (
    <header className={`hdr${solid ? " is-solid" : ""}${open ? " is-open" : ""}`}>
      <div className="hdr-bar">
        <div className="wrap hdr-row">
          <Link href={`/${lang}`} className="lockup" onClick={() => setOpen(false)} aria-label={`Komfovent ${c.place}, ${c.role}`}>
            <Logo className="lockup-logo" />
            <span className="lockup-rule" aria-hidden />
            <span className="label">
              {c.place}
              <span className="max-sm:hidden"> · {c.role}</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-[clamp(28px,2.6vw,44px)] xl:flex">
            {nav[lang].map(([label, href]) => (
              <Link key={href} href={`/${lang}${href}`} className="nav-link link-quiet" aria-current={isCurrent(href) ? "page" : undefined}>
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-7">
            {phone && (
              <a href={tel(phone)} className="nav-link link-quiet hidden tabular-nums md:inline">
                {phone}
              </a>
            )}
            <div className="max-xl:hidden">{langSwitch}</div>
            {!pathname.endsWith("/contact") && (
              <Link href={`/${lang}/contact`} className="btn-primary btn-sm max-sm:hidden" onClick={() => setOpen(false)}>
                {c.cta}
              </Link>
            )}
            <button type="button" className="burger xl:hidden" aria-label={open ? c.close : c.menu} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen((v) => !v)}>
              <i />
              <i />
            </button>
          </div>
        </div>
      </div>

      <div id="site-menu" className="menu xl:hidden" inert={!open}>
        <nav className="wrap flex flex-1 flex-col justify-center py-10">
          {nav[lang].map(([label, href], i) => (
            <Link
              key={href}
              href={`/${lang}${href}`}
              onClick={() => setOpen(false)}
              className="menu-link"
              aria-current={isCurrent(href) ? "page" : undefined}
              style={{ ["--i" as string]: i }}
            >
              <span>{label}</span>
            </Link>
          ))}
        </nav>
        <div className="wrap menu-foot">
          <span className="hairline" />
          <div className="flex items-center justify-between gap-6 py-6">
            {phone ? (
              <a href={tel(phone)} className="link tabular-nums">
                {phone}
              </a>
            ) : (
              <span className="label">{c.role}</span>
            )}
            {langSwitch}
          </div>
        </div>
      </div>
    </header>
  );
}
