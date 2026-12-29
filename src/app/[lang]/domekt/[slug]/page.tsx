import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Cta from "@/components/Cta";
import Gallery from "@/components/Gallery";
import ShareSheet from "@/components/ShareSheet";
import { getModel, models, sheetImg, sheetPdf } from "@/lib/catalog";
import { dec } from "@/lib/catalog-shared";
import { isLocale, locales } from "@/lib/i18n";

export const instant = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => models.map((m) => ({ lang, slug: m.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/domekt/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const m = getModel(slug);
  if (!isLocale(lang) || !m) return {};
  const title = `${m.name} — Komfovent Moldova`;
  const description = m.features.slice(0, 3).map((f) => f[lang]).join(". ");
  return { title, description, openGraph: { title, description, images: [{ url: `/og/${m.slug}-${lang}.jpg`, width: 1200, height: 630 }] } };
}

const L = {
  ro: {
    flowMax: "Debit maxim de aer", flowNom: "Debit nominal (ErP 2018)", flowRef: "Debit de referință", eff: "Recuperare de căldură", energy: "Clasă energetică", noise: "Presiune sonoră la 3 m", lwa: "Putere sonoră (LWA)",
    hx: "Schimbător de căldură", mount: "Montaj", control: "Automatizare", dims: "Dimensiuni (L×Î×A)", weight: "Greutate", voltage: "Tensiune de alimentare", heater: "Încălzitor electric", fan: "Putere ventilatoare (max.)", spi: "Consum specific (SPI)",
    filterDims: "Dimensiuni filtre", filterSupply: "Filtru introducere", filterExhaust: "Filtru evacuare", panel: "Grosime panou", maint: "Spațiu de deservire", ducts: "Racorduri tubulatură",
    features: "Caracteristici", specs: "Specificații tehnice", docs: "Documentație", sheet: "Fișa tehnică", sheetP: "Documentul oficial Komfovent: curbe de performanță, dimensiuni și schema racordurilor.", open: "Deschide PDF", acc: "Accesorii", related: "Modele apropiate", offer: "Cere o ofertă", all: "Unități Domekt",
    winter: "Ce aer intră în casă iarna", out: "Afară", in: "După recuperator", winterN: "Cu +22 °C în casă, din fișa tehnică.", pre: "Calculat cu preîncălzitorul pornit.", filters: "Cere filtre pentru acest model", fmsg: (n: string) => `Am nevoie de filtre pentru ${n}.`,
    c6: "Panoul C6: instrucțiune de montaj și utilizare",
  },
  ru: {
    flowMax: "Максимальный расход воздуха", flowNom: "Номинальный расход (ErP 2018)", flowRef: "Референсный расход", eff: "Рекуперация тепла", energy: "Класс энергоэффективности", noise: "Звуковое давление на 3 м", lwa: "Звуковая мощность (LWA)",
    hx: "Теплообменник", mount: "Монтаж", control: "Автоматика", dims: "Габариты (Ш×В×Д)", weight: "Вес", voltage: "Напряжение питания", heater: "Электрический нагреватель", fan: "Мощность вентиляторов (макс.)", spi: "Удельное потребление (SPI)",
    filterDims: "Размеры фильтров", filterSupply: "Приточный фильтр", filterExhaust: "Вытяжной фильтр", panel: "Толщина панели", maint: "Зона обслуживания", ducts: "Подключение воздуховодов",
    features: "Особенности", specs: "Технические характеристики", docs: "Документация", sheet: "Техническое описание", sheetP: "Официальный документ Komfovent: рабочие кривые, размеры и схема подключений.", open: "Открыть PDF", acc: "Аксессуары", related: "Похожие модели", offer: "Получить предложение", all: "Установки Domekt",
    winter: "Какой воздух поступает зимой", out: "На улице", in: "После рекуператора", winterN: "При +22 °C в доме, по техническому описанию.", pre: "Расчёт с включённым преднагревателем.", filters: "Заказать фильтры для этой модели", fmsg: (n: string) => `Нужны фильтры для ${n}.`,
    c6: "Пульт C6: инструкция по монтажу и эксплуатации",
  },
} as const;

type Row = [label: string, value: string | number | null | undefined, unit?: string];

export default async function ProductPage({ params }: PageProps<"/[lang]/domekt/[slug]">) {
  const { lang, slug } = await params;
  const m = getModel(slug);
  if (!isLocale(lang) || !m) notFound();
  const c = L[lang];
  const u = lang === "ru" ? { f: "м³/ч", db: "дБ(А)", kg: "кг", mm: "мм", kw: "кВт", w: "Вт", v: "В", spi: "Вт/(м³/ч)" } : { f: "m³/h", db: "dB(A)", kg: "kg", mm: "mm", kw: "kW", w: "W", v: "V", spi: "W/(m³/h)" };
  const times = (v: string | null) => v?.replace(/;\s*/g, "; ").replace(/(\d)\s*[x×]\s*(?=[\dØ])/gi, "$1 × ") ?? null;
  const has = ([, v]: Row) => v != null && v !== "";
  const num = (v: string | number) => (typeof v === "number" ? dec(v) : v);

  const key = ([[c.flowMax, m.flowMax, u.f], [c.eff, m.eff, "%"], [c.noise, m.lpa, u.db], [c.energy, m.energy], [c.weight, m.weight, u.kg]] as Row[]).filter(has).slice(0, 4);
  const specs = ([
    [c.flowMax, m.flowMax, u.f], [c.flowNom, m.flowNom, u.f], [c.flowRef, m.flowRef, u.f], [c.eff, m.eff, "%"], [c.energy, m.energy], [c.hx, m.hx?.[lang]], [c.mount, m.mount?.[lang]], [c.control, m.control],
    [c.dims, times(m.dims), u.mm], [c.weight, m.weight, u.kg], [c.lwa, m.lwa, u.db], [c.noise, m.lpa, u.db], [c.voltage, m.voltage?.replace(/\s*V$/i, ""), u.v], [c.heater, m.heaterKw, u.kw], [c.fan, m.fanMaxW, u.w], [c.spi, m.spi, u.spi],
    [c.ducts, times(m.ducts)], [c.filterDims, times(m.filterDims), u.mm], [c.filterSupply, m.filterSupply], [c.filterExhaust, m.filterExhaust], [c.panel, m.panel, u.mm], [c.maint, m.maintenance, u.mm],
  ] as Row[]).filter(has);

  const related = models.filter((x) => x.slug !== m.slug && x.sub === m.sub).sort((a, b) => Math.abs(a.flowMax - m.flowMax) - Math.abs(b.flowMax - m.flowMax)).slice(0, 4);
  const images = m.gallery.length ? m.gallery : [m.image!];
  const pdf = sheetPdf(m);
  const share = <ShareSheet lang={lang} name={m.name} path={`/${lang}/domekt/${m.slug}/fisa`} pdf={pdf} image={`/og/${m.slug}-${lang}-post.jpg`} />;
  const contact = (q: string) => `/${lang}/contact?model=${encodeURIComponent(m.name)}${q}`;
  const isC6 = m.control?.startsWith("C6");

  return (
    <main>
      <div className="wrap crumb"><Link href={`/${lang}/domekt`}>← {c.all}</Link></div>
      <section className="wrap pd">
        <Gallery images={images} alt={m.name} />
        <div className="pd-side">
          <h1>{m.name}</h1>
          <p className="lead">{[m.hx && `${c.hx}: ${m.hx[lang].toLowerCase()}.`, m.mount && `${c.mount}: ${m.mount[lang].toLowerCase()}.`].filter(Boolean).join(" ")}</p>
          <dl className="pd-key">
            {key.map(([k, v, un]) => (
              <div key={k}><dt>{k}</dt><dd>{num(v!)}{un && <small> {un}</small>}</dd></div>
            ))}
          </dl>
          <div className="pd-acts">
            <Link href={contact("")} className="btn">{c.offer}</Link>
            <a href={pdf} target="_blank" rel="noopener" className="btn btn-line">{c.sheet} (PDF)</a>
            {share}
          </div>
        </div>
      </section>

      {m.sheet.winter && (
        <section className="winter">
          <div className="wrap">
            <h2>{c.winter}</h2>
            <table>
              <tbody>
                <tr><th scope="row">{c.out}</th>{[-23, -15, -10, -5, 0].map((t) => <td key={t}>{t < 0 ? `−${-t}` : t}°</td>)}</tr>
                <tr><th scope="row">{c.in}</th>{m.sheet.winter.map((t, i) => <td key={i}>+{dec(t)}°</td>)}</tr>
              </tbody>
            </table>
            <p className="note">{c.winterN}{m.sheet.preheated && ` ${c.pre}`}</p>
          </div>
        </section>
      )}

      <section className="sec wrap pd-specs">
        <div>
          <h2>{c.specs}</h2>
          <table className="specs">
            <tbody>
              {specs.map(([k, v, un]) => <tr key={k}><th scope="row">{k}</th><td>{num(v!)}{un && ` ${un}`}</td></tr>)}
            </tbody>
          </table>
          {m.filterDims && <Link href={contact(`&msg=${encodeURIComponent(c.fmsg(m.name))}`)} className="link">{c.filters}</Link>}
        </div>
        <aside className="sheet" id="fisa">
          <h2>{c.sheet}</h2>
          <p>{c.sheetP}</p>
          <a href={pdf} target="_blank" rel="noopener" className="sheet-img"><Image src={sheetImg(m)} alt={`${c.sheet} ${m.name}`} width={1406} height={1988} sizes="(min-width:1000px) 36vw, 100vw" /></a>
          <div className="pd-acts">
            <a href={pdf} target="_blank" rel="noopener" className="btn btn-line">{c.open}</a>
            {share}
          </div>
        </aside>
      </section>

      <section className="sec-tight wrap pd-more">
        <div>
          <h2>{c.features}</h2>
          <ul className="feats">{m.features.map((f) => <li key={f.ro}>{f[lang]}</li>)}</ul>
        </div>
        <div>
          <h2>{c.docs}</h2>
          <ul className="files">
            <li><a href={pdf} target="_blank" rel="noopener">{c.sheet} {m.name}<span>PDF, EN</span></a></li>
            {isC6 && <li><a href="/docs/C6_manual_RU.pdf" target="_blank" rel="noopener">{c.c6}<span>PDF, RU</span></a></li>}
            {m.manuals.map((d) => <li key={d.url}><a href={d.url} target="_blank" rel="noopener">{d.name}<span>PDF, EN</span></a></li>)}
          </ul>
          {m.accessories.length > 0 && (
            <details className="acc">
              <summary>{c.acc} ({m.accessories.length})</summary>
              <ul>{m.accessories.map((a, i) => <li key={i}>{a.name[lang]}{a.model && <span>{a.model}</span>}</li>)}</ul>
            </details>
          )}
        </div>
      </section>

      <section className="sec wrap">
        <h2>{c.related}</h2>
        <ul className="prods prods-4">
          {related.map((r) => (
            <li key={r.slug} className="prod">
              <Link href={`/${lang}/domekt/${r.slug}`}>
                <span className="prod-img"><Image src={`/products/${r.image}`} alt="" width={501} height={396} sizes="(min-width:1100px) 25vw, 50vw" /></span>
                <strong>{r.name}</strong>
                <span>{r.flowMax} {u.f}{r.eff != null && `, ${r.eff}%`}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Cta lang={lang} model={m.name} />
    </main>
  );
}
