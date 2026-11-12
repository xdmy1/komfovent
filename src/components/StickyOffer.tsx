"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * Phone only: a 60px bar with the model name and the offer button. It appears once the element
 * marked `data-offer-anchor` (the first offer button) has scrolled away, and steps aside again
 * when the element marked `data-offer-end` (the closing call to action) comes into view.
 */
export default function StickyOffer({ name, href, label }: { name: string; href: string; label: string }) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const anchor = document.querySelector("[data-offer-anchor]");
    const end = document.querySelector("[data-offer-end]");
    if (!anchor) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const past = anchor.getBoundingClientRect().bottom < 0;
      const ended = end ? end.getBoundingClientRect().top < window.innerHeight : false;
      setOn(past && !ended);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className={`pd-bar${on ? " is-on" : ""}`} inert={!on}>
      <span className="pd-bar-name">{name}</span>
      <Link href={href} className="btn-primary pd-bar-btn">
        {label}
      </Link>
    </div>
  );
}
