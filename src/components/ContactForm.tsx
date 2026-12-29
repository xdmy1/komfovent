"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import type { Locale } from "@/lib/i18n";

const L = {
  ro: {
    name: "Nume", phone: "Telefon", msg: "Despre proiect", msgHint: "Tipul spațiului, suprafața, localitatea", model: "Model", send: "Trimite cererea", sending: "Se trimite…",
    ok: "Cererea a fost trimisă", okText: "Te sunăm în cel mai scurt timp.", fail: "Cererea nu a putut fi trimisă. Încearcă din nou sau sună-ne.",
    kinds: ["Casă", "Apartament", "Spațiu comercial"], kind: "Tipul spațiului",
  },
  ru: {
    name: "Имя", phone: "Телефон", msg: "О проекте", msgHint: "Тип помещения, площадь, населённый пункт", model: "Модель", send: "Отправить заявку", sending: "Отправка…",
    ok: "Заявка отправлена", okText: "Мы перезвоним в ближайшее время.", fail: "Не удалось отправить заявку. Попробуйте ещё раз или позвоните нам.",
    kinds: ["Дом", "Квартира", "Коммерческое помещение"], kind: "Тип помещения",
  },
} as const;

type Pre = { model?: string; msg?: string };

/** ?model= comes from a product page, ?msg= from the calculator. */
function FromUrl({ lang }: { lang: Locale }) {
  const q = useSearchParams();
  return <Form lang={lang} model={(q.get("model") ?? "").slice(0, 80)} msg={(q.get("msg") ?? "").slice(0, 400)} />;
}

export default function ContactForm({ lang }: { lang: Locale }) {
  return (
    <Suspense fallback={<Form lang={lang} />}>
      <FromUrl lang={lang} />
    </Suspense>
  );
}

function Form({ lang, model = "", msg = "" }: { lang: Locale } & Pre) {
  const c = L[lang];
  const [kind, setKind] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "ok" | "fail">("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    try {
      const r = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: f.get("name"), phone: f.get("phone"), message: f.get("message"), website: f.get("website"), kind, model, lang }),
      });
      setState(r.ok ? "ok" : "fail");
    } catch {
      setState("fail");
    }
  }

  if (state === "ok") {
    return (
      <div className="form-ok" role="status">
        <h2>{c.ok}</h2>
        <p>{c.okText}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="form">
      {model && <p className="form-model">{c.model}: <strong>{model}</strong></p>}
      <div className="form-two">
        <label>{c.name}<input name="name" autoComplete="name" required maxLength={80} /></label>
        <label>{c.phone}<input name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={30} /></label>
      </div>
      <fieldset className="choice">
        <legend>{c.kind}</legend>
        {c.kinds.map((k) => (
          <button type="button" key={k} onClick={() => setKind(kind === k ? "" : k)} aria-pressed={kind === k}>{k}</button>
        ))}
      </fieldset>
      <label>{c.msg}<textarea name="message" placeholder={c.msgHint} defaultValue={msg} maxLength={1500} rows={4} /></label>
      <input name="website" tabIndex={-1} autoComplete="off" hidden aria-hidden />
      <button className="btn" disabled={state === "sending"}>{state === "sending" ? c.sending : c.send}</button>
      {state === "fail" && <p role="alert" className="form-fail">{c.fail}</p>}
    </form>
  );
}
