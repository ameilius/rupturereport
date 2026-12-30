import Link from "next/link";
import { formatDate } from "@/lib/format";
import { cfg, playerPath, statsPath, type League } from "@/lib/leagues";
import { STAGE_LABELS, type Stage } from "@/lib/players";
import type { TrackerRow } from "@/lib/tracker";
import type { SeasonData, SurgeryNote, Milestones } from "@/lib/article-data";
import { CountBars, HowWeCount, Tiles, h2, link, prose, td, th } from "@/components/articles/ArticleShell";

const AMB = "var(--color-amber)";
const TEAL = "var(--color-teal)";
const DAY = 86400000;
const days = (a: string, b: string) => Math.round((Date.parse(`${b.slice(0, 10)}T00:00:00Z`) - Date.parse(`${a.slice(0, 10)}T00:00:00Z`)) / DAY);
const pct = (n: number, d: number) => (d ? Math.round((n / d) * 100) : 0);
const words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const num = (n: number) => (n >= 0 && n <= 10 ? words[n] : String(n));
const Num = (n: number) => { const s = num(n); return s.charAt(0).toUpperCase() + s.slice(1); };
const plural = (n: number, one: string, many = `${one}s`) => `${num(n)} ${n === 1 ? one : many}`;
const list = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs.at(-1)}`);
const stage = (s: string | null) => (s ? STAGE_LABELS[s as Stage] ?? s : "Diagnosis");
const first = (p: string | null) => (p ?? "").toUpperCase().split(/[-/ ]/)[0];

function groupOf(league: League, pos: string | null): string {
  const g = cfg(league).positionGroups.find((x) => x.positions.includes(first(pos)));
  return g?.label ?? "Other / not reported";
}

function nflSetting(r: TrackerRow): string {
  if (!r.isGame) return "Practice / offseason";
  const when = r.phase === "preseason" ? "Preseason" : r.phase === "playoffs" ? "Playoffs" : r.week ? `Wk ${r.week}` : "Game";
  const opp = r.opponent ? ` ${r.homeAway === "away" ? "@" : "vs"} ${r.opponent}` : "";
  return `${when}${opp}`;
}

function nbaSetting(r: TrackerRow): string {
  if (!r.isGame) return "Practice / workout";
  const kind = r.phase === "summer_league" ? "Summer League" : r.phase === "preseason" ? "Preseason" : r.phase === "playoffs" ? "Playoffs" : "Regular season";
  const opp = r.opponent ? ` ${r.homeAway === "away" ? "@" : "vs"} ${r.opponent}` : "";
  return `${kind}${r.phase === "playoffs" && r.week ? ` G${r.week}` : ""}${opp}`;
}

const surf = (s: string | null) => (s === "artificial" ? "Artificial turf" : s === "natural" ? "Natural grass" : s === "hybrid" ? "Hybrid grass" : "Not reported");

function PlayerCell({ r, league }: { r: { slug: string; name: string }; league: League }) {
  return <Link href={playerPath(league, r.slug)} className={link}>{r.name}</Link>;
}

/* ------------------------------------------------------------------ 1. NFL Achilles by position */
export function NflAchillesByPosition({ data }: { data: SeasonData }) {
  const { stats, rows } = data;
  const L: League = "NFL";
  const ach = rows.filter((r) => r.injuryType === "Achilles");
  const acl = rows.filter((r) => r.injuryType === "ACL");
  const groups = cfg(L).positionGroups.map((g) => ({
    label: g.label,
    n: ach.filter((r) => g.positions.includes(first(r.position))).length,
    acl: acl.filter((r) => g.positions.includes(first(r.position))).length,
  }));
  const max = Math.max(0, ...groups.map((g) => g.n));
  const top = groups.filter((g) => g.n === max && max > 0);
  const aclMax = Math.max(0, ...groups.map((g) => g.acl));
  const aclTop = groups.filter((g) => g.acl === aclMax && aclMax > 0);
  const achGame = ach.filter((r) => r.isGame).length;
  const aclGame = acl.filter((r) => r.isGame).length;
  const byTeam = new Map<string, TrackerRow[]>();
  for (const r of ach) if (r.team) byTeam.set(r.team, [...(byTeam.get(r.team) ?? []), r]);
  const teams = [...byTeam.values()].sort((a, b) => b.length - a.length);
  const topTeams = teams.filter((t) => t.length === teams[0]?.length && t.length > 1);
  const mechKnown = ach.filter((r) => r.mechanism).length;
  const sorted = [...ach].sort((a, b) => (b.injuryDate ?? "").localeCompare(a.injuryDate ?? ""));

  if (!ach.length) return <p className="mt-8 text-muted">No Achilles tears have been tracked in the {stats.label} NFL season yet.</p>;
  return (
    <>
      <p className="mt-6 text-lg leading-relaxed text-text/90">
        {Num(ach.length)} of the {stats.total} ACL and Achilles tears tracked in the {stats.label} NFL season have been Achilles
        ruptures. Here is where they happened on the depth chart, using only our own tracked data, with every player linked to
        the reports behind his entry.
      </p>
      <Tiles
        items={[
          { k: "Achilles tears", v: <span className="text-amber">{ach.length}</span>, note: `of ${stats.total} tracked tears` },
          { k: "In games", v: achGame, note: `${ach.length - achGame} in practice / offseason` },
          { k: "Top group", v: max, note: top.length === 1 ? top[0].label : `${top.length} groups tied` },
          { k: "Teams", v: byTeam.size, note: `with an Achilles tear` },
        ]}
      />
      <div className="rr-gap-lg grid gap-8 md:grid-cols-[1.2fr_1fr]">
        <section className="glass rounded-2xl border p-4 sm:p-5" aria-labelledby="by-group">
          <h2 id="by-group" className="text-xs font-semibold uppercase tracking-wider text-muted">Achilles tears by position group · {stats.label}</h2>
          <CountBars rows={groups.map((g) => ({ label: g.label, n: g.n }))} color={AMB} />
          <p className="mt-3 text-xs text-muted">Raw counts, not rates: they don&apos;t account for how many players each group carries on a roster.</p>
        </section>
        <section aria-labelledby="what-numbers" className={prose}>
          <h2 id="what-numbers" className={h2}>What the numbers say</h2>
          <p>
            {top.length === 1
              ? `${top[0].label.replace(/ \(.*\)$/, "")} account for ${num(max)} of the ${num(ach.length)} Achilles tears, more than any other position group.`
              : `${list(top.map((g) => g.label.replace(/ \(.*\)$/, "")))} are tied for the most Achilles tears, with ${num(max)} each.`}{" "}
            {aclTop.length === 1
              ? `ACL tears have a different leader: ${aclTop[0].label.replace(/ \(.*\)$/, "").toLowerCase()} account for ${aclMax} of the ${acl.length}.`
              : `ACL tears are led by ${list(aclTop.map((g) => g.label.replace(/ \(.*\)$/, "").toLowerCase()))} with ${aclMax} each.`}
          </p>
          <p>
            {achGame * 2 < ach.length
              ? `Most Achilles tears happened away from games: ${num(ach.length - achGame)} of ${num(ach.length)} came in practices, workouts or the offseason.`
              : `${Num(achGame)} of the ${num(ach.length)} Achilles tears happened in games.`}{" "}
            For comparison, {aclGame} of the {acl.length} ACL tears happened in games and {acl.length - aclGame} outside them.
          </p>
          {topTeams.length > 0 && (
            <p>
              {topTeams.length === 1
                ? `The ${topTeams[0][0].teamName} have the most Achilles tears of any team, with ${num(topTeams[0].length)}: ${list(topTeams[0].map((r) => r.name))}.`
                : `${list(topTeams.map((t) => `the ${t[0].teamName}`))} have the most Achilles tears, with ${num(topTeams[0].length)} each.`}
            </p>
          )}
          <p className="text-sm text-muted">
            The mechanism (contact or non-contact) has been reported for {plural(mechKnown, "Achilles tear")}, too few to draw any conclusion from.
          </p>
        </section>
      </div>
      <section className="rr-gap-lg" aria-labelledby="all-achilles">
        <h2 id="all-achilles" className={h2}>Every {stats.label} NFL Achilles tear we&apos;ve tracked</h2>
        <p className="mt-1 text-sm text-muted">Newest first. Each name links to a page with the injury report, recovery timeline and sources.</p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[36rem] text-sm">
            <thead><tr><th className={th}>Player</th><th className={th}>Team</th><th className={th}>Pos</th><th className={th}>Group</th><th className={th}>Date</th><th className={th}>Setting</th><th className={th}>Stage</th></tr></thead>
            <tbody>
              {sorted.map((r) => (
                <tr key={r.id} className="border-t border-border">
                  <td className={td}><PlayerCell r={r} league={L} /></td>
                  <td className={td}>{r.team}</td>
                  <td className={td}>{r.position}</td>
                  <td className={`${td} text-muted`}>{groupOf(L, r.position).replace(/ \(.*\)$/, "")}</td>
                  <td className={`${td} whitespace-nowrap`}>{formatDate(r.injuryDate)}</td>
                  <td className={td}>{nflSetting(r)}</td>
                  <td className={td}>{stage(r.stage)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <HowWeCount extra={<>Position groups follow the <Link href={statsPath(L)} className={link}>NFL stats page</Link>: offense skill (QB/RB/WR/TE), offensive line, defensive line (DE/DT), linebackers, secondary (CB/S) and specialists.</>} />
    </>
  );
}

/* ------------------------------------------------------------------ 2. NFL turf vs grass, game vs practice */
export function NflTurfVsGrass({ data }: { data: SeasonData }) {
  const { stats, rows } = data;
  const L: League = "NFL";
  const game = rows.filter((r) => r.isGame);
  const non = rows.filter((r) => !r.isGame);
  const s = stats.surface;
  const get = (label: string) => s?.rows.find((r) => r.label === label) ?? { total: 0, acl: 0, achilles: 0, label };
  const art = get("Artificial turf"), nat = get("Natural grass"), hyb = get("Hybrid grass");
  const known = s?.gamesWithSurface ?? 0;
  const pracSurf = non.filter((r) => r.practiceSurface);
  const nc = rows.filter((r) => r.mechanism === "non_contact").length;
  const ct = rows.filter((r) => r.mechanism === "contact").length;
  const gameSorted = [...game].sort((a, b) => (b.injuryDate ?? "").localeCompare(a.injuryDate ?? ""));
  return (
    <>
      <p className="mt-6 text-lg leading-relaxed text-text/90">
        Of the {stats.total} ACL and Achilles tears tracked in the {stats.label} NFL season, {game.length} happened in games and{" "}
        {non.length} in practices, workouts or the offseason. For the game-day tears we also know the playing surface, which lets us
        count how many happened on artificial turf and how many on grass.
      </p>
      <Tiles
        items={[
          { k: "In games", v: game.length, note: `${game.filter((r) => r.injuryType === "ACL").length} ACL · ${game.filter((r) => r.injuryType === "Achilles").length} Achilles` },
          { k: "Practice / offseason", v: non.length, note: `${non.filter((r) => r.injuryType === "ACL").length} ACL · ${non.filter((r) => r.injuryType === "Achilles").length} Achilles` },
          { k: "On artificial turf", v: <span className="text-teal">{art.total}</span>, note: `${pct(art.total, known)}% of ${known} game tears with a known surface` },
          { k: "On natural or hybrid grass", v: nat.total + hyb.total, note: `${nat.total} natural · ${hyb.total} hybrid` },
        ]}
      />
      <div className="rr-gap-lg grid gap-8 md:grid-cols-2">
        <section className="glass rounded-2xl border p-4 sm:p-5" aria-labelledby="by-surface">
          <h2 id="by-surface" className="text-xs font-semibold uppercase tracking-wider text-muted">Game-day tears by surface · {stats.label}</h2>
          <CountBars rows={(s?.rows ?? []).map((r) => ({ label: `${r.label} (${r.acl} ACL · ${r.achilles} Ach.)`, n: r.total }))} color={TEAL} />
        </section>
        <section className="glass rounded-2xl border p-4 sm:p-5" aria-labelledby="by-setting">
          <h2 id="by-setting" className="text-xs font-semibold uppercase tracking-wider text-muted">All tears by setting · {stats.label}</h2>
          <CountBars
            rows={[
              { label: "Games: ACL", n: game.filter((r) => r.injuryType === "ACL").length },
              { label: "Games: Achilles", n: game.filter((r) => r.injuryType === "Achilles").length },
              { label: "Practice / offseason: ACL", n: non.filter((r) => r.injuryType === "ACL").length },
              { label: "Practice / offseason: Achilles", n: non.filter((r) => r.injuryType === "Achilles").length },
            ]}
            color={AMB}
          />
        </section>
      </div>
      <section className={`rr-gap-lg ${prose}`} aria-labelledby="reading">
        <h2 id="reading" className={h2}>How to read this</h2>
        <p>
          {known > 0 &&
            `Of the ${known} game-day tears with a known surface, ${art.total} were on artificial turf (${pct(art.total, known)}%), ${nat.total} on natural grass and ${hyb.total} on hybrid grass. `}
          These are counts, not injury rates. We don&apos;t track how many games or snaps were played on each surface, so the numbers
          can&apos;t say whether one surface is riskier than another; they only describe where this season&apos;s tracked tears
          happened.
        </p>
        <p>
          {non.length * 2 >= rows.length
            ? `Half or more of the season's tears (${non.length} of ${rows.length}) came outside games, many of them in OTAs, minicamp and training camp, where no game surface applies.`
            : `${non.length} of ${rows.length} tears came outside games, many of them in OTAs, minicamp and training camp, where no game surface applies.`}{" "}
          A practice-field surface is only recorded when a credible report states it, which so far is the case for{" "}
          {plural(pracSurf.length, "practice tear")}; those are never mixed into the game-surface counts.
        </p>
        <p className="text-sm text-muted">
          Mechanism is reported for {stats.mechanismKnown} of {stats.total} tears ({nc} non-contact, {ct} contact). The rest are left
          as &ldquo;not reported&rdquo; rather than guessed.
        </p>
      </section>
      <section className="rr-gap-lg" aria-labelledby="game-tears">
        <h2 id="game-tears" className={h2}>Every {stats.label} game-day tear and its surface</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[36rem] text-sm">
            <thead><tr><th className={th}>Player</th><th className={th}>Tear</th><th className={th}>Date</th><th className={th}>Game</th><th className={th}>Stadium</th><th className={th}>Surface</th></tr></thead>
            <tbody>
              {gameSorted.map((r) => (
                <tr key={r.id} className="border-t border-border">
                  <td className={td}><PlayerCell r={r} league={L} /> <span className="text-xs text-muted">{r.team}</span></td>
                  <td className={td}>{r.injuryType}</td>
                  <td className={`${td} whitespace-nowrap`}>{formatDate(r.injuryDate)}</td>
                  <td className={`${td} whitespace-nowrap`}>{nflSetting(r)}</td>
                  <td className={td}>{r.stadium ?? "—"}</td>
                  <td className={td}>{surf(r.surface)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <HowWeCount extra={<>The surface is the stadium&apos;s playing surface on game day. Games include preseason and regular season; practice covers OTAs, minicamp and camp.</>} />
    </>
  );
}

/* ------------------------------------------------------------------ 3. NFL tear to surgery */
export function NflTearToSurgery({ data, notes }: { data: SeasonData; notes: SurgeryNote[] }) {
  const { stats } = data;
  const L: League = "NFL";
  const list1 = stats.surgery;
  const n = list1.length;
  const ds = list1.map((x) => x.days);
  const min = n ? Math.min(...ds) : 0;
  const max = n ? Math.max(...ds) : 0;
  const undated = notes.filter((x) => x.undated && !list1.some((s) => s.slug === x.slug));
  const approx = notes.filter((x) => x.approximate && list1.some((s) => s.slug === x.slug));
  const noSurgery = stats.total - n - undated.length;
  const longest = [...list1].sort((a, b) => b.days - a.days)[0];
  const byType = (t: string) => list1.filter((x) => x.type === t).length;
  return (
    <>
      <p className="mt-6 text-lg leading-relaxed text-text/90">
        How long do NFL players wait between tearing an ACL or Achilles and having it repaired? In the {stats.label} season,{" "}
        {plural(n, "tracked tear has", "tracked tears have")} a reported surgery date. {n >= 3 && stats.medianDaysToSurgery != null
          ? `The median gap is ${stats.medianDaysToSurgery} days.`
          : "That is too few for a median."}
      </p>
      <Tiles
        items={[
          { k: "Median, tear to surgery", v: stats.medianDaysToSurgery != null && n >= 3 ? <span className="text-teal">{stats.medianDaysToSurgery} d</span> : "—", note: `n=${n} dated surgeries` },
          { k: "Range", v: n ? `${min}–${max} d` : "—", note: "shortest to longest" },
          { k: "Surgery, no date", v: undated.length, note: "left out of the median" },
          { k: "No surgery reported", v: Math.max(0, noSurgery), note: `of ${stats.total} tracked tears` },
        ]}
      />
      <section className="rr-gap-lg" aria-labelledby="surgery-table">
        <h2 id="surgery-table" className={h2}>Every dated surgery, {stats.label}</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[32rem] text-sm">
            <thead><tr><th className={th}>Player</th><th className={th}>Tear</th><th className={th}>Torn</th><th className={th}>Surgery</th><th className={`${th} text-right`}>Days</th></tr></thead>
            <tbody>
              {list1.map((s) => {
                const ap = approx.some((a) => a.slug === s.slug);
                return (
                  <tr key={`${s.slug}-${s.tearDate}`} className="border-t border-border">
                    <td className={td}><PlayerCell r={s} league={L} /> <span className="text-xs text-muted">{s.team}</span></td>
                    <td className={td}>{s.type}</td>
                    <td className={`${td} whitespace-nowrap`}>{formatDate(s.tearDate)}</td>
                    <td className={`${td} whitespace-nowrap`}>{formatDate(new Date(Date.parse(`${s.tearDate}T00:00:00Z`) + s.days * DAY).toISOString())}{ap && <span className="text-amber"> *</span>}</td>
                    <td className={`${td} text-right font-semibold tabular-nums`}>{s.days}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {approx.length > 0 && (
          <p className="mt-2 text-xs text-muted">
            <span className="text-amber">*</span> Surgery was announced without an exact date, so the report date is used. The true gap
            may be a little shorter, never longer.
          </p>
        )}
      </section>
      <section className={`rr-gap-lg ${prose}`} aria-labelledby="what-it-shows">
        <h2 id="what-it-shows" className={h2}>What it shows, and what it doesn&apos;t</h2>
        {n > 0 && (
          <p>
            The {plural(n, "dated surgery", "dated surgeries")} split {byType("ACL")} ACL and {byType("Achilles")} Achilles. Gaps run
            from {plural(min, "day")} to {plural(max, "day")}
            {longest ? `; the longest is ${longest.name}'s ${longest.days} days` : ""}.
          </p>
        )}
        {undated.length > 0 && (
          <p>
            Some surgeries are confirmed without a date. When a coach or team says a player &ldquo;had his surgery&rdquo; but not
            when, we record the surgery stage and leave the date blank, so the gap isn&apos;t guessed from the day it was reported.
            This season that applies to {list(undated.map((u) => `${u.name} (first reported ${formatDate(u.firstSurgeryReport)})`))}.
          </p>
        )}
        <p>
          The other {Math.max(0, noSurgery)} tracked tears have no surgery reported yet. Some will be reported later; some
          players&apos; surgeries are never publicly dated. With n={n}, these figures describe this season&apos;s reported cases
          only, not a typical or recommended timeline, and they are not medical advice.
        </p>
        <p className="text-sm text-muted">
          The same median appears on each player&apos;s page next to his own tear-to-surgery gap, and on the{" "}
          <Link href={statsPath(L)} className={link}>NFL stats page</Link>.
        </p>
      </section>
      <HowWeCount extra={<>Tear-to-surgery days run from the tear date to the first surgery update with a reported date.</>} />
    </>
  );
}

/* ------------------------------------------------------------------ 4. NFL ACL return timelines */
export function NflAclReturns({ milestones }: { milestones: Milestones[] }) {
  const L: League = "NFL";
  const ret = milestones.filter((m) => m.returned);
  const pending = milestones.filter((m) => !m.returned);
  const d = (from: string, to: string | null) => (to ? days(from, to) : null);
  const cell = (m: Milestones, v: string | null) =>
    v ? (
      <>
        <span className="whitespace-nowrap">{formatDate(v)}</span>
        <span className="block text-xs text-muted">day {d(m.tearDate, v)}</span>
      </>
    ) : (
      <span className="text-muted">—</span>
    );
  return (
    <>
      <p className="mt-6 text-lg leading-relaxed text-text/90">
        How long does it take an NFL player to come back from a torn ACL? This guide sticks to what we have actually tracked:{" "}
        {ret.length > 0
          ? `${plural(ret.length, "NFL ACL tear has", "NFL ACL tears have")} ended in a game return so far (n=${ret.length}), and ${plural(pending.length, "more player has", "more players have")} reached practice without playing yet.`
          : "no tracked NFL ACL tear has ended in a game return yet."}
      </p>
      <Tiles
        items={[
          { k: "Tracked returns", v: <span className="text-teal">{ret.length}</span>, note: `n=${ret.length}` },
          ...ret.map((m) => ({ k: m.name, v: `${d(m.tearDate, m.returned)} d`, note: "tear to first game" })),
          ...(pending.length ? [{ k: "At practice, not yet back", v: pending.length, note: list(pending.map((p) => p.name)) }] : []),
        ].slice(0, 4)}
      />
      <section className="rr-gap-lg" aria-labelledby="milestones">
        <h2 id="milestones" className={h2}>Milestones, tear to first game</h2>
        <p className="mt-1 text-sm text-muted">Day counts are days after the tear. A dash means that milestone hasn&apos;t been reported.</p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[40rem] text-sm">
            <thead><tr><th className={th}>Player</th><th className={th}>Tear</th><th className={th}>Surgery</th><th className={th}>Back at practice</th><th className={th}>Cleared / activated</th><th className={th}>First game</th></tr></thead>
            <tbody>
              {milestones.map((m) => (
                <tr key={m.slug} className="border-t border-border">
                  <td className={td}><PlayerCell r={m} league={L} /> <span className="block text-xs text-muted">{[m.team, m.position].filter(Boolean).join(" ")}</span></td>
                  <td className={`${td} whitespace-nowrap`}>{formatDate(m.tearDate)}</td>
                  <td className={td}>{cell(m, m.surgery)}</td>
                  <td className={td}>{cell(m, m.practice)}</td>
                  <td className={td}>{cell(m, m.gameReady)}</td>
                  <td className={td}>{cell(m, m.returned)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className={`rr-gap-lg ${prose}`} aria-labelledby="takeaways">
        <h2 id="takeaways" className={h2}>What these cases show</h2>
        {ret.map((m) => (
          <p key={m.slug}>
            <Link href={playerPath(L, m.slug)} className={link}>{m.name}</Link> returned {d(m.tearDate, m.returned)} days after tearing his ACL on {formatDate(m.tearDate)}.
            {m.practice ? ` He was back at practice on day ${d(m.tearDate, m.practice)}` : ""}
            {m.surgery ? (m.practice ? `, with surgery on day ${d(m.tearDate, m.surgery)}.` : ` Surgery was on day ${d(m.tearDate, m.surgery)}.`) : m.practice ? "; his surgery date was not reported." : " His surgery date was not reported."}
          </p>
        ))}
        {pending.map((m) => (
          <p key={m.slug}>
            <Link href={playerPath(L, m.slug)} className={link}>{m.name}</Link> was back at practice {d(m.tearDate, m.practice ?? m.gameReady)} days after his tear
            {m.gameReady ? ` and cleared or activated on day ${d(m.tearDate, m.gameReady)}` : ""}, but had not played a game as of his latest update.
          </p>
        ))}
        <p>
          With n={ret.length}, these are individual recoveries, not a typical NFL timeline and not a projection for anyone
          currently on the tracker. Every milestone comes from a cited team or reporter update on the player&apos;s page; when a
          milestone was never reported, the table shows a dash instead of an estimate. This guide grows as more tracked players
          return.
        </p>
      </section>
      <HowWeCount extra={<>&ldquo;Back at practice&rdquo; is the first limited or full practice update (for players on the PUP list, the day the practice window opened). &ldquo;First game&rdquo; is the first regular-season or playoff game played after the tear.</>} />
    </>
  );
}

/* ------------------------------------------------------------------ 5. NBA Achilles 2026-27 */
export function NbaAchilles({ data, surgeries }: { data: SeasonData; surgeries: Map<number, string> }) {
  const { stats, rows } = data;
  const L: League = "NBA";
  const ach = rows.filter((r) => r.injuryType === "Achilles").sort((a, b) => (b.injuryDate ?? "").localeCompare(a.injuryDate ?? ""));
  const inGame = ach.filter((r) => r.isGame);
  const gaps = ach
    .map((r) => (surgeries.get(r.id) && r.injuryDate ? days(r.injuryDate, surgeries.get(r.id)!) : null))
    .filter((x): x is number => x != null && x >= 0);
  const groups = cfg(L).positionGroups.map((g) => ({ label: g.label, n: ach.filter((r) => g.positions.includes(first(r.position))).length }));
  const playoffRows = ach.filter((r) => r.phase === "playoffs");
  const furthest = [...ach].sort((a, b) => {
    const order = ["diagnosis", "surgery", "immobilization", "non_weight_bearing", "weight_bearing", "jogging", "cutting", "practice_limited", "practice_full", "game_ready", "returned"];
    return order.indexOf(b.stage ?? "diagnosis") - order.indexOf(a.stage ?? "diagnosis");
  })[0];
  if (!ach.length) return <p className="mt-8 text-muted">No Achilles tears have been tracked in the {stats.label} NBA season yet.</p>;
  return (
    <>
      <p className="mt-6 text-lg leading-relaxed text-text/90">
        {Num(ach.length)} of the {stats.total} ACL and Achilles tears counted in the {stats.label} NBA season so far are Achilles
        ruptures. This page lists each one, where it happened and how quickly it was repaired, using only what has been reported.
      </p>
      <Tiles
        items={[
          { k: "Achilles tears", v: <span className="text-amber">{ach.length}</span>, note: `of ${stats.total} tracked tears` },
          { k: "In games", v: inGame.length, note: `${ach.length - inGame.length} in practice or workouts` },
          { k: "Tear to surgery", v: gaps.length ? `${Math.min(...gaps)}–${Math.max(...gaps)} d` : "—", note: `${gaps.length} of ${ach.length} with a dated surgery` },
        ]}
      />
      <section className="rr-gap-lg" aria-labelledby="nba-ach-table">
        <h2 id="nba-ach-table" className={h2}>Every {stats.label} NBA Achilles tear we&apos;ve tracked</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[38rem] text-sm">
            <thead><tr><th className={th}>Player</th><th className={th}>Team</th><th className={th}>Pos</th><th className={th}>Date</th><th className={th}>Setting</th><th className={`${th} text-right`}>Days to surgery</th><th className={th}>Stage</th></tr></thead>
            <tbody>
              {ach.map((r) => {
                const s = surgeries.get(r.id);
                return (
                  <tr key={r.id} className="border-t border-border">
                    <td className={td}><PlayerCell r={r} league={L} /></td>
                    <td className={td}>{r.team}</td>
                    <td className={td}>{r.position}</td>
                    <td className={`${td} whitespace-nowrap`}>{formatDate(r.injuryDate)}</td>
                    <td className={td}>{nbaSetting(r)}</td>
                    <td className={`${td} text-right tabular-nums`}>{s && r.injuryDate ? days(r.injuryDate, s) : "—"}</td>
                    <td className={td}>{stage(r.stage)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
      <div className="rr-gap-lg grid gap-8 md:grid-cols-[1fr_1.2fr]">
        <section className="glass rounded-2xl border p-4 sm:p-5" aria-labelledby="nba-groups">
          <h2 id="nba-groups" className="text-xs font-semibold uppercase tracking-wider text-muted">By position group · {stats.label}</h2>
          <CountBars rows={groups} color={AMB} />
        </section>
        <section className={prose} aria-labelledby="nba-reading">
          <h2 id="nba-reading" className={h2}>What stands out</h2>
          <p>
            {Num(inGame.length)} of the {num(ach.length)} happened on the court in games and {num(ach.length - inGame.length)} in
            practice or workouts.{" "}
            {gaps.length > 0 && `Every tear with a dated surgery was repaired within ${plural(Math.max(...gaps), "day")} (${gaps.length} of ${ach.length}).`}
          </p>
          {furthest && furthest.stage && furthest.stage !== "surgery" && furthest.stage !== "diagnosis" && (
            <p>
              The furthest along is <Link href={playerPath(L, furthest.slug)} className={link}>{furthest.name}</Link>, at the{" "}
              {stage(furthest.stage).toLowerCase()} stage as of {formatDate(furthest.stageDate)}. The rest are listed at{" "}
              {list([...new Set(ach.filter((r) => r !== furthest).map((r) => stage(r.stage).toLowerCase()))])}.
            </p>
          )}
          {playoffRows.length > 0 && (
            <p className="text-sm text-muted">
              This count includes {list(playoffRows.map((r) => `${r.name}'s playoff tear (${formatDate(r.injuryDate)})`))}, which the
              tracker files under the {stats.label} season.
            </p>
          )}
          <p className="text-sm text-muted">
            There is no playing-surface field for the NBA: every game is on a hardwood court, so surface isn&apos;t tracked.
          </p>
        </section>
      </div>
      <HowWeCount extra={<>NBA seasons include Summer League, preseason, regular season and playoffs. See the <Link href={statsPath(L)} className={link}>NBA stats page</Link> for ACL tears too.</>} />
    </>
  );
}
