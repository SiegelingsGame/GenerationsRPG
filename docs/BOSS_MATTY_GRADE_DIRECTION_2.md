# Boss Matty direction grade 2

**Build:** `cursor/chatty-matty-systems-5a97` at `ef7518a`  
**PR:** https://github.com/SiegelingsGame/GenerationsRPG/pull/29  
**Game:** http://127.0.0.1:8770  
**Viewports:** phone 390×844, desktop glance 1280×800  
**Date:** 23 December 2026  
**Rubric:** `docs/BOSS_MATTY_DIRECTION_RUBRIC.md`  
**Prior grade:** `docs/BOSS_MATTY_GRADE_DIRECTION.md` (71, FAIL). That grade is not this game.  
**Bar:** 95 or higher. A score under 95 fails. This score is not inflated.  
**Pass:** FAIL  
**Overall:** **82**

This grade is separate from the dynasty/shop/rarity rubric and the wow score of 96. I played the live build. Chatty’s brief, Manager’s review, and Manager’s build notes were weighed after that play. Working founding, Market, battle, House, Lead, and House stash shots are not defects by themselves.

Game code was not edited. This file stays uncommitted.

---

## Marks

| Area | Mark |
|---|---|
| Gameplay | 86 |
| Direction | 84 |
| Visuals | 79 |
| Navigation | 84 |
| Asset use | 76 |
| World design | 82 |
| **Overall** | **82** |

The overall score is the rounded average of the six marks. Live play did not show a cross-area break the average hides. 82 is below 95, so this grade fails.

The twelve brief checks mostly hold. The six-area grade is wider than those checks. A street can show stalls and still look sparse. Rooms can be distinct and still crude. Ruin sprites can vary and still be small. I graded what a player sees.

---

## What I played

Phone: title, opening chronicle, Last Stand, founding, world map, Thornhaven street and City Menu, tavern, Market potions / Buy / Sell, a Rare Steel Helm buy, a later Saltfell sell, town inventory, world inventory, a Berserker fight, estate, camp, Chapel of Mirya, a cave room, Black Spire, death, Years Turn, handover, Lead as Thrka, Arranged Match, House stash.

Later phone towns: Northstead, Thornmere, Goldwick, Kingsreach, Longhaven, Longvale, Fairstead, Stonefell, Wolfholm. Phone landmarks: Ruins near Oakreach north, Ruins near Oakstead east, Ruins near Wolfholm north / east / south, Chapel of Mirya · Sunstead, Chapel of Mirya · Oakfell, Chapel of Mirya · Oakhollow, Chapel of Mirya · Bramstead, Chapel of Oss · Longvale, Black Spire close-up. Warrior Heavy Blow / Shield Wall and Ranger Aimed Shot / Volley on phone.

Desktop glance: title, world map, Northhollow street and Market, Saltgate street and City Menu, estate, Spire.

The Saltfell sell moved gold from 400 to 407. The toast read **Sold Copper Ring for 7g**.

Screenshots: `/opt/cursor/artifacts/boss/grade2-*.png`.

---

## Locks that still hold

- Signature FAB stays the path. Town and camp enter collapsed.
- Named heir, no death picker.
- Class kits stay. Class-locked gear stays in the House stash. Heir slots stay empty. Inherited gear does not auto-wear.
- Potions stay **Buy · 25g**. Buy idle stays **Try on**. A selected Buy row stays `Buy · Ng`.
- Thornhaven Buy page 1 led with **Rare Steel Helm** because that stall had a Rare. A stall with no Rare+ may lead with Uncommon. I do not treat that as a missing Rare-first beat.
- Years Turn still ends on **What the last head left**. The finish primary stays `Lead as {heir}`.
- After Lead, the world wing becomes **House stash**.

Shop buy still auto-wears a fitting piece. After the Thornhaven buy the toast said **Shazog wears Rare Steel Helm** and gold fell from 800 to 686. That is shop wear, not inherited wear.

---

## Left outside the slice

These four leftovers are still on screen. I do not fail the grade only for them. I still count them where they hurt the played realm.

- The opened cave is still a text card with a small mouth banner.
- The world map is still bright grass and blue water beside gothic trays.
- Battle figures are still small on the isometric grid.
- World inventory still shows both **Close Menu** and **Close**.

---

## 1. Gameplay — 86

The family-line loop plays, and the handover no longer goes thin.

Founding is short: portraits, Continue the bloodline, 1000 years until the awakening, **Begin the line**. Travel reaches towns, ruins, chapels, the estate, caves, and the Spire. Market buy and sell work. Try-on stays on the Buy idle. Combat is still the sharpest beat. A Berserker tray showed Reckless Strike and Bloodlust, Attack and Defend on the wings, and a hit floated. Warrior and Ranger trays showed the full skill text.

Succession still names the heir. Years Turn skips the years, shows the leftover list, and **Lead as Thrka**. After Lead, the beat says **Thrka leads as Warrior. Thrka cannot wear Rare Fine Blade. It stays in the House stash.** The stash then shows **4 in the House stash** and **2 fit Thrka**. Iron Axe and Fine Blade stay locked **other class**. Thrka is not wearing them.

The town visit is still a short street and then a menu. Longvale can show four nearer figures and two stalls. Stonefell shows one figure, two stalls, and a long empty lane, and the City Menu still says the street hums. The loop is sharp enough for the 85 band. The visit does not feel finished enough to climb higher.

`/opt/cursor/artifacts/boss/grade2-founding.png`  
`/opt/cursor/artifacts/boss/grade2-market-buy.png`  
`/opt/cursor/artifacts/boss/grade2-after-buy.png`  
`/opt/cursor/artifacts/boss/grade2-after-sell.png`  
`/opt/cursor/artifacts/boss/grade2-battle.png`  
`/opt/cursor/artifacts/boss/grade2-years-turn-skip.png`  
`/opt/cursor/artifacts/boss/grade2-handover.png`  
`/opt/cursor/artifacts/boss/grade2-heir-stash.png`  
`/opt/cursor/artifacts/boss/grade2-play-street-4-Stonefell.png`

---

## 2. Direction — 84

The door still says this game. The title reads **A roguelike RPG about a family line. You will die. Your children will carry on.** Founding continues that line. Last Stand now puts **Skip** below the battle banner, clear of **R1** and **Esc to skip**. Camp is night, fire, and hands. The Chapel of Mirya is stone, glass, and altar light. Years Turn, the named heir, the Rare handover, and Lead still feel like Generations.

`docs/DESIGN.md` now names the heir by custom, says there is no death picker, sets new worlds at 64×64, and says class wings plus class skill cards carry the fight. The written page matches the live game.

Tone still breaks on the realm and on several streets. After founding, the world map is bright grass, blue water, and tidy roads, while the HUD and dock stay gothic. That bright map was left outside the slice. It still splits the played tone, so direction cannot enter the 85 band, which asks map, street, camp, church, and succession to share one family-line tone.

The street is darker than the 71 pass. It is still a box corridor under a pale sky. Longvale looks used. Stonefell, Thornmere, and the first Thornhaven glance show one or two figures and empty pavement. The City Menu on Stonefell still says **The street hums with trade and gossip.** Camp and church hold the darker fantasy. The map, and the thin streets, leave it.

`/opt/cursor/artifacts/boss/grade2-title.png`  
`/opt/cursor/artifacts/boss/grade2-opening-last-stand.png`  
`/opt/cursor/artifacts/boss/grade2-play-world.png`  
`/opt/cursor/artifacts/boss/grade2-play-menu-2-Longvale.png`  
`/opt/cursor/artifacts/boss/grade2-play-street-4-Stonefell.png`  
`/opt/cursor/artifacts/boss/grade2-camp.png`  
`/opt/cursor/artifacts/boss/grade2-church.png`

---

## 3. Visuals — 79

Phone is the judging view. Several crop misses from the 71 pass are gone.

Phone map labels stay inside the view and can be read in full. **Chapel of Sylwen · Northbury** and **Chapel of Sylwen · Rookhaven** no longer share one string. **Ruins near Highport east**, **Ruins near Fairstead 2**, and **Ruins near Fairstead north** stay distinct. Desktop labels stay readable. Phone Market titles wrap and keep the town: **Thornhaven Market**, **Kingsvale Market**, **Saltfell Market**. Desktop **Northhollow Market** fits. Heavy Blow, Shield Wall, Aimed Shot, and Volley show the full short description. Last Stand Skip no longer sits on the banner.

The scenes a player walks through are still plain.

Phone streets are darker, with stalls and hanging signs, and many remain sparse. Stonefell shows one nearer figure. Thornmere shows one figure. Thornhaven’s first glance showed one figure. Longvale is the fullest phone street I played, with four nearer figures, and the lane still recedes into empty tile. Desktop Northhollow showed stalls and no people. Desktop Saltgate showed four figures and still reads as a box street.

Tavern, potions, and estate now tell apart at a glance. The tavern is a brown room, an oval table, and cups. Potions is a green stall and bottles. The estate is a purple hall, a banner, and a bench. The pictures are crude: flat shapes, empty rooms, no shared finish with camp or church.

Ruin sprites on the phone map are small gray clusters. A close-up still reads as a tiny mark under the place card. Chapel close-ups still read as a hall and a tower; Mirya at Bramstead and Oss at Longvale do not look like two different churches at a glance. Battle figures stay small. The cave stays a text card. The map stays bright.

The Black Spire now reads as a landmark. On phone and desktop it is a tall purple tower with a shaft, crown, and crown light, taller than a town house. The card still sits on the lower shaft. The tower is readable before the name alone.

Key trays are finished. Several primary views are still plain. That is the 70–84 band, above the reused-room 64, and short of a shared finish.

`/opt/cursor/artifacts/boss/grade2-play-world.png`  
`/opt/cursor/artifacts/boss/grade2-play-desktop-world.png`  
`/opt/cursor/artifacts/boss/grade2-play-menu-2-Longvale.png`  
`/opt/cursor/artifacts/boss/grade2-street-0-Northstead.png`  
`/opt/cursor/artifacts/boss/grade2-desktop-street.png`  
`/opt/cursor/artifacts/boss/grade2-tavern.png`  
`/opt/cursor/artifacts/boss/grade2-market-potions.png`  
`/opt/cursor/artifacts/boss/grade2-estate.png`  
`/opt/cursor/artifacts/boss/grade2-market-buy.png`  
`/opt/cursor/artifacts/boss/grade2-battle-warrior.png`  
`/opt/cursor/artifacts/boss/grade2-play-ruins-pair.png`  
`/opt/cursor/artifacts/boss/grade2-play-chapel-close.png`  
`/opt/cursor/artifacts/boss/grade2-play-chapel-close-b.png`  
`/opt/cursor/artifacts/boss/grade2-play-spire.png`  
`/opt/cursor/artifacts/boss/grade2-cave.png`

---

## 4. Navigation — 84

The Signature dock is the path. Town and camp enter collapsed. The City Menu, Camp Menu, and church tray open from the seal or left wing. Leave City, Break Camp, and Leave Church stay on the right wing. Market Back returns. A selected Buy row puts **Buy · 114g** on the FAB. Cave keeps **Drink and rest** on the FAB and **Turn back** on the card. House Close and Leader work. Battle Attack and Defend stay on the wings.

Town inventory uses **Back** and **Close**. That is the nested path. World inventory still shows **Close Menu** and **Close**. Both return. The doubled close is real on the world path. That leftover was left outside the slice. Rubric navigation still places one doubled close in the 70–84 band.

Years Turn now keeps one year. Mid-skip frames read modal **813** with HUD **Spring 813**, then modal **815** with HUD **Spring 815**. After Skip, modal **823**, HUD **Spring 823**, the leftover list, and **Lead as Thrka** agree.

Arranged Match shows Osold in full and Thordis above the dock. After the match path, the world wing reads **House stash**. No played surface dead-ended.

`/opt/cursor/artifacts/boss/grade2-town-street.png`  
`/opt/cursor/artifacts/boss/grade2-inventory-town.png`  
`/opt/cursor/artifacts/boss/grade2-inventory-world.png`  
`/opt/cursor/artifacts/boss/grade2-years-turn.png`  
`/opt/cursor/artifacts/boss/grade2-years-turn-mid.png`  
`/opt/cursor/artifacts/boss/grade2-arranged-match.png`  
`/opt/cursor/artifacts/boss/grade2-world-after-lead.png`  
`/opt/cursor/artifacts/boss/grade2-cave.png`

---

## 5. Asset use — 76

The map uses tile biomes, trees, mountains, bridges, roads, town houses, chapel towers, ruin marks, shrines, the estate banner, and now a Spire that reads at map scale. Founding, House, and inventory use portraits. Market and inventory use item glyphs. Trays use the gothic frames. Those assets are on screen and readable.

Places still do not share one finish.

Tavern, potions, and estate are different pictures, and they are crude canvas rooms. Street buildings and residents stay simple figures and do not match camp, church, or the trays. Ruins now carry place names, and the marks are small. A phone view of Wolfholm shows **Ruins near Wolfholm north**, **east**, and **south** as tiny clusters under the labels. Chapels now carry the town on the map label. The close-up sprites still look like one hall-and-tower church. The cave room is still a text card with a small mouth banner. Battle figures stay small.

A fresh map without cave marks follows discovery. I do not score the empty first map as a missing cave sprite. The opened cave card is still the asset miss. It was left outside the slice, and it still hurts asset use.

Portraits, glyphs, trays, named places, distinct rooms, and the larger Spire keep this out of the 50–69 reused-picture band. Tiny ruins, look-alike chapels, crude rooms, simple streets, and the cave card keep it well short of 85.

`/opt/cursor/artifacts/boss/grade2-play-ruins-pair.png`  
`/opt/cursor/artifacts/boss/grade2-tavern.png`  
`/opt/cursor/artifacts/boss/grade2-market-potions.png`  
`/opt/cursor/artifacts/boss/grade2-estate.png`  
`/opt/cursor/artifacts/boss/grade2-play-chapel-close.png`  
`/opt/cursor/artifacts/boss/grade2-play-chapel-close-b.png`  
`/opt/cursor/artifacts/boss/grade2-cave.png`  
`/opt/cursor/artifacts/boss/grade2-play-spire.png`  
`/opt/cursor/artifacts/boss/grade2-desktop-spire.png`  
`/opt/cursor/artifacts/boss/grade2-founding.png`

---

## 6. World design — 82

A new House inherits a named realm. Live map size is 64. Phone and desktop show towns, roads, rivers, bridges, forest, mountains, coast, ruins, chapels, beacon shrines, the estate, and the Black Spire. Travel has reasons: a town Market, named ruins for Explore, named chapels, the estate for investment, the Spire for the longer doom.

The board is easier to read than the 71 pass. Ruins are no longer one repeated word. Chapels are no longer one repeated god string. The Spire is a landmark, not a speck. Church and camp still carry more place than the town street.

The map is still close to a board. One phone view around Wolfholm stacks many **Ruins near {town}** labels and small ruin marks. Desktop shows the same density: **Ruins near Rookholm east**, **Ruins near Rookholm 2**, **Ruins near Longmere north**, **Ruins near Highmere west**. The names distinguish the places. The sprites do not make those places feel large. Several town streets still look thin after the stalls were added. The estate is a map landmark and an investment sheet over a crude hall. The cave, once opened, is still a short room card.

The House inherits a named land with clearer destinations. Repetition, small ruin marks, and thin streets keep that land short of the succession fantasy around it.

`/opt/cursor/artifacts/boss/grade2-play-world.png`  
`/opt/cursor/artifacts/boss/grade2-play-desktop-world.png`  
`/opt/cursor/artifacts/boss/grade2-play-ruins-pair.png`  
`/opt/cursor/artifacts/boss/grade2-play-spire.png`  
`/opt/cursor/artifacts/boss/grade2-church.png`  
`/opt/cursor/artifacts/boss/grade2-camp.png`  
`/opt/cursor/artifacts/boss/grade2-play-street-4-Stonefell.png`

---

## Brief checks after live play

| Check | Played result |
|---|---|
| 3.1 Street inhabited, copy matches | Darker streets and stalls landed. Longvale and Northstead look used. Stonefell, Thornmere, and Thornhaven still look sparse. Stonefell still says the street hums. Desktop Northhollow showed stalls and no people. |
| 3.2 Phone map labels | Visible labels read in full. Chapels carry the town. Desktop glance stays readable. |
| 3.3 Three rooms | Tavern, potions, and estate tell apart. The pictures are crude. |
| 3.4 Ruins and chapels | Names distinguish them. Ruin sprites are small. Chapel close-ups still look alike. |
| 3.5 Black Spire | The tower reads at map scale on phone and desktop. |
| 3.6 Years Turn year | Modal and HUD matched on 813, 815, and 823. |
| 3.7 Rare handover | Thrka, Warrior, Rare Fine Blade, stays in the House stash. Lock holds. |
| 3.8 Market titles | Phone titles keep Thornhaven, Kingsvale, and Saltfell. Desktop Northhollow fits. |
| 3.9 Skill cards | Warrior and Ranger cards show the full short description. |
| 3.10 Arranged Match | Osold and Thordis sit above the dock. |
| 3.11 Last Stand Skip | Skip sits below the banner, clear of R1 and Esc. |
| 3.12 Design page | Named heir, 64 map, class-wing fight. |

---

## Pushback weighed

- Working founding, Market buy and sell, battle, House, Lead, and House stash shots are treated as a working loop, not as defects.
- A short last Market page is a short page.
- Rare-first page 1 held at Thornhaven because that stall had Rare Steel Helm.
- A fresh map without cave marks follows discovery. I graded the cave card.
- Inventory close is doubled on the world path. Town inventory used Back and Close.
- Class mismatch stays in stash. The handover now names the Rare mismatch. The lock stays.
- The four leftovers are not the sole reason this grade fails. Sparse streets, crude rooms, small ruins, and look-alike chapels would still hold the score under 95.

---

## Dislike notes for Chatty Matty

The loop works, and the brief checks mostly landed. I dislike how unfinished the played realm still looks.

- Several peace streets show stalls and one figure, then a long empty lane, and the menu still says the street hums.
- Tavern, potions, and the estate are three crude pictures.
- Ruins have names and still read as tiny marks on the map.
- Chapels have town names and still look like one hall and one tower.
- The map is still a bright board beside gothic trays.
- Battle figures are still small.
- The cave is still a text card.
- World inventory still offers two closes.

Working Buy, fight, Lead, handover, and House stash do not clear those dislikes. A 95 grade needs the street, rooms, ruins, chapels, and realm to look as finished as the trays.

---

## Improve notes for Chatty Matty

Watch the next pass for these played results. Do not treat a passed brief check as the finish.

- A peace street should look inhabited at phone scale, including towns that currently show one figure. The menu sentence should not call a thin lane a hum.
- Tavern, Market potions, and the estate should share the finish of camp and church, not only tell apart as crude rooms.
- Ruin sprites should read as ruins at phone map scale, large enough that a named place looks like a place.
- Two chapels in one view should read as different churches, not only as different labels.
- The world map tone should sit with the gothic trays, camp, and church.
- Battle figures should read at phone scale.
- The opened cave should be a room, not only a card.
- World inventory should return on one close.

The four leftovers can stay in a later slice. They still count if they keep hurting the played realm. The pass continues. Acceptance remains 95 or higher. This grade is 82 and fails.
