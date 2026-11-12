import Image from "next/image";
import Link from "next/link";
import { getSeries, type Series } from "@/lib/catalog";
import type { Locale } from "@/lib/i18n";

const copy = {
  ro: {
    heading: ["Iată ce avem:", "două serii Komfovent"],
    help: "Nu știi care ți se potrivește? Îți spunem noi.",
    cta: "Cere o consultație",
    tags: ["Rezidențial", "Comercial"],
    d: "Unități de ventilație cu recuperare de căldură pentru case și apartamente, cu automatizare integrată.",
    v: "Centrale de tratare a aerului pentru birouri, magazine, restaurante și spații de producere, gata de montaj.",
    range: "Debit de aer",
    models: "Modele",
    eff: "Recuperare până la",
    ctl: "Automatizare",
    more: "Vezi seria",
  },
  ru: {
    heading: ["Вот что у нас есть:", "две серии Komfovent"],
    help: "Не знаете, какая подойдёт? Подскажем.",
    cta: "Получить консультацию",
    tags: ["Для дома", "Коммерческие"],
    d: "Вентиляционные установки с рекуперацией тепла для домов и квартир, со встроенной автоматикой.",
    v: "Приточно-вытяжные установки для офисов, магазинов, ресторанов и производственных помещений, готовые к монтажу.",
    range: "Расход воздуха",
    models: "Моделей",
    eff: "Рекуперация до",
    ctl: "Автоматика",
    more: "Смотреть серию",
  },
} as const;

type Fig = { num: string; unit?: string; label: string };

function Card({ href, name, tag, img, alt, text, figs, more, delay }: { href: string; name: string; tag: string; img: string; alt: string; text: string; figs: Fig[]; more: string; delay: number }) {
  return (
    <Link href={href} className="eq-card" data-reveal style={{ ["--d" as string]: `${delay}ms` }}>
      {/* the reveal owns the card's transform and transition: hover effects live on the shell */}
      <div className="eq-shell">
        <div className="eq-photo">
          <span className="label eq-tag">{tag}</span>
          <Image src={`/products/${img}`} alt={alt} fill sizes="(min-width: 900px) 46vw, 100vw" />
        </div>
        <div className="eq-body">
          <div className="eq-top">
            <h3 className="display eq-name">{name}</h3>
            <span className="link">{more}</span>
          </div>
          <p className="lead eq-lead">{text}</p>
          <div className="eq-figs">
            {figs.map((f) => (
              <div key={f.label} className="eq-fig">
                <span className="label">{f.label}</span>
                <span className="eq-fig-num">
                  {f.num}
                  {f.unit && <small>{f.unit}</small>}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}

const rangeOf = (s: Series) => (s.range ? `${s.range.min}–${s.range.max}` : "–");

/** Two white product cards on a light section. Every figure is computed from the catalogue. */
export default function Equipment({ lang }: { lang: Locale }) {
  const c = copy[lang];
  const d = getSeries("domekt");
  const v = getSeries("verso-standard");
  const maxEff = Math.max(...d.models.map((m) => m.eff ?? 0));
  return (
    <section id="echipamente" className="eq-sec paper">
      <div className="wrap">
        <h2 className="display display-lg eq-h" data-reveal="lines">
          {c.heading.map((l) => (
            <span key={l} className="ln">
              <span>{l}</span>
            </span>
          ))}
        </h2>
        <div className="eq-cards">
          <Card
            href={`/${lang}/domekt`}
            name="Domekt"
            tag={c.tags[0]}
            img="domekt-r-400-v.jpg"
            alt="Komfovent Domekt R 400 V"
            text={c.d}
            more={c.more}
            delay={0}
            figs={[
              { num: rangeOf(d), unit: "m³/h", label: c.range },
              { num: String(d.models.length), label: c.models },
              { num: `${maxEff}%`, label: c.eff },
            ]}
          />
          <Card
            href={`/${lang}/verso-standard`}
            name="Verso Standard"
            tag={c.tags[1]}
            img="verso-r-3000-u.jpg"
            alt="Komfovent Verso R 3000 U"
            text={c.v}
            more={c.more}
            delay={120}
            figs={[
              { num: rangeOf(v), unit: "m³/h", label: c.range },
              { num: String(v.models.length), label: c.models },
              { num: v.control.systems.join(" / "), label: c.ctl },
            ]}
          />
        </div>
        <div className="eq-help" data-reveal>
          <p>{c.help}</p>
          <Link href={`/${lang}/contact`} className="btn-primary">
            {c.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
