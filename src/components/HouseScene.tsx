"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";

/*
 * Section through a house with a balanced ventilation system. Four separate ducts, as on every
 * Komfovent data sheet, in the data sheet's own colours:
 *   ODA outdoor intake (green) · SUP supply (blue) · ETA extract (yellow) · EHA exhaust (brown).
 * Every path below is drawn in the direction the air moves, so the moving dashes show it too.
 */
type Flow = "oda" | "sup" | "eta" | "eha";

const ducts: Record<Flow, string[]> = {
  oda: ["M600 92 V186 Q600 204 618 204 H752 Q770 204 770 222 V404"],
  sup: ["M720 404 V284 Q720 266 702 266 H468 Q450 266 450 284 V330", "M658 266 Q640 266 640 284 V562 Q640 580 622 580 H548 Q530 580 530 592"],
  eta: ["M1150 330 V284 Q1150 266 1132 266 H898 Q880 266 880 284 V404", "M1080 592 Q1080 580 1062 580 H978 Q960 580 960 562 V284 Q960 266 942 266"],
  eha: ["M830 404 V222 Q830 204 848 204 H982 Q1000 204 1000 186 V92"],
};

const order: Flow[] = ["sup", "eta", "oda", "eha"];
const temps = [-23, -15, -10, -5, 0] as const;

const copy = {
  ro: {
    alt: "Secțiune prin casă cu unitatea Domekt și patru conducte separate: aer de afară, aer în camere, aer din baie și bucătărie, aer evacuat.",
    rooms: ["Dormitor", "Baie", "Living", "Bucătărie"],
    legend: {
      oda: ["Aer de afară", "intră în unitate"],
      sup: ["Aer curat", "în dormitor și living"],
      eta: ["Aer folosit", "din baie și bucătărie"],
      eha: ["Aer evacuat", "iese prin acoperiș"],
    },
    outside: "Afară",
    inside: "În camere intră aer de",
    note: "Temperatura aerului după recuperator, din fișa tehnică Domekt R 450 V, cu +22 °C în casă.",
    pick: "Alege temperatura de afară",
  },
  ru: {
    alt: "Разрез дома с установкой Domekt и четырьмя отдельными воздуховодами: воздух с улицы, воздух в комнаты, воздух из ванной и кухни, выброс наружу.",
    rooms: ["Спальня", "Ванная", "Гостиная", "Кухня"],
    legend: {
      oda: ["Воздух с улицы", "входит в установку"],
      sup: ["Чистый воздух", "в спальню и гостиную"],
      eta: ["Отработанный воздух", "из ванной и кухни"],
      eha: ["Выброс", "выходит через крышу"],
    },
    outside: "На улице",
    inside: "В комнаты поступает воздух",
    note: "Температура воздуха после рекуператора, по техническому описанию Domekt R 450 V, при +22 °C в доме.",
    pick: "Выберите температуру на улице",
  },
} as const;

const num = (n: number, sign = false) => `${n < 0 ? "−" : sign && n > 0 ? "+" : ""}${Math.abs(n).toString().replace(".", ",")}`;

function Duct({ flow }: { flow: Flow }) {
  return (
    <g className={`duct duct-${flow}`}>
      {ducts[flow].map((d) => (
        <path key={d} d={d} className="duct-edge" />
      ))}
      {ducts[flow].map((d) => (
        <path key={d} d={d} className="duct-body" />
      ))}
      {ducts[flow].map((d) => (
        <path key={d} d={d} className="duct-air" />
      ))}
    </g>
  );
}

export default function HouseScene({ lang, winter, children }: { lang: Locale; winter: number[]; children: React.ReactNode }) {
  const c = copy[lang];
  const [i, setI] = useState(1);
  const [focus, setFocus] = useState<Flow | null>(null);
  const inside = winter[i];

  return (
    <section className="hero">
      <div className="hero-sky">
        <div className="wrap hero-grid">
          <div className="hero-text">{children}</div>
          <svg className={`house${focus ? ` is-${focus}` : ""}`} viewBox="205 40 1190 762" role="img" aria-label={c.alt}>
            {/* shell: everything solid is one silhouette, rooms are cut out of it */}
            <path className="h-shell" d="M800 48 L1390 288 L1378 316 L1350 305 V802 H250 V305 L222 316 L210 288 Z" />
            <path className="h-attic" d="M800 78 L1322 291 V300 H278 V291 Z" />
            <path className="h-insul" d="M278 300 H1322 V318 H278 Z" />
            <g className="h-room">
              <rect x="274" y="318" width="348" height="212" />
              <rect x="658" y="318" width="284" height="212" />
              <rect x="978" y="318" width="348" height="212" />
              <rect x="274" y="550" width="514" height="240" />
              <rect x="804" y="550" width="522" height="240" />
            </g>
            <g className="h-shaft">
              <rect x="622" y="318" width="36" height="232" />
              <rect x="942" y="318" width="36" height="232" />
            </g>
            {/* windows in the outer walls, gap under the inner door: that is how air crosses the house */}
            <g className="h-glass">
              <rect x="250" y="368" width="24" height="96" />
              <rect x="1326" y="368" width="24" height="70" />
              <rect x="250" y="608" width="24" height="112" />
              <rect x="1326" y="608" width="24" height="80" />
            </g>
            <rect className="h-door" x="788" y="640" width="16" height="138" />
            <rect className="h-gap" x="788" y="778" width="16" height="12" />

            {/* furniture */}
            <g className="f">
              <path className="f-wood" d="M300 452h12v78h-12zM312 502h214v10H312zM514 512h10v18h-10z" />
              <path className="f-soft" d="M312 482h206q8 0 8 8v12H312z" />
              <path className="f-white" d="M318 468h44q6 0 6 6v8h-56v-8q0-6 6-6z" />
              <path className="f-dark" d="M382 476h132q12 0 12 12v14H382z" />
              <path className="f-wood" d="M546 494h48v36h-48z" />
              <path className="f-dark" d="M568 474h4v20h-4z" />
              <path className="f-soft" d="M558 456h24l6 20h-36z" />
              <path className="f-white" d="M1150 474h158q4 0 4 5 0 42-34 42h-94q-34 0-34-42 0-5 4-5z" />
              <path className="f-dark" d="M1178 521h10v9h-10zM1274 521h10v9h-10zM1294 440h4v34h-4zM1278 438h20v4h-20z" />
              <path className="f-wood" d="M1006 482h70v48h-70z" />
              <path className="f-white" d="M1000 474h82v9h-82z" />
              <path className="f-glass" d="M1012 388h58v64h-58z" />
              <path className="f-dark" d="M322 716q0-12 12-12h176q12 0 12 12v46H322z" />
              <path className="f-soft" d="M306 734q0-10 10-10h14v40h184v-40h14q10 0 10 10v44H306z" />
              <path className="f-dark" d="M314 778h8v12h-8zM522 778h8v12h-8z" />
              <path className="f-wood" d="M650 744h112v46H650z" />
              <path className="f-dark" d="M656 664h100v66H656zM702 730h8v14h-8z" />
              <path className="f-wood" d="M846 726h140v8H846zM860 734h6v56h-6zM966 734h6v56h-6z" />
              <path className="f-dark" d="M828 690h6v100h-6zM834 748h24v6h-24zM852 754h6v36h-6zM998 690h6v100h-6zM974 748h24v6h-24zM974 754h6v36h-6z" />
              <path className="f-wood" d="M1112 722h204v68h-204z" />
              <path className="f-white" d="M1106 714h214v9h-214z" />
              <path className="f-dark" d="M1160 724h56v56h-56zM1166 708h44v6h-44z" />
              <path className="f-white" d="M1236 588h84v64h-84z" />
              <path className="f-dark" d="M1164 640h48l8 16h-64z" />
            </g>

            {/* the unit: Domekt with ports on top, cut open to show the rotor both air streams pass */}
            <g>
              <path className="u-bracket" d="M716 500h12v14h-12zM872 500h12v14h-12z" />
              <rect className="u-case" x="686" y="396" width="228" height="106" rx="5" />
              <rect className="u-open" x="700" y="410" width="200" height="78" rx="3" />
            </g>
            <Duct flow="oda" />
            <Duct flow="eha" />
            <Duct flow="sup" />
            <Duct flow="eta" />
            <g className="u-flow">
              <path className="u-oda" d="M770 404 V430 Q770 458 746 458" />
              <path className="u-sup" d="M746 458 Q720 458 720 430 V404" />
              <path className="u-eta" d="M880 404 V430 Q880 458 854 458" />
              <path className="u-eha" d="M854 458 Q830 458 830 430 V404" />
            </g>
            <g className="u-rotor">
              <circle cx="800" cy="452" r="33" />
              <g className="u-spin">
                <circle cx="800" cy="452" r="25" />
                <path d="M800 421V483M769 452H831M778 430L822 474M822 430L778 474" />
              </g>
              <circle cx="800" cy="452" r="5" className="u-hub" />
            </g>
            <g className="u-port">
              {[720, 770, 830, 880].map((x) => (
                <rect key={x} x={x - 16} y="388" width="32" height="10" rx="2" />
              ))}
            </g>

            {/* roof terminals and room valves */}
            <g className="h-cap">
              <path d="M576 78h48l-10-18h-28zM586 78h4v18h-4zM610 78h4v18h-4z" />
              <path d="M976 78h48l-10-18h-28zM986 78h4v18h-4zM1010 78h4v18h-4z" />
              <path d="M428 326h44v8h-44zM1128 326h44v8h-44zM508 588h44v8h-44zM1058 588h44v8h-44z" />
            </g>
            <g className="puff puff-sup">
              <path d="M436 346q-8 26-46 34M450 348v44M464 346q8 26 46 34" />
              <path d="M516 608q-8 26-46 34M530 610v44M544 608q8 26 46 34" />
            </g>
            <g className="puff puff-eta">
              <path d="M1090 380q38-8 46-34M1150 392v-44M1210 380q-38-8-46-34" />
              <path d="M1020 642q38-8 46-34M1080 654v-44M1140 642q-38-8-46-34" />
            </g>
            <path className="h-cross" d="M690 784 H900" />

            <g className="h-label">
              <text x="292" y="346">{c.rooms[0]}</text>
              <text x="1308" y="346" textAnchor="end">{c.rooms[1]}</text>
              <text x="292" y="578">{c.rooms[2]}</text>
              <text x="1308" y="578" textAnchor="end">{c.rooms[3]}</text>
              <text x="800" y="526" textAnchor="middle" className="h-label-unit">Domekt</text>
            </g>
          </svg>
        </div>
      </div>

      <div className="hero-ground">
        <div className="wrap hero-strip">
          <div className="hero-temp">
            <div className="temps" role="group" aria-label={c.pick}>
              <span>{c.outside}</span>
              {temps.map((t, n) => (
                <button key={t} type="button" aria-pressed={n === i} onClick={() => setI(n)}>
                  {num(t)}°
                </button>
              ))}
            </div>
            <p className="hero-in" aria-live="polite">
              {c.inside} <strong>{num(inside, true)} °C</strong>
            </p>
            <p className="hero-note">{c.note}</p>
          </div>
          <ul className="flows">
            {order.map((f) => (
              <li key={f} className={`flow flow-${f}`} onPointerEnter={() => setFocus(f)} onPointerLeave={() => setFocus(null)}>
                <strong>{c.legend[f][0]}</strong>
                <span>{c.legend[f][1]}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
