import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Calculator from "@/components/Calculator";
import Cta from "@/components/Cta";
import HouseScene from "@/components/HouseScene";
import PanelC6 from "@/components/PanelC6";
import { byType, getModel, models, toCard } from "@/lib/catalog";
import { isLocale } from "@/lib/i18n";

const L = {
  ro: {
    h1: ["Ventilație la cheie.", "Ne ocupăm noi de tot"],
    lead: "Îți spunem ce sistem îți trebuie, îl proiectăm, îl aducem, îl confecționăm și îl montăm. Tu doar ne spui ce spațiu ai.",
    cta: "Cere o consultație", link: "Vezi unitățile Domekt",
    calcH: "Află ce unitate ți se potrivește", calcP: "Răspunzi la câteva întrebări despre casă și vezi de cât aer ai nevoie, plus modelele care îl duc fără efort.",
    eqH: "Iată ce avem: seria Domekt", eqP: "Unități pentru case, apartamente și spații comerciale mici, de la 50 la 1000 m³/h. Diferența dintre ele e schimbătorul de căldură din interior.",
    types: {
      R: ["Domekt R", "Cu rotor", "Rotorul nu îngheață iarna și nu are nevoie de scurgere pentru condens. Păstrează umiditatea din casă, așa că aerul nu se usucă la fel de mult."],
      CF: ["Domekt CF", "Cu plăci", "Schimbător în contracurent, cu cea mai mare recuperare din serie. Scoate bine umezeala din case prea umede. Cere scurgere pentru condens."],
      S: ["Domekt S", "Doar introducere", "Aduce aer filtrat și încălzit, fără recuperare de căldură. Pentru spații care au deja evacuare separată."],
    },
    models: (n: number) => (n === 1 ? "1 model" : `${n} modele`), eff: "recuperare până la",
    all: "Toate modelele Domekt",
    c6H: "O setezi din panou sau din telefon", c6P: "Panoul C6.1 are opt regimuri gata făcute. Apasă pe ele și vezi cât aer intră și cât iese.", c6more: "Aceleași comenzi sunt în aplicația Komfovent Control și în browser.", c6doc: "Manualul panoului C6 (PDF, RU)",
    c6alt: "Panoul Komfovent C6.1 pe perete, într-o bucătărie",
    svcH: "Tu ne spui ce spațiu ai. Restul facem noi",
    svcP: "Un specialist calculează ce îți trebuie, apoi aceeași echipă face tot, până la reglajul final.",
    items: [
      ["Consultație", "Ne suni sau ne lași numărul. Aflăm ce spațiu ai și îți spunem ce sistem îți trebuie."],
      ["Proiectare", "Calculăm aerul pentru fiecare încăpere și desenăm traseul tubulaturii. Primești proiect, specificație și deviz."],
      ["Import Komfovent", "Aducem unitatea direct de la producător, cu garanție oficială, piese de schimb și service în Moldova."],
      ["Confecție", "Facem tubulatura și piesele la comandă, exact pe dimensiunile din proiect."],
      ["Montaj și reglaj", "Echipa noastră montează sistemul, îl pornește și îl reglează. Tu primești aerul curat, gata de folosit."],
    ],
    marks: "Certificările producătorului",
    m: { passive: "Modele Domekt certificate pentru case pasive", rlt: "Komfovent este membru al asociației germane RLT", q: "Managementul calității la producător", e: "Managementul mediului la producător" },
  },
  ru: {
    h1: ["Вентиляция под ключ.", "Всё берём на себя"],
    lead: "Подскажем, какая система вам нужна, спроектируем, привезём, изготовим и смонтируем. От вас нужен только рассказ о помещении.",
    cta: "Получить консультацию", link: "Смотреть установки Domekt",
    calcH: "Узнайте, какая установка вам подходит", calcP: "Ответьте на несколько вопросов о доме и увидите нужный расход воздуха и модели, которые справятся без напряжения.",
    eqH: "Вот что у нас есть: серия Domekt", eqP: "Установки для домов, квартир и небольших коммерческих помещений, от 50 до 1000 м³/ч. Отличаются они теплообменником внутри.",
    types: {
      R: ["Domekt R", "С ротором", "Ротор не обмерзает зимой и не требует дренажа. Сохраняет влажность в доме, поэтому воздух пересыхает меньше."],
      CF: ["Domekt CF", "С пластинами", "Противоточный теплообменник с самой высокой рекуперацией в серии. Хорошо удаляет лишнюю влагу. Нужен отвод конденсата."],
      S: ["Domekt S", "Только приток", "Подаёт очищенный и подогретый воздух, без рекуперации тепла. Для помещений, где вытяжка уже есть."],
    },
    models: (n: number) => `${n} ${n % 10 === 1 && n !== 11 ? "модель" : n % 10 > 1 && n % 10 < 5 && (n < 10 || n > 20) ? "модели" : "моделей"}`, eff: "рекуперация до",
    all: "Все модели Domekt",
    c6H: "Управляйте с пульта или телефона", c6P: "На пульте C6.1 восемь готовых режимов. Нажмите и посмотрите, сколько воздуха поступает и сколько уходит.", c6more: "Те же функции есть в приложении Komfovent Control и в браузере.", c6doc: "Инструкция к пульту C6 (PDF)",
    c6alt: "Пульт Komfovent C6.1 на стене кухни",
    svcH: "Вы рассказываете о помещении. Остальное — мы",
    svcP: "Специалист рассчитывает, что вам нужно, а дальше та же команда делает всё, до финальной настройки.",
    items: [
      ["Консультация", "Позвоните или оставьте номер. Узнаем о помещении и скажем, какая система вам нужна."],
      ["Проектирование", "Рассчитываем воздух для каждой комнаты и чертим трассу воздуховодов. Вы получаете проект, спецификацию и смету."],
      ["Импорт Komfovent", "Привозим установку напрямую от производителя, с официальной гарантией, запчастями и сервисом в Молдове."],
      ["Изготовление", "Делаем воздуховоды и детали на заказ, точно по размерам проекта."],
      ["Монтаж и настройка", "Наша бригада монтирует систему, запускает и настраивает её. Вы получаете чистый воздух, готовый к работе."],
    ],
    marks: "Сертификаты производителя",
    m: { passive: "Модели Domekt, сертифицированные для пассивных домов", rlt: "Komfovent входит в немецкую ассоциацию RLT", q: "Менеджмент качества на заводе", e: "Экологический менеджмент на заводе" },
  },
} as const;

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = L[lang];
  const marks = [
    ["/logos/passive-house.jpeg", 154, 100, "Passive House Institute", c.m.passive],
    ["/logos/rlt.jpeg", 154, 100, "RLT Herstellerverband", c.m.rlt],
    ["/logos/iso-9001.jpeg", 550, 270, "ISO 9001", c.m.q],
    ["/logos/iso-14001.jpeg", 550, 270, "ISO 14001", c.m.e],
  ] as const;
  return (
    <main>
      <HouseScene lang={lang} winter={getModel("domekt-r-450-v")!.sheet.winter!}>
        <h1>{c.h1[0]} <span>{c.h1[1]}</span></h1>
        <p className="lead">{c.lead}</p>
        <div className="acts">
          <Link href={`/${lang}/contact`} className="btn">{c.cta}</Link>
          <Link href={`/${lang}/domekt`} className="link">{c.link}</Link>
        </div>
      </HouseScene>

      <section className="sec wrap" id="calculator">
        <div className="sec-head">
          <h2>{c.calcH}</h2>
          <p>{c.calcP}</p>
        </div>
        <Calculator lang={lang} cards={models.map(toCard)} />
      </section>

      <section className="sec sec-mist" id="echipamente">
        <div className="wrap">
          <div className="sec-head">
            <h2>{c.eqH}</h2>
            <p>{c.eqP}</p>
          </div>
          <div className="types">
            {(["R", "CF", "S"] as const).map((k) => {
              const list = byType(k);
              const eff = Math.max(...list.map((m) => m.eff ?? 0));
              return (
                <Link key={k} href={`/${lang}/domekt?tip=${k}`} className={`type type-${k.toLowerCase()}`}>
                  <Image src={`/products/domekt-subtype-${k.toLowerCase()}.jpg`} alt={c.types[k][0]} width={393} height={312} sizes="(min-width:900px) 40vw, 100vw" />
                  <div>
                    <h3>{c.types[k][0]} <span>{c.types[k][1]}</span></h3>
                    <p>{c.types[k][2]}</p>
                    <p className="type-n">{c.models(list.length)}{eff > 0 && `, ${c.eff} ${eff}%`}</p>
                  </div>
                </Link>
              );
            })}
          </div>
          <Link href={`/${lang}/domekt`} className="btn btn-line">{c.all}</Link>
        </div>
      </section>

      <section className="ctrl">
        <div className="ctrl-top">
          <Image src="/img/c6-kitchen.jpg" alt={c.c6alt} width={2131} height={768} sizes="100vw" className="ctrl-photo" />
          <div className="wrap ctrl-text">
            <h2>{c.c6H}</h2>
            <p>{c.c6P}</p>
            <p>{c.c6more}</p>
            <a href="/docs/C6_manual_RU.pdf" target="_blank" rel="noopener" className="link">{c.c6doc}</a>
          </div>
        </div>
        <div className="wrap ctrl-panel"><PanelC6 lang={lang} /></div>
      </section>

      <section className="sec wrap svc" id="servicii">
        <div className="svc-head">
          <h2>{c.svcH}</h2>
          <p>{c.svcP}</p>
          <Link href={`/${lang}/contact`} className="btn">{c.cta}</Link>
        </div>
        <ol>
          {c.items.map(([t, d]) => (
            <li key={t}><h3>{t}</h3><p>{d}</p></li>
          ))}
        </ol>
      </section>

      <section className="wrap marks" aria-label={c.marks}>
        {marks.map(([src, w, h, name, text]) => (
          <figure key={src}><Image src={src} alt={name} width={w} height={h} unoptimized /><figcaption>{text}</figcaption></figure>
        ))}
      </section>

      <Cta lang={lang} />
    </main>
  );
}
