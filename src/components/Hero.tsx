"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";

const copy = {
  ro: {
    h1: { first: "Ventilație la cheie.", before: "", em: "Ne ocupăm", after: " noi de tot" },
    lead: "Îți spunem ce sistem îți trebuie, îl proiectăm, îl aducem, îl confecționăm și îl montăm. Tu doar ne spui ce spațiu ai.",
    cta: "Cere o consultație",
    link: "Vezi echipamentele",
    steps: ["Consultație", "Proiectare", "Import", "Confecție", "Montaj"],
    calls: ["Priză și evacuare aer", "Aer proaspăt în fiecare cameră", "Unitate Domekt cu recuperare"],
    alt: "Secțiune printr-o casă cu două niveluri: unitatea de ventilație și tubulatura care duce aerul în fiecare cameră.",
  },
  ru: {
    h1: { first: "Вентиляция под ключ.", before: "", em: "Всё берём", after: " на себя" },
    lead: "Подскажем, какая система вам нужна, спроектируем, привезём, изготовим и смонтируем. От вас нужен только рассказ о помещении.",
    cta: "Получить консультацию",
    link: "Смотреть оборудование",
    steps: ["Консультация", "Проектирование", "Импорт", "Изготовление", "Монтаж"],
    calls: ["Забор и выброс воздуха", "Свежий воздух в каждой комнате", "Установка Domekt с рекуперацией"],
    alt: "Разрез двухэтажного дома: вентиляционная установка и воздуховоды, подающие воздух в каждую комнату.",
  },
} as const;

/* Callouts. All numbers are pixels of the 1920x1080 drawing (public/hero/house.jpg):
   x, y = the point on the drawing; rise = vertical run of the leader (negative = up,
   0 = none); run = horizontal run to the left, where the label sits. */
const calls = [
  { x: 1527, y: 66, rise: 0, run: 190 }, // roof terminals
  { x: 1300, y: 308, rise: -162, run: 44 }, // supply duct, upper floor
  { x: 1625, y: 940, rise: 150, run: 44 }, // the unit
] as const;

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function Hero({ lang }: { lang: Locale }) {
  const c = copy[lang];
  const video = useRef<HTMLVideoElement>(null);
  const [done, setDone] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const fallback = () => {
      setStill(true);
      setDone(true);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      fallback();
      return;
    }
    // Autoplay can be refused (Low Power Mode, data saver): show the finished drawing instead.
    const timer = window.setTimeout(() => {
      if (v.paused || v.currentTime === 0) fallback();
    }, 2500);
    v.play().catch(fallback);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section className={`hero${done ? " is-done" : ""}`}>
      <div className="hero-media">
        <div className="hero-stage" role="img" aria-label={c.alt}>
          <video
            ref={video}
            muted
            playsInline
            preload="auto"
            aria-hidden
            onEnded={() => setDone(true)}
            onError={() => {
              setStill(true);
              setDone(true);
            }}
          >
            <source src="/hero/house-720.mp4" type="video/mp4" media="(max-width: 860px)" />
            <source src="/hero/house.mp4" type="video/mp4" />
          </video>
          {still && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="hero-still" src="/hero/house.jpg" alt="" />
          )}
          <noscript>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/hero/house.jpg" alt="" />
          </noscript>
          {calls.map((k, i) => (
            <div
              key={i}
              className={`call${k.rise < 0 ? " up" : k.rise > 0 ? " down" : ""}`}
              style={
                {
                  "--x": k.x,
                  "--y": k.y,
                  "--rise": k.rise,
                  "--run": k.run,
                  "--d": `${250 + i * 260}ms`,
                } as CSSProperties
              }
            >
              <i className="call-dot" />
              {k.rise !== 0 && <i className="call-v" />}
              <i className="call-h" />
              <span className="call-label label">{c.calls[i]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="wrap hero-body">
        <div className="hero-copy">
          <h1 className="display hero-h1">
            <span className="ln">
              <span>{c.h1.first}</span>
            </span>
            <span className="ln">
              <span style={delay(90)}>
                {c.h1.before}
                <em className="metal">{c.h1.em}</em>
                {c.h1.after}
              </span>
            </span>
          </h1>
          <p className="lead hero-lead hero-in" style={delay(180)}>
            {c.lead}
          </p>
          <div className="hero-actions hero-in" style={delay(280)}>
            <Link href={`/${lang}/contact`} className="btn-primary">
              {c.cta}
            </Link>
            <Link href={`/${lang}#echipamente`} className="link">
              {c.link}
            </Link>
          </div>
        </div>
      </div>

      <div className="wrap hero-foot">
        <ul className="hero-row">
          {c.steps.map((s) => (
            <li key={s} className="label">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
