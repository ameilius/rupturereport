/**
 * "What happened" paragraphs for player pages, keyed by `${league}:${slug}`.
 *
 * Editorial rules (see /methodology):
 * - Written only from the reports already cited on that player's page (injury source + update sources).
 *   The page lists those sources directly under the paragraph.
 * - No guessed facts: when a detail (side, mechanism, surgery date) has not been reported, say so or leave it out.
 * - Static text. When a player's recovery changes, update the paragraph and its `reviewed` date in the same change.
 */
export interface Narrative {
  /** Date (YYYY-MM-DD) an editor last checked this paragraph against its sources. */
  reviewed: string;
  paragraphs: string[];
  /** Extra reports the paragraphs cite that are not stored on a tear or update row; listed with the page's sources. */
  sources?: string[];
}

const R = "2026-12-14";

export const NARRATIVES: Record<string, Narrative> = {
  // ---------------------------------------------------------------- NFL
  "NFL:josiah-trotter": {
    reviewed: "2026-12-28",
    paragraphs: [
      "Josiah Trotter tore his ACL early in the third quarter of the Buccaneers' 26-9 road win over the Falcons at Mercedes-Benz Stadium on Dec. 27, 2026. The rookie linebacker suffered a non-contact knee injury on a pass rush when his knee buckled as he tried to change directions, NBC Sports reported. He was carted off and ruled out. ESPN's play-by-play records the injury with 14:10 left in the third quarter.",
      "On Dec. 28, Adam Schefter reported, per league sources, that tests revealed Trotter had torn his ACL. Pro Football Rumors reported that the injury ends his rookie season. His brother, Eagles linebacker Jeremiah Trotter Jr., also tore his ACL in Week 16, on Dec. 24 against the Texans. The side and a surgery date have not been reported.",
    ],
    sources: [
      "https://www.nbcsports.com/nfl/josiah-trotter/0000019f-af74-dd3d-abdf-bf7df0900000/news",
      "https://www.espn.com/nfl/game/_/gameId/401873146",
      "https://www.profootballrumors.com/2026/12/bucs-lb-josiah-trotter-suffers-torn-acl",
    ],
  },
  "NFL:jeremiah-trotter-jr": {
    reviewed: "2026-12-28",
    paragraphs: [
      "Jeremiah Trotter Jr. hurt his knee early in the second quarter of the Eagles' 17-13 home loss to the Texans at Lincoln Financial Field on Dec. 24, 2026. His leg appeared to give out while he was engaged in a block, and he was carted to the locker room after being evaluated in the medical tent, ESPN reported. The Eagles ruled him out.",
      "On Dec. 28, Mike Garafolo reported, citing sources, that Trotter had suffered a torn ACL in the loss to the Texans, calling it a tough end to a breakout season for the linebacker, who had 97 tackles and 1.5 sacks in 14 games with eight starts. The side, the mechanism and a surgery date have not been reported.",
    ],
  },
  "NFL:maliek-collins": {
    reviewed: "2026-12-30",
    paragraphs: [
      "Maliek Collins tore his Achilles on the second play of overtime in the Browns' 23-20 loss to the Ravens at M&T Bank Stadium in Baltimore on Dec. 27, 2026. The defensive tackle did not return and was helped off the field, ESPN reported.",
      "On Dec. 28, Adam Schefter reported that Collins had torn his Achilles, citing a source, and said he is expected to be back for the start of next season. The injury ends his 2026 season. It is his second straight season-ending injury: a quad injury in December 2025 cost him the final five games of last season.",
      "On Dec. 30, Mary Kay Cabot of cleveland.com reported that Collins had surgery that day to repair his ruptured Achilles, three days after the tear. The side and the mechanism have not been reported.",
    ],
  },
  "NFL:cole-kmet": {
    reviewed: "2026-12-14",
    paragraphs: [
      "Cole Kmet hurt his right knee with 5:46 left in the fourth quarter of the Bears' 30-24 home win over the Patriots at Soldier Field on Oct. 22, 2026. The tight end had just caught an 8-yard pass when Patriots defenders Christian Gonzalez and Robert Spillane brought him down along the Bears' sideline. He could not put weight on his right leg and was carted off. After testing the next day, coach Ben Johnson said Kmet would miss the rest of the season, and the Bears placed him on injured reserve, ESPN reported.",
      "The Bears have never publicly named the ligament; the team has called it a serious knee injury. The ACL diagnosis comes from media reports: CBS Sports wrote on Dec. 14 that Kmet \"is out for the year with his torn ACL from October,\" and Pro Football Rumors and NBC Sports' Pro Football Talk have also reported it as an ACL tear.",
      "In a December interview on the Hoge & Jahns podcast, Kmet said he had surgery in Los Angeles with Dr. Neal ElAttrache a few days after arriving there and has started rehab, as reported by A to Z Sports. The surgery date was not reported.",
    ],
    sources: [
      "https://www.profootballrumors.com/2026/12/bears-stephen-carlson-suffers-acl-tear",
      "https://www.nbcsports.com/nfl/profootballtalk/rumor-mill/news/bears-te-stephen-carlson-tore-his-acl-sunday",
    ],
  },
  "NFL:stephen-carlson": {
    reviewed: R,
    paragraphs: [
      "Stephen Carlson hurt his left knee on the Bears' opening drive of their win over the Dolphins in Miami on Dec. 13, 2026. The tight end was trying to corral a pass and left the field with the help of a trainer, ESPN reported. He did not return. The next day, Ian Rapoport reported that Carlson had torn his ACL.",
      "Carlson was the latest injury in a thin Bears tight end room: Cole Kmet suffered a season-ending knee injury in Week 7, and Colston Loveland missed the Miami game with a knee injury. Linebacker Devin Bush tore his ACL in the same game. No surgery date or return timeline has been reported.",
    ],
  },
  "NFL:devin-bush": {
    reviewed: R,
    paragraphs: [
      "Devin Bush tore the ACL in his right knee early in the third quarter of the Bears' win over the Dolphins in Miami on Dec. 13, 2026. The linebacker went down awkwardly while defending a short pass, grabbed at his right knee and was carted off. The first fear was an MCL sprain, but an MRI showed the torn ACL, Adam Schefter reported the next day. The injury ends his season.",
      "Bush, from nearby Pembroke Pines, Florida, was the Bears' guest captain for the game and had 71 tackles, second-most on the team, and two sacks before the injury, according to ESPN. He tore the ACL in the same knee in 2020, his second season with the Steelers. No surgery date has been reported.",
    ],
  },
  "NFL:brian-burns": {
    reviewed: R,
    paragraphs: [
      "Brian Burns tore his right ACL early in the fourth quarter of the Giants' Week 3 home game against the Titans at MetLife Stadium on Sept. 27, 2026, while he was playing through an ankle injury. Head coach John Harbaugh confirmed the tear the next day, and the Giants placed Burns on injured reserve on Sept. 29.",
      "Surgery followed on Oct. 1 and repaired both the torn ACL and the lateral meniscus, according to Dan Duggan of The Athletic as reported by Pro Football Rumors. That was four days after the tear. No later rehab milestone has been reported.",
    ],
  },
  "NFL:devon-achane": {
    reviewed: R,
    paragraphs: [
      "De'Von Achane tore his left ACL on an 11-yard run during the Dolphins' opening drive against the Chiefs at Hard Rock Stadium on Sept. 27, 2026. The injury involved contact. Adam Schefter reported the tear the next day, and Miami placed the running back on injured reserve on Sept. 28, ending his season.",
      "On Nov. 11, head coach Jeff Hafley told reporters, \"He had his surgery. He's in the training room every morning,\" and said Achane was in the weight room doing rehab. Hafley did not say when the operation took place, so this page lists no surgery date and Achane is left out of the tear-to-surgery figures.",
    ],
  },
  "NFL:jalon-walker": {
    reviewed: R,
    paragraphs: [
      "Jalon Walker was carted off during a non-padded Falcons training camp practice on Aug. 4, 2026. NFL.com first reported that the team feared a torn ACL. After imaging the next day, the Falcons confirmed a torn left ACL and announced that the linebacker would miss the 2026 season.",
      "Atlanta placed Walker on injured reserve on Aug. 6. Neither a surgery date nor a later rehab milestone has been reported.",
    ],
  },
  "NFL:edgerrin-cooper": {
    reviewed: R,
    paragraphs: [
      "Edgerrin Cooper tore his left Achilles without contact in the third quarter of the Packers' Week 4 game at Tampa Bay on Oct. 4, 2026, and was carted off at Raymond James Stadium. An MRI confirmed the tear the next day, Adam Schefter reported, and the linebacker was ruled out for the season.",
      "Green Bay placed Cooper on injured reserve on Oct. 6. A week after his injury the Packers lost a second defender to an Achilles tear, when defensive tackle Javon Hargrave went down against the Bears on Oct. 11. No surgery date has been reported for Cooper.",
    ],
  },
  "NFL:omarr-norman-lott": {
    reviewed: "2026-12-30",
    paragraphs: [
      "Omarr Norman-Lott was hurt late in the third quarter of the Chiefs' Week 7 home win over the Raiders on Oct. 19, 2025. He fell while chasing running back Ashton Jeanty, and Raiders tackle Stone Forsythe landed on top of him, drawing an unnecessary roughness flag. Patrick Mahomes and teammates helped him off the field. ESPN and Ian Rapoport reported the next day that he had torn the ACL in his right knee, ending his rookie season. A family member's post on Oct. 29, 2025, ten days after the tear, said he was going into surgery that day.",
      "On Oct. 28, 2026, the Chiefs designated him to return from the physically unable to perform list, opening his 21-day practice window (Sam McDowell, Kansas City Star). Kansas City activated him to the 53-man roster on Nov. 18. He practiced on a limited basis that week but was inactive for the Nov. 22 game against Arizona, so as of the latest update he had not played in 2026.",
    ],
  },
  "NFL:jadarian-price": {
    reviewed: R,
    paragraphs: [
      "Jadarian Price tore his ACL in a non-contact injury during the Seahawks' Thursday practice on Dec. 3, 2026, ahead of Week 13, Tom Pelissero reported. The injury ends the running back's season. Seattle drafted Price in the first round of the 2026 draft, No. 32 overall, out of Notre Dame.",
      "It is not his first major injury: he ruptured his left Achilles at Notre Dame in June 2022 and missed that season. Which knee was hurt this time, and when surgery will happen, have not been reported.",
    ],
  },
  "NFL:kendrick-law": {
    reviewed: R,
    paragraphs: [
      "Kendrick Law, a fifth-round pick by the Lions in 2026, tore his ACL in a non-contact drill at OTAs on June 2, 2026, according to ESPN. USA Today reported two days later that the injury would end his rookie season before training camp began.",
      "Detroit placed the receiver on injured reserve on June 17. Which knee was injured and when surgery took place have not been reported.",
    ],
  },
  "NFL:thaddeus-dixon": {
    reviewed: R,
    paragraphs: [
      "Thaddeus Dixon, an undrafted rookie cornerback, tore his Achilles during a Giants rookie minicamp workout on May 13, 2026. The Giants placed him on injured reserve the next day, ending his 2026 season before training camp. The side has not been reported.",
      "On Thursday, Oct. 22, Dixon was working with trainers on the grass during Giants practice while still on injured reserve, according to Pat Leonard of the New York Daily News. No surgery date has been reported.",
    ],
  },
  "NFL:roy-robertson-harris": {
    reviewed: R,
    paragraphs: [
      "Roy Robertson-Harris tore his right Achilles during a Giants OTA practice on May 21, 2026, ESPN reported, and The Athletic reported the injury the following day.",
      "The defensive tackle was placed on the physically unable to perform list on July 23 and moved to injured reserve on Aug. 5, ruling him out for the 2026 season. No surgery date has been reported, so his page stays at the Diagnosis stage.",
    ],
  },
  "NFL:gunner-olszewski": {
    reviewed: R,
    paragraphs: [
      "Gunner Olszewski tore his right Achilles during Giants OTAs on May 29, 2026. ESPN first reported that the team feared a tear, and the Giants placed the receiver on injured reserve on June 1, ending his 2026 season.",
      "Olszewski told Art Stapleton of The Record that he would have surgery on Monday, June 1, the same day as the injured reserve move and three days after the tear.",
    ],
  },
  "NFL:nic-scourton": {
    reviewed: "2026-12-30",
    paragraphs: [
      "Nic Scourton tore his right ACL in the Panthers' first practice of 2026 training camp on July 23, at the team's practice fields in Charlotte. Ian Rapoport reported the tear that day, and The Athletic reported on the knee injury from camp.",
      "Carolina placed the linebacker on injured reserve on July 24, ruling him out for the 2026 season. On Aug. 24, Panthers coach Dave Canales said Scourton had a \"really successful surgery\" about two weeks earlier. The exact surgery date has not been reported.",
    ],
  },
  "NFL:ethan-downs": {
    reviewed: R,
    paragraphs: [
      "Ethan Downs tore his left ACL during a Chiefs training camp practice at Missouri Western State University in St. Joseph, Missouri, on July 28, 2026. Kansas City placed the defensive end on injured reserve the same day, ending his season.",
      "On July 29, Nate Taylor reported that Andy Reid said Downs had already had surgery. The exact date was not given, so the July 29 report date is used as an approximation.",
    ],
  },
  "NFL:bryan-bresee": {
    reviewed: R,
    paragraphs: [
      "Bryan Bresee hurt his right knee without contact during 11-on-11 work in the Saints' first training camp practice on July 29, 2026. Head coach Kellen Moore confirmed a torn ACL on Aug. 2 and said surgery was planned, Adam Schefter reported, and ESPN reported that the surgery would end the defensive tackle's season.",
      "New Orleans placed Bresee on injured reserve on Aug. 7. The date of the surgery has not been reported.",
    ],
  },
  "NFL:princeton-fant": {
    reviewed: R,
    paragraphs: [
      "Princeton Fant tore his left ACL and partially tore his MCL in the Cowboys' first full-pads practice of training camp on Aug. 4, 2026, at the River Ridge Playing Fields in Oxnard, California. The Cowboys announced both injuries.",
      "Dallas moved the tight end to injured reserve two days later, ending his 2026 season. A surgery date has not been reported.",
    ],
  },
  "NFL:matt-henningsen": {
    reviewed: R,
    paragraphs: [
      "Matt Henningsen tore an Achilles in a Broncos practice on Aug. 7, 2026, one year after tearing the Achilles in his other leg. Pro Football Rumors reported the tear.",
      "Denver placed the defensive end on season-ending injured reserve on Aug. 8, the Denver Gazette reported. The side of this tear and a surgery date have not been reported.",
    ],
  },
  "NFL:dillon-radunz": {
    reviewed: R,
    paragraphs: [
      "Dillon Radunz tore his right ACL in a Saints practice on Saturday, Aug. 8, 2026. Head coach Kellen Moore confirmed the tear the following day, according to Adam Schefter, and ESPN reported that the guard would miss the season.",
      "New Orleans placed Radunz on injured reserve on Aug. 12. He was the second Saints player tracked with a training camp ACL tear that summer, after defensive tackle Bryan Bresee on July 29. No surgery date has been reported.",
    ],
  },
  "NFL:graham-mertz": {
    reviewed: R,
    paragraphs: [
      "Graham Mertz tore his right ACL while scrambling late in the first half of the Texans' preseason opener against the Chargers at NRG Stadium on Aug. 13, 2026. The injury was non-contact and happened on NRG Stadium's artificial turf.",
      "On Aug. 15 the Texans confirmed the tear after an MRI. They placed the quarterback on injured reserve, ending his 2026 season. No surgery date has been reported.",
    ],
  },
  "NFL:jaylen-harrell": {
    reviewed: R,
    paragraphs: [
      "Jaylen Harrell tore his ACL in the Titans' preseason opener at the 49ers on Aug. 13, 2026, at Levi's Stadium, which has a natural grass field. The Tennessean reported on Aug. 15 that he was done for the season.",
      "Tennessee placed the defensive end on injured reserve on Aug. 16. Which knee was injured, how it happened and when surgery took place have not been reported.",
    ],
  },
  "NFL:tyler-biadasz": {
    reviewed: R,
    paragraphs: [
      "Tyler Biadasz hurt his left knee when a defender fell into his leg during the Chargers' joint practice with the 49ers on Aug. 18, 2026, at the team's facility in El Segundo, California. ESPN reported that day that the center had ACL damage plus other left knee injuries and would be out indefinitely.",
      "The Chargers placed Biadasz on season-ending injured reserve on Aug. 23. No surgery date has been reported.",
    ],
  },
  "NFL:jayden-higgins": {
    reviewed: R,
    paragraphs: [
      "Jayden Higgins tore his ACL during the Texans' joint practice with the Raiders on Aug. 18, 2026, at the Houston Methodist Training Center, on a natural grass field. Ian Rapoport reported the tear the next day, and ESPN reported that it would end his season.",
      "Houston placed the receiver on injured reserve on Aug. 21. He was one of three Texans tracked with a tear that August, along with quarterback Graham Mertz (ACL, Aug. 13) and defensive end Dylan Horton (Achilles, Aug. 24). Which knee was injured and a surgery date have not been reported.",
    ],
  },
  "NFL:alex-wright": {
    reviewed: "2026-12-30",
    paragraphs: [
      "Alex Wright ruptured his right Achilles during a one-on-one pass-rush drill in the Browns' joint practice with the Bills on Aug. 20, 2026, at the team's training facility in Berea, Ohio. ESPN reported the injury and that he would miss the season.",
      "News 5 Cleveland reported on Aug. 23 that the defensive end had been diagnosed with a ruptured Achilles and would miss 2026, and the Browns placed him on injured reserve. News 5 Cleveland reported on Sep. 10 that Wright had undergone surgery to repair the Achilles and was rehabbing. The surgery date has not been reported.",
    ],
  },
  "NFL:dylan-horton": {
    reviewed: R,
    paragraphs: [
      "Dylan Horton tore his Achilles at a Texans practice on Monday, Aug. 24, 2026, according to Pro Football Talk and SportsTalk 790 in Houston. The Texans placed the defensive end on injured reserve on Aug. 25, ruling him out for the 2026 season.",
      "He was the third Texan tracked with a tear that August, after quarterback Graham Mertz (ACL, Aug. 13) and receiver Jayden Higgins (ACL, Aug. 18). The side and a surgery date have not been reported.",
    ],
  },
  "NFL:calvin-austin-iii": {
    reviewed: R,
    paragraphs: [
      "Calvin Austin III tore his right ACL in a non-contact one-on-one drill during an outdoor Giants practice at the Quest Diagnostics Training Center on Aug. 25, 2026, and was carted off. Adam Schefter reported the tear the next day.",
      "The Giants placed the receiver on injured reserve, ending his 2026 season. A surgery date has not been reported.",
    ],
  },
  "NFL:tyler-batty": {
    reviewed: R,
    paragraphs: [
      "Tyler Batty tore his ACL in the Vikings' preseason finale at Denver on Aug. 28, 2026, at Empower Field at Mile High. Tom Pelissero reported the tear on Aug. 30.",
      "Minnesota placed the linebacker on injured reserve, ending his 2026 season before the regular season began. The knee, the mechanism and a surgery date have not been reported.",
    ],
  },
  "NFL:arian-smith": {
    reviewed: R,
    paragraphs: [
      "Arian Smith tore his ACL in the Jets' Week 2 home loss to the Packers at MetLife Stadium on Sept. 20, 2026. New York placed the receiver on injured reserve on Sept. 22.",
      "Head coach Aaron Glenn announced the next day that Smith had undergone season-ending ACL surgery. The exact surgery date was not given, so the Sept. 23 report date is used as an approximation.",
    ],
  },
  "NFL:durham-smythe": {
    reviewed: R,
    paragraphs: [
      "Durham Smythe tore his right Achilles in the Ravens' Week 4 home game against the Titans at M&T Bank Stadium on Oct. 4, 2026. An MRI confirmed the tear, Ian Rapoport reported on Oct. 6.",
      "The Ravens announced that the tight end would miss the rest of the season and placed him on injured reserve. The mechanism and a surgery date have not been reported.",
    ],
  },
  "NFL:javon-hargrave": {
    reviewed: R,
    paragraphs: [
      "Javon Hargrave was carted off late in the fourth quarter of the Packers' Week 5 home game against the Bears at Lambeau Field on Oct. 11, 2026. Tests confirmed a torn Achilles the next day, according to Adam Schefter, ending his season.",
      "Green Bay moved the defensive tackle to injured reserve on Saturday, Oct. 17, per Rob Demovsky of ESPN and the NFL transaction wire. He was the second Packers defender tracked with an Achilles tear in eight days, after linebacker Edgerrin Cooper on Oct. 4. The side and a surgery date have not been reported.",
    ],
  },
  "NFL:mario-edwards-jr": {
    reviewed: R,
    paragraphs: [
      "Mario Edwards Jr. tore his ACL in the Texans' 19-17 Week 3 loss at the Colts on Sept. 27, 2026, at Lucas Oil Stadium.",
      "Houston placed the defensive tackle on injured reserve on Sept. 30. That day Aaron Wilson of KPRC 2 reported that an MRI had confirmed the tear and that Edwards was undergoing season-ending surgery. Head coach DeMeco Ryans confirmed that he will miss the rest of the 2026 season.",
    ],
  },
  "NFL:blake-grupe": {
    reviewed: "2026-12-29",
    paragraphs: [
      "Blake Grupe tore his ACL making a tackle on a kickoff return about five minutes into his Rams debut, an 18-16 Week 6 home loss to the Cardinals at SoFi Stadium on Oct. 18, 2026. He had made a 44-yard field goal earlier in the game.",
      "Head coach Sean McVay announced the tear the next day and said the kicker would miss the rest of the season, and the Rams placed him on injured reserve on Oct. 19.",
      "Dr. Neal ElAttrache performed surgery on his knee on Nov. 17, 30 days after the tear. His father, Brad Grupe, told the Sedalia Democrat that the surgery went well and that Grupe planned to rehab under the direction of the Rams.",
    ],
  },
  "NFL:anton-harrison": {
    reviewed: R,
    paragraphs: [
      "Anton Harrison hurt his right knee while blocking on a running play in the Jaguars' 19-17 Week 5 win over the Eagles at Tottenham Hotspur Stadium in London on Oct. 11, 2026, and was carted off.",
      "Jacksonville placed the offensive tackle on injured reserve on Oct. 13 ahead of what was expected to be an arthroscopic procedure; the severity was not known at the time. During that surgery on Oct. 22, surgeons found a torn ACL, ending his season, Ian Rapoport reported.",
    ],
  },
  "NFL:erick-all-jr": {
    reviewed: R,
    paragraphs: [
      "Erick All Jr. hurt his right knee on a nine-yard catch over the middle in the third quarter of the Bengals' 35-13 Week 7 win at Baltimore on Oct. 25, 2026, during his best game of the season (three catches for 26 yards).",
      "Cincinnati placed the tight end on injured reserve on Oct. 27, when a source told Ian Rapoport the injury was believed to be a torn ACL. Head coach Zac Taylor confirmed a torn right ACL requiring season-ending surgery on Oct. 28. It is the third tear of his right ACL, after one at Iowa in 2023 and another in his 2024 rookie season.",
    ],
  },
  "NFL:aidan-hutchinson": {
    reviewed: R,
    paragraphs: [
      "Aidan Hutchinson hurt his right knee in the first quarter of the Lions' 35-10 Week 10 win over the Patriots at Allianz Arena in Munich on Nov. 15, 2026, a designated Lions home game. After a third-down sack of Drake Maye he leapt to celebrate, and his right knee buckled when he landed; there was no contact. He walked off and did not return.",
      "Initial tests, including an MRI in Munich, showed a torn right ACL, Ian Rapoport and Adam Schefter reported on Nov. 16. Follow-up tests in the United States found no other significant damage, according to Tom Pelissero, and head coach Dan Campbell confirmed the tear on Nov. 17. Surgery has not been reported.",
    ],
  },
  "NFL:micah-parsons": {
    reviewed: R,
    paragraphs: [
      "Micah Parsons went down late in the third quarter of the Packers' 34-26 Week 15 loss at Denver on Dec. 14, 2025, while chasing Broncos quarterback Bo Nix. He took an awkward step, grabbed his left knee and went down without contact. An MRI the next day confirmed a torn ACL, and Green Bay placed him on injured reserve on Dec. 17.",
      "Dr. Neal ElAttrache performed the reconstruction in Los Angeles on Dec. 29, 15 days after the injury, and also repaired a torn meniscus in the same knee. Parsons returned to practice on Nov. 4, 2026, while still on the PUP list, and was medically cleared on Nov. 23.",
      "He played his first game back on Nov. 25 at the Rams, 346 days after the tear: 26 of 71 defensive snaps, one sack, two quarterback hits and four pressures in a 26-13 loss.",
    ],
  },
  "NFL:tyrell-shavers": {
    reviewed: "2026-12-30",
    paragraphs: [
      "Tyrell Shavers was hurt during the Bills' AFC Wild Card win at Jacksonville on Jan. 11, 2026, but came back in and finished the game, catching one pass for 14 yards and playing more than half of the team's snaps. Further tests revealed a torn ACL, head coach Sean McDermott announced on Jan. 13, and he missed the rest of the postseason. On Jan. 20, 2026, nine days after the tear, Shavers posted that his surgery went well.",
      "Buffalo opened his 21-day practice window on Oct. 28 while he stayed on the physically unable to perform list, and activated him to the 53-man roster on Nov. 18, which the team said marked the completion of his recovery. He made his 2026 debut in a 26-9 win over Miami on Nov. 22, 315 days after the tear, playing 27 offensive and 16 special-teams snaps.",
    ],
  },
  "NFL:bill-murray": {
    reviewed: R,
    paragraphs: [
      "Bill Murray started at left guard in the Rams' 26-13 Week 12 home win over the Packers at SoFi Stadium on Nov. 25, 2026. He was injured in the second half and did not return. Jeremy Fowler of ESPN reported a torn Achilles on Nov. 27, citing sources.",
      "The same game marked Green Bay's Micah Parsons' return from his own ACL tear. For Murray, the side, the mechanism and a surgery date have not been reported.",
    ],
  },
  "NFL:malik-washington": {
    reviewed: R,
    paragraphs: [
      "Malik Washington was hurt in the first quarter of the Dolphins' 23-12 Week 12 home loss to the Jets at Hard Rock Stadium on Nov. 29, 2026. He was carted off and ruled out, and Ian Rapoport and Mike Garafolo of NFL Network reported the next day that he had torn his ACL and would miss the rest of the season.",
      "He is the second Dolphins player tracked with an ACL tear in 2026, after running back De'Von Achane in Week 3. The knee, the mechanism and a surgery date have not been reported.",
    ],
  },
  "NFL:deshaun-watson": {
    reviewed: R,
    paragraphs: [
      "Deshaun Watson was hurt late in the Browns' 16-13 Week 12 Sunday Night Football loss to the Raiders at Huntington Bank Field on Nov. 29, 2026. Tom Pelissero reported the next day that he had torn his left ACL and also fractured his left tibial plateau with lateral ligament damage, ending his season.",
      "A Nov. 30 surgery repaired the tibial plateau fracture and a torn LCL. On Dec. 6, Ian Rapoport and Adam Schefter reported that the ACL reconstruction is expected in March, once those repairs have healed, which is why this page stays at the Diagnosis stage.",
      "It is his third torn ACL, after his left ACL at Clemson in 2014 and his right ACL with Houston in 2017. He also tore his right Achilles in October 2024 and re-ruptured it in January 2025.",
    ],
  },
  "NFL:jackson-powers-johnson": {
    reviewed: "2026-12-30",
    paragraphs: [
      "Jackson Powers-Johnson tore his Achilles during the Raiders' Friday practice on Nov. 27, 2026, ahead of Week 12. Las Vegas placed the guard on injured reserve on Nov. 28.",
      "Coach Klint Kubiak confirmed on Nov. 30 that he will have season-ending surgery, according to the Las Vegas Review-Journal, and said a return timetable won't be known until after the operation. He could miss the start of the 2027 season. His verified Instagram story, posted the evening of Friday, Dec. 4, showed his leg in a cast with the caption \"We are re-attached,\" indicating the surgery had been done (reported Dec. 5; date approximate). The side has not been reported.",
    ],
  },
  "NFL:jarrian-jones": {
    reviewed: R,
    paragraphs: [
      "Jarrian Jones hurt his left knee in the second half of the Jaguars' 37-20 Week 12 home win over the Titans at EverBank Stadium on Nov. 29, 2026, and did not return. Head coach Liam Coen said on Nov. 30 that the cornerback would miss the rest of the season.",
      "On Dec. 2, Ryan O'Halloran of The Florida Times-Union reported a torn left ACL with no other damage. Jacksonville placed Jones on injured reserve on Dec. 4. He is the second Jaguars player tracked with an ACL tear in 2026, after offensive tackle Anton Harrison. A surgery date has not been reported.",
    ],
  },

  // ---------------------------------------------------------------- NBA
  "NBA:ajay-mitchell": {
    reviewed: "2026-12-19",
    paragraphs: [
      "Ajay Mitchell suffered a torn ACL and MCL in his left knee during the second quarter of the Thunder's 121-109 loss to the Hornets in Charlotte on Dec. 18, 2026. His knee buckled on a drive to the basket and he had to be carried off the court. Oklahoma City announced the diagnosis the next day, ruling the guard out for the remainder of the 2026-27 season, ESPN and Shams Charania reported.",
      "The 24-year-old third-year guard had moved into a starting role as Oklahoma City's No. 2 offensive option behind Shai Gilgeous-Alexander, averaging 17.2 points and 4.0 assists per game before the injury. The Thunder said surgery has not yet been scheduled.",
    ],
  },
  "NBA:jimmy-butler": {
    reviewed: R,
    paragraphs: [
      "Jimmy Butler was hurt in the third quarter of the Warriors' win over the Heat, his former team, at Chase Center on Jan. 19, 2026. Moments after catching a pass in the paint, he landed awkwardly after a collision with Miami's Davion Mitchell (a foul was called), and his right knee buckled; he needed help to the locker room. The Warriors announced a torn right ACL the next day.",
      "Dr. Bert Mandelbaum performed the reconstruction in Los Angeles on Feb. 9, and the team said rehab began immediately. Butler was cleared for light on-court work by late September, and Steve Kerr said he worked out in full uniform before the Nov. 7 game.",
      "On Nov. 13, Butler told The Athletic's Nick Friedell he plans to play at least one game for the G League's Santa Cruz Warriors before returning to the NBA. The team has not set a return date.",
    ],
  },
  "NBA:henri-veesaar": {
    reviewed: "2026-12-15",
    paragraphs: [
      "Henri Veesaar, the No. 52 pick in the 2026 NBA draft, tore his right ACL during a workout on Sept. 15, 2026, before his rookie season with the Hawks began.",
      "Atlanta announced the injury on Sept. 21, said surgery was planned for October, and said the center is expected to miss the entire 2026-27 season.",
      "The NBA's official injury report listed him with a \"Right ACL Tear\" through Nov. 22; starting with the Nov. 26 report, the listing changed to \"Right ACL Repair / Surgery,\" so the surgery has been done. The surgery date was not reported.",
    ],
  },
  "NBA:donte-divincenzo": {
    reviewed: "2026-12-26",
    paragraphs: [
      "Donte DiVincenzo went down 1:19 into Game 4 of the Timberwolves' first-round playoff series against the Nuggets at Target Center on April 25, 2026, slipping to the court while chasing a ball. He put little to no weight on his right foot and left the arena in a wheelchair; Minnesota won the game to lead the series 3-1.",
      "An MRI the next day by Dr. Craig Bennett at Mayo Clinic Sports Medicine showed a ruptured right Achilles, and the team announced that Dr. Martin O'Malley of the Hospital for Special Surgery operated in New York that afternoon.",
      "In a video the team released on Nov. 1, O'Malley said he was \"on schedule, if not certainly ahead of schedule.\" On Nov. 24, Shams Charania reported that DiVincenzo had been fully cleared for team activities, had completed 5-on-5 scrimmages and was targeting a debut around the New Year.",
      "On Dec. 24, ESPN's Shams Charania and Dave McMenamin reported that DiVincenzo is set to make his 2026-27 season debut on Christmas Day, Dec. 25, against the Oklahoma City Thunder, 244 days after the tear. ESPN noted that 244 days is one of the fastest returns from an Achilles tear in NBA history.",
      "He returned to the NBA court on Christmas Day, Dec. 25, 2026, making his season debut against the Oklahoma City Thunder 244 days after the tear. He played 23:42 off the bench and finished with 13 points (4-of-10 FG, 4-of-9 from three), 0 rebounds and 3 assists in Minnesota's 114-107 loss, according to the NBA.com box score.",
    ],
    sources: ["https://www.espn.com/nba/story/_/id/50868864/minnesota-timberwolves-donte-divincenzo-achilles-nba", "https://www.nba.com/game/okc-vs-min-0022600013/box-score"],
  },
  "NBA:jamir-watkins": {
    reviewed: R,
    paragraphs: [
      "Jamir Watkins tore his left ACL in the Wizards' Summer League opener against the Jazz in Las Vegas on July 9, 2026, after playing 20 minutes in what became a four-point Washington win.",
      "The team announced that he had successful surgery to repair the ligament on Thursday, July 30, 21 days after the injury.",
    ],
  },
  "NBA:ariel-hukporti": {
    reviewed: R,
    paragraphs: [
      "Ariel Hukporti went down early in the first quarter of his 76ers preseason debut on Oct. 5, 2026, the opener against the Knicks, his former team, at Xfinity Mobile Arena. The injury was non-contact, and he was helped off the court.",
      "The 76ers reported that an MRI confirmed a ruptured right Achilles tendon and that he had successful surgery, ruling him out for the 2026-27 season. The timeline records both on Oct. 6, one day after the injury.",
    ],
  },
  "NBA:otega-oweh": {
    reviewed: R,
    paragraphs: [
      "Otega Oweh, the No. 41 pick in the 2026 draft, who was on a two-way contract with the Thunder, ruptured his right Achilles in a preseason game against the Pacers. The Thunder put the date at Oct. 13, 2026; Hoops Rumors reported Oct. 12.",
      "Dr. Martin O'Malley repaired the tendon at the Hospital for Special Surgery on Oct. 14, and the team said he would miss the rest of 2026-27. Oklahoma City waived him on Oct. 24, so the team shown on this page is his last team.",
    ],
  },
  "NBA:ben-simmons": {
    reviewed: R,
    paragraphs: [
      "Ben Simmons tore his right Achilles during a live drill at Kings practice on Sunday, Oct. 18, 2026, three days before Sacramento's season opener at the Clippers.",
      "The Kings confirmed on Tuesday, Oct. 20, that he had undergone successful surgery. The injury ended a comeback attempt that began when he signed a veteran-minimum deal with Sacramento in September.",
    ],
  },
  "NBA:johnny-furphy": {
    reviewed: "2026-12-22",
    paragraphs: [
      "Johnny Furphy was hurt late in the third quarter of the Pacers' 122-104 loss in Toronto on Feb. 8, 2026. He finished a one-handed dunk, landed, immediately clutched his right knee and left the floor in a wheelchair. An MRI at the Hospital for Special Surgery in New York confirmed a torn right ACL the next day.",
      "Dr. Brian Cole repaired it at Rush in Chicago on Feb. 24, and coach Rick Carlisle called the surgery \"very successful.\" In late September, Pacers executives said Furphy had hit all of his rehab benchmarks and that a return around the middle of the season was still the target.",
      "On Oct. 30 he was assigned to the G League's Noblesville Boom to get practice time, then recalled on Oct. 31.",
      "On Dec. 6 he played his first game since the injury, on assignment with the Boom: 14 points on 7-of-7 shooting in 14 minutes of a 153-116 win over the Cleveland Charge, according to the team's recap.",
      "He returned to the NBA court on Dec. 20, 2026, playing seven minutes with three rebounds in Indiana's win at the LA Clippers, his first NBA appearance since the tear. The next night he played 10 minutes and scored four points in a loss at the Lakers.",
    ],
    sources: ["https://www.nba.com/game/ind-vs-lal-0022600418/box-score"],
  },
  "NBA:thomas-sorber": {
    reviewed: R,
    paragraphs: [
      "Thomas Sorber, the No. 15 pick in the 2025 draft, tore his right ACL in an offseason workout in Oklahoma City on Sept. 4, 2025, before playing a game for the Thunder. Dr. Neal ElAttrache repaired it at Cedars-Sinai Medical Center in Los Angeles on Sept. 16, 2025.",
      "He has since had two more procedures on the same knee: a minor arthroscopic procedure on July 1, 2026, after which he was limited at the start of training camp, and an arthroscopic procedure on Nov. 17, 2026, by Dr. Brian Cole at Rush University Medical Center to address inflammation at the patellofemoral joint, which developed late in his return-to-play process.",
      "The Thunder expect him back for on-court activities in six to eight weeks. He has not made his NBA debut.",
    ],
  },
  "NBA:vince-williams-jr": {
    reviewed: R,
    paragraphs: [
      "Vince Williams Jr. was hurt in the first half of the Jazz's 125-105 loss at Houston on Feb. 23, 2026, in just his sixth game with Utah after a Feb. 3 trade from Memphis. He was knocked off balance in a collision with the Rockets' Tari Eason, and his knee bent awkwardly.",
      "An MRI the next day confirmed a torn left ACL, Shams Charania reported, ending his 2025-26 season. Utah waived him on March 9, so the team shown is his last team. Hoops Rumors noted the injury is likely to keep him out for a significant part of 2026-27. No surgery date has been reported.",
    ],
  },
};

export function getNarrative(league: string, slug: string): Narrative | null {
  return NARRATIVES[`${league}:${slug}`] ?? null;
}
