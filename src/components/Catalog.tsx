"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { dec, mountName, type Card, type Mount } from "@/lib/catalog-shared";
import type { Locale } from "@/lib/i18n";

type Sub = Card["sub"];
type Sort = "flowMax" | "eff" | "lpa" | "t15" | "weight";

const L = {
  ro: {
    all: "Toate", types: { R: "R, rotor", CF: "CF, plăci", S: "S, doar introducere" }, type: "Schimbător de căldură", mount: "Montaj", view: "Afișare", cards: "Poze", table: "Tabel de comparat",
    n: (n: number) => (n === 1 ? "1 model" : n < 20 ? `${n} modele` : `${n} de modele`), none: "Niciun model cu aceste filtre.", reset: "Arată toate modelele", isNew: "Nou", sheet: "Fișa PDF",
    h: { name: "Model", flowMax: "Debit max., m³/h", eff: "Recuperare, %", t15: "Aer în cameră la −15 °C afară", lpa: "Zgomot la 3 m, dB(A)", energy: "Clasă", dims: "L×Î×A, mm", weight: "Masă, kg" }, rec: "recuperare",
  },
  ru: {
    all: "Все", types: { R: "R, ротор", CF: "CF, пластины", S: "S, только приток" }, type: "Теплообменник", mount: "Монтаж", view: "Вид", cards: "Фото", table: "Таблица сравнения",
    n: (n: number) => { const a = n % 10, b = n % 100; return `${n} ${a === 1 && b !== 11 ? "модель" : a > 1 && a < 5 && (b < 10 || b > 20) ? "модели" : "моделей"}`; }, none: "Нет моделей с такими фильтрами.", reset: "Показать все модели", isNew: "Новинка", sheet: "PDF",
    h: { name: "Модель", flowMax: "Макс. расход, м³/ч", eff: "Рекуперация, %", t15: "Воздух в комнату при −15 °C", lpa: "Шум на 3 м, дБ(А)", energy: "Класс", dims: "Ш×В×Д, мм", weight: "Масса, кг" }, rec: "рекуперация",
  },
} as const;

const unit = { ro: "m³/h", ru: "м³/ч" } as const;

export function CatalogFromUrl(props: { lang: Locale; cards: Card[] }) {
  const q = useSearchParams().get("tip");
  const tip = q === "R" || q === "CF" || q === "S" ? q : null;
  return <Catalog key={tip ?? "all"} {...props} initial={tip} />;
}

export default function Catalog({ lang, cards, initial = null }: { lang: Locale; cards: Card[]; initial?: Sub | null }) {
  const c = L[lang];
  const [sub, setSub] = useState<Sub | null>(initial);
  const [mount, setMount] = useState<Mount | null>(null);
  const [table, setTable] = useState(false);
  const [sort, setSort] = useState<{ k: Sort; up: boolean }>({ k: "flowMax", up: true });

  const list = useMemo(() => {
    const l = cards.filter((m) => (!sub || m.sub === sub) && (!mount || m.mount === mount));
    return l.sort((a, b) => {
      const x = a[sort.k], y = b[sort.k];
      if (x == null || y == null) return x == null ? (y == null ? 0 : 1) : -1;
      return sort.up ? x - y : y - x;
    });
  }, [cards, sub, mount, sort]);

  const col = (k: Sort) => (
    <th scope="col" aria-sort={sort.k === k ? (sort.up ? "ascending" : "descending") : undefined}>
      <button type="button" onClick={() => setSort((s) => ({ k, up: s.k === k ? !s.up : k !== "eff" && k !== "t15" }))}>{c.h[k]}</button>
    </th>
  );

  return (
    <div className="cat">
      <div className="cat-bar">
        <fieldset className="choice">
          <legend>{c.type}</legend>
          <button type="button" aria-pressed={!sub} onClick={() => setSub(null)}>{c.all}</button>
          {(["R", "CF", "S"] as const).map((k) => (
            <button key={k} type="button" aria-pressed={sub === k} onClick={() => setSub(sub === k ? null : k)}>{c.types[k]}</button>
          ))}
        </fieldset>
        <fieldset className="choice">
          <legend>{c.mount}</legend>
          <button type="button" aria-pressed={!mount} onClick={() => setMount(null)}>{c.all}</button>
          {(["vertical", "horizontal", "flat"] as const).map((k) => (
            <button key={k} type="button" aria-pressed={mount === k} onClick={() => setMount(mount === k ? null : k)}>{mountName[k][lang]}</button>
          ))}
        </fieldset>
        <fieldset className="choice cat-view">
          <legend>{c.view}</legend>
          <button type="button" aria-pressed={!table} onClick={() => setTable(false)}>{c.cards}</button>
          <button type="button" aria-pressed={table} onClick={() => setTable(true)}>{c.table}</button>
        </fieldset>
      </div>
      <p className="cat-n" aria-live="polite">{c.n(list.length)}</p>

      {!list.length ? (
        <p className="cat-none">{c.none} <button type="button" className="link" onClick={() => { setSub(null); setMount(null); }}>{c.reset}</button></p>
      ) : table ? (
        <div className="cat-scroll" tabIndex={0} role="region" aria-label={c.table}>
          <table className="cat-table">
            <thead>
              <tr>
                <th scope="col">{c.h.name}</th>
                {col("flowMax")}{col("eff")}{col("t15")}{col("lpa")}
                <th scope="col">{c.h.energy}</th>
                <th scope="col">{c.h.dims}</th>
                {col("weight")}
                <th scope="col"><span className="sr">PDF</span></th>
              </tr>
            </thead>
            <tbody>
              {list.map((m) => (
                <tr key={m.slug}>
                  <th scope="row"><Link href={`/${lang}/domekt/${m.slug}`}>{m.name}</Link></th>
                  <td>{m.flowMax}</td>
                  <td>{m.eff ?? "–"}</td>
                  <td>{m.t15 != null ? `${dec(m.t15)} °C` : "–"}</td>
                  <td>{m.lpa ?? "–"}</td>
                  <td>{m.energy ?? "–"}</td>
                  <td>{m.dims?.replace(/x/g, "×") ?? "–"}</td>
                  <td>{m.weight ?? "–"}</td>
                  <td><a href={m.pdf} target="_blank" rel="noopener" className="link">{c.sheet}</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <ul className="prods">
          {list.map((m, i) => (
            <li key={m.slug} className="prod">
              <Link href={`/${lang}/domekt/${m.slug}`}>
                <span className="prod-img"><Image src={`/products/${m.image}`} alt="" width={501} height={396} sizes="(min-width:1100px) 25vw, (min-width:700px) 33vw, 50vw" priority={i < 4} /></span>
                <strong>{m.name}{m.isNew && <em>{c.isNew}</em>}</strong>
                <span>{m.flowMax} {unit[lang]}{m.eff != null && `, ${c.rec} ${m.eff}%`}</span>
              </Link>
              <a href={m.pdf} target="_blank" rel="noopener" className="link" aria-label={`${c.sheet} ${m.name}`}>{c.sheet}</a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
