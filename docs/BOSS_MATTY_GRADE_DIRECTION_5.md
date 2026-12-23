# Boss Matty direction grade 5

**Build:** `cursor/chatty-matty-systems-5a97` at `16d4d59`  
**PR:** https://github.com/SiegelingsGame/GenerationsRPG/pull/29  
**Game:** http://127.0.0.1:8770  
**Viewports:** phone 390×844, desktop glance 1280×800  
**Date:** 23 December 2026  
**Rubric:** `docs/BOSS_MATTY_DIRECTION_RUBRIC.md`  
**Brief:** `docs/CHATTY_MATTY_DIRECTION_BRIEF_4.md`  
**Review:** `docs/MANAGER_MATTY_DIRECTION_BRIEF_4_REVIEW.md`  
**Build notes:** `docs/MANAGER_MATTY_DIRECTION_BUILD_4_NOTES.md`  
**Prior grade:** `docs/BOSS_MATTY_GRADE_DIRECTION_4.md` (88, FAIL). That grade is not this game.  
**Bar:** 95 or higher. A score under 95 fails. This score is not inflated.  
**Pass:** FAIL  
**Overall:** **91**

This grade is separate from the dynasty/shop/rarity rubric and the wow score of 96. I played the live build. Chatty’s brief, Manager’s review, and Manager’s build notes were weighed after that play. Working founding, Market, battle, House, Lead, and House stash shots are not defects by themselves. A passed brief check is not by itself a 95.

Game code was not edited. This file stays uncommitted.

---

## Marks

| Area | Mark |
|---|---|
| Gameplay | 91 |
| Direction | 92 |
| Visuals | 90 |
| Navigation | 93 |
| Asset use | 91 |
| World design | 90 |
| **Overall** | **91** |

The overall score is the rounded average of the six marks. 547 / 6 rounds to 91. Live play did not show a cross-area break the average hides. 91 is below 95, so this grade fails.

Several brief checks landed in play. The six-area grade is wider than those checks. A street can show people and still repeat one lane. An estate can show a hall and still sit as a tray picture. A mountain town can keep some peaks visible while ruin names still sit on other peaks. I graded what a player sees.

---

## What I played

Phone: title, opening chronicle, Last Stand, founding, world map, Wolfgate / Goldreach / Kingsvale streets and City Menus, tavern, Market potions / Buy / Sell, town inventory, world inventory, a Sorcerer fight, estate, camp, church, ruins and chapels from one tile away with the party off the place and the nearby chip collapsed, Black Spire, a cave altar, thin and quiet Wolfgate copy. A later phone House, Marrow, stood beside Fairwatch so a mountain town with a ruin and a chapel could be read.

Fresh Houses after the first founding: Valemont for the desktop glance; Stormvale for death, Years Turn, Lead, the Rare mismatch handover, Arranged Match, and House stash.

A live recheck after that play founded House Ashford and House Redfern on phone, then House Valemont on the desktop glance. Ashford stood beside Elmhaven, a mountain town with nearby ruins. Redfern entered Rookhaven and opened Your Estate.

Silhouette play stood one tile from the place. `hereFeature` was empty. The party was off the tile. The nearby chip was collapsed before the shot.

Desktop glance: world map, labels, Wolffell street and City Menu, estate, a ruin from one tile away, a chapel from one tile away, the Spire.

The Wolfgate buy moved gold from 800 to 780. The toast read **Elys wears Uncommon Copper Ring.** That stall had no Rare+, so page 1 leading with Uncommon is the Rare-first rule. The sell read **Sold Glass Orb for 16g**, gold 796.

Screenshots: `/opt/cursor/artifacts/boss/grade5-*.png`.

---

## Locks that still hold

- Signature FAB stays the path. Town and camp enter collapsed.
- Named heir, no death picker.
- Class kits stay. Class-locked gear stays in the House stash. Heir slots stay empty. Inherited gear does not auto-wear.
- Potions stay **Buy · 25g**. Buy idle stays **Try on**. A selected Buy row stays `Buy · Ng`.
- Wolfgate Buy page 1 led with Uncommon Copper Ring because that stall had no Rare+. I do not treat that as a missing Rare-first beat.
- Years Turn still ends on **What the last head left**. The finish primary stays `Lead as {heir}`.
- After Lead, a Rare mismatch still gets the handover beat. The world wing becomes **House stash**.
- From one tile away, party off the place, chip collapsed, the phone nameplate sits above the ruin and above chapel kinds 0, 1, and 2. The mark stays readable.
- World inventory returns on one close. The Defend wing shows **HALVE DAMAGE, +1 FOCUS**. Camp and church still hold.

Shop buy still auto-wears a fitting piece. After the Wolfgate buy the toast said **Elys wears Uncommon Copper Ring**. That is shop wear, not inherited wear.

---

## 1. Gameplay — 91

The family-line loop plays, and the town visit looks more like a place than the 88 pass.

Founding is short: portraits, Continue the bloodline, **Begin the line**. Travel reaches towns, ruins, chapels, the estate, caves, and the Spire. Market buy and sell work. Try-on stays on the Buy idle. Combat is still the sharpest beat. A Sorcerer tray showed Firebolt and Frost Nova, Arcane Bolt and Defend on the wings, and figures that read at phone scale. The cave opens as a room: **An Ancient Altar**, with Lay the heirloom upon it, Pray, and Turn back.

Succession still names the heir. Years Turn skips the years, shows the leftover list, and **Lead as Ithiel**. After Lead, the beat says **Ithiel leads as Warlock. Ithiel cannot wear Rare Steel Blade. It stays in the House stash.** Ithiel’s stash then shows **4 in the House stash** and **0 fit Ithiel**. Iron Armour, Steel Blade, and Wooden Shield stay locked **other class**. Ithiel is not wearing them. The heir slots stay empty. Arranged Match then offers three readable suitors.

The town visit is still a street and then a menu. Wolfgate, Goldreach, Kingsvale, and later Rookhaven now show residents with heads, hair, bodies, arms, and stance, plus lamps, stalls, and goods through the lane, and the City Menu hums. The street still hands the visit to a button tray. The loop is sharp enough for the low 90s. The visit does not feel finished enough to climb to 95.

`/opt/cursor/artifacts/boss/grade5-market-buy.png`  
`/opt/cursor/artifacts/boss/grade5-after-buy.png`  
`/opt/cursor/artifacts/boss/grade5-after-sell.png`  
`/opt/cursor/artifacts/boss/grade5-battle.png`  
`/opt/cursor/artifacts/boss/grade5-cave.png`  
`/opt/cursor/artifacts/boss/grade5-years-turn-skip.png`  
`/opt/cursor/artifacts/boss/grade5-handover.png`  
`/opt/cursor/artifacts/boss/grade5-heir-stash.png`  
`/opt/cursor/artifacts/boss/grade5-street-0-Wolfgate.png`  
`/opt/cursor/artifacts/boss/grade5-recheck-street.png`

---

## 2. Direction — 92

The door still says this game. The title reads **A roguelike RPG about a family line. You will die. Your children will carry on.** Founding continues that line. Last Stand puts **Skip** below the battle banner, clear of **R1** and **Esc to skip**. Camp is night, fire, and hands. The church is stone, glass, and altar light. Years Turn, the named heir, the Rare handover, and Lead still feel like Generations.

`docs/DESIGN.md` still names the heir by custom, says there is no death picker, sets new worlds at 64×64, and says class wings plus class skill cards carry the fight.

The night street now shares more of that tone. Residents read as people. Facades read as night buildings with timber, eaves, chimneys, and doors. The map stays dusk. Title, opening, map, street, camp, church, and succession sit in one family-line night more closely than the 88 pass.

The estate still opens as a tray picture under the upgrade sheet, while camp and church fill the phone as places. The towns share one lane composition. Those surfaces no longer break the tone the way circle-head figures did. They still sit a step behind camp, church, and succession. Direction stays in the low 90s, short of 95.

`/opt/cursor/artifacts/boss/grade5-title.png`  
`/opt/cursor/artifacts/boss/grade5-opening.png`  
`/opt/cursor/artifacts/boss/grade5-last-stand.png`  
`/opt/cursor/artifacts/boss/grade5-world.png`  
`/opt/cursor/artifacts/boss/grade5-desktop-world.png`  
`/opt/cursor/artifacts/boss/grade5-menu-0-Wolfgate.png`  
`/opt/cursor/artifacts/boss/grade5-camp.png`  
`/opt/cursor/artifacts/boss/grade5-church.png`

---

## 3. Visuals — 90

Phone is the judging view.

Phone map labels stay readable in full. Around Fairwatch, **Chapel of Mirya · Fairwatch**, **Fairwatch**, and **Ruins near Fairwatch** leave the chapel, the town, the ruin, and the mountain peaks visible. The founding Blackwater map keeps **Ruins near Kingsvale south** beside the mountain cluster, and the peaks stay visible. The Ashford glance beside Elmhaven is the crowded mountain-town check. **Ruins near Coldholm north** and **Ruins near Coldholm east** sit on the white peaks. **Ruins near Coldwatch 2** and **Ruins near Coldholm 2** sit on the forest. Rookhaven keeps a smaller peak visible, with **Ruins near Saltbury south** against that peak and ruin names sitting on the forest. Desktop Valemont keeps the full names, with more room between them. Desktop Wolffell keeps the peaks and places readable.

Market titles wrap and keep the town: **Wolfgate Market**. Firebolt and Frost Nova show the full short description. The Defend wing shows **HALVE DAMAGE, +1 FOCUS**, with **FOCUS** wrapped onto the second line. Last Stand Skip stays clear of the banner.

Wolfgate, Goldreach, Kingsvale, and Rookhaven show people, stalls, lamps, crates, and a far well through the night lane. Desktop Wolffell shows the same finish, and that menu hums. The residents have heads, hair, bodies, arms, and stance. The facades show timber, eaves, chimneys, doors, and varied openings. The streets still share one composition, and the near cobble stays empty.

Tavern of Wolfgate is wood, hanging lamps, tables, and cups. Wolfgate Market potions is cloth, bottles, and a counter. Your Estate now draws a perspective hall with beams, tall windows, light on the floor, a hearth, a bench, and a banner, under the upgrade sheet. **Build for 400g** stays visible. Desktop Your Estate shows the same hall, banner, and Build. Camp and church still fill the phone as places. The estate hall is more finished than the 88 pass and still a tray picture.

From one tile away, with the party off the place and the chip collapsed, **Ruins near Longgate west**, **Ruins near Longgate north**, and **Ruins near Longgate 2** keep the phone plate above the broken stone. **Chapel of Mirya · Goldport** reads as a hall and a right tower, with the plate above the mass. **Chapel of Mirya · Ironholm** reads as a wider hall and a left tower, with the plate above the mass. **Chapel of Oss · Wolfgate** reads as twin towers, with the plate above the mass. Desktop Wolffell keeps the ruin plate and the chapel plate above those marks.

Battle figures read at a glance. The arena floor is green grass for this road fight. The opened cave is a stone room with the party and the altar. The cave wing wraps **Lay the heirloom upon it**. The Black Spire still reads as a tall purple landmark on phone and desktop.

Key views read at a glance, and the street, hall, and match cards are real gains. Ruin names on the Coldholm peaks, the repeated street, and the tray estate keep visuals short of a shared finish, and short of 95.

`/opt/cursor/artifacts/boss/grade5-world.png`  
`/opt/cursor/artifacts/boss/grade5-labels-mountain.png`  
`/opt/cursor/artifacts/boss/grade5-ashford-labels.png`  
`/opt/cursor/artifacts/boss/grade5-recheck-labels.png`  
`/opt/cursor/artifacts/boss/grade5-desktop-labels.png`  
`/opt/cursor/artifacts/boss/grade5-street-1-Goldreach.png`  
`/opt/cursor/artifacts/boss/grade5-desktop-street.png`  
`/opt/cursor/artifacts/boss/grade5-estate.png`  
`/opt/cursor/artifacts/boss/grade5-recheck-estate.png`  
`/opt/cursor/artifacts/boss/grade5-desktop-estate.png`  
`/opt/cursor/artifacts/boss/grade5-ruin-clear-a.png`  
`/opt/cursor/artifacts/boss/grade5-chapel-clear-0-k0.png`  
`/opt/cursor/artifacts/boss/grade5-chapel-clear-1-k1.png`  
`/opt/cursor/artifacts/boss/grade5-chapel-clear-2-k2.png`  
`/opt/cursor/artifacts/boss/grade5-battle.png`  
`/opt/cursor/artifacts/boss/grade5-spire-away.png`

---

## 4. Navigation — 93

The Signature dock is the path. Town and camp enter collapsed. The City Menu, Camp Menu, and church tray open from the seal or left wing. Leave City, Break Camp, and Leave Church stay on the right wing. Market Back returns. Buy idle stays **Try on**. Cave keeps the room action on the FAB and **Turn back** on the card. Battle Attack and Defend stay on the wings.

Town inventory uses **Back** and **Close**. World inventory says **Close** on the left wing and **Elys** on the right wing. After Lead, Ithiel’s world inventory says **Close** and **Ithiel**.

Standing at **Chapel of Kethran · Goldreach**, the HUD wraps **Chapel of Kethran** and **Goldreach**, and the LOCATION wing keeps the same two lines. Standing one tile from **Chapel of Mirya · Goldport**, the LOCATION wing keeps **Chapel of Mirya** and **Goldport**.

Years Turn keeps one year. The opening frame reads modal **813** with HUD **Spring 813**. After the wait, modal **842**, HUD **Spring 842**, the leftover list, and **Lead as Ithiel** agree. The age row still wraps the second age. Both ages stay readable. That wrap stayed out of this slice.

Arranged Match shows Makzog, Roia, and Lobkin in full. Each **Marry (30g)** stays clear of the dock. Lobkin’s card ends above the dock. The family option is cut on the first screen and stays readable after a scroll, including **Decline for now**. After the match path, the world wing reads **House stash**. No played surface dead-ended.

The dock works, the world inventory returns on one close, and the match cards stay clear of the dock. The cave wing wrap and the town visit’s menu tray keep navigation short of 95.

`/opt/cursor/artifacts/boss/grade5-street-0-Wolfgate.png`  
`/opt/cursor/artifacts/boss/grade5-inventory-town.png`  
`/opt/cursor/artifacts/boss/grade5-inventory-world.png`  
`/opt/cursor/artifacts/boss/grade5-chapel-stand-long.png`  
`/opt/cursor/artifacts/boss/grade5-years-turn.png`  
`/opt/cursor/artifacts/boss/grade5-years-turn-skip.png`  
`/opt/cursor/artifacts/boss/grade5-arranged-match.png`  
`/opt/cursor/artifacts/boss/grade5-arranged-match-scroll.png`  
`/opt/cursor/artifacts/boss/grade5-world-after-lead.png`  
`/opt/cursor/artifacts/boss/grade5-heir-inventory.png`  
`/opt/cursor/artifacts/boss/grade5-cave.png`

---

## 5. Asset use — 91

The map uses dusk tile biomes, trees, mountains, bridges, roads, town houses, chapel towers, ruin marks, shrines, the estate, and a Spire that reads at map scale. Founding, House, and inventory use portraits. Market and inventory use item glyphs. Trays use the gothic frames. Those assets are on screen and readable.

Places tell apart. Tavern, potions, and estate are different pictures. The estate hall now has depth, window light, and a banner. Street residents and facades are closer to the people and buildings camp and church already imply. Ruins read as broken stone. Chapels vary by tower side, hall width, and twin towers. The cave is a stone room with the current subject. Battle figures read at phone scale.

The street still draws one lane across Wolfgate, Goldreach, Kingsvale, Rookhaven, and desktop Wolffell. The estate still sits inside the tray under the sheet. Camp and church still carry more place than either of those rooms.

A fresh map without cave marks follows discovery. I graded the opened cave room.

Portraits, glyphs, trays, named places, distinct rooms, readable ruins and chapels, the cave room, battle figures, the dusk map, the finished street figures, and the Spire put this in the low 90s. The repeated street and the tray estate keep it from matching camp and church all the way, and short of 95.

`/opt/cursor/artifacts/boss/grade5-ruin-clear-b.png`  
`/opt/cursor/artifacts/boss/grade5-tavern.png`  
`/opt/cursor/artifacts/boss/grade5-market-potions.png`  
`/opt/cursor/artifacts/boss/grade5-estate.png`  
`/opt/cursor/artifacts/boss/grade5-street-2-Kingsvale.png`  
`/opt/cursor/artifacts/boss/grade5-recheck-street.png`  
`/opt/cursor/artifacts/boss/grade5-chapel-clear-2-k2.png`  
`/opt/cursor/artifacts/boss/grade5-cave.png`  
`/opt/cursor/artifacts/boss/grade5-spire-away.png`  
`/opt/cursor/artifacts/boss/grade5-desktop-spire.png`

---

## 6. World design — 90

A new House inherits a named realm. Live map size is 64. Phone and desktop show towns, roads, rivers, bridges, forest, mountains, coast, ruins, chapels, beacon shrines, the estate, and the Black Spire. Travel has reasons: a town Market, named ruins for Explore, named chapels, the estate for investment, the Spire for the longer doom.

The board is easier to read in some glances than the 88 pass. Around Fairwatch, the mountain peaks, the chapel, the town, and the ruin stay visible under the full names. Desktop Wolffell keeps the peaks and the places readable. Ruins read as ruins. Chapels read as churches. The Spire is a landmark. The night street now looks inhabited.

The Ashford glance beside Elmhaven still lays **Ruins near Coldholm north** and **Ruins near Coldholm east** on the mountain cluster. Rookhaven still lays ruin names on the forest. The estate is a map landmark and an investment sheet over a hall picture. The cave, once opened, is a short room card with a picture. The towns still feel like one street with different names.

The House inherits a named land with destinations. Mountain names on the Coldholm peaks, forest names, the repeated street, and the tray estate keep that land short of the succession fantasy around it, and short of 95.

`/opt/cursor/artifacts/boss/grade5-world.png`  
`/opt/cursor/artifacts/boss/grade5-labels-mountain.png`  
`/opt/cursor/artifacts/boss/grade5-ashford-world.png`  
`/opt/cursor/artifacts/boss/grade5-ashford-labels.png`  
`/opt/cursor/artifacts/boss/grade5-recheck-world.png`  
`/opt/cursor/artifacts/boss/grade5-recheck-labels.png`  
`/opt/cursor/artifacts/boss/grade5-desktop-world.png`  
`/opt/cursor/artifacts/boss/grade5-desktop-labels.png`  
`/opt/cursor/artifacts/boss/grade5-recheck-desktop-world.png`  
`/opt/cursor/artifacts/boss/grade5-spire-away.png`  
`/opt/cursor/artifacts/boss/grade5-church.png`  
`/opt/cursor/artifacts/boss/grade5-camp.png`  
`/opt/cursor/artifacts/boss/grade5-street-2-Kingsvale.png`

---

## Brief checks after live play

| Check | Played result |
|---|---|
| Phone labels leave landmarks visible, including mountains | Around Fairwatch, the chapel, town, ruin, and peaks stay visible under the full names. Desktop Wolffell keeps the peaks and places readable. Beside Elmhaven, **Ruins near Coldholm north** and **Ruins near Coldholm east** sit on the mountain peaks. Rookhaven keeps a smaller peak visible, with ruin names on the forest. |
| Collapsed nameplate above ruin and chapel kinds 0, 1, and 2 | From one tile away, party off the place, chip collapsed, the phone plate sits above **Ruins near Longgate west** and above Goldport, Ironholm, and Wolfgate chapels. The marks stay readable. |
| Peace street residents and facades | Wolfgate, Goldreach, Kingsvale, and Rookhaven keep the night lane, lamps, stalls, well, and goods. Residents read as people with heads, hair, bodies, arms, and stance. Facades read as night buildings. Each City Menu hummed. Desktop Wolffell showed the same finish and hummed. A forced one-person Wolfgate street said the lane is still thin. A forced empty Wolfgate street said the street is quiet. |
| Estate hall beside camp and church | Phone and desktop Your Estate show a perspective hall, the banner, **Build for 400g**, and the upgrade sheet. The hall is more finished than the 88 pass. It is still a tray picture beside camp and church. |
| Arranged Match cards clear of the dock | Makzog, Roia, and Lobkin each show in full, with **Marry (30g)** clear of the dock. The match can be read and chosen. |

---

## Pushback weighed

- Working founding, Market buy and sell, battle, House, Lead, and House stash shots are treated as a working loop, not as defects.
- A short last Market page is a short page.
- Wolfgate had no Rare+, so page 1 leading with Uncommon Copper Ring is the Rare-first rule.
- A fresh map without cave marks follows discovery. I graded the opened cave room.
- Inventory close is one close on the world path. Town inventory used Back and Close.
- Class mismatch stays in stash. Ithiel’s handover names the Rare mismatch. The lock stays.
- Ruin size and chapel silhouette were judged from one tile away, party off the place, chip collapsed. Standing on the place was not used.
- The arena floor follows the biome. This road fight used green grass.
- The Years Turn age wrap stayed out of this slice. Both ages stay readable.
- The nameplate lift already landed, and this play shows it. The mountain-label check is a separate ship item.
- The landed brief checks do not by themselves clear 95. The Coldholm mountain labels, the repeated street, the tray estate, and the menu visit still hold the six-area grade under the bar.

---

## Dislike notes for Chatty Matty

The loop works, and several brief checks landed. I dislike how the played realm still asks a player to treat one repeated street, a tray estate, and a mountain town whose ruin names sit on the peaks as the finish of a family-line land.

- Beside Elmhaven, **Ruins near Coldholm north** and **Ruins near Coldholm east** sit on the mountain peaks.
- Rookhaven still lays ruin names on the forest.
- Wolfgate, Goldreach, Kingsvale, and Rookhaven now show people and night buildings, and the streets still share one lane.
- Your Estate shows a hall, a banner, and **Build for 400g**. It is still a tray picture beside camp and church.
- The town visit still ends in a button tray.

Working Buy, fight, Lead, handover, House stash, the lifted nameplates, the clear match cards, and the Fairwatch mountain view do not clear those dislikes. A 95 grade needs the mountain town, the street, and the estate to look as finished as the trays.

---

## Improve notes for Chatty Matty

Watch the next pass for these played results. Do not treat a passed brief check as the finish.

- A crowded phone view around a mountain town should leave the peaks visible under the full names. Fairwatch already does this. Elmhaven still lays **Ruins near Coldholm north** and **Ruins near Coldholm east** on the peaks.
- Peace streets should keep the people, facades, night lane, and honest copy, and the towns should stop reading as one repeated lane.
- The estate should read as a finished place beside camp and church, not only as a hall picture under the sheet.
- The town visit should feel like play after the street, not only a menu.

The pass continues. Acceptance remains 95 or higher. This grade is 91 and fails.
