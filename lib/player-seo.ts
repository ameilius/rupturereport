/**
 * Player page SEO copy built only from DB fields (title, meta description, FAQ).
 * Unknown parts are omitted, never guessed. League-agnostic; wording comes from the league config.
 */
import { formatDate } from "@/lib/format";
import { STAGE_LABELS, formatInjuryType, type Injury, type PlayerDetail, type ProgressUpdate } from "@/lib/players";
import { cfg, type League } from "@/lib/leagues";
import { surgeryDateKnown } from "@/lib/recovery";
import { returnSentence } from "@/lib/summaries";

const BRAND = " | Rupture Report";
/** Titles longer than this drop the brand suffix (Google truncates around 60). */
const TITLE_MAX = 60;
const DESC_MAX = 160;

/** Appends the brand only when the whole title still fits. */
export function brandedTitle(title: string): string {
  return title.length + BRAND.length <= TITLE_MAX ? `${title}${BRAND}` : title;
}

function sentence(s: string): string {
  const t = s.trim().replace(/[.;:,\s]+$/, "");
  return t ? `${t}.` : "";
}

function tearVerb(i: Injury): string {
  return i.injuryType === "other" ? "suffered a major injury" : `tore his ${formatInjuryType(i.injuryType)}`;
}

/** Updates for the current injury after its latest re-injury (if any). */
function currentUpdates(i: Injury): ProgressUpdate[] {
  const lastRe = i.updates.map((u) => u.stage).lastIndexOf("reinjured");
  return lastRe >= 0 ? i.updates.slice(lastRe) : i.updates;
}

function surgeries(i: Injury): ProgressUpdate[] {
  return currentUpdates(i).filter((u) => u.stage === "surgery" && u.updateDate);
}

/** Fixed days-to-return sentence, from the first recorded return (same basis as lib/player-insights.ts). */
function returnLine(name: string, i: Injury): string | null {
  const ret = currentUpdates(i).find((u) => u.stage === "returned" && u.updateDate);
  return ret ? returnSentence(name, i.injuryType, i.injuryDate, ret.updateDate) : null;
}

/** Surgery updates whose date is the surgery date (not a later report of an undated surgery). */
function datedSurgeries(i: Injury): ProgressUpdate[] {
  return surgeries(i).filter(surgeryDateKnown);
}

/** Status label without a redundant leading "Surgery:" (the stage already says it). */
function cleanLabel(label: string | null, stage: string): string | null {
  if (!label) return null;
  const t = stage === "surgery" ? label.replace(/^surgery\s*[:\-–—]\s*/i, "") : label;
  return t.trim() || null;
}

/** "{Name} Return Date & ACL Recovery Timeline" (+ brand when it fits). */
/**
 * Hand-written titles for pages with many search impressions but very few clicks (league:slug).
 * Each still names the return date, and adds the tear date that "when did X tear" searches ask for.
 */
const TITLE_OVERRIDES: Record<string, string> = {
  "NBA:jimmy-butler": "Jimmy Butler ACL Tear (Jan 19, 2026) & Return Date Timeline",
  "NBA:donte-divincenzo": "Donte DiVincenzo Achilles Tear (Apr 25) & Return on Dec 25, 2026",
};

export function playerSeoTitle(d: PlayerDetail, league?: League): { title: string; documentTitle: string } {
  const override = league ? TITLE_OVERRIDES[`${league}:${d.player.slug}`] : undefined;
  if (override) return { title: override, documentTitle: brandedTitle(override) };
  const i = d.injuries[0];
  const type = i ? (i.injuryType === "other" ? "Injury" : formatInjuryType(i.injuryType)) : "Injury";
  const title = `${d.player.fullName} Return Date & ${type} Recovery Timeline`;
  return { title, documentTitle: brandedTitle(title) };
}

/** ~150-160 char description: tear + date, surgery date, latest stage (or return), status label. */
/**
 * Hand-written meta descriptions for specific player pages (league:slug).
 * These are STATIC: update or remove an entry when that player's recovery stage changes.
 */
const DESCRIPTION_OVERRIDES: Record<string, string> = {
  "NBA:jimmy-butler": "Jimmy Butler tore his ACL on Jan 19, 2026. Return date: not set; still weight-bearing (Nov 13) and plans a G League rehab game before returning.",
  "NFL:devon-achane": "De'Von Achane is at the surgery stage (Nov 11, 2026): surgery done, rehab under way. The Dolphins RB tore his ACL on Sep 27, 2026.",
};

export function playerSeoDescription(d: PlayerDetail, league: League): string {
  const override = DESCRIPTION_OVERRIDES[`${league}:${d.player.slug}`];
  // Overrides describe players still recovering; once a return is recorded the generated copy wins.
  if (override && d.injuries[0]?.updates.at(-1)?.stage !== "returned") return override;
  const { player } = d;
  const i = d.injuries[0];
  if (!i) return `${player.fullName}: ${league} ACL and Achilles recovery tracker on Rupture Report.`;
  const abbr = player.team?.abbreviation ? ` (${player.team.abbreviation})` : "";
  const injDate = formatDate(i.injuryDate);
  const base = sentence(`${player.fullName}${abbr} ${tearVerb(i)}${injDate ? ` on ${injDate}` : ""}`);

  const ups = currentUpdates(i);
  const latest = ups.at(-1) ?? null;
  const latestDate = latest ? formatDate(latest.updateDate) : null;
  const firstSurgery = datedSurgeries(i)[0] ?? null;
  const surgery =
    firstSurgery && firstSurgery !== latest ? sentence(`Surgery: ${formatDate(firstSurgery.updateDate)}`) : "";

  let status = "";
  let label = "";
  if (latest) {
    if (latest.stage === "returned") {
      status = sentence(`Returned to the ${cfg(league).returnPlace}${latestDate ? ` on ${latestDate}` : ""}`);
    } else {
      const l = cleanLabel(latest.statusLabel, latest.stage);
      status = `Latest: ${STAGE_LABELS[latest.stage]}${latestDate ? ` (${latestDate})` : ""}`;
      label = l ? `: ${sentence(l)}` : "";
      if (!label) status = sentence(status);
    }
  }
  const tail = "Full recovery timeline, updates and sources.";
  const back = latest?.stage === "returned" ? returnLine(player.fullName, i) : null;
  if (back) {
    const place = sentence(`Back on the ${cfg(league).returnPlace}${latestDate ? ` on ${latestDate}` : ""}`);
    const opts = [`${back} ${place} ${tail}`, `${back} ${place}`, `${back} ${tail}`, back];
    return opts.find((o) => o.length <= DESC_MAX) ?? back;
  }
  const join = (parts: string[]) => parts.filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
  const withStatus = (lbl: boolean) => (status && !lbl && label ? sentence(status) : status + (lbl ? label : ""));
  const options = [
    join([base, surgery, withStatus(true), tail]),
    join([base, surgery, withStatus(true)]),
    join([base, surgery, withStatus(false), tail]),
    join([base, surgery, withStatus(false)]),
    join([base, withStatus(false), tail]),
    join([base, withStatus(false)]),
  ];
  return options.find((o) => o.length <= DESC_MAX) ?? options[options.length - 1];
}

export interface Faq {
  q: string;
  a: string;
}

/** Player FAQ: a question appears only when its answer comes from recorded data. */
export function playerFaq(d: PlayerDetail, league: League): Faq[] {
  const { player, injuries } = d;
  const i = injuries[0];
  if (!i) return [];
  const name = player.fullName;
  const faq: Faq[] = [];
  const ups = currentUpdates(i);
  const latest = ups.at(-1) ?? null;

  if (latest) {
    const date = formatDate(latest.updateDate);
    const label = cleanLabel(latest.statusLabel, latest.stage);
    if (latest.stage === "returned") {
      const back = returnLine(name, i);
      const retDate = formatDate(ups.find((u) => u.stage === "returned" && u.updateDate)?.updateDate ?? null);
      faq.push({
        q: `When did ${name} return from his ${i.injuryType === "other" ? "injury" : `${formatInjuryType(i.injuryType)} tear`}?`,
        a: [back ? `${back} ${sentence(`He returned to the ${cfg(league).returnPlace} on ${retDate}`)}` : sentence(`${name} returned to the ${cfg(league).returnPlace}${date ? ` on ${date}` : ""}`), label ? sentence(label) : ""].filter(Boolean).join(" "),
      });
    } else {
      faq.push({
        q: `When will ${name} return?`,
        a: [
          sentence(`As of the latest update${date ? ` (${date})` : ""}, ${latest.stage === "reinjured" ? `${name} is listed as re-injured` : `${name} is at the ${STAGE_LABELS[latest.stage]} stage of recovery`}`),
          label ? sentence(label) : "",
          `Rupture Report has not recorded his return to game action yet.`,
        ]
          .filter(Boolean)
          .join(" "),
      });
    }
  }

  // "What injury did X suffer?" was dropped: it repeated the summary sentence shown at the top of the page.

  const ops = datedSurgeries(i);
  const undated = surgeries(i).find((u) => !surgeryDateKnown(u));
  if (!ops.length && undated) {
    faq.push({
      q: `When did ${name} have surgery?`,
      a: sentence(`The surgery date has not been reported. ${name}'s surgery was first reported on ${formatDate(undated.updateDate)}`),
    });
  }
  if (ops.length) {
    const lbl = (u: ProgressUpdate) => {
      const l = cleanLabel(u.statusLabel, "surgery");
      return l ? ` (${l.replace(/[.\s]+$/, "")})` : "";
    };
    const later = ops.slice(1).map((u) => `${formatDate(u.updateDate)}${lbl(u)}`);
    faq.push({
      q: `When did ${name} have surgery?`,
      a: [
        sentence(`${name} had surgery on ${formatDate(ops[0].updateDate)}${lbl(ops[0])}`),
        later.length ? sentence(`Later updates at the surgery stage: ${later.join("; ")}`) : "",
      ]
        .filter(Boolean)
        .join(" "),
    });
  }
  return faq;
}
