/* eslint-disable @next/next/no-img-element */
import { ImageResponse } from "next/og";
import { connection } from "next/server";
import { contrast, initials, isCustomUpload, localImage, teamColors, textOn } from "@/lib/images";
import { bioLine } from "@/lib/format";
import { readUpload } from "@/lib/uploads";
import { STAGE_LABELS, formatInjuryType, getPlayerBySlug } from "@/lib/players";
import { seasonLabel, type League } from "@/lib/leagues";
import { tearContext, tearSide } from "@/lib/tear-context";
import { TRACK, trackIndex } from "@/lib/recovery";
import { OG, ogAssets, ogCacheHeaders } from "@/lib/og-assets";
import { OgDiamonds, OgHeader, OgShell, TickMarks, display, mono } from "@/lib/og-chrome";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const ogSize = { width: 1200, height: 630 };

/** Shared player share card (NFL and NBA). Chart identity, Allo display, dark only. */
export async function renderPlayerOg(slug: string, league: League = "NFL") {
  const size = ogSize;
  await connection();

  let name = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  let team = "";
  let teamAbbr: string | null = null;
  let headshotPath: string | null = null;
  let logoPath: string | null = null;
  let injury = "ACL / Achilles";
  let isAch = false;
  let ctx: string | null = null;
  let seasonText: string | null = null;
  let step = -1;
  let stage = "Recovery tracker";
  let bio: string | null = null;
  try {
    const data = await getPlayerBySlug(slug, league);
    if (data) {
      name = data.player.fullName;
      team = [data.player.position, data.player.team?.name].filter(Boolean).join(" · ");
      teamAbbr = data.player.team?.abbreviation ?? null;
      headshotPath = data.player.headshotPath;
      logoPath = data.player.team?.logoPath ?? null;
      bio = bioLine(data.player);
      const i = data.injuries[0];
      if (i) {
        const side = tearSide(i);
        injury = `${formatInjuryType(i.injuryType)}${side ? ` · ${side}` : ""}`.toUpperCase();
        isAch = i.injuryType === "Achilles";
        ctx = tearContext(i, league);
        seasonText = i.season ? `${seasonLabel(league, i.season)} season` : null;
        const latest = i.updates.at(-1);
        step = trackIndex(latest?.stage);
        stage = latest ? STAGE_LABELS[latest.stage] : "Awaiting update";
      }
    }
  } catch {
    // DB unavailable: fall back to slug-based card
  }

  async function dataUrl(publicPath: string | null): Promise<string | null> {
    const p = localImage(publicPath);
    if (!p) return null;
    try {
      const buf = isCustomUpload(p)
        ? await readUpload(p)
        : await readFile(join(process.cwd(), "public", p));
      if (!buf) return null;
      return `data:image/png;base64,${buf.toString("base64")}`;
    } catch {
      return null;
    }
  }
  const [{ fonts, logo: brandLogo, icon }, headshotSrc, teamLogoSrc] = await Promise.all([
    ogAssets(),
    dataUrl(headshotPath),
    dataUrl(logoPath),
  ]);
  const [primary, secondary] = teamColors(teamAbbr, league);
  const accent = contrast(primary, OG.surface) >= contrast(secondary, OG.surface) ? primary : secondary;
  const badgeColor = isAch ? OG.amber : OG.teal;
  const nameSize = name.length <= 13 ? 84 : name.length <= 18 ? 70 : 58;

  return new ImageResponse(
    (
      <OgShell>
        <OgHeader logoSrc={brandLogo} iconSrc={icon} league={league} />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 12 }}>
          <div style={{ display: "flex", flexDirection: "column", flex: 1, marginRight: 36, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "6px 14px",
                  border: `1px solid ${badgeColor}`,
                  color: badgeColor,
                  fontSize: 20,
                  letterSpacing: 1.8,
                  ...mono,
                }}
              >
                <div style={{ display: "flex", width: 8, height: 8, background: badgeColor, marginRight: 10 }} />
                {injury}
              </div>
              {ctx || seasonText ? (
                <div style={{ display: "flex", marginLeft: 16, fontSize: 24, color: OG.muted, ...mono }}>
                  {ctx ?? seasonText}
                </div>
              ) : null}
            </div>
            <div style={{ display: "flex", fontSize: nameSize, lineHeight: 1.05, letterSpacing: -2, marginTop: 14, ...display }}>
              {name}
            </div>
            {team ? (
              <div style={{ display: "flex", alignItems: "center", fontSize: 28, color: OG.muted, marginTop: 14, ...display }}>
                {teamLogoSrc ? (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 48,
                      height: 48,
                      background: "rgba(241,245,249,0.92)",
                      marginRight: 14,
                    }}
                  >
                    <img src={teamLogoSrc} width={36} height={36} alt="" />
                  </div>
                ) : null}
                {team}
              </div>
            ) : null}
            {bio ? (
              <div
                style={{
                  display: "flex",
                  alignSelf: "flex-start",
                  fontSize: 26,
                  color: OG.ink,
                  marginTop: 16,
                  padding: "8px 16px",
                  background: OG.surface,
                  border: `1px solid ${OG.border}`,
                  borderLeft: `4px solid ${accent}`,
                  ...display,
                }}
              >
                {bio}
              </div>
            ) : null}
          </div>

          {headshotSrc ? (
            <div style={{ display: "flex", position: "relative", border: `1px solid ${OG.ink}`, padding: 6, background: OG.surface }}>
              <TickMarks size={12} weight={2} />
              <img src={headshotSrc} width={248} height={248} alt="" style={{ objectFit: "cover" }} />
            </div>
          ) : (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                width: 260,
                height: 260,
                background: primary,
                color: textOn(primary),
                fontSize: 96,
                border: `1px solid ${OG.ink}`,
                ...display,
              }}
            >
              <TickMarks size={12} weight={2} />
              {initials(name)}
            </div>
          )}
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 8 }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", fontSize: 20, color: OG.muted, letterSpacing: 1.4, ...mono }}>CURRENT STAGE</div>
            <div style={{ display: "flex", fontSize: 28, color: step === TRACK.length - 1 ? OG.teal : OG.rupture, marginLeft: 14, ...display }}>
              {stage}
            </div>
            {step >= 0 ? <OgDiamonds step={step} /> : null}
          </div>
          <div style={{ display: "flex", fontSize: 20, color: OG.muted, letterSpacing: 0.4, ...mono }}>rupturereport.com</div>
        </div>
      </OgShell>
    ),
    { ...size, fonts, headers: ogCacheHeaders },
  );
}
