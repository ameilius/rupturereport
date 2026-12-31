"use client";

import type { ReactNode } from "react";

/** Anchor to the tracker table that lands below the sticky header, whatever its height. */
export default function HubJumpLink({ target, className, children }: { target: string; className?: string; children: ReactNode }) {
  return (
    <a
      href={"#" + target}
      className={className}
      onClick={(e) => {
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const el = document.getElementById(target);
        if (!el) return;
        e.preventDefault();
        const header = document.querySelector("header.sticky");
        const offset = (header ? header.getBoundingClientRect().height : 56) + 12;
        window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - offset, behavior: "instant" });
        el.focus({ preventScroll: true });
        if (window.location.hash !== "#" + target) window.history.pushState(null, "", "#" + target);
      }}
    >
      {children}
    </a>
  );
}
