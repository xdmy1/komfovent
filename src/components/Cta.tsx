import Link from "next/link";
import type { Locale } from "@/lib/i18n";

const copy = {
  ro: { h: "Începe cu o consultație", text: "Lasă-ne numărul. Te sunăm, aflăm ce spațiu ai și îți spunem exact ce îți trebuie. De restul ne ocupăm noi.", cta: "Cere o consultație" },
  ru: { h: "Начните с консультации", text: "Оставьте номер. Мы перезвоним, узнаем о помещении и скажем, что именно вам нужно. Остальное сделаем сами.", cta: "Получить консультацию" },
} as const;

export default function Cta({ lang, model }: { lang: Locale; model?: string }) {
  const c = copy[lang];
  return (
    <section className="cta">
      <div className="wrap">
        <h2>{c.h}</h2>
        <p>{c.text}</p>
        <Link href={`/${lang}/contact${model ? `?model=${encodeURIComponent(model)}` : ""}`} className="btn btn-white">{c.cta}</Link>
      </div>
    </section>
  );
}
