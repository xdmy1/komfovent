import Link from "next/link";
import { seriesLabel, type SeriesKey } from "@/lib/catalog";
import type { Locale } from "@/lib/i18n";

type Item = readonly [name: string, text: string, series: SeriesKey];

const copy: Record<Locale, { title: readonly [string, string, string]; items: readonly Item[] }> = {
  ro: {
    title: ["Seria potrivită pentru ", "spațiul", " tău"],
    items: [
      ["Casă", "Aer proaspăt în fiecare cameră, fără ferestre deschise și fără pierderi de căldură.", "domekt"],
      ["Apartament", "Unități compacte, pe perete sau în tavanul fals, cu aer filtrat și fără condens.", "domekt"],
      ["Spații comerciale", "Birouri, magazine, restaurante, clinici: debite mari și consum redus de energie.", "verso-standard"],
      ["Producere", "Hale și ateliere, cu soluții dimensionate pe proces și tubulatură la comandă.", "verso-standard"],
    ],
  },
  ru: {
    title: ["Серия под ", "ваше", " пространство"],
    items: [
      ["Дом", "Свежий воздух в каждой комнате, без открытых окон и потерь тепла.", "domekt"],
      ["Квартира", "Компактные установки на стену или за подвесной потолок, очищенный воздух и никакого конденсата.", "domekt"],
      ["Коммерческие помещения", "Офисы, магазины, рестораны, клиники: большие расходы воздуха и низкое энергопотребление.", "verso-standard"],
      ["Производство", "Цеха и мастерские: решения под процесс, с воздуховодами на заказ.", "verso-standard"],
    ],
  },
};

/** Index list: space type, one line, the series that fits. Each row links to its series. */
export default function Solutions({ lang }: { lang: Locale }) {
  const c = copy[lang];
  return (
    <section id="solutii" className="sol-sec paper">
      <div className="wrap">
        <h2 className="display display-lg sol-h" data-reveal="lines">
          <span className="ln">
            <span>
              {c.title[0]}
              <em>{c.title[1]}</em>
              {c.title[2]}
            </span>
          </span>
        </h2>
        <ul className="sol-list">
          {c.items.map(([name, text, series]) => (
            <li key={name}>
              <span className="hairline" data-reveal="line" />
              <Link href={`/${lang}/${series}`} className="sol-row">
                <span className="sol-name">
                  <span>{name}</span>
                </span>
                <span className="sol-text">{text}</span>
                <span className="sol-series">
                  <span className="link">{seriesLabel[series]}</span>
                </span>
              </Link>
            </li>
          ))}
          <li aria-hidden>
            <span className="hairline" data-reveal="line" />
          </li>
        </ul>
      </div>
    </section>
  );
}
