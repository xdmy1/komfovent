import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContactForm from "@/components/ContactForm";
import { company } from "@/data/company";
import { isLocale } from "@/lib/i18n";

export const metadata: Metadata = { title: "Contact — Komfovent Moldova" };

const L = {
  ro: { a: "Cere o", b: "consultație", text: "Lasă-ne numărul și câteva detalii despre spațiu. Te sunăm și îți spunem ce sistem îți trebuie și cât costă.", phone: "Telefon", email: "E-mail", address: "Adresă", hours: "Program" },
  ru: { a: "Запросите", b: "консультацию", text: "Оставьте номер и несколько деталей о помещении. Мы перезвоним и скажем, какая система вам нужна и сколько она стоит.", phone: "Телефон", email: "E-mail", address: "Адрес", hours: "График" },
} as const;

export default async function Contact({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = L[lang];
  const tel = (v: string) => `tel:${v.replace(/[^+\d]/g, "")}`;
  const rows = (
    [
      [c.phone, company.phone, company.phone ? tel(company.phone) : undefined],
      [c.phone, company.phone2, company.phone2 ? tel(company.phone2) : undefined],
      [c.email, company.email, company.email ? `mailto:${company.email}` : undefined],
      [c.address, company.address[lang]],
      [c.hours, company.hours[lang]],
    ] as [string, string | null, string?][]
  ).filter(([, v]) => v);

  return (
    <main className="wrap contact">
      <div>
        <h1>{c.a} {c.b}</h1>
        <p className="lead">{c.text}</p>
        {rows.length > 0 && (
          <dl>
            {rows.map(([k, v, href], i) => (
              <div key={i}><dt>{k}</dt><dd>{href ? <a href={href}>{v}</a> : v}</dd></div>
            ))}
          </dl>
        )}
      </div>
      <ContactForm lang={lang} />
    </main>
  );
}
