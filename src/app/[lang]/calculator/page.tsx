import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Calculator from "@/components/Calculator";
import Cta from "@/components/Cta";
import { models, toCard } from "@/lib/catalog";
import { isLocale } from "@/lib/i18n";

const L = {
  ro: {
    title: "Calculator de ventilație — Komfovent Moldova", h: "Calculator de ventilație", p: "Află de cât aer are nevoie casa ta și ce unitate Domekt îl asigură.",
    howH: "Cum calculăm",
    how: [
      ["Oamenii", "30 m³/h de aer proaspăt pentru fiecare persoană."],
      ["Volumul", "0,35 schimburi de aer pe oră, la tavan de 2,7 m."],
      ["Baia și bucătăria", "60 m³/h din bucătărie și câte 50 m³/h din fiecare baie."],
      ["Rezerva", "Luăm valoarea cea mai mare și alegem unități care o asigură la cel mult 70% din capacitate. Așa merg mai încet și mai silențios."],
      ["Căldura recuperată", "166 de zile de încălzire, medie de +0,6 °C afară și +22 °C în casă, înmulțit cu recuperarea primului model potrivit. Consumul ventilatoarelor nu este scăzut."],
    ],
    badH: "Ce strică un sistem bun",
    bad: [
      ["Fără amortizoare de zgomot", "Unitatea e silențioasă, dar sunetul ventilatorului ajunge în dormitor prin tubulatură. Amortizorul se pune între unitate și camere."],
      ["Debite nereglate", "Dacă aerul nu e măsurat și reglat la fiecare gură, o cameră primește prea mult și alta aproape nimic."],
      ["Condens fără scurgere", "Unitățile cu plăci fac apă iarna. Au nevoie de scurgere cu sifon, ferită de îngheț. Cele cu rotor nu."],
      ["Priză și evacuare prea apropiate", "Dacă stau una lângă alta, casa trage înapoi aerul pe care tocmai l-a dat afară."],
    ],
  },
  ru: {
    title: "Калькулятор вентиляции — Komfovent Молдова", h: "Калькулятор вентиляции", p: "Узнайте, сколько воздуха нужно вашему дому и какая установка Domekt его обеспечит.",
    howH: "Как мы считаем",
    how: [
      ["Люди", "30 м³/ч свежего воздуха на каждого человека."],
      ["Объём", "0,35 воздухообмена в час при потолках 2,7 м."],
      ["Санузлы и кухня", "60 м³/ч из кухни и по 50 м³/ч из каждого санузла."],
      ["Запас", "Берём наибольшее значение и выбираем установки, которым хватает 70% мощности. Так они работают медленнее и тише."],
      ["Возвращённое тепло", "166 дней отопления, в среднем +0,6 °C на улице и +22 °C в доме, умноженные на рекуперацию первой подходящей модели. Потребление вентиляторов не вычтено."],
    ],
    badH: "Что портит хорошую систему",
    bad: [
      ["Нет шумоглушителей", "Сама установка тихая, но звук вентилятора доходит до спальни по воздуховодам. Глушитель ставят между установкой и комнатами."],
      ["Расходы не настроены", "Если воздух не измерить и не отрегулировать на каждой решётке, одна комната получит лишнее, а другая почти ничего."],
      ["Конденсат без отвода", "В пластинчатых установках зимой образуется вода. Нужен дренаж с сифоном, защищённый от замерзания. Роторным он не нужен."],
      ["Забор и выброс слишком близко", "Если они рядом, дом втягивает обратно воздух, который только что выбросил."],
    ],
  },
} as const;

export async function generateMetadata({ params }: PageProps<"/[lang]/calculator">): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? { title: L[lang].title, description: L[lang].p } : {};
}

export default async function CalcPage({ params }: PageProps<"/[lang]/calculator">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = L[lang];
  return (
    <main>
      <header className="top wrap"><h1>{c.h}</h1><p className="lead">{c.p}</p></header>
      <div className="wrap"><Calculator lang={lang} cards={models.map(toCard)} full /></div>
      <section className="sec wrap how">
        <h2>{c.howH}</h2>
        <dl>{c.how.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      </section>
      <section className="sec sec-mist">
        <div className="wrap how">
          <h2>{c.badH}</h2>
          <dl>{c.bad.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
        </div>
      </section>
      <Cta lang={lang} />
    </main>
  );
}
