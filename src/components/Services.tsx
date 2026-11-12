import Link from "next/link";
import ScrollFocus from "@/components/ScrollFocus";
import type { Locale } from "@/lib/i18n";

const copy = {
  ro: {
    title: [["Tu ne spui"], ["ce spațiu ai."], ["Restul facem ", "noi"]],
    lead: "Ventilația nu se alege din catalog. Un specialist calculează ce îți trebuie, apoi aceeași echipă face tot, până la reglajul final.",
    cta: "Cere o consultație",
    items: [
      ["Consultație", "Ne suni sau ne lași numărul. Aflăm ce spațiu ai și îți spunem ce sistem îți trebuie."],
      ["Proiectare", "Calculăm aerul pentru fiecare încăpere și desenăm traseul tubulaturii. Primești proiect, specificație și deviz."],
      ["Import Komfovent", "Aducem unitatea direct de la producător, cu garanție oficială, piese de schimb și service în Moldova."],
      ["Confecție", "Facem tubulatura și piesele la comandă, exact pe dimensiunile din proiect."],
      ["Montaj și reglaj", "Echipa noastră montează sistemul, îl pornește și îl reglează. Tu primești aerul curat, gata de folosit."],
    ],
  },
  ru: {
    title: [["Вы рассказываете"], ["о помещении."], ["Остальное — ", "мы"]],
    lead: "Вентиляцию не выбирают по каталогу. Специалист рассчитывает, что вам нужно, а дальше та же команда делает всё, до финальной настройки.",
    cta: "Получить консультацию",
    items: [
      ["Консультация", "Позвоните или оставьте номер. Узнаем о помещении и скажем, какая система вам нужна."],
      ["Проектирование", "Рассчитываем воздух для каждой комнаты и чертим трассу воздуховодов. Вы получаете проект, спецификацию и смету."],
      ["Импорт Komfovent", "Привозим установку напрямую от производителя, с официальной гарантией, запчастями и сервисом в Молдове."],
      ["Изготовление", "Делаем воздуховоды и детали на заказ, точно по размерам проекта."],
      ["Монтаж и настройка", "Наша бригада монтирует систему, запускает и настраивает её. Вы получаете чистый воздух, готовый к работе."],
    ],
  },
} as const;

/** Sticky statement and the call to action on the left, the five steps (consultation first) down the right. */
export default function Services({ lang }: { lang: Locale }) {
  const c = copy[lang];
  return (
    <section id="servicii" className="svc-sec glow-l">
      <div className="wrap svc-grid">
        <div className="svc-aside">
          <h2 className="display svc-h" data-reveal="lines">
            {c.title.map(([a, em]) => (
              <span key={a} className="ln">
                <span>
                  {a}
                  {em && <em>{em}</em>}
                </span>
              </span>
            ))}
          </h2>
          <p className="lead svc-lead" data-reveal style={{ ["--d" as string]: "260ms" }}>
            {c.lead}
          </p>
          <div className="svc-cta" data-reveal style={{ ["--d" as string]: "360ms" }}>
            <Link href={`/${lang}/contact`} className="btn-primary">
              {c.cta}
            </Link>
          </div>
        </div>

        <ScrollFocus className="svc-list">
          {c.items.map(([title, text], i) => (
            <li key={title} className="svc-row" data-focus-item>
              <span className="hairline" data-reveal="line" />
              <div className="svc-body">
                <span className="svc-num" aria-hidden>
                  {i + 1}
                </span>
                <h3 className="svc-title">{title}</h3>
                <p className="svc-text">{text}</p>
              </div>
            </li>
          ))}
          <li aria-hidden>
            <span className="hairline" data-reveal="line" />
          </li>
        </ScrollFocus>
      </div>
    </section>
  );
}
