"use client";

import Image from "next/image";
import { useState } from "react";

export default function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [i, setI] = useState(0);
  return (
    <div className="gal">
      <div className="gal-main">
        <Image key={images[i]} src={`/products/${images[i]}`} alt={alt} width={1002} height={792} priority sizes="(min-width:1000px) 55vw, 100vw" />
      </div>
      {images.length > 1 && (
        <div className="gal-thumbs">
          {images.map((src, n) => (
            <button key={src} type="button" onClick={() => setI(n)} aria-pressed={n === i} aria-label={`${alt}, ${n + 1} / ${images.length}`}>
              <Image src={`/products/${src}`} alt="" width={120} height={95} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
