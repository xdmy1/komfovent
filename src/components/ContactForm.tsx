"use client";

import { useState, useSyncExternalStore } from "react";
import type { Locale } from "@/lib/i18n";

const L = {
  ro: {
    name: "Nume", phone: "Telefon", msg: "Despre proiect", msgHint: "Tipul spațiului, suprafața, localitatea", model: "Model", send: "Trimite cererea", sending: "Se trimite…",
    ok: "Cererea a fost trimisă", okText: "Te sunăm în cel mai scurt timp.", fail: "Cererea nu a putut fi trimisă. Încearcă din nou sau sună-ne.",
    kinds: ["Casă", "Apartament", "Spațiu comercial", "Producere"], kind: "Tipul spațiului",
  },
  ru: {
    name: "Имя", phone: "Телефон", msg: "О проекте", msgHint: "Тип помещения, площадь, населённый пункт", model: "Модель", send: "Отправить заявку", sending: "Отправка…",
    ok: "Заявка отправлена", okText: "Мы перезвоним в ближайшее время.", fail: "Не удалось отправить заявку. Попробуйте ещё раз или позвоните нам.",
    kinds: ["Дом", "Квартира", "Коммерческое помещение", "Производство"], kind: "Тип помещения",
  },
} as const;

const noop = () => () => {};
const readModel = () => new URLSearchParams(window.location.search).get("model") ?? "";

export default function ContactForm({ lang }: { lang: Locale }) {
  const c = L[lang];
  // ?model= from a product page; read on the client only, so the static page still hydrates cleanly
  const model = useSyncExternalStore(noop, readModel, () => "");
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
      <div className="ct-in flex flex-col items-center py-[clamp(24px,4vw,56px)] text-center" role="status">
        <p className="display display-lg">
          <em>{c.ok}</em>
        </p>
        <p className="lead mt-6">{c.okText}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-11">
      {model && (
        <div className="ct-model">
          <span className="ct-label">{c.model}</span>
          <span className="ct-model-name">{model}</span>
        </div>
      )}
      <div className="grid gap-11 sm:grid-cols-2 sm:gap-12">
        <label className="ct-field">
          <span className="ct-label">{c.name}</span>
          <input className="ct-input" name="name" autoComplete="name" required maxLength={80} />
        </label>
        <label className="ct-field">
          <span className="ct-label">{c.phone}</span>
          <input className="ct-input" name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={30} />
        </label>
      </div>
      <div role="group" aria-labelledby="ct-kind">
        <span className="ct-label" id="ct-kind">
          {c.kind}
        </span>
        <div className="ct-tabs">
          {c.kinds.map((k) => (
            <button type="button" key={k} onClick={() => setKind(kind === k ? "" : k)} aria-pressed={kind === k} className="ct-tab">
              {k}
            </button>
          ))}
        </div>
      </div>
      <label className="ct-field">
        <span className="ct-label">{c.msg}</span>
        <textarea className="ct-input" name="message" placeholder={c.msgHint} maxLength={1500} rows={3} />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="flex flex-col items-center gap-7 pt-3">
        <button className="btn-primary btn-block sm:inline-flex sm:w-auto sm:min-w-[280px]" disabled={state === "sending"}>
          {state === "sending" ? c.sending : c.send}
        </button>
        {state === "fail" && (
          <p className="max-w-[30em] text-center text-[15px] text-ivory" role="alert">
            {c.fail}
          </p>
        )}
      </div>
    </form>
  );
}
