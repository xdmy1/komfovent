"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Card, Mount } from "@/lib/catalog-shared";
import type { Locale } from "@/lib/i18n";

/*
 * First estimate for a home. The air flow is the largest of three common design values:
 *   30 m³/h per person · 0.35 of the volume per hour (2.7 m ceilings) · extract: kitchen 60 + 50 per bathroom.
 * A unit fits when that flow is at most 70 % of its maximum: the reference point at which Komfovent
 * (and EU 1253/1254) states recovery and power use. Smallest first.
 * Season for Chișinău: 166 heating days, average +0.6 °C; heat of air 0.34 Wh/(m³·K); indoor +22 °C.
 */
const HEIGHT = 2.7;
const season = (flow: number, eff: number) => Math.round((0.34 * flow * (22 - 0.6) * 24 * 166 * (eff / 100)) / 1000 / 50) * 50;

const L = {
  ro: {
    area: "Suprafața", people: "Persoane", baths: "Băi", where: "Unde stă unitatea",
    any: "Nu știu", wall: "Pe perete sau pe podea", ceil: "Sub tavan",
    need: "Ai nevoie de aproximativ", why: { p: "Contează numărul de persoane: 30 m³/h pentru fiecare.", v: "Contează volumul casei: 0,35 schimburi de aer pe oră.", e: "Contează baia și bucătăria: de acolo se scoate cel mai mult aer." },
    fit: "Se potrivesc", load: "lucrează la", of: "din capacitate", none: "Pentru montajul ales nu avem o singură unitate suficient de mare. Lasă-ne datele și îți propunem o soluție.",
    save: "Căldură recuperată într-o iarnă", kwh: "kWh", price: "Prețul tău pentru 1 kWh", lei: "lei", money: "adică circa",
    note: "Calcul orientativ. Proiectul final îl facem după planul casei, cu lungimea traseelor și nivelul de zgomot.",
    how: "Cum calculăm", send: "Trimite calculul unui specialist", msg: (a: number, p: number, b: number, q: number) => `Calcul de pe site: ${a} m², ${p} pers., ${b} băi, circa ${q} m³/h.`,
    less: "mai puțin", more: "mai mult",
  },
  ru: {
    area: "Площадь", people: "Человек", baths: "Санузлы", where: "Где стоит установка",
    any: "Не знаю", wall: "На стене или на полу", ceil: "Под потолком",
    need: "Вам нужно примерно", why: { p: "Решает число людей: 30 м³/ч на каждого.", v: "Решает объём дома: 0,35 воздухообмена в час.", e: "Решают санузлы и кухня: оттуда удаляется больше всего воздуха." },
    fit: "Подходят", load: "работает на", of: "мощности", none: "Для такого монтажа нет одной достаточно мощной установки. Оставьте данные, и мы предложим решение.",
    save: "Тепло, возвращённое за зиму", kwh: "кВт·ч", price: "Ваша цена за 1 кВт·ч", lei: "лей", money: "то есть около",
    note: "Расчёт ориентировочный. Окончательный проект делаем по плану дома, с длиной трасс и уровнем шума.",
    how: "Как мы считаем", send: "Отправить расчёт специалисту", msg: (a: number, p: number, b: number, q: number) => `Расчёт с сайта: ${a} м², ${p} чел., санузлов ${b}, около ${q} м³/ч.`,
    less: "меньше", more: "больше",
  },
} as const;

const unit = { ro: "m³/h", ru: "м³/ч" } as const;

function Step({ label, value, set, max, c }: { label: string; value: number; set: (n: number) => void; max: number; c: { less: string; more: string } }) {
  return (
    <div className="calc-step">
      <span className="calc-label">{label}</span>
      <div className="stepper">
        <button type="button" onClick={() => set(Math.max(1, value - 1))} disabled={value <= 1} aria-label={`${label}: ${c.less}`}>−</button>
        <output aria-live="polite">{value}</output>
        <button type="button" onClick={() => set(Math.min(max, value + 1))} disabled={value >= max} aria-label={`${label}: ${c.more}`}>+</button>
      </div>
    </div>
  );
}

export default function Calculator({ lang, cards, full }: { lang: Locale; cards: Card[]; full?: boolean }) {
  const c = L[lang];
  const [area, setArea] = useState(120);
  const [people, setPeople] = useState(4);
  const [baths, setBaths] = useState(2);
  const [where, setWhere] = useState<"any" | "wall" | "ceil">("any");
  const [price, setPrice] = useState("");

  const byPeople = people * 30;
  const byVolume = area * HEIGHT * 0.35;
  const byExtract = 60 + baths * 50;
  const raw = Math.max(byPeople, byVolume, byExtract);
  const need = Math.round(raw / 5) * 5;
  const why = raw === byPeople ? c.why.p : raw === byVolume ? c.why.v : c.why.e;

  const okMount = (m: Mount | null) => where === "any" || (where === "ceil" ? m === "flat" : m !== "flat");
  const fits = cards
    .filter((m) => m.eff != null && okMount(m.mount) && !/ E\d$|VSO/.test(m.name) && need <= m.flowMax * 0.7)
    .sort((a, b) => a.flowMax - b.flowMax)
    .slice(0, 3);
  const kwh = fits[0] ? season(need, fits[0].eff!) : null;
  const p = Number(price.replace(",", "."));
  const href = `/${lang}/contact?msg=${encodeURIComponent(c.msg(area, people, baths, need))}${fits[0] ? `&model=${encodeURIComponent(fits[0].name)}` : ""}`;

  return (
    <div className="calc">
      <div className="calc-in">
        <div>
          <label className="calc-label" htmlFor="calc-area">{c.area}</label>
          <p className="calc-area"><output htmlFor="calc-area">{area}</output> {lang === "ru" ? "м²" : "m²"}</p>
          <input id="calc-area" type="range" min={30} max={400} step={5} value={area} onChange={(e) => setArea(+e.target.value)} style={{ ["--p" as string]: `${((area - 30) / 370) * 100}%` }} />
        </div>
        <div className="calc-steps">
          <Step label={c.people} value={people} set={setPeople} max={12} c={c} />
          <Step label={c.baths} value={baths} set={setBaths} max={5} c={c} />
        </div>
        <fieldset className="choice">
          <legend className="calc-label">{c.where}</legend>
          {(["any", "wall", "ceil"] as const).map((k) => (
            <button key={k} type="button" aria-pressed={where === k} onClick={() => setWhere(k)}>{c[k]}</button>
          ))}
        </fieldset>
        <p className="note">{c.note} {!full && <Link href={`/${lang}/calculator`} className="link">{c.how}</Link>}</p>
      </div>

      <div className="calc-out">
        <div className="calc-need" aria-live="polite">
          <p>{c.need}</p>
          <p className="calc-num">{need} <small>{unit[lang]}</small></p>
          <p className="calc-why">{why}</p>
        </div>
        {fits.length ? (
          <>
            <h3>{c.fit}</h3>
            <ul className="calc-fits">
              {fits.map((m) => (
                <li key={m.slug}>
                  <Link href={`/${lang}/domekt/${m.slug}`}>
                    <Image src={`/products/${m.image}`} alt="" width={150} height={119} />
                    <span>
                      <strong>{m.name}</strong>
                      <span>{c.load} {Math.round((need / m.flowMax) * 100)}% {c.of}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="calc-none">{c.none}</p>
        )}
        {kwh != null && (
          <div className="calc-save">
            <p>{c.save}: <strong>≈ {kwh.toLocaleString("ru-RU")} {c.kwh}</strong>{p > 0 && <>, {c.money} <strong>{(Math.round((kwh * p) / 100) * 100).toLocaleString("ru-RU")} {c.lei}</strong></>}</p>
            <label>{c.price} <input inputMode="decimal" value={price} onChange={(e) => setPrice(e.target.value.replace(/[^\d.,]/g, "").slice(0, 6))} placeholder="0,00" /> {c.lei}</label>
          </div>
        )}
        <Link href={href} className="btn">{c.send}</Link>
      </div>
    </div>
  );
}
