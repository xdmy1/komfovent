"use client";

import { useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";

const L = {
  ro: { btn: "Distribuie fișa", title: "Distribuie fișa tehnică", copy: "Copiază linkul", copied: "Link copiat", file: "Trimite PDF-ul", img: "Imagine pentru postare", close: "Închide", text: "fișa tehnică" },
  ru: { btn: "Поделиться", title: "Поделиться техническим описанием", copy: "Скопировать ссылку", copied: "Ссылка скопирована", file: "Отправить PDF", img: "Картинка для поста", close: "Закрыть", text: "техническое описание" },
} as const;

/**
 * Shares the data sheet page of one model: messengers, Facebook, a copied link, the PDF file itself
 * (phones that support it) and a ready 4:5 picture for Instagram or Facebook posts.
 */
export default function ShareSheet({ lang, name, path, pdf, image, className = "btn btn-line" }: { lang: Locale; name: string; path: string; pdf: string; image: string; className?: string }) {
  const c = L[lang];
  const ref = useRef<HTMLDialogElement>(null);
  const [url, setUrl] = useState("");
  const [canFile, setCanFile] = useState(false);
  const [copied, setCopied] = useState(false);
  const fileName = pdf.split("/").pop()!;
  const text = `${name}, ${c.text}`;

  function open() {
    setUrl(new URL(path, window.location.origin).href);
    setCopied(false);
    try {
      setCanFile(!!navigator.canShare?.({ files: [new File(["x"], "x.pdf", { type: "application/pdf" })] }));
    } catch {
      setCanFile(false);
    }
    ref.current?.showModal();
  }
  async function sendFile() {
    try {
      const blob = await (await fetch(pdf)).blob();
      await navigator.share({ files: [new File([blob], fileName, { type: "application/pdf" })], title: text });
    } catch {
      /* closed by the visitor */
    }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const u = encodeURIComponent(url);
  const t = encodeURIComponent(text);
  const both = encodeURIComponent(`${text}\n${url}`);
  const links = [
    ["WhatsApp", `https://wa.me/?text=${both}`],
    ["Viber", `viber://forward?text=${both}`],
    ["Telegram", `https://t.me/share/url?url=${u}&text=${t}`],
    ["Facebook", `https://www.facebook.com/sharer/sharer.php?u=${u}`],
  ];

  return (
    <>
      <button type="button" className={className} onClick={open} aria-haspopup="dialog">
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden><path d="M10 12.5V2.5M6.5 5.5 10 2l3.5 3.5M5 9H3.5v8.5h13V9H15" /></svg>
        {c.btn}
      </button>
      <dialog ref={ref} className="share" aria-label={c.title} onClick={(e) => e.target === e.currentTarget && ref.current?.close()}>
        <div className="share-in">
          <div className="share-top">
            <p><strong>{name}</strong><span>{c.title}</span></p>
            <button type="button" onClick={() => ref.current?.close()} aria-label={c.close}>×</button>
          </div>
          <div className="share-apps">
            {links.map(([n, h]) => (
              <a key={n} href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noopener">{n}</a>
            ))}
          </div>
          <ul className="share-more">
            <li><button type="button" onClick={copy}>{copied ? c.copied : c.copy}</button></li>
            {canFile && <li><button type="button" onClick={sendFile}>{c.file}</button></li>}
            <li><a href={image} download={`${fileName.replace("_EN.pdf", "")}.jpg`}>{c.img}</a></li>
          </ul>
        </div>
      </dialog>
    </>
  );
}
