import Image from "next/image";
import Logo from "@/components/Logo";
import type { Locale } from "@/lib/i18n";

/**
 * The manufacturer's official marks, exactly as Komfovent shows them on komfovent.com (About):
 * image files are copied unchanged into public/logos. Each caption says what the mark covers,
 * so nothing is claimed for a product it does not apply to.
 */
type Key = "eurovent" | "passive" | "rlt" | "iso9001" | "iso14001";

const marks: Record<Key, { src: string; w: number; h: number; name: string; ro: string; ru: string }> = {
  eurovent: { src: "/logos/eurovent.jpeg", w: 154, h: 100, name: "Eurovent Certified Performance", ro: "Seria Verso, performanță certificată", ru: "Серия Verso, сертифицированные характеристики" },
  passive: { src: "/logos/passive-house.jpeg", w: 154, h: 100, name: "Passive House Certified Component", ro: "Modele Domekt certificate pentru case pasive", ru: "Модели Domekt, сертифицированные для пассивных домов" },
  rlt: { src: "/logos/rlt.jpeg", w: 154, h: 100, name: "RLT Herstellerverband", ro: "Komfovent este membru al asociației germane RLT", ru: "Komfovent входит в немецкую ассоциацию RLT" },
  iso9001: { src: "/logos/iso-9001.jpeg", w: 550, h: 270, name: "ISO 9001 Bureau Veritas", ro: "Managementul calității la producător", ru: "Менеджмент качества на заводе" },
  iso14001: { src: "/logos/iso-14001.jpeg", w: 550, h: 270, name: "ISO 14001 Bureau Veritas", ro: "Managementul mediului la producător", ru: "Экологический менеджмент на заводе" },
};

const sets: Record<"all" | "domekt" | "verso-standard", Key[]> = {
  all: ["eurovent", "passive", "rlt", "iso9001", "iso14001"],
  domekt: ["passive", "iso9001", "iso14001"],
  "verso-standard": ["eurovent", "rlt", "iso9001", "iso14001"],
};

const copy = {
  ro: { title: "Distribuitor oficial", text: "Echipamente cu certificări recunoscute în toată Europa." },
  ru: { title: "Официальный дистрибьютор", text: "Оборудование с сертификатами, признанными по всей Европе." },
} as const;

export default function Marks({ lang, set = "all" }: { lang: Locale; set?: keyof typeof sets }) {
  const c = copy[lang];
  return (
    <section className="marks paper" aria-label={c.title}>
      <div className="wrap marks-grid">
        <div className="marks-brand" data-reveal>
          <Logo className="marks-logo" />
          <p className="label">{c.title}</p>
          <p className="marks-text">{c.text}</p>
        </div>
        {/* phone: one row of logos that drifts (the list is doubled so the loop has no seam);
            from tablet up: a still row with a caption under each mark */}
        <div className="marks-track">
          <ul className="marks-list">
            {[0, 1].map((copyNo) =>
              sets[set].map((k) => {
                const m = marks[k];
                return (
                  <li key={`${k}${copyNo}`} className={`marks-item${copyNo ? " marks-dup" : ""}`} aria-hidden={copyNo ? true : undefined}>
                    <span className="marks-img">
                      <Image src={m.src} alt={copyNo ? "" : m.name} width={m.w} height={m.h} unoptimized />
                    </span>
                    <span className="marks-cap">{m[lang]}</span>
                  </li>
                );
              }),
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
