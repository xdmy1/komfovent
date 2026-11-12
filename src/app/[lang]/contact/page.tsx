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
    <main className="glow-tr min-h-svh pt-[var(--header-h)]">
      <div className="mx-auto w-full max-w-[calc(720px+2*var(--gutter))] px-[var(--gutter)] pt-[clamp(48px,7vw,112px)] pb-[clamp(96px,11vw,176px)]">
        <header className="flex flex-col items-center text-center">
          <h1 className="display display-xl ct-in">
            {c.a} <em className="metal">{c.b}</em>
          </h1>
          <p className="lead ct-in mt-7 max-w-[30em]" style={{ ["--d" as string]: "120ms" }}>
            {c.text}
          </p>
          <span className="flourish ct-in mt-[clamp(44px,5vw,72px)] max-w-[420px]" style={{ ["--d" as string]: "200ms" }} />
        </header>

        <div className="ct-in mt-[clamp(44px,5vw,72px)]" style={{ ["--d" as string]: "280ms" }}>
          <ContactForm lang={lang} />
        </div>

        {rows.length > 0 && (
          <dl className="mt-[clamp(72px,8vw,120px)] border-t border-line" data-reveal>
            {rows.map(([k, v, href], i) => (
              <div key={i} className="grid grid-cols-[120px_1fr] items-baseline gap-4 border-b border-line py-5">
                <dt className="label">{k}</dt>
                <dd className="text-right text-[18px] text-ivory">
                  {href ? (
                    <a href={href} className="link-quiet">
                      {v}
                    </a>
                  ) : (
                    v
                  )}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </main>
  );
}
