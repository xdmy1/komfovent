"use client";

import Image from "next/image";
import { useState } from "react";

/** Product stage: one large spotlight plate; the other views sit under it as small plates. */
export default function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [i, setI] = useState(0);
  const many = images.length > 1;

  function onKey(e: React.KeyboardEvent) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (i + (e.key === "ArrowRight" ? 1 : -1) + images.length) % images.length;
    setI(next);
    (e.currentTarget.children[next] as HTMLElement | undefined)?.focus();
  }

  return (
    <div className="pd-gallery">
      <div className="plate pd-plate">
        {images.map((src, n) => (
          <Image
            key={src}
            src={`/products/${src}`}
            alt={n === 0 ? alt : ""}
            fill
            priority={n === 0}
            sizes="(min-width:1024px) 60vw, 130vw"
            className={n === i ? "is-on" : undefined}
            aria-hidden={n === i ? undefined : true}
          />
        ))}
      </div>
      {many && (
        <div className="pd-thumbs" role="group" aria-label={alt} onKeyDown={onKey}>
          {images.map((src, n) => (
            <button key={src} type="button" onClick={() => setI(n)} aria-label={`${alt}, ${n + 1} / ${images.length}`} aria-pressed={n === i} className="pd-thumb">
              <span className="plate-sm">
                <Image src={`/products/${src}`} alt="" fill sizes="96px" />
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
