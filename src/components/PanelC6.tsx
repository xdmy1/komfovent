"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";

/* The eight modes and their factory intensities, from the official C6 manual (C6-18-04, §2.4.3). */
const modes = [
  { sup: 20, eta: 20, ro: ["Minim", "Când nu e nimeni acasă sau sunt puțini oameni."], ru: ["Минимальный", "Когда никого нет дома или людей мало."] },
  { sup: 50, eta: 50, ro: ["Normal", "Pentru o zi obișnuită, cu toată familia."], ru: ["Нормальный", "Для обычного дня, когда дома вся семья."] },
  { sup: 70, eta: 70, ro: ["Intensiv", "Când ai musafiri și în casă sunt mai mulți oameni."], ru: ["Интенсивный", "Когда пришли гости и людей больше обычного."] },
  { sup: 100, eta: 100, ro: ["Maxim", "Când vrei să aerisești repede."], ru: ["Максимальный", "Когда нужно быстро проветрить."] },
  { sup: 80, eta: 20, ro: ["Bucătărie", "Când gătești cu hota pornită: intră mai mult aer și hota trage mai bine."], ru: ["Кухня", "Когда готовите с включённой вытяжкой: притока больше, и вытяжка тянет лучше."] },
  { sup: 60, eta: 50, ro: ["Șemineu", "Când aprinzi focul: puțină presiune în plus ajută fumul să iasă pe coș."], ru: ["Камин", "Когда разжигаете камин: небольшой подпор помогает дыму уходить в трубу."] },
  { sup: 80, eta: 80, ro: ["Prioritate", "Pornește ventilația la 80%, indiferent de celelalte setări."], ru: ["Приоритет", "Включает вентиляцию на 80%, независимо от других настроек."] },
  { sup: 20, eta: 20, ro: ["Vacanță", "Când pleci pentru mult timp: aerisește câte 30 de minute, de câteva ori pe zi."], ru: ["Отпуск", "Когда уезжаете надолго: проветривает по 30 минут несколько раз в день."] },
] as const;

const L = {
  ro: { sup: "Aer introdus", eta: "Aer evacuat", pick: "Regim de lucru" },
  ru: { sup: "Приток", eta: "Вытяжка", pick: "Режим работы" },
} as const;

export default function PanelC6({ lang }: { lang: Locale }) {
  const [i, setI] = useState(4);
  const m = modes[i];
  const c = L[lang];
  const C = 2 * Math.PI * 62;
  return (
    <div className="c6">
      <div className="c6-device" aria-hidden>
        <div className="c6-screen">
          <span className="c6-time">12:30</span>
          <svg viewBox="0 0 160 160">
            <circle cx="80" cy="80" r="62" className="c6-track" />
            <circle cx="80" cy="80" r="62" className="c6-ring" strokeDasharray={`${(C * m.sup) / 100} ${C}`} transform="rotate(-90 80 80)" />
            <path d="M80 50 L108 74 H100 V98 H60 V74 H52 Z" className="c6-home" />
          </svg>
          <span className="c6-mode">{m[lang][0]}</span>
          <span className="c6-keys"><i>{lang === "ru" ? "ЭКО" : "ECO"}</i><i>{lang === "ru" ? "АВТО" : "AUTO"}</i></span>
        </div>
        <span className="c6-brand">komfovent</span>
      </div>
      <div className="c6-side">
        <div className="c6-modes" role="group" aria-label={c.pick}>
          {modes.map((x, n) => (
            <button key={x.ro[0]} type="button" aria-pressed={n === i} onClick={() => setI(n)}>{x[lang][0]}</button>
          ))}
        </div>
        <div className="c6-info" aria-live="polite">
          <p>{m[lang][1]}</p>
          <dl>
            <div className="flow-sup"><dt>{c.sup}</dt><dd><i style={{ width: `${m.sup}%` }} /><b>{m.sup}%</b></dd></div>
            <div className="flow-eta"><dt>{c.eta}</dt><dd><i style={{ width: `${m.eta}%` }} /><b>{m.eta}%</b></dd></div>
          </dl>
        </div>
      </div>
    </div>
  );
}
