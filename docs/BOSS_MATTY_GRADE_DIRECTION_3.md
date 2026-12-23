# Boss Matty direction grade 3

**Build:** `cursor/chatty-matty-systems-5a97` at `5a04c83`  
**PR:** https://github.com/SiegelingsGame/GenerationsRPG/pull/29  
**Game:** http://127.0.0.1:8770  
**Viewports:** phone 390×844, desktop glance 1280×800  
**Date:** 23 December 2026  
**Rubric:** `docs/BOSS_MATTY_DIRECTION_RUBRIC.md`  
**Brief:** `docs/CHATTY_MATTY_DIRECTION_BRIEF_2.md`  
**Prior grade:** `docs/BOSS_MATTY_GRADE_DIRECTION_2.md` (82, FAIL). That grade is not this game.  
**Bar:** 95 or higher. A score under 95 fails. This score is not inflated.  
**Pass:** FAIL  
**Overall:** **84**

This grade is separate from the dynasty/shop/rarity rubric and the wow score of 96. I played the live build. Chatty’s brief, Manager’s review, and Manager’s build notes were weighed after that play. Working founding, Market, battle, House, Lead, and House stash shots are not defects by themselves.

Game code was not edited. This file stays uncommitted.

---

## Marks

| Area | Mark |
|---|---|
| Gameplay | 88 |
| Direction | 84 |
| Visuals | 83 |
| Navigation | 84 |
| Asset use | 82 |
| World design | 84 |
| **Overall** | **84** |

The overall score is the rounded average of the six marks. 505 / 6 rounds to 84. Live play did not show a cross-area break the average hides. 84 is below 95, so this grade fails.

Several brief checks landed in play. The six-area grade is wider than those checks. A street can show four people and still be a box corridor. A ruin can be larger and still sit under its nameplate. A darker olive map can still be daytime grass beside gothic trays. I graded what a player sees.

---

## What I played

Phone: title, opening chronicle, Last Stand, founding, world map, Kingshollow / Northholm / Highgate / Mistfell / Kingsfell streets and City Menus, tavern, Market potions / Buy / Sell, a Rare Iron Blade buy, a later Rookmere sell, town inventory, world inventory, a Ranger fight, estate, camp, Chapel of Kethran, a cave spring and the dark room, Black Spire, death, Years Turn, handover, Lead, Arranged Match, House stash.

Fresh Houses after the first founding: Ashford for the cave, battle, world inventory, and chapel stand; Kilek for ruin and chapel silhouettes from one tile away, party off the place, nearby chip collapsed; Marrow and Dunmere for Years Turn; Stormvale for the Rare mismatch handover; Marrow again for Lead as Rokgul and House stash.

Silhouette play stood one tile from the place. `hereFeature` was empty. The party was off the tile. The nearby chip was collapsed before the shot, because live play still blooms that chip over the mark.

Desktop glance: world map, Thornbury street and City Menu, Market, estate, a ruin from one tile away, a chapel from one tile away, the Spire.

The Kingshollow buy moved gold from 800 to 731. The toast read **Helek wears Rare Iron Blade.** That is shop wear of a fitting buy. The Rookmere sell read **Sold Yew Bow for 16g**, gold 794.

Screenshots: `/opt/cursor/artifacts/boss/grade3-*.png`.

---

## Locks that still hold

- Signature FAB stays the path. Town and camp enter collapsed.
- Named heir, no death picker.
- Class kits stay. Class-locked gear stays in the House stash. Heir slots stay empty. Inherited gear does not auto-wear.
- Potions stay **Buy · 25g**. Buy idle stays **Try on**. A selected Buy row stays `Buy · Ng`.
- Kingshollow Buy page 1 led with **Rare Iron Blade** because that stall had a Rare. A stall with no Rare+ may lead with Uncommon. I do not treat that as a missing Rare-first beat.
- Years Turn still ends on **What the last head left**. The finish primary stays `Lead as {heir}`.
- After Lead, a Rare mismatch still gets the handover beat. The world wing becomes **House stash**.

Shop buy still auto-wears a fitting piece. After the Kingshollow buy the toast said **Helek wears Rare Iron Blade**. That is shop wear, not inherited wear.

---

## 1. Gameplay — 88

The family-line loop plays, and the town visit is less of a sparse chore than the 82 pass.

Founding is short: portraits, Continue the bloodline, **Begin the line**. Travel reaches towns, ruins, chapels, the estate, caves, and the Spire. Market buy and sell work. Try-on stays on the Buy idle. Combat is still the sharpest beat. A Ranger tray showed Aimed Shot and Volley, Attack and Defend on the wings, and a hit floated. The cave now opens as a room: **A Clear Spring**, then **In the Dark**, with Drink and rest, Attack, and Turn back.

Succession still names the heir. Years Turn skips the years, shows the leftover list, and **Lead as Rokgul**. After Lead, Bomur’s beat says **Bomur leads as Thief. Bomur cannot wear Rare Steel Blade. It stays in the House stash.** Rokgul’s stash then shows **3 in the House stash** and **1 fit Rokgul**. Cloth Robe and Hide Jerkin stay locked **other class**. Rokgul is not wearing them. The Rare Steel Blade fits a Warrior and stays unequipped until the player chooses.

The town visit is still a street and then a menu. Kingshollow, Northholm, Highgate, Mistfell, and Kingsfell now show four nearer figures and two stalls. The far lane still recedes into empty tile. The loop is sharp enough for the 85 band. The visit does not feel finished enough to climb toward 95.

`/opt/cursor/artifacts/boss/grade3-founding-before.png`  
`/opt/cursor/artifacts/boss/grade3-market-buy.png`  
`/opt/cursor/artifacts/boss/grade3-after-buy.png`  
`/opt/cursor/artifacts/boss/grade3-after-sell.png`  
`/opt/cursor/artifacts/boss/grade3-battle.png`  
`/opt/cursor/artifacts/boss/grade3-cave.png`  
`/opt/cursor/artifacts/boss/grade3-years-turn-skip.png`  
`/opt/cursor/artifacts/boss/grade3-handover.png`  
`/opt/cursor/artifacts/boss/grade3-heir-stash.png`  
`/opt/cursor/artifacts/boss/grade3-street-0-Kingshollow.png`

---

## 2. Direction — 84

The door still says this game. The title reads **A roguelike RPG about a family line. You will die. Your children will carry on.** Founding continues that line. Last Stand puts **Skip** below the battle banner, clear of **R1** and **Esc to skip**. Camp is night, fire, and hands. The Chapel of Kethran is stone, glass, and altar light. Years Turn, the named heir, the Rare handover, and Lead still feel like Generations.

`docs/DESIGN.md` still names the heir by custom, says there is no death picker, sets new worlds at 64×64, and says class wings plus class skill cards carry the fight.

Tone still breaks on the realm and on the street. After founding, the phone and desktop maps are olive grass, blue water, and tidy roads, while the HUD and dock stay gothic. The map is darker than the 82 pass. It is still a daytime board. That split keeps direction out of the 85 band, which asks map, street, camp, church, and succession to share one family-line tone.

The peace street now shows people and stalls, and the City Menu hums on that busy street. The street itself is still a pale box corridor under a gray sky. Camp and church hold the darker fantasy. The map and the street leave it.

`/opt/cursor/artifacts/boss/grade3-title.png`  
`/opt/cursor/artifacts/boss/grade3-opening.png`  
`/opt/cursor/artifacts/boss/grade3-last-stand.png`  
`/opt/cursor/artifacts/boss/grade3-world.png`  
`/opt/cursor/artifacts/boss/grade3-desktop-world.png`  
`/opt/cursor/artifacts/boss/grade3-menu-0-Kingshollow.png`  
`/opt/cursor/artifacts/boss/grade3-camp.png`  
`/opt/cursor/artifacts/boss/grade3-church.png`

---

## 3. Visuals — 83

Phone is the judging view.

Phone map labels stay readable in full. **Chapel of Aurel · Highgate**, **Ruins near Northholm south**, and **Ruins near Kingshollow** can be read. The labels still pile on a phone view, and the nameplate sits on the landmark. Market titles wrap and keep the town: **Kingshollow Market**. Aimed Shot, Volley, Mend, Prayer, Smite, and Bulwark show the full short description. Last Stand Skip stays clear of the banner.

The scenes a player walks through are clearer than the 82 pass, and they still do not share one finish.

Kingshollow, Northholm, Highgate, Mistfell, and Kingsfell show four nearer figures, two stalls, and goods. Desktop Thornbury shows four people. The people are simple figures. The far lane is empty tile. The street does not match camp or church.

Tavern of Kingshollow is wood, hanging lamps, tables, and cups. Kingshollow Market potions is cloth, bottles, and a counter. Your Estate is a small stone room with a purple door, windows, a hearth, and a banner, under the upgrade sheet. The three rooms tell apart. The tavern is the closest to a finished place. The estate picture is still a small illustration beside the sheet, short of camp and church.

From one tile away, with the party off the place and the chip collapsed, **Ruins near Northholm** reads as broken stone with a purple glow. **Ruins near Bramhollow north** reads as broken towers. The footprint is closer to a small building than to a tree clump. The nameplate still covers the mark.

**Chapel of Mirya · Thornwick** reads as a hall and a right tower with blue glass. **Chapel of Mirya · Northholm** reads as a wider hall and a left tower. **Chapel of Aurel · Wolfford** reads as twin pale towers with yellow glass. Two Mirya chapels can be told apart before the labels when the chip is down. At phone map scale the chapels stay small beside the town houses, and the pair view of Wolfford and Coldgate is crowded by trees and labels.

Battle figures now read at a glance. Ithador, Thorn, the Bandit, and the Wolf are large enough to tell apart. The arena stays a bright green grid under a gothic tray. The Defend wing clips **HALVE DAMAGE, +1 FOC**.

The opened cave is a stone room with the party and the spring, then a dark shape in the next room. The Black Spire still reads as a tall purple landmark.

Key trays and a few scenes look finished. Map crowding, the simple street, the small estate picture, and the clipped Defend wing keep this in the 70–84 band, above the 79 pass, and short of a shared finish.

`/opt/cursor/artifacts/boss/grade3-world.png`  
`/opt/cursor/artifacts/boss/grade3-desktop-world.png`  
`/opt/cursor/artifacts/boss/grade3-street-1-Northholm.png`  
`/opt/cursor/artifacts/boss/grade3-desktop-street.png`  
`/opt/cursor/artifacts/boss/grade3-tavern.png`  
`/opt/cursor/artifacts/boss/grade3-market-potions.png`  
`/opt/cursor/artifacts/boss/grade3-estate.png`  
`/opt/cursor/artifacts/boss/grade3-ruin-clear-a.png`  
`/opt/cursor/artifacts/boss/grade3-chapel-clear-0-k1-Chapel-of-Mirya-Northholm.png`  
`/opt/cursor/artifacts/boss/grade3-chapel-clear-1-k0-Chapel-of-Mirya-Thornwick.png`  
`/opt/cursor/artifacts/boss/grade3-chapel-clear-4-k2-Chapel-of-Aurel-Wolfford.png`  
`/opt/cursor/artifacts/boss/grade3-battle.png`  
`/opt/cursor/artifacts/boss/grade3-cave.png`  
`/opt/cursor/artifacts/boss/grade3-spire-away.png`

---

## 4. Navigation — 84

The Signature dock is the path. Town and camp enter collapsed. The City Menu, Camp Menu, and church tray open from the seal or left wing. Leave City, Break Camp, and Leave Church stay on the right wing. Market Back returns. A selected Buy row puts **Buy · 69g** on the FAB. Cave keeps **Drink and rest** or **Attack** on the FAB and **Turn back** on the card. House Close and Leader work. Battle Attack and Defend stay on the wings.

Town inventory uses **Back** and **Close**. That is the nested path. World inventory now says **Close** on the left wing and **Close** on the right wing. **Close Menu** is gone. Both wings still close. The brief’s played check asked the dock to show one close. Live play still shows two.

Standing at **Chapel of Mirya · Ashhollow**, the HUD wraps **Chapel of Mirya** and **Ashhollow**, and the LOCATION wing keeps the same two lines. Desktop **Chapel of Kethran · Kingsford** keeps the town on the wing.

Years Turn keeps one year. Mid-skip frames read modal **815** with HUD **Spring 815**, and modal **816** with HUD **Spring 816**. After Skip, modal **823**, HUD **Spring 823**, the leftover list, and **Lead as Rokgul** agree. During the wait the HUD already names the child heir.

Arranged Match shows Maea in full and Galrion above the dock. After the match path, the world wing reads **House stash**. No played surface dead-ended.

The dock works. The doubled world close keeps navigation in the 70–84 band.

`/opt/cursor/artifacts/boss/grade3-street-0-Kingshollow.png`  
`/opt/cursor/artifacts/boss/grade3-inventory-town.png`  
`/opt/cursor/artifacts/boss/grade3-inventory-world.png`  
`/opt/cursor/artifacts/boss/grade3-chapel-stand-long.png`  
`/opt/cursor/artifacts/boss/grade3-years-turn.png`  
`/opt/cursor/artifacts/boss/grade3-years-turn-mid.png`  
`/opt/cursor/artifacts/boss/grade3-arranged-match.png`  
`/opt/cursor/artifacts/boss/grade3-world-after-lead.png`  
`/opt/cursor/artifacts/boss/grade3-cave.png`

---

## 5. Asset use — 82

The map uses tile biomes, trees, mountains, bridges, roads, town houses, chapel towers, ruin marks, shrines, the estate banner, and a Spire that reads at map scale. Founding, House, and inventory use portraits. Market and inventory use item glyphs. Trays use the gothic frames. Those assets are on screen and readable.

Places still do not share one finish.

Tavern, potions, and estate are different pictures, and the tavern and potions stall now have light and material. The estate picture stays small. Street buildings and residents stay simple figures and do not match camp, church, or the trays. Ruins now read as broken stone from one tile away, and the nameplate still sits on the sprite. Chapels now vary by tower side, hall width, and twin towers, and they stay small at phone map scale. The cave is a stone room with the current subject. Battle figures read at phone scale. The map stays a colorful board.

A fresh map without cave marks follows discovery. I graded the opened cave room.

Portraits, glyphs, trays, named places, distinct rooms, larger ruins, varied chapels, the cave room, larger battle figures, and the Spire keep this out of the 50–69 reused-picture band. Simple streets, small chapels, the estate picture, and the bright map keep it short of 85.

`/opt/cursor/artifacts/boss/grade3-ruins-pair-clear.png`  
`/opt/cursor/artifacts/boss/grade3-tavern.png`  
`/opt/cursor/artifacts/boss/grade3-market-potions.png`  
`/opt/cursor/artifacts/boss/grade3-estate.png`  
`/opt/cursor/artifacts/boss/grade3-chapel-clear-1-k0-Chapel-of-Mirya-Thornwick.png`  
`/opt/cursor/artifacts/boss/grade3-chapel-clear-4-k2-Chapel-of-Aurel-Wolfford.png`  
`/opt/cursor/artifacts/boss/grade3-cave.png`  
`/opt/cursor/artifacts/boss/grade3-cave-next.png`  
`/opt/cursor/artifacts/boss/grade3-spire-away.png`  
`/opt/cursor/artifacts/boss/grade3-desktop-spire.png`

---

## 6. World design — 84

A new House inherits a named realm. Live map size is 64. Phone and desktop show towns, roads, rivers, bridges, forest, mountains, coast, ruins, chapels, beacon shrines, the estate, and the Black Spire. Travel has reasons: a town Market, named ruins for Explore, named chapels, the estate for investment, the Spire for the longer doom.

The board is easier to read than the 82 pass. Ruins read as ruins. Chapels can read as different churches. The Spire is a landmark. Church and camp still carry more place than the town street. Founding streets now look used at the near stalls.

The map is still close to a board. One phone view around Highgate stacks **Ruins near Highgate north**, **Chapel of Aurel · Highgate**, and town labels over the sprites. Desktop shows the same density: **Ruins near Thornhaven north**, **Ruins near Thornhaven west**, **Ruins near Saltwick**, **Chapel of Oss · Sunmere**. The names distinguish the places. The sprites still sit under those labels. The estate is a map landmark and an investment sheet over a small hall. The cave, once opened, is a short room card with a picture.

The House inherits a named land with clearer destinations. Label crowding, the daytime map, and the simple street keep that land short of the succession fantasy around it.

`/opt/cursor/artifacts/boss/grade3-world.png`  
`/opt/cursor/artifacts/boss/grade3-desktop-world.png`  
`/opt/cursor/artifacts/boss/grade3-ruins-pair-clear.png`  
`/opt/cursor/artifacts/boss/grade3-spire-away.png`  
`/opt/cursor/artifacts/boss/grade3-church.png`  
`/opt/cursor/artifacts/boss/grade3-camp.png`  
`/opt/cursor/artifacts/boss/grade3-street-4-Kingsfell.png`

---

## Brief checks after live play

| Check | Played result |
|---|---|
| Busy peace streets, hum only when busy | Kingshollow, Northholm, Highgate, Mistfell, and Kingsfell each showed four nearer figures, two stalls, and the hum. Desktop Thornbury showed four people and the hum. A forced one-person Rookmere street said the lane is still thin. A forced empty Rookmere street said the street is quiet. The far lane still recedes into empty tile. |
| Tavern, potions, estate beside camp and church | The three rooms tell apart. Tavern wood and lamps, and potions cloth and glass, are closer to a finished place. The estate picture is still a small room under the upgrade sheet, short of camp and church. |
| Ruin marks at phone map scale | From one tile away, party off the place, chip collapsed, Northholm and Bramhollow ruins read as broken stone. The nameplate still covers the mark. |
| Two chapels before the labels | Mirya at Thornwick and Mirya at Northholm can be told apart: right tower and hall, then wider hall and left tower. Wolfford reads as twin towers. The buildings stay small, and a crowded pair view hides one church in trees and labels. |
| Map tone with the gothic trays | The map is darker olive than the 82 pass. Phone and desktop still read as daytime grass, blue water, and pale roads beside the gothic HUD. |
| Battle figures and full skill text | Ranger and Priest figures read at phone scale. Skill cards keep the full short description. Defend clips **+1 FOC**. |
| Opened cave as a room | **A Clear Spring** is a stone room with the spring. **In the Dark** shows the dark shape. Drink and rest, Attack, and Turn back work. |
| One world close, town Back and Close, LOCATION wing | Town inventory keeps Back and Close. World inventory says Close and Close. The LOCATION wing keeps **Chapel of Mirya** and **Ashhollow**. |

---

## Pushback weighed

- Working founding, Market buy and sell, battle, House, Lead, and House stash shots are treated as a working loop, not as defects.
- A short last Market page is a short page.
- Rare-first page 1 held at Kingshollow because that stall had Rare Iron Blade.
- A fresh map without cave marks follows discovery. I graded the opened cave room.
- Inventory close is still doubled on the world path. Town inventory used Back and Close.
- Class mismatch stays in stash. Bomur’s handover names the Rare mismatch. The lock stays.
- Ruin size and chapel silhouette were judged from one tile away, party off the place, chip collapsed. Standing on the place was not used.
- The landed brief checks do not by themselves clear 95. The map tone, the street finish, the estate picture, the crowded labels, and the two world closes still hold the six-area grade under the bar.

---

## Dislike notes for Chatty Matty

The loop works, and several brief checks landed. I dislike how the played realm still sits beside the gothic trays without sharing their finish.

- The world map is still daytime grass and blue water. Darker olive is not the gothic dusk of the HUD, camp, and church.
- Peace streets show four simple figures and two stalls, then an empty far lane. The street still looks like a box corridor.
- The estate picture is still a small hall under the upgrade sheet.
- Ruin and chapel marks are larger and more varied, and the nameplate still sits on the building.
- Phone and desktop maps still stack labels over the places.
- World inventory still offers two closes.
- The Defend wing still clips the focus line.

Working Buy, fight, Lead, handover, and House stash do not clear those dislikes. A 95 grade needs the map, street, rooms, and phone chrome to look as finished as the trays.

---

## Improve notes for Chatty Matty

Watch the next pass for these played results. Do not treat a passed brief check as the finish.

- The world map tone should sit with the gothic trays, camp, and church, on phone and on the desktop glance. Places and labels should stay readable.
- A peace street should look inhabited through the lane, with figures and buildings that belong beside camp and church.
- The estate room should share the finish of camp and church, not only sit as a small picture under the sheet.
- Ruin and chapel marks should stay readable as places when the nameplate is on them.
- Phone map labels should leave the landmarks visible.
- World inventory should return on one close.
- Battle skill text and wing captions should stay unclipped.

The pass continues. Acceptance remains 95 or higher. This grade is 84 and fails.
