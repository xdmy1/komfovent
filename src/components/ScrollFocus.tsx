"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Scroll "reading" emphasis for a list. Every child marked `data-focus-item` carries `.is-lit`
 * while its top edge is above the lower third of the viewport.
 * The dimmed state only applies while the list carries `data-focus="on"`, which is set here,
 * so without JS (or with reduced motion) every row stays fully lit.
 */
export default function ScrollFocus({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-focus-item]"));
    let frame = 0;
    const read = () => {
      frame = 0;
      const line = window.innerHeight * 0.7;
      for (const el of items) el.classList.toggle("is-lit", el.getBoundingClientRect().top < line);
    };
    // Measured on scroll rather than with an IntersectionObserver: a jump (anchor link,
    // restored scroll) can carry a row from above the viewport to below it without ever
    // intersecting, which would leave it lit.
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    root.dataset.focus = "on";
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      delete root.dataset.focus;
    };
  }, []);

  return (
    <ol ref={ref} className={className}>
      {children}
    </ol>
  );
}
