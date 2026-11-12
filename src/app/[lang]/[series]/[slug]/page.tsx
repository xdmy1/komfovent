import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Cta from "@/components/Cta";
import Gallery from "@/components/Gallery";
import StickyOffer from "@/components/StickyOffer";
import { getSeries, isSeries, mainFlow, seriesKeys, seriesLabel } from "@/lib/catalog";
import { isLocale, locales } from "@/lib/i18n";

// Every series and model is prerendered at build time, so the page content is already static.
export const instant = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => seriesKeys.flatMap((series) => getSeries(series).models.map((m) => ({ lang, series, slug: m.slug }))));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[series]/[slug]">): Promise<Metadata> {
  const { lang, series, slug } = await params;
  if (!isLocale(lang) || !isSeries(series)) return {};
  const m = getSeries(series).models.find((x) => x.slug === slug);
  if (!m) return {};
  return { title: `${m.name} — Komfovent Moldova`, description: m.features.slice(0, 3).map((f) => f[lang]).join(". ") };
}

const L = {
  ro: {
    flowMax: "Debit maxim de aer", flowNom: "Debit nominal (ErP 2018)", flowRef: "Debit de referință", flow: "Debit de aer", eff: "Recuperare de căldură", energy: "Clasă energetică", noise: "Presiune sonoră la 3 m", lwa: "Putere sonoră (LWA)",
    hx: "Schimbător de căldură", mount: "Montaj", control: "Automatizare", dims: "Dimensiuni (L×Î×l)", weight: "Greutate", voltage: "Tensiune de alimentare", heater: "Încălzitor electric", fan: "Putere ventilatoare (max.)", spi: "Consum specific (SPI)",
    filterDims: "Dimensiuni filtre", filterSupply: "Filtru introducere", filterExhaust: "Filtru evacuare", panel: "Grosime panou", maint: "Spațiu de deservire", ducts: "Racorduri tubulatură",
    features: "Caracteristici", specs: "Specificații tehnice", docs: "Documentație", datasheet: "Fișă tehnică (PDF, EN)", acc: "Accesorii", related: "Modele apropiate", offer: "Cere o ofertă", offerShort: "Cere ofertă", all: "Toate modelele", isNew: "Nou",
  },
  ru: {
    flowMax: "Максимальный расход воздуха", flowNom: "Номинальный расход (ErP 2018)", flowRef: "Референсный расход", flow: "Расход воздуха", eff: "Рекуперация тепла", energy: "Класс энергоэффективности", noise: "Звуковое давление на 3 м", lwa: "Звуковая мощность (LWA)",
    hx: "Теплообменник", mount: "Монтаж", control: "Автоматика", dims: "Габариты (Ш×В×Д)", weight: "Вес", voltage: "Напряжение питания", heater: "Электрический нагреватель", fan: "Мощность вентиляторов (макс.)", spi: "Удельное потребление (SPI)",
    filterDims: "Размеры фильтров", filterSupply: "Приточный фильтр", filterExhaust: "Вытяжной фильтр", panel: "Толщина панели", maint: "Зона обслуживания", ducts: "Подключение воздуховодов",
    features: "Особенности", specs: "Технические характеристики", docs: "Документация", datasheet: "Техническое описание (PDF, EN)", acc: "Аксессуары", related: "Похожие модели", offer: "Получить предложение", offerShort: "Запросить", all: "Все модели", isNew: "Новинка",
  },
} as const;

type Row = [label: string, value: string | number | null, unit?: string];

const Arrow = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 16 10" width="16" height="10" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden className={className}>
    <path d="M0 5h15M11 1l4 4-4 4" />
  </svg>
);

function SpecTable({ rows, className }: { rows: Row[]; className?: string }) {
  return (
    <table className={`pd-specs ${className ?? ""}`}>
      <tbody>
        {rows.map(([k, v, unit]) => (
          <tr key={k}>
            <th scope="row">{k}</th>
            <td>
              {v}
              {unit && <span className="pd-unit">{unit}</span>}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default async function ProductPage({ params }: PageProps<"/[lang]/[series]/[slug]">) {
  const { lang, series, slug } = await params;
  if (!isLocale(lang) || !isSeries(series)) notFound();
  const s = getSeries(series);
  const m = s.models.find((x) => x.slug === slug);
  if (!m) notFound();
  const c = L[lang];
  const flow = mainFlow(m, series);
  const times = (v: string | null) => v?.replace(/(\d)\s*[x×]\s*(?=[\dØ])/gi, "$1 × ") ?? null;

  // The figure Komfovent leads with first, then whatever else this model really has, up to four.
  const leadsWithMax = flow === m.flowMax;
  const key = (
    [
      [leadsWithMax ? c.flowMax : c.flowNom, flow, "m³/h"],
      [c.eff, m.eff, "%"],
      [c.energy, m.energy],
      [c.noise, m.lpa, "dB(A)"],
      [c.flowMax, leadsWithMax ? null : m.flowMax, "m³/h"],
      [c.weight, m.weight, "kg"],
    ] as Row[]
  )
    .filter(([, v]) => v != null)
    .slice(0, 4);

  const specs = (
    [
      [c.flowMax, m.flowMax, "m³/h"],
      [c.flowNom, m.flowNom, "m³/h"],
      [c.flowRef, m.flowRef, "m³/h"],
      [c.eff, m.eff, "%"],
      [c.energy, m.energy],
      [c.hx, m.hx?.[lang] ?? null],
      [c.mount, m.mount?.[lang] ?? null],
      [c.control, m.control],
      [c.dims, times(m.dims), "mm"],
      [c.weight, m.weight, "kg"],
      [c.lwa, m.lwa, "dB(A)"],
      [c.noise, m.lpa, "dB(A)"],
      [c.voltage, m.voltage, /v$/i.test(m.voltage ?? "") ? undefined : "V"],
      [c.heater, m.heaterKw, "kW"],
      [c.fan, m.fanMaxW, "W"],
      [c.spi, m.spi, "W/(m³/h)"],
      [c.ducts, times(m.ducts)],
      [c.filterDims, times(m.filterDims), "mm"],
      [c.filterSupply, m.filterSupply],
      [c.filterExhaust, m.filterExhaust],
      [c.panel, m.panel, "mm"],
      [c.maint, m.maintenance, "mm"],
    ] as Row[]
  ).filter(([, v]) => v != null && v !== "");
  const half = Math.ceil(specs.length / 2);

  const related = s.models
    .filter((x) => x.slug !== m.slug && x.sub === m.sub)
    .sort((a, b) => Math.abs((mainFlow(a, series) ?? 0) - (flow ?? 0)) - Math.abs((mainFlow(b, series) ?? 0) - (flow ?? 0)))
    .slice(0, 4);
  const images = m.gallery.length ? m.gallery : m.image ? [m.image] : [];
  const docs = [...(m.datasheet ? [{ name: c.datasheet, url: m.datasheet }] : []), ...m.manuals];
  const offerHref = `/${lang}/contact?model=${encodeURIComponent(m.name)}`;

  // "Domekt R 400 V C6M" is set as two lines: the family, then the designation.
  const family = seriesLabel[series].split(" ")[0];
  const designation = m.name.startsWith(`${family} `) ? m.name.slice(family.length + 1) : null;

  return (
    <main className="pd paper page-white">
      <section className="glow-tr pt-[var(--header-h)]">
        <div className="wrap pd-hero">
          <div className="pd-head">
            <p className="pd-in flex items-center gap-5">
              <Link href={`/${lang}/${series}`} className="pd-back">
                <Arrow className="pd-back-arrow" />
                <span className="link-quiet">{seriesLabel[series]}</span>
              </Link>
              {m.isNew && <span className="label text-champagne">{c.isNew}</span>}
            </p>
            <h1 className="display pd-name pd-in" style={{ ["--d" as string]: "80ms" }}>
              {designation ? (
                <>
                  <span className="block">{family}</span>
                  <span className="block">{designation}</span>
                </>
              ) : (
                m.name
              )}
            </h1>
          </div>

          <div className="pd-stage">
            <Gallery images={images} alt={m.name} />
          </div>

          <dl className="pd-figs pd-in" style={{ ["--d" as string]: "240ms" }}>
            {key.map(([k, v, unit], i) => (
              <div key={k} className="figure">
                <dd className="figure-num">
                  <span className={i === 0 ? "metal" : undefined}>{v}</span>
                  {unit && <span className="figure-unit">{unit}</span>}
                </dd>
                <dt className="figure-label">{k}</dt>
              </div>
            ))}
          </dl>

          <div className="pd-actions pd-in" style={{ ["--d" as string]: "160ms" }} data-offer-anchor>
            <Link href={offerHref} className="btn-primary btn-block sm:inline-flex sm:w-auto">
              {c.offer}
            </Link>
            {m.datasheet && (
              <a href={m.datasheet} target="_blank" rel="noopener" className="link">
                {c.datasheet}
              </a>
            )}
          </div>
        </div>
      </section>

      {m.features.length > 0 && (
        <section className="wrap pd-split pt-[clamp(88px,11vw,184px)]">
          <h2 className="display display-lg pd-sticky" data-reveal="lines">
            <span className="ln">
              <span>{c.features}</span>
            </span>
          </h2>
          <ul className="pd-features">
            {m.features.map((f, i) => (
              <li key={f.ro} data-reveal style={{ ["--d" as string]: `${Math.min(i, 8) * 40}ms` }}>
                {f[lang]}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="glow-l mt-[clamp(72px,8vw,136px)] py-[clamp(72px,9vw,152px)]">
        <div className="wrap">
          <h2 className="display display-lg" data-reveal="lines">
            <span className="ln">
              <span>{c.specs}</span>
            </span>
          </h2>
          <span className="hairline mt-[clamp(32px,4vw,64px)]" data-reveal="line" />
          <div className="pd-specs-grid" data-reveal style={{ ["--d" as string]: "120ms" }}>
            <SpecTable rows={specs.slice(0, half)} />
            <SpecTable rows={specs.slice(half)} />
          </div>
        </div>
      </section>

      {(docs.length > 0 || m.accessories.length > 0) && (
        <section className="wrap pd-split pd-split-even pt-[clamp(40px,5vw,88px)]">
          {docs.length > 0 && (
            <div>
              <h2 className="display display-md" data-reveal>
                {c.docs}
              </h2>
              <ul className="pd-rows mt-8" data-reveal style={{ ["--d" as string]: "100ms" }}>
                {docs.map((d) => (
                  <li key={d.url}>
                    <a href={d.url} target="_blank" rel="noopener" className="pd-doc">
                      <span>{d.name}</span>
                      <span className="pd-doc-meta">
                        PDF
                        <Arrow />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {m.accessories.length > 0 && (
            <details className="pd-acc" data-reveal>
              <summary>
                <span className="display display-md">{c.acc}</span>
                <span className="pd-acc-count">{m.accessories.length}</span>
                <span className="pd-plus" aria-hidden />
              </summary>
              <ul className="pd-rows">
                {m.accessories.map((a, i) => (
                  <li key={i} className="pd-acc-row">
                    <span>{a.name[lang]}</span>
                    {a.model && <span className="pd-acc-model">{a.model}</span>}
                  </li>
                ))}
              </ul>
            </details>
          )}
        </section>
      )}

      {related.length > 0 && (
        <section className="wrap pt-[clamp(96px,12vw,200px)]">
          <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-4">
            <h2 className="display display-lg" data-reveal="lines">
              <span className="ln">
                <span>{c.related}</span>
              </span>
            </h2>
            <Link href={`/${lang}/${series}#modele`} className="link" data-reveal="fade">
              {c.all}
            </Link>
          </div>
          <div className="pd-related">
            {related.map((r, i) => (
              <Link key={r.slug} href={`/${lang}/${series}/${r.slug}`} className="pd-rel" data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
                <span className="plate-sm">{r.image && <Image src={`/products/${r.image}`} alt={r.name} fill sizes="(min-width:1024px) 25vw, 50vw" />}</span>
                <h3 className="display display-sm pd-rel-name">{r.name}</h3>
                <p className="pd-rel-spec">{[mainFlow(r, series) != null ? `${mainFlow(r, series)} m³/h` : null, r.eff != null ? `${r.eff}%` : null, r.energy].filter(Boolean).join(" · ")}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div data-offer-end>
        <Cta lang={lang} model={m.name} />
      </div>
      <StickyOffer name={m.name} href={offerHref} label={c.offerShort} />
    </main>
  );
}
