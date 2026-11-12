import Link from "next/link";
import type { Locale } from "@/lib/i18n";

const copy = {
  ro: {
    a: "Începe cu o",
    b: "consultație",
    text: "Lasă-ne numărul. Te sunăm, aflăm ce spațiu ai și îți spunem exact ce îți trebuie. De restul ne ocupăm noi.",
    cta: "Cere o consultație",
  },
  ru: {
    a: "Начните с",
    b: "консультации",
    text: "Оставьте номер. Мы перезвоним, узнаем о помещении и скажем, что именно вам нужно. Остальное сделаем сами.",
    cta: "Получить консультацию",
  },
} as const;

/** Closing stage: black, one pool of warm light, one line, one sentence, one button. */
export default function Cta({ lang, model }: { lang: Locale; model?: string }) {
  const c = copy[lang];
  return (
    <section className="glow-b">
      <div className="wrap flex flex-col items-center pt-[clamp(96px,12vw,200px)] pb-[clamp(104px,13vw,220px)] text-center">
        <span className="flourish max-w-[min(520px,70%)]" data-reveal="line" style={{ transformOrigin: "center" }} />
        <h2 className="display display-lg mt-[clamp(48px,5vw,80px)]" data-reveal="lines">
          <span className="ln">
            <span>
              {c.a} <em>{c.b}</em>
            </span>
          </span>
        </h2>
        <p className="lead mt-7 max-w-[30em]" data-reveal style={{ ["--d" as string]: "160ms" }}>
          {c.text}
        </p>
        <div className="mt-11 w-full sm:w-auto" data-reveal style={{ ["--d" as string]: "280ms" }}>
          <Link href={`/${lang}/contact${model ? `?model=${encodeURIComponent(model)}` : ""}`} className="btn-primary btn-block sm:inline-flex sm:w-auto">
            {c.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
