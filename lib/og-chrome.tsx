import type { CSSProperties, ReactNode } from "react";
/* eslint-disable @next/next/no-img-element */
import { OG } from "@/lib/og-assets";

const mono: CSSProperties = {
  fontFamily: "IBM Plex Mono",
  fontWeight: 500,
  fontStyle: "normal",
};
const display: CSSProperties = {
  fontFamily: "Allo",
  fontWeight: 600,
  fontStyle: "normal",
};

/** Corner registration ticks (top-left + bottom-right). Parent must be position:relative and sized. */
export function TickMarks({ color = OG.ink, size = 14, weight = 2 }: { color?: string; size?: number; weight?: number }) {
  const arm: CSSProperties = { background: color, display: "flex" };
  return (
    <div
      style={{
        position: "absolute",
        top: -1,
        left: -1,
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ ...arm, width: size, height: weight }} />
        <div style={{ ...arm, width: weight, height: size - weight }} />
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
          <div style={{ ...arm, width: weight, height: size - weight }} />
          <div style={{ ...arm, width: size, height: weight }} />
        </div>
      </div>
    </div>
  );
}

export function OgShell({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: OG.bg,
        color: OG.ink,
        padding: 36,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          flex: 1,
          position: "relative",
          border: `1px solid ${OG.border}`,
          background: OG.bg,
          padding: "40px 48px 36px",
        }}
      >
        <TickMarks />
        {children}
      </div>
    </div>
  );
}

export function OgHeader({
  logoSrc,
  iconSrc,
  league,
  right,
}: {
  logoSrc: string;
  iconSrc: string;
  league: string;
  right?: string | null;
}) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center" }}>
        {logoSrc ? (
          <img src={logoSrc} width={240} height={36} alt="" />
        ) : (
          <img src={iconSrc} width={36} height={36} alt="" />
        )}
        <div
          style={{
            display: "flex",
            marginLeft: 18,
            padding: "4px 12px",
            border: `1px solid ${OG.ink}`,
            color: OG.ink,
            fontSize: 18,
            letterSpacing: 2,
            ...mono,
          }}
        >
          {league}
        </div>
      </div>
      {right ? (
        <div style={{ display: "flex", fontSize: 20, letterSpacing: 1.5, color: OG.muted, ...mono }}>{right}</div>
      ) : null}
    </div>
  );
}

export function OgEcg({ src }: { src: string }) {
  return <img src={src} width={880} height={36} alt="" style={{ marginTop: 14, marginBottom: 4 }} />;
}

/** Joined KPI strip: tears / ACL / Achilles. Last cell drops the divider. */
export function OgStrip({ total, acl, achilles }: { total: number; acl: number; achilles: number }) {
  const cells = [
    { n: total, label: total === 1 ? "TEAR" : "TEARS", color: OG.ink, hero: true },
    { n: acl, label: "ACL", color: OG.teal, hero: false },
    { n: achilles, label: "ACHILLES", color: OG.amber, hero: false },
  ];
  return (
    <div style={{ display: "flex", border: `1px solid ${OG.ink}`, background: OG.border }}>
      {cells.map((c, i) => (
        <div
          key={c.label}
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            background: c.hero ? OG.surface2 : OG.surface,
            padding: "14px 28px 16px",
            minWidth: c.hero ? 200 : 170,
            marginLeft: i === 0 ? 0 : 1,
          }}
        >
          <div style={{ display: "flex", fontSize: 16, letterSpacing: 2.2, color: OG.muted, ...mono }}>{c.label}</div>
          <div style={{ display: "flex", fontSize: 76, lineHeight: 1, marginTop: 4, color: c.color, letterSpacing: -2, ...display }}>
            {String(c.n)}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Diamond recovery timeline. `step` is the current index (0–4), or -1 if unknown. */
export function OgDiamonds({ step }: { step: number }) {
  const size = 16;
  return (
    <div style={{ display: "flex", alignItems: "center", marginLeft: 20 }}>
      {Array.from({ length: 5 }, (_, k) => {
        const done = k < step;
        const current = k === step;
        const fill = current ? OG.rupture : done ? OG.teal : "transparent";
        const stroke = current ? OG.rupture : done ? OG.teal : OG.muted;
        return (
          <div key={k} style={{ display: "flex", alignItems: "center" }}>
            {k > 0 ? (
              <div style={{ display: "flex", width: 28, height: 1, background: k <= step ? OG.teal : OG.border }} />
            ) : null}
            <div
              style={{
                display: "flex",
                width: size,
                height: size,
                transform: "rotate(45deg)",
                background: fill,
                border: `2px solid ${stroke}`,
              }}
            />
          </div>
        );
      })}
    </div>
  );
}

export { mono, display };
