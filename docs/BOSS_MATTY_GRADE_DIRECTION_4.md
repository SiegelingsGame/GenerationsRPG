# Boss Matty direction grade 4

**Build:** `cursor/chatty-matty-systems-5a97` at `8d22960`  
**PR:** https://github.com/SiegelingsGame/GenerationsRPG/pull/29  
**Game:** http://127.0.0.1:8770  
**Viewports:** phone 390×844, desktop glance 1280×800  
**Date:** 23 December 2026  
**Rubric:** `docs/BOSS_MATTY_DIRECTION_RUBRIC.md`  
**Brief:** `docs/CHATTY_MATTY_DIRECTION_BRIEF_3.md`  
**Review:** `docs/MANAGER_MATTY_DIRECTION_BRIEF_3_REVIEW.md`  
**Build notes:** `docs/MANAGER_MATTY_DIRECTION_BUILD_3_NOTES.md`  
**Prior grade:** `docs/BOSS_MATTY_GRADE_DIRECTION_3.md` (84, FAIL). That grade is not this game.  
**Bar:** 95 or higher. A score under 95 fails. This score is not inflated.  
**Pass:** FAIL  
**Overall:** **88**

This grade is separate from the dynasty/shop/rarity rubric and the wow score of 96. I played the live build. Chatty’s brief, Manager’s review, and Manager’s build notes were weighed after that play. Working founding, Market, battle, House, Lead, and House stash shots are not defects by themselves. A passed brief check is not by itself a 95.

Game code was not edited. This file stays uncommitted.

---

## Marks

| Area | Mark |
|---|---|
| Gameplay | 90 |
| Direction | 88 |
| Visuals | 86 |
| Navigation | 92 |
| Asset use | 85 |
| World design | 88 |
| **Overall** | **88** |

The overall score is the rounded average of the six marks. 529 / 6 rounds to 88. Live play did not show a cross-area break the average hides. 88 is below 95, so this grade fails.

Several brief checks landed in play. The six-area grade is wider than those checks. A dusk map can still sit a nameplate on a ruin. A night street can still be circle-head figures in a box lane. A larger hall picture can still be a tray illustration beside camp and church. I graded what a player sees.

---

## What I played

Phone: title, opening chronicle, Last Stand, founding, world map, Sunport / Brammere / Highwatch streets and City Menus, tavern, Market potions / Buy / Sell, a Rare Iron Armour buy and sell, town inventory, world inventory, a Berserker fight, estate, camp, church, ruins and chapels from one tile away with the party off the place and the nearby chip collapsed, Black Spire, a cave chest and the dark room, thin and quiet Sunport copy.

Fresh Houses after the first founding: Ashford for the desktop glance; Stormvale for death, Years Turn, Lead, the Rare mismatch handover, Arranged Match, and House stash.

Silhouette play stood one tile from the place. `hereFeature` was empty. The party was off the tile. The nearby chip was collapsed before the shot. Collapse did not move the nameplate off the mark. The collapsed chip is still the nameplate a player sees.

Desktop glance: world map, labels, Ashport street and City Menu, estate, a ruin from one tile away, a chapel from one tile away, the Spire.

The Sunport buy moved gold from 800 to 723. The toast read **Helek wears Iron Armour. Iron Armour went to the House stash.** That is shop wear of a fitting buy. The sell read **Sold Iron Armour for 18g**, gold 741. The cave chest moved gold from 741 to 829.

Screenshots: `/opt/cursor/artifacts/boss/grade4-*.png`.

---

## Locks that still hold

- Signature FAB stays the path. Town and camp enter collapsed.
- Named heir, no death picker.
- Class kits stay. Class-locked gear stays in the House stash. Heir slots stay empty. Inherited gear does not auto-wear.
- Potions stay **Buy · 25g**. Buy idle stays **Try on**. A selected Buy row stays `Buy · Ng`.
- Sunport Buy page 1 led with **Rare Iron Armour** because that stall had a Rare. A stall with no Rare+ may lead with Uncommon. I do not treat that as a missing Rare-first beat.
- Years Turn still ends on **What the last head left**. The finish primary stays `Lead as {heir}`.
- After Lead, a Rare mismatch still gets the handover beat. The world wing becomes **House stash**.

Shop buy still auto-wears a fitting piece. After the Sunport buy the toast said **Helek wears Iron Armour**. That is shop wear, not inherited wear.

---

## 1. Gameplay — 90

The family-line loop plays, and the town visit is less of a sparse chore than the 84 pass.

Founding is short: portraits, Continue the bloodline, **Begin the line**. Travel reaches towns, ruins, chapels, the estate, caves, and the Spire. Market buy and sell work. Try-on stays on the Buy idle. Combat is still the sharpest beat. A Berserker tray showed Reckless Strike and Bloodlust, Attack and Defend on the wings, and figures that read at phone scale. The cave opens as a room: **A Forgotten Chest**, then **In the Dark**, with Open it, Attack, Try to sneak past, and Turn back.

Succession still names the heir. Years Turn skips the years, shows the leftover list, and **Lead as Makash**. After Lead, the beat says **Makash leads as Knight. Makash cannot wear Rare Steel Blade. It stays in the House stash.** Makash’s stash then shows **2 in the House stash** and **0 fit Makash**. Cloth Robe and Steel Blade stay locked **other class**. Makash is not wearing them. The heir slots stay empty.

The town visit is still a street and then a menu. Sunport, Brammere, and Highwatch now show people, stalls, lamps, and goods through the lane, and the City Menu hums. The street still hands the visit to a button tray. The loop is sharp enough for the upper 80s. The visit does not feel finished enough to climb toward 95.

`/opt/cursor/artifacts/boss/grade4-market-buy.png`  
`/opt/cursor/artifacts/boss/grade4-after-buy.png`  
`/opt/cursor/artifacts/boss/grade4-after-sell.png`  
`/opt/cursor/artifacts/boss/grade4-battle.png`  
`/opt/cursor/artifacts/boss/grade4-cave.png`  
`/opt/cursor/artifacts/boss/grade4-years-turn-skip.png`  
`/opt/cursor/artifacts/boss/grade4-handover.png`  
`/opt/cursor/artifacts/boss/grade4-heir-stash.png`  
`/opt/cursor/artifacts/boss/grade4-street-0-Sunport.png`

---

## 2. Direction — 88

The door still says this game. The title reads **A roguelike RPG about a family line. You will die. Your children will carry on.** Founding continues that line. Last Stand puts **Skip** below the battle banner, clear of **R1** and **Esc to skip**. Camp is night, fire, and hands. The church is stone, glass, and altar light. Years Turn, the named heir, the Rare handover, and Lead still feel like Generations.

`docs/DESIGN.md` still names the heir by custom, says there is no death picker, sets new worlds at 64×64, and says class wings plus class skill cards carry the fight.

The tone break that kept direction at 84 has eased. After founding, the phone and desktop maps are dark land, dark water, and a gothic HUD. The peace street is a night lane with lit windows, lamps, and banners. Camp, church, map, and street now share a dusk. That is enough to enter the 85 band, which asks map, street, camp, church, and succession to share one family-line tone.

The street still does not share the craft of camp and church. Residents are circle-head block figures. Facades are flat rows of repeated windows. The estate opens as a tray picture, not as a place a player stands in. Those surfaces no longer contradict the copy the way a pale daytime street did. They still sit a step behind the family-line fantasy that camp, church, and succession already hold. Direction stays in the high 80s, short of 95.

`/opt/cursor/artifacts/boss/grade4-title.png`  
`/opt/cursor/artifacts/boss/grade4-opening.png`  
`/opt/cursor/artifacts/boss/grade4-last-stand.png`  
`/opt/cursor/artifacts/boss/grade4-world.png`  
`/opt/cursor/artifacts/boss/grade4-desktop-world.png`  
`/opt/cursor/artifacts/boss/grade4-menu-0-Sunport.png`  
`/opt/cursor/artifacts/boss/grade4-camp.png`  
`/opt/cursor/artifacts/boss/grade4-church.png`

---

## 3. Visuals — 86

Phone is the judging view.

Phone map labels stay readable in full. **Chapel of Sylwen · Goldholm**, **Ruins near Highwatch east**, and **Chapel of Mirya · Highfell** can be read. The founding view lifts several labels off the sprites. The Highwatch view still piles **Ruins near Highwatch east**, **Ruins near Highwatch south**, **Ruins near Sunport 2**, **Ruins near Highwatch 2**, and **Ruins near Elmhollow** over the mountain cluster. Market titles wrap and keep the town: **Sunport Market**. Reckless Strike and Bloodlust show the full short description. The Defend wing shows **HALVE DAMAGE, +1 FOCUS**, with **FOCUS** wrapped onto the second line. The old ellipsis is gone. Last Stand Skip stays clear of the banner.

The scenes a player walks through are clearer than the 84 pass, and they still do not share one finish.

Sunport, Brammere, and Highwatch show people, stalls, lamps, banners, crates, and a far well through the lane. Desktop Ashport shows the same night lane. The people remain simple figures. The facades remain box buildings. The street does not match camp or church.

Tavern of Sunport is wood, hanging lamps, tables, and cups. Sunport Market potions is cloth, bottles, and a counter. Your Estate is a larger stone hall with tall windows, a hearth, a bench, and a cabinet, under the upgrade sheet. Desktop Your Estate is a wider strip of the same hall. The three rooms tell apart. Camp and church still fill the phone view as places. The estate picture is larger and still a tray illustration. A banner is hard to find on the phone hall.

From one tile away, with the party off the place and the chip collapsed, **Ruins near Highfell** is broken stone under a nameplate that covers the mark, with the Spire behind it. **Ruins near Sunport west** shows gray stone beside the party, and the nameplate still sits on the ruin. **Ruins near Highwatch east** keeps the same plate on the stone. Desktop **Ruins near Dunholm north** lifts the plate above broken towers, so the desktop glance is clearer than the phone judgment.

**Chapel of Mirya · Elmgate** reads as a hall and a right tower with blue glass, beside the Elmgate house. **Chapel of Sylwen · Highwatch** reads as a wider hall and a left tower with green glass, near the town-house scale. **Chapel of Mirya · Highfell** reads as twin towers with blue glass, taller than the small house. The masses tell apart. Each collapsed nameplate still sits on the chapel. The Elmgate stand one tile away named the town, because that tile is also the town place. The chapel itself is still visible in the clear shot.

Battle figures read at a glance. The arena floor is green grass for this road fight. The opened cave is a stone room with the party and the chest, then a dark shape in the next room. The Black Spire still reads as a tall purple landmark on phone and desktop.

Key views now read at a glance, and the dusk map, night street, larger hall, and full Defend caption are real gains. Nameplates on the marks, the Highwatch label pile, simple street figures, and the tray estate keep visuals short of a shared finish, and far short of 95.

`/opt/cursor/artifacts/boss/grade4-world.png`  
`/opt/cursor/artifacts/boss/grade4-desktop-world.png`  
`/opt/cursor/artifacts/boss/grade4-street-1-Brammere.png`  
`/opt/cursor/artifacts/boss/grade4-desktop-street.png`  
`/opt/cursor/artifacts/boss/grade4-tavern.png`  
`/opt/cursor/artifacts/boss/grade4-market-potions.png`  
`/opt/cursor/artifacts/boss/grade4-estate.png`  
`/opt/cursor/artifacts/boss/grade4-ruin-clear-a.png`  
`/opt/cursor/artifacts/boss/grade4-chapel-clear-1-k1.png`  
`/opt/cursor/artifacts/boss/grade4-chapel-clear-2-k2.png`  
`/opt/cursor/artifacts/boss/grade4-battle.png`  
`/opt/cursor/artifacts/boss/grade4-cave.png`  
`/opt/cursor/artifacts/boss/grade4-spire-away.png`

---

## 4. Navigation — 92

The Signature dock is the path. Town and camp enter collapsed. The City Menu, Camp Menu, and church tray open from the seal or left wing. Leave City, Break Camp, and Leave Church stay on the right wing. Market Back returns. A selected Buy row puts **Buy · 77g** on the FAB. Cave keeps **Open it** or **Attack** on the FAB and **Turn back** on the card. House close works. Battle Attack and Defend stay on the wings.

Town inventory uses **Back** and **Close**. That is the nested path. World inventory now says **Close** on the left wing and **Helek** on the right wing. After Lead, Makash’s world inventory says **Close** and **Makash**. One close returns the world path. The doubled close that held navigation at 84 is gone.

Standing at **Chapel of Sylwen · Highwatch**, the HUD wraps **Chapel of Sylwen** and **Highwatch**, and the LOCATION wing keeps the same two lines.

Years Turn keeps one year. The opening frame reads modal **812** with HUD **Spring 812**. After the wait, modal **823**, HUD **Spring 823**, the leftover list, and **Lead as Makash** agree. During the wait the HUD already names the child heir.

Arranged Match shows Beawen in full and Fenie above the dock. The next suitor card is cut by the dock. After the match path, the world wing reads **House stash**. No played surface dead-ended.

The dock works, and the world inventory returns on one close. The cut match card and the cramped Years Turn age row keep navigation short of 95. The doubled-close miss no longer holds this area in the 70–84 band.

`/opt/cursor/artifacts/boss/grade4-street-0-Sunport.png`  
`/opt/cursor/artifacts/boss/grade4-inventory-town.png`  
`/opt/cursor/artifacts/boss/grade4-inventory-world.png`  
`/opt/cursor/artifacts/boss/grade4-chapel-stand-long.png`  
`/opt/cursor/artifacts/boss/grade4-years-turn.png`  
`/opt/cursor/artifacts/boss/grade4-years-turn-skip.png`  
`/opt/cursor/artifacts/boss/grade4-arranged-match.png`  
`/opt/cursor/artifacts/boss/grade4-world-after-lead.png`  
`/opt/cursor/artifacts/boss/grade4-heir-inventory.png`  
`/opt/cursor/artifacts/boss/grade4-cave.png`

---

## 5. Asset use — 85

The map uses dusk tile biomes, trees, mountains, bridges, roads, town houses, chapel towers, ruin marks, shrines, the estate, and a Spire that reads at map scale. Founding, House, and inventory use portraits. Market and inventory use item glyphs. Trays use the gothic frames. Those assets are on screen and readable.

Places still do not share one finish.

Tavern, potions, and estate are different pictures. The estate hall is larger. Street buildings and residents stay simple figures and do not match camp, church, or the trays. Ruins still read as broken stone from one tile away, and the nameplate still sits on the sprite. Chapels vary by tower side, hall width, and twin towers, and they now sit nearer the town house. The nameplate still covers the mass. The cave is a stone room with the current subject. Battle figures read at phone scale. The map is a dusk board rather than a daytime board.

A fresh map without cave marks follows discovery. I graded the opened cave room.

Portraits, glyphs, trays, named places, distinct rooms, larger ruins, varied chapels, the cave room, battle figures, the dusk map, and the Spire put this at the 85 floor. Simple streets, nameplates on the marks, and the tray estate keep it from matching camp and church, and far from 95.

`/opt/cursor/artifacts/boss/grade4-ruin-clear-b.png`  
`/opt/cursor/artifacts/boss/grade4-tavern.png`  
`/opt/cursor/artifacts/boss/grade4-market-potions.png`  
`/opt/cursor/artifacts/boss/grade4-estate.png`  
`/opt/cursor/artifacts/boss/grade4-chapel-clear-0-k0.png`  
`/opt/cursor/artifacts/boss/grade4-chapel-clear-2-k2.png`  
`/opt/cursor/artifacts/boss/grade4-cave.png`  
`/opt/cursor/artifacts/boss/grade4-cave-next.png`  
`/opt/cursor/artifacts/boss/grade4-spire-away.png`  
`/opt/cursor/artifacts/boss/grade4-desktop-spire.png`

---

## 6. World design — 88

A new House inherits a named realm. Live map size is 64. Phone and desktop show towns, roads, rivers, bridges, forest, mountains, coast, ruins, chapels, beacon shrines, the estate, and the Black Spire. Travel has reasons: a town Market, named ruins for Explore, named chapels, the estate for investment, the Spire for the longer doom.

The board is easier to inhabit than the 84 pass. The map is dusk. Ruins read as ruins. Chapels can read as different churches. The Spire is a landmark. Church and camp still carry more place than the town street. Founding streets now look used through the lane.

The map is still close to a board. The Highwatch phone view stacks ruin and town labels over the mountains and the places. The nameplate still covers the ruin and the chapel a player stands beside. Desktop shows the same density of names around Ashport, with more room between them. The estate is a map landmark and an investment sheet over a hall picture. The cave, once opened, is a short room card with a picture.

The House inherits a named land with clearer destinations. Label crowding, nameplates on the marks, and the simple street keep that land short of the succession fantasy around it, and short of 95.

`/opt/cursor/artifacts/boss/grade4-world.png`  
`/opt/cursor/artifacts/boss/grade4-desktop-world.png`  
`/opt/cursor/artifacts/boss/grade4-chapel-clear-1-k1.png`  
`/opt/cursor/artifacts/boss/grade4-spire-away.png`  
`/opt/cursor/artifacts/boss/grade4-church.png`  
`/opt/cursor/artifacts/boss/grade4-camp.png`  
`/opt/cursor/artifacts/boss/grade4-street-2-Highwatch.png`

---

## Brief checks after live play

| Check | Played result |
|---|---|
| Dusk map with readable places | Phone and desktop maps read as dusk beside the gothic HUD. Biomes, roads, rivers, coast, towns, ruins, chapels, the estate, and the Spire stay findable. Labels stay full. |
| Peace street through the lane, hum only when busy | Sunport showed five people, Brammere four, Highwatch four. Each City Menu hummed. Desktop Ashport showed four people and hummed. A forced one-person Sunport street said the lane is still thin. A forced empty Sunport street said the street is quiet. The lane shows lamps, stalls, a far well, and figures. The figures and facades stay simple. |
| Estate hall beside camp and church | Phone and desktop Your Estate show a larger stone hall under the upgrade sheet. The hall is larger than the 84 pass. It is still a tray picture, short of camp and church as places. |
| Ruin and chapel marks readable under the nameplate | From one tile away, party off the place, chip collapsed, ruins read as broken stone and chapel masses tell apart. Chapels sit nearer the town house. The collapsed nameplate still sits on the phone ruin and on each chapel. Desktop Dunholm lifts the ruin plate higher than the phone shots. |
| Phone labels leave landmarks visible | Founding labels often sit above the sprites, and names stay full. The Highwatch view still stacks ruin labels over the mountains. Nameplates on the nearby marks still hide the stone and the chapel. |
| One world close, town Back and Close | World inventory shows **Close** and **Helek**. Town inventory keeps **Back** and **Close**. After Lead, Makash’s world inventory shows **Close** and **Makash**. |
| Unclipped Defend caption | The Defend wing shows **HALVE DAMAGE, +1 FOCUS**. The caption wraps. Skill cards keep the full short description. Figures read at a glance. |

---

## Pushback weighed

- Working founding, Market buy and sell, battle, House, Lead, and House stash shots are treated as a working loop, not as defects.
- A short last Market page is a short page.
- Rare-first page 1 held at Sunport because that stall had Rare Iron Armour.
- A fresh map without cave marks follows discovery. I graded the opened cave room.
- Inventory close is one close on the world path. Town inventory used Back and Close.
- Class mismatch stays in stash. Makash’s handover names the Rare mismatch. The lock stays.
- Ruin size and chapel silhouette were judged from one tile away, party off the place, chip collapsed. Standing on the place was not used.
- The arena floor follows the biome. This road fight used green grass.
- The landed brief checks do not by themselves clear 95. The nameplates on the marks, the Highwatch label pile, the simple street figures, and the tray estate still hold the six-area grade under the bar.

---

## Dislike notes for Chatty Matty

The loop works, and several brief checks landed. I dislike how the played realm still asks a player to read places through their nameplates, and to walk a night street whose people and buildings do not belong beside camp and church.

- From one tile away, with the chip collapsed, the nameplate still sits on the ruin stone and on the chapel.
- The Highwatch phone view still stacks ruin labels over the mountains and the places.
- Peace streets are night lanes with lamps and goods, and the residents are still circle-head block figures in front of flat box facades.
- Your Estate is a larger hall picture under the upgrade sheet. It is still a tray illustration beside the finished camp and church scenes.
- Arranged Match still cuts the next suitor under the dock.

Working Buy, fight, Lead, handover, House stash, the dusk map, the one world close, and the full Defend caption do not clear those dislikes. A 95 grade needs the map marks, the street, and the estate to look as finished as the trays.

---

## Improve notes for Chatty Matty

Watch the next pass for these played results. Do not treat a passed brief check as the finish.

- Ruin and chapel marks should stay readable as places when the collapsed nameplate is on them, judged from one tile away with the party off the place.
- Phone map labels should leave the landmarks visible, including a crowded town view like Highwatch.
- A peace street should keep the night lane and the honest hum, thin, and quiet copy, and the residents and facades should belong beside camp and church.
- The estate should read as a finished place beside camp and church, not only as a larger picture under the sheet.
- Arranged Match should keep the next suitor clear of the dock.

The pass continues. Acceptance remains 95 or higher. This grade is 88 and fails.
