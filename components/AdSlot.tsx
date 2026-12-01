"use client";

import { useEffect, useRef } from "react";
import { ADSENSE_CLIENT, AD_SLOTS, type AdSlotName } from "@/lib/ads";

const FORMAT: Record<AdSlotName, { box: string; format: string }> = {
  // In-content units: reserve the space up front so a filled ad causes no layout shift (CLS).
  A: { box: "min-h-[280px] sm:min-h-[250px]", format: "auto" },
  B: { box: "min-h-[280px] sm:min-h-[250px]", format: "auto" },
  // Pre-footer leaderboard: 320x100 on phones, 728x90 on wider screens.
  C: { box: "min-h-[120px] sm:min-h-[100px]", format: "horizontal" },
};

/**
 * A fixed, labelled AdSense unit. Renders nothing at all while its slot ID is empty (see lib/ads.ts).
 * The unit is requested only when it comes within ~300px of the viewport, and only if the loader
 * ran (production host, not an internal browser, not our audit bot: see AdsLoader).
 */
export default function AdSlot({ slot, className = "" }: { slot: AdSlotName; className?: string }) {
  const id = AD_SLOTS[slot];
  const ref = useRef<HTMLModElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!id || !el) return;
    const w = window as unknown as { __rrAds?: boolean; adsbygoogle?: unknown[] };
    let done = false;
    const request = () => {
      if (done || !w.__rrAds) return;
      done = true;
      try {
        (w.adsbygoogle = w.adsbygoogle || []).push({});
      } catch {
        /* ads must never break the page */
      }
    };
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          request();
          if (done) io.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [id]);

  if (!id) return null;
  const f = FORMAT[slot];
  return (
    <aside aria-label="Advertisement" className={`my-10 ${className}`} data-ad-slot-name={slot}>
      <p className="mb-1 text-[11px] uppercase tracking-wider text-muted">Advertisement</p>
      <div className={`overflow-hidden rounded-xl border border-border bg-surface ${f.box}`}>
        <ins
          ref={ref}
          className="adsbygoogle block"
          style={{ display: "block" }}
          data-ad-client={ADSENSE_CLIENT}
          data-ad-slot={id}
          data-ad-format={f.format}
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
}
