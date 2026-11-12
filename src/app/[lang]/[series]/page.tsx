import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Catalog, { Lit } from "@/components/Catalog";
import outlines from "@/components/catalog-lit.json";
import Cta from "@/components/Cta";
import Marks from "@/components/Marks";
import { getSeries, isSeries, mainFlow, seriesKeys, seriesLabel, toCard } from "@/lib/catalog";
import { isLocale, locales } from "@/lib/i18n";

// Every series and model is prerendered at build time, so the page content is already static.
export const instant = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => seriesKeys.map((series) => ({ lang, series })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[series]">): Promise<Metadata> {
  const { lang, series } = await params;
  if (!isLocale(lang) || !isSeries(series)) return {};
  const s = getSeries(series);
  return { title: `${seriesLabel[series]} — Komfovent Moldova`, description: s.intro[0]?.[lang] ?? s.heroTitle[lang] };
}

const L = {
  ro: {
    range: "Debit de aer",
    models: "Modele",
    eff: "Recuperare până la",
    ctl: "Automatizare",
    see: "Vezi modelele",
    types: "Tipuri de unități",
    seeType: (x: string) => `Vezi modelele ${x}`,
    count: (n: number) => (n === 1 ? "1 model" : n === 0 || (n % 100 >= 1 && n % 100 <= 19) ? `${n} modele` : `${n} de modele`),
    catalog: "Toate modelele",
    adv: "Avantaje",
    apps: "Unde se montează",
  },
  ru: {
    range: "Расход воздуха",
    models: "Моделей",
    eff: "Рекуперация до",
    ctl: "Автоматика",
    see: "Смотреть модели",
    types: "Типы установок",
    seeType: (x: string) => `Смотреть модели ${x}`,
    count: (n: number) => `${n} ${n % 10 === 1 && n % 100 !== 11 ? "модель" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? "модели" : "моделей"}`,
    catalog: "Все модели",
    adv: "Преимущества",
    apps: "Где устанавливают",
  },
} as const;

/** Outline of each unit inside its white-background JPEG (CSS polygon, percent). */
const outline = (image: string | null) => (image ? ((outlines as Record<string, string>)[image] ?? null) : null);

const heroUnit = { domekt: "domekt-r-400-v.jpg", "verso-standard": "verso-r-3000-u.jpg" } as const;
const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });

export default async function SeriesPage({ params }: PageProps<"/[lang]/[series]">) {
  const { lang, series } = await params;
  if (!isLocale(lang) || !isSeries(series)) notFound();
  const s = getSeries(series);
  const c = L[lang];

  // Komfovent's own one-line description, without repeating the series name that the H1 already sets
  const stripped = s.heroTitle[lang].replace(/^DOMEKT\s*[–—-]\s*/, "");
  const line = series === "domekt" ? stripped.charAt(0).toUpperCase() + stripped.slice(1) : (s.sections[0]?.title[lang] ?? s.heroTitle[lang]);

  const maxEff = Math.max(0, ...s.models.map((m) => m.eff ?? 0));
  const figures: { num: string; unit?: string; label: string; metal?: boolean }[] = [
    ...(s.range ? [{ num: `${s.range.min}–${s.range.max}`, unit: "m³/h", label: c.range }] : []),
    { num: String(s.models.length), label: c.models },
    maxEff ? { num: String(maxEff), unit: "%", label: c.eff, metal: true } : { num: s.control.systems.join(" · "), label: c.ctl, metal: true },
  ];

  const subtypes = s.subtypes
    .map((t) => {
      const own = s.models.filter((m) => m.sub.toLowerCase() === t.code);
      const flows = own.map((m) => mainFlow(m, series)).filter((v): v is number => v != null);
      // Komfovent's cut-away render where it survives on black; otherwise a real photo of a model of that type
      const render = outline(t.image) ? t.image : null;
      const photo = render ?? own.find((m) => outline(m.image))?.image ?? null;
      return { ...t, sub: t.code.toUpperCase(), n: own.length, min: Math.min(...flows), max: Math.max(...flows), hasFlow: flows.length > 0, photo, mono: render != null };
    })
    .filter((t) => t.n > 0);

  const controlTitle = s.sections[1]?.title[lang];

  return (
    <main className="paper page-white">
      <noscript>
        <style>{".lit-glow,.lit img{opacity:1!important}"}</style>
      </noscript>
      {/* hero: the name, one line, the unit, three real figures */}
      <section className="s-hero">
        <div className="wrap">
          <div className="s-hero-grid">
            <h1 className="display display-xl s-name s-in">{seriesLabel[series]}</h1>
            <div className="s-hero-copy">
              <p className="lead s-in" style={d(120)}>
                {line}
              </p>
              <div className="s-hero-actions s-in" style={d(220)}>
                <Link href={`/${lang}/contact`} className="btn-primary">
                  {lang === "ru" ? "Получить консультацию" : "Cere o consultație"}
                </Link>
                <a href="#modele" className="link">
                  {c.see}
                </a>
              </div>
            </div>
            <div className="s-hero-plate paper s-in" style={d(160)}>
              <Lit image={heroUnit[series]} outline={outline(heroUnit[series])} alt={seriesLabel[series]} sizes="(min-width:1024px) 56vw, 100vw" priority />
            </div>
            <dl className="s-facts">
              {figures.map((f, i) => (
                <div key={f.label} className="s-fact s-in" style={d(260 + i * 40)}>
                  <dt className="label">{f.label}</dt>
                  <dd className={`figure-num${f.metal ? " metal" : ""}`}>
                    {f.num}
                    {f.unit && <span className="figure-unit">{f.unit}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <Marks lang={lang} set={series} />

      {/* subtypes: a typographic comparison, each with its cut-away */}
      <section className="s-sec bg-black">
        <div className="wrap">
          <div className="s-head">
            <h2 className="display display-lg" data-reveal="lines">
              <span className="ln">
                <span>{c.types}</span>
              </span>
            </h2>
            {s.intro[0] && (
              <p className="s-body" data-reveal style={d(120)}>
                {s.intro[0][lang]}
              </p>
            )}
          </div>
          <div className="s-types" style={{ ["--n" as string]: subtypes.length }}>
            {subtypes.map((t, i) => (
              <article key={t.code} className="s-type" data-reveal style={d(i * 120)}>
                {t.photo && <Lit image={t.photo} outline={outline(t.photo)} alt={t.title[lang]} sizes="(min-width:900px) 30vw, 100vw" mono={t.mono} />}
                <h3 className="display display-md s-type-title">{t.title[lang]}</h3>
                <p className="s-type-meta">
                  <b>{c.count(t.n)}</b>
                  {t.hasFlow && (
                    <>
                      {" · "}
                      {t.min === t.max ? t.min : `${t.min}–${t.max}`} m³/h
                    </>
                  )}
                </p>
                <ul className="s-rows">
                  {t.bullets.map((b) => (
                    <li key={b.ro}>{b[lang]}</li>
                  ))}
                </ul>
                <a href="#modele" data-catalog-sub={t.sub} className="link">
                  {c.seeType(t.sub)}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* catalogue */}
      <section id="modele" className="s-sec s-catalog paper">
        <div className="wrap">
          <h2 className="display display-lg" data-reveal="lines">
            <span className="ln">
              <span>{c.catalog}</span>
            </span>
          </h2>
          <Catalog lang={lang} base={`/${lang}/${series}`} models={s.models.map((m) => ({ ...toCard(m, series), weight: m.weight, outline: outline(m.image) }))} />
        </div>
      </section>

      {/* advantages: quiet ruled rows */}
      <section className="s-sec glow-l">
        <div className="wrap">
          <h2 className="display display-lg" data-reveal="lines">
            <span className="ln">
              <span>{c.adv}</span>
            </span>
          </h2>
          <div className="s-adv">
            {s.advantages.map((g) => (
              <div key={g.group.ro}>
                <div className="hairline" data-reveal="line" />
                <div className="s-adv-row">
                  <h3 className="display display-md" data-reveal>
                    {g.group[lang]}
                  </h3>
                  <ul className="s-adv-list" data-reveal style={d(100)}>
                    {g.items.map((it) => (
                      <li key={it.text.ro}>{it.text[lang]}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* control + applications: editorial text */}
      <section className="s-sec bg-black">
        <div className="wrap">
          <div className="s-ctl">
            <div>
              {controlTitle && (
                <h2 className="display display-lg" data-reveal>
                  {controlTitle}
                </h2>
              )}
              <div className="s-ctl-sys" data-reveal style={d(100)}>
                <span className="figure-num">{s.control.systems.join(" · ")}</span>
                <span className="figure-label">{c.ctl}</span>
              </div>
            </div>
            <div data-reveal style={d(160)}>
              <div className="s-body">
                {s.control.description.map((p) => (
                  <p key={p.ro}>{p[lang]}</p>
                ))}
              </div>
              <ul className="s-methods">
                {s.control.methods.map((x) => (
                  <li key={x.ro} className="label">
                    {x[lang]}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="s-apps">
            <h2 className="display display-md" data-reveal>
              {c.apps}
            </h2>
            <ul className="s-apps-list" data-reveal style={d(100)}>
              {s.applications.map((a) => (
                <li key={a.ro} className="display display-md">
                  {a[lang]}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Cta lang={lang} />
    </main>
  );
}
