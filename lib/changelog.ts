/**
 * Public changelog, newest first. Seeded from the git history and migration notes (each entry's date is the day the
 * change shipped). Add an entry with every data correction, new tear batch or reader-facing feature.
 */
export type ChangeKind = "Data" | "Correction" | "Method" | "Site";

export interface ChangeEntry {
  date: string; // YYYY-MM-DD (US Eastern)
  kind: ChangeKind;
  league?: "NFL" | "NBA";
  text: string;
  /** Optional internal link for more detail. */
  href?: string;
}

export const CHANGELOG: ChangeEntry[] = [
  { date: "2026-12-31", kind: "Site", href: "/", text: "The NFL and NBA tracker pages now start with a link to the player and team search, the three latest tears, and the two most recent players back on the field (NFL) or back on the court (NBA), with links to that league's stats and all players." },
  { date: "2026-12-31", kind: "Site", href: "/players", text: "Under Related tears on player pages, the other players from the same season now list those at the same recovery stage first." },
  { date: "2026-12-31", kind: "Site", href: "/players", text: "Player pages now link to the data guides for their own league, next to the tracker, all-players and stats links under Related tears." },
  { date: "2026-12-31", kind: "Site", text: "Addresses under /nfl, which has no pages of its own, now redirect to the matching NFL page (for example /nfl/players goes to /players)." },
  { date: "2026-12-31", kind: "Site", league: "NBA", href: "/nba/players/jimmy-butler", text: "Search titles for Jimmy Butler and Donte DiVincenzo now give the tear date alongside the return date, and Butler's search description now opens with his tear date." },
  { date: "2026-12-31", kind: "Site", text: "The headline font is now limited to the characters the site uses, cutting its download from 229 KB to 148 KB so pages can draw their headings sooner." },
  { date: "2026-12-30", kind: "Data", league: "NFL", href: "/players/maliek-collins", text: "Surgery dates added after a check of every tracked player missing one. Maliek Collins (CLE DT) moved to Surgery: Mary Kay Cabot reported he had Achilles surgery on Dec 30, 3 days after the tear." },
  { date: "2026-12-30", kind: "Data", league: "NFL", href: "/players/jackson-powers-johnson", text: "Jackson Powers-Johnson (LV G) moved to Surgery: his Instagram story on Dec 4 showed his leg in a cast after Achilles surgery, 7 days after the tear (date approximate)." },
  { date: "2026-12-30", kind: "Data", league: "NFL", href: "/players/nic-scourton", text: "Nic Scourton (CAR LB) and Alex Wright (CLE DE) moved to Surgery. Coach Dave Canales confirmed Scourton's surgery on Aug 24, and News 5 Cleveland reported Wright's completed surgery on Sep 10. Neither surgery date was reported, so both stay out of tear-to-surgery stats." },
  { date: "2026-12-30", kind: "Data", league: "NFL", href: "/players/tyrell-shavers", text: "Added surgery dates for two 2025 carryovers without changing their stages: Tyrell Shavers (BUF WR) had ACL surgery on Jan 20, 2026, per his own post, and Omarr Norman-Lott (KC DT) had ACL surgery on Oct 29, 2025, per a family member's post." },
  { date: "2026-12-30", kind: "Method", league: "NFL", href: "/stats#days-to-surgery", text: "The NFL 2026 tear-to-surgery median stays at 3 days, now from 9 dated surgeries instead of 7, 3 of them approximate." },
  { date: "2026-12-30", kind: "Site", href: "/players", text: "Filled the empty slot in the player page key numbers row with a muted Date not available tile when the tear-to-surgery interval is unavailable." },
  { date: "2026-12-30", kind: "Site", href: "/contact", text: "Added a contact form for corrections, tear tips and recovery updates, and data and media questions, with the player filled in from the Report a correction link on player pages." },
  { date: "2026-12-30", kind: "Site", href: "/", text: "Added a short link for visits from our Instagram bio, so we can tell those visits apart in analytics." },
  { date: "2026-12-30", kind: "Site", href: "/about", text: "Rupture Report is now on Instagram as @rupturereports, linked alongside X." },
  { date: "2026-12-29", kind: "Data", league: "NFL", href: "/players/blake-grupe", text: "Blake Grupe (LAR K) moved to Surgery: Dr. Neal ElAttrache operated on his knee on Nov 17, 30 days after the ACL tear, per the Sedalia Democrat." },
  { date: "2026-12-29", kind: "Method", league: "NFL", href: "/stats#days-to-surgery", text: "The NFL tear-to-surgery median now shows how many of its surgery dates are approximate (Ethan Downs and Arian Smith, where the report date stands in for an unreported exact date). Those dates stay in the median and are marked on the stats page and player pages." },
  { date: "2026-12-29", kind: "Site", href: "/stats", text: "Players who have returned now state their days from tear to return in the page summary and FAQ. Stats blocks have direct links, and site descriptions say we cover the confirmed tears we track." },
  { date: "2026-12-28", kind: "Data", league: "NFL", href: "/players/josiah-trotter", text: "Added Josiah Trotter (TB LB): torn ACL early in the third quarter of the Week 16 win at Atlanta on Dec 27; out for the rest of his rookie season." },
  { date: "2026-12-28", kind: "Data", league: "NFL", href: "/players/jeremiah-trotter-jr", text: "Added Jeremiah Trotter Jr. (PHI LB): torn ACL early in the second quarter of the Week 16 home loss to the Texans on Dec 24, reported by Mike Garafolo on Dec 28." },
  { date: "2026-12-28", kind: "Data", league: "NFL", href: "/players/maliek-collins", text: "Added Maliek Collins (CLE DT): torn Achilles on the second play of overtime in the Week 16 loss at Baltimore on Dec 27; out for the season." },
  { date: "2026-12-26", kind: "Data", league: "NBA", href: "/nba/players/donte-divincenzo", text: "Donte DiVincenzo (MIN G) moved to Returned after his Christmas Day season debut on Dec. 25 against the Thunder, 244 days after his April 25 Achilles tear. He played 23:42 with 13 points, 0 rebounds and 3 assists in Minnesota's 114-107 loss." },
  { date: "2026-12-24", kind: "Data", league: "NBA", href: "/nba/players/donte-divincenzo", text: "Donte DiVincenzo (MIN G) is set to make his 2026-27 season debut on Christmas Day (Dec. 25) against the Thunder, 244 days after his April 25 Achilles tear, ESPN reported. His stage remains Full practice until he plays." },
  { date: "2026-12-22", kind: "Data", league: "NBA", href: "/nba/players/johnny-furphy", text: "Weekly update. NBA: Johnny Furphy moved to Returned after making his 2026-27 NBA season debut on Dec. 20 at the LA Clippers. NFL: no stage changes. No new confirmed tears." },
  { date: "2026-12-19", kind: "Data", league: "NBA", href: "/nba/players/ajay-mitchell", text: "Added Ajay Mitchell (OKC G): torn left ACL and MCL in the Dec 18 road loss at Charlotte; out for the rest of the 2026-27 season." },
  { date: "2026-12-15", kind: "Data", league: "NBA", href: "/nba/players/johnny-furphy", text: "Weekly update. NBA: Johnny Furphy moved to Full practice after playing his first G League game since the tear (Dec 6, Noblesville Boom); Henri Veesaar moved to Surgery, per the NBA injury report (date not reported). NFL: no stage changes. No new confirmed tears beyond the Dec 14 additions." },
  { date: "2026-12-14", kind: "Data", league: "NFL", href: "/players/cole-kmet", text: "Added Cole Kmet (CHI TE): right knee injury in the Week 7 home win over the Patriots on Oct 22, now reported as a torn ACL (CBS Sports and others; the Bears have not named the ligament). Surgery reported without a date." },
  { date: "2026-12-14", kind: "Data", league: "NFL", href: "/players/stephen-carlson", text: "Added Stephen Carlson (CHI TE): torn left ACL in the Week 14 win at the Dolphins on Dec 13." },
  { date: "2026-12-14", kind: "Data", league: "NFL", href: "/players/devin-bush", text: "Added Devin Bush (CHI LB): torn right ACL in the Week 14 win at the Dolphins on Dec 13; out for the season." },
  { date: "2026-12-14", kind: "Site", text: "Renamed the footer column with Data guides, Methodology, Changelog, About and Contact from \"Company\" to \"The tracker\"." },
  { date: "2026-12-14", kind: "Correction", league: "NFL", href: "/players/devon-achane", text: "De'Von Achane: his Nov 11 surgery update is now marked \"surgery date not reported\" (coach Jeff Hafley confirmed the surgery but not its date). Tear-to-surgery stats no longer count it as 45 days. The NFL 2026 median stays at 3 days, now from 6 dated surgeries instead of 7." },
  { date: "2026-12-14", kind: "Site", href: "/guides", text: "New data guides built from our own data: NFL Achilles tears by position, turf vs grass and games vs practice, tear-to-surgery times, ACL return timelines, and NBA 2026-27 Achilles tears." },
  { date: "2026-12-14", kind: "Site", text: "Player pages now include a sourced \"What happened\" account with its sources, review date and byline, plus days since the tear, tear-to-surgery vs the season median (with n), tracked comparable returns, same-team context and a dated page history. The duplicate \"What injury did he suffer?\" FAQ answer was removed." },
  { date: "2026-12-14", kind: "Method", href: "/methodology", text: "Published the methodology and corrections policy, and this changelog." },
  { date: "2026-12-08", kind: "Correction", league: "NFL", href: "/players/deshaun-watson", text: "Deshaun Watson moved back to Diagnosis. The Nov 30 surgery repaired a tibial plateau fracture and a torn LCL; ACL reconstruction is expected in March (ESPN). The Dec 5 surgery-stage entry was removed." },
  { date: "2026-12-08", kind: "Data", league: "NFL", href: "/players/jarrian-jones", text: "Added Jarrian Jones (JAX CB): torn left ACL, Week 12 vs the Titans." },
  { date: "2026-12-07", kind: "Site", text: "Visual polish: one focus ring across the site, consistent section spacing and roomier tables." },
  { date: "2026-12-05", kind: "Data", league: "NFL", href: "/players/jadarian-price", text: "Added Jadarian Price (SEA RB): torn ACL in practice on Dec 3." },
  { date: "2026-12-05", kind: "Method", text: "Surgeries reported without a date are kept on the timeline but left out of tear-to-surgery stats." },
  { date: "2026-12-04", kind: "Site", text: "New look with a light/dark theme toggle; share cards restyled (dark)." },
  { date: "2026-12-03", kind: "Data", league: "NFL", href: "/players/deshaun-watson", text: "Noted that Deshaun Watson's 2026 left ACL tear is his third torn ACL." },
  { date: "2026-12-01", kind: "Data", league: "NFL", text: "Added Jackson Powers-Johnson (LV G): torn Achilles in practice on Nov 27. Micah Parsons marked as returned (Nov 25 at the Rams)." },
  { date: "2026-12-01", kind: "Site", href: "/about", text: "Added the About and Privacy pages." },
  { date: "2026-11-30", kind: "Data", league: "NFL", text: "Added Deshaun Watson (CLE QB), torn left ACL in Week 12 vs the Raiders, and Malik Washington (MIA WR), torn ACL in Week 12 vs the Jets." },
  { date: "2026-11-27", kind: "Data", league: "NFL", href: "/players/bill-murray", text: "Added Bill Murray (LAR G): torn Achilles, Week 12 vs the Packers." },
  { date: "2026-11-26", kind: "Site", text: "\"Last updated\" dates now use US Eastern time." },
  { date: "2026-11-24", kind: "Data", league: "NBA", href: "/nba/players/donte-divincenzo", text: "Donte DiVincenzo cleared for team activities and 5-on-5 scrimmages (ESPN)." },
  { date: "2026-11-24", kind: "Data", league: "NFL", text: "Added 2025-season NFL carryovers still recovering into 2026, including Tyrell Shavers (BUF WR), who returned Nov 22. They are never counted in 2026 totals." },
  { date: "2026-11-24", kind: "Site", text: "Stats pages gained \"Cite this data\" and \"Embed this\"; player pages gained a short FAQ." },
  { date: "2026-11-23", kind: "Data", league: "NFL", href: "/players/micah-parsons", text: "Added Micah Parsons (GB DE) as the first NFL 2025-season carryover: torn left ACL, Dec 14, 2025." },
  { date: "2026-11-17", kind: "Data", text: "Weekly update. NFL: De'Von Achane surgery confirmed by his coach. NBA: Jimmy Butler plans a G League rehab game." },
  { date: "2026-11-16", kind: "Data", league: "NFL", href: "/players/aidan-hutchinson", text: "Added Aidan Hutchinson (DET DE): torn right ACL, Week 10 vs the Patriots in Munich." },
  { date: "2026-11-10", kind: "Data", league: "NBA", text: "Weekly update: progress notes for Jimmy Butler and Donte DiVincenzo. No new confirmed tears." },
  { date: "2026-11-03", kind: "Data", league: "NBA", text: "Weekly update: Johnny Furphy practicing with the G League's Noblesville Boom; Thomas Sorber limited at camp. No new confirmed tears." },
  { date: "2026-10-30", kind: "Site", href: "/stats", text: "Launched the NFL and NBA stats pages." },
  { date: "2026-10-29", kind: "Data", league: "NFL", href: "/players/erick-all-jr", text: "Added Erick All Jr. (CIN TE): torn right ACL, Week 7 at Baltimore." },
  { date: "2026-10-28", kind: "Data", league: "NBA", href: "/nba", text: "Launched NBA tracking: 2026-27 tears plus 2025-26 carryovers (Jimmy Butler, Johnny Furphy, Thomas Sorber, Vince Williams Jr.)." },
  { date: "2026-10-27", kind: "Data", league: "NFL", text: "Weekly update: Thaddeus Dixon seen rehabbing on the field with trainers. No new confirmed tears." },
  { date: "2026-10-23", kind: "Data", league: "NFL", href: "/players/anton-harrison", text: "Added Anton Harrison (JAX OT): torn ACL found during knee surgery on Oct 22." },
  { date: "2026-10-22", kind: "Data", league: "NFL", href: "/players/mario-edwards-jr", text: "Added Mario Edwards Jr.'s ACL surgery update." },
  { date: "2026-10-20", kind: "Data", league: "NFL", href: "/players/blake-grupe", text: "Added Blake Grupe (LAR K): torn ACL, Week 6 vs the Cardinals. Javon Hargrave moved to IR." },
  { date: "2026-10-15", kind: "Method", league: "NFL", text: "Non-game tears show the practice site, and a practice surface only when a credible report states it. Game-surface stats still use game-day stadiums only." },
  { date: "2026-10-13", kind: "Data", league: "NFL", text: "Backfilled Mario Edwards Jr. (HOU DT), torn ACL in Week 3. Added player bios (birth date, height, weight) where ESPN lists them." },
  { date: "2026-10-13", kind: "Site", text: "Season archive pages, recovery-stage stepper on player pages and the turf vs grass breakdown." },
  { date: "2026-10-12", kind: "Data", league: "NFL", text: "Launched with 25 confirmed 2026 NFL ACL and Achilles tears, each with sources, plus the first surgery updates." },
];
