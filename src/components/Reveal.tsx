"use client";

import { useEffect } from "react";

/**
 * Mounted once in the layout. Adds `.is-in` to every [data-reveal] element the first time it
 * enters the viewport (see the REVEAL SYSTEM notes at the top of globals.css).
 * Elements that appear later (route change, catalogue filter) are picked up by a MutationObserver.
 */
export default function RevealRoot() {
  useEffect(() => {
    const pending = "[data-reveal]:not(.is-in)";
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(pending).forEach((el) => el.classList.add("is-in"));
      return;
    }
    const seen = new WeakSet<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          // in view, or already scrolled past (anchor links, restored scroll): show it
          if (e.isIntersecting || e.boundingClientRect.bottom < 0) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.01 },
    );
    const scan = () => {
      document.querySelectorAll(pending).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    };
    scan();

    let queued = false;
    const mo = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        scan();
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, []);
  return null;
}
