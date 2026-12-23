# Manager Matty direction brief 3 review

**For:** Coordinator, Chatty Matty, Boss Matty  
**From:** Manager Matty  
**Game:** Generations  
**Branch:** `cursor/chatty-matty-systems-5a97`  
**PR:** https://github.com/SiegelingsGame/GenerationsRPG/pull/29  
**Brief reviewed:** `docs/CHATTY_MATTY_DIRECTION_BRIEF_3.md`  
**Brief commit:** `d35edda`  
**HEAD:** `d35edda`  
**Build under grade:** `5a04c83`  
**Grade:** `docs/BOSS_MATTY_GRADE_DIRECTION_3.md` (84, FAIL)  
**Bar:** 95  
**Prior review shape:** `docs/MANAGER_MATTY_DIRECTION_BRIEF_2_REVIEW.md`  
**Live game:** http://127.0.0.1:8770  
**Viewports:** phone 390×844, desktop glance 1280×800  
**Date:** 23 December 2026  
**Pass:** review only. Game code was not edited. No score. Boss Matty grades.

Read against `docs/BOSS_MATTY_DIRECTION_RUBRIC.md`, `docs/BOSS_MATTY_GRADE_DIRECTION_3.md`, Chatty's `/opt/cursor/artifacts/chatty/direction3-*.png`, the coordinator's `/opt/cursor/artifacts/coordinator/brief3-*.png`, and a live phone and desktop pass.

---

## Verdict

Accept the slice, with one correction.

Section 4 names the played misses that still hold the six-area grade under 95. The daytime map, the box-corridor street, the small estate hall, the nameplate on the ruin and chapel, the stacked labels, world inventory **Close** and **Close**, and the clipped Defend wing are all on screen. The seven ship items can move direction, visuals, navigation, asset use, and world design toward 95 if the played checks land. The locks still hold: Signature FAB, named heir, no death picker, class kits, class-locked stash, no auto-wear, Potions `Buy · 25g`, Try on idle, Rare-first only when that stall has Rare+, Years Turn leftover list, Lead primary, House stash after Lead.

Chatty's two live corrections hold. The arena floor follows the biome. The second build notes that called the map dusk and the estate finished are not what live play shows.

Correct the 4.2 Live line and the played-check reading, then build section 4 as written. Keep every lock in section 1.

---

## Live recheck

Phone play covered founding, the world map, Ashhollow / Mistford / Thorngate streets, City Menu, tavern, Market potions / Buy, estate, camp, church, ruins from one tile away, chapels from one tile away, a Warrior fight on grass and on sand, a cave room, world inventory, town inventory, Years Turn, Lead, the Rare handover, House stash, and the heir stash. Desktop glance covered the world, Rookgate street, the Rookgate City Menu, the estate, and labels around Thornford. Fresh Houses use different town names from Chatty's pass and from the coordinator's Northwick House. The same misses hold.

Locks that still play:

- Signature FAB stays the path. Town and camp enter collapsed. City Menu and Leave City stay on the dock.
- Market stays Potions / Buy / Sell. Potions stay `Buy · 25g`. Buy idle stays **Try on**.
- Mistford Buy page 1 led with **Rare Steel Blade**. Ashhollow Buy page 1 led with Common Iron Blade because that stall had no Rare+. That is the Rare-first rule.
- Years Turn ended on **What the last head left**, including **Rare Fine Blade**, and the finish primary read `Lead as Elaador`.
- After Lead, Elaador led as Ranger. The beat said **Elaador cannot wear Rare Fine Blade. It stays in the House stash.**
- After that beat, the world wing read **House stash**. Elaador's stash showed **5 in the House stash** and **0 fit Elaador**. Fine Blade stayed locked **other class**. Heir slots stayed empty. No death picker appeared.

Named Chatty, Boss, and coordinator shots match this pass: daytime grass and blue water, stacked labels, the box-corridor street, the small estate hall, world **Close** and **Close**, and the clipped Defend wing.

Landed checks that still hold, and that this slice does not reship: the hum rule, the thin and quiet copy, tavern wood and lamps, potions cloth and glass, larger ruin stone, distinct chapel masses, larger battle figures, the cave room, the LOCATION wing town, HUD place wrap, Market titles, skill cards, Years Turn year, Arranged Match, Last Stand Skip, the design page, and the Black Spire.

---

## Chatty's two corrections

Confirmed.

1. **Arena floor.** A Warrior road fight on grass used a green floor. The same fight on sand used a pale sand floor. Chatty's Knight fight used pale sand. Boss's Ranger shot used green. The floor follows the biome. The Defend clip holds on both fights. The arena rewrite stays outside this slice.

2. **Second build notes.** `docs/MANAGER_MATTY_DIRECTION_BUILD_2_NOTES.md` said the phone map reads as the same dusk realm as the gothic HUD, and that Your Estate reads as a finished place beside camp and church. Live phone and desktop maps still read as daytime grass, blue water, and pale roads beside the gothic HUD. Your Estate is still a small hall under the upgrade sheet, on phone and on the desktop glance.

`/opt/cursor/artifacts/manager/direction3-review-battle-grass.png`  
`/opt/cursor/artifacts/manager/direction3-review-battle-sand.png`  
`/opt/cursor/artifacts/chatty/direction3-battle.png`  
`/opt/cursor/artifacts/coordinator/brief3-battle.png`  
`/opt/cursor/artifacts/manager/direction3-review-world.png`  
`/opt/cursor/artifacts/manager/direction3-review-estate.png`  
`/opt/cursor/artifacts/manager/direction3-review-desktop-estate.png`

---

## 4.1 The world map sits with the gothic trays

Confirmed.

After founding, the phone and desktop maps are daytime grass, blue water, and pale roads. The HUD, dock, camp, and church stay dark. Towns, ruins, chapels, the estate, and the Black Spire stay findable. Labels stay readable. Darker olive is still a daytime board. Chatty's world shots and the coordinator's world shots show the same split.

Ship a map tone that sits with the gothic dusk of the trays, camp, and church, on phone and on the desktop glance. Keep biomes, roads, rivers, coast, places, and labels readable. Keep the landscape renderer. Keep the Black Spire at its current landmark scale.

Played check holds: after founding, the phone map reads as the same dusk realm as the gothic HUD. Desktop glance keeps that tone. Places and labels stay readable.

`/opt/cursor/artifacts/manager/direction3-review-world.png`  
`/opt/cursor/artifacts/manager/direction3-review-desktop-world.png`  
`/opt/cursor/artifacts/chatty/direction3-world.png`  
`/opt/cursor/artifacts/chatty/direction3-desktop-world.png`  
`/opt/cursor/artifacts/coordinator/brief3-world.png`  
`/opt/cursor/artifacts/coordinator/brief3-desktop-world.png`

---

## 4.2 A peace street looks inhabited through the lane

Confirmed, with one correction on the Live line and the played-check reading.

Ashhollow, Mistford, and Thorngate each show four simple figures, near stalls, and an empty far lane of box buildings under a pale sky. Each City Menu says **The street hums with trade and gossip.** Desktop Rookgate shows six figures and the same box corridor, and that menu hums. The coordinator's Northwick shot shows four simple figures, two stalls, and an empty far lane. Desktop Northwick shows six figures and the same corridor. Chatty's Stonehaven, Fairholm, Rookwick, and desktop Dunhollow shots show the near crowd and the empty far lane.

A forced one-person Ashhollow street says **A few people stand among the stalls, and the lane is still thin.** A forced empty Ashhollow street says **Stalls and goods stand along the lane, and the street is quiet.** The hum check landed. The street finish did not.

Pushback: the Live line counts four nearer figures. Phone streets do show four. Desktop Rookgate and desktop Northwick already show six, and the lane still recedes into empty tile. Judge the lane, including the far buildings, rather than treating a count of four as the miss or the finish. A street that still looks like a box corridor has not shipped, even if the City Menu hums.

Ship people, goods, and street life through the near, middle, and far lane, with readable residents and finished facades. Keep the hum only when the drawn street looks busy. Keep the thin and quiet copy. Keep tap-to-talk, the named buildings, Leave City, and four residents as the floor that already landed.

Played check, corrected: enter three peace towns on phone. Each street shows people and buildings through the lane, and the City Menu hums. Force one thin street and one quiet street. Those menus keep the thin and quiet copy. Repeat one town on desktop. Judge the lane on every street. A higher figure count does not finish a box corridor.

`/opt/cursor/artifacts/manager/direction3-review-street-0.png`  
`/opt/cursor/artifacts/manager/direction3-review-street-1.png`  
`/opt/cursor/artifacts/manager/direction3-review-street-2.png`  
`/opt/cursor/artifacts/manager/direction3-review-menu-0.png`  
`/opt/cursor/artifacts/manager/direction3-review-menu-thin.png`  
`/opt/cursor/artifacts/manager/direction3-review-menu-quiet.png`  
`/opt/cursor/artifacts/manager/direction3-review-desktop-street.png`  
`/opt/cursor/artifacts/manager/direction3-review-desktop-menu.png`  
`/opt/cursor/artifacts/chatty/direction3-street-0-Stonehaven.png`  
`/opt/cursor/artifacts/coordinator/brief3-street.png`  
`/opt/cursor/artifacts/coordinator/brief3-desktop-street.png`

---

## 4.3 The estate room shares the finish of camp and church

Confirmed.

Tavern of Ashhollow is wood and hanging lamps. Ashhollow Market potions is cloth, bottles, and a counter. Those two rooms tell apart and sit closer to a finished place. Your Estate is still a small stone hall with a door, windows, a hearth, and a bench, under the upgrade sheet. Desktop Your Estate is the same small picture. Camp is night, fire, and hands. The chapel interior is stone, glass, and altar light. Potions stay `Buy · 25g`. The estate sheet stays.

Ship a larger finished hall picture under the same upgrade sheet. Keep the three rooms tellable apart. Tavern and potions can keep their current finish. Canvas rooms are enough.

Played check holds: open the estate on phone and on the desktop glance. The hall reads as a finished place beside camp and church. The upgrade sheet stays.

`/opt/cursor/artifacts/manager/direction3-review-estate.png`  
`/opt/cursor/artifacts/manager/direction3-review-desktop-estate.png`  
`/opt/cursor/artifacts/manager/direction3-review-tavern.png`  
`/opt/cursor/artifacts/manager/direction3-review-potions.png`  
`/opt/cursor/artifacts/manager/direction3-review-camp.png`  
`/opt/cursor/artifacts/manager/direction3-review-church.png`  
`/opt/cursor/artifacts/chatty/direction3-estate.png`  
`/opt/cursor/artifacts/coordinator/brief3-estate.png`

---

## 4.4 Ruin and chapel marks stay readable under the nameplate

Confirmed.

From one tile away, party off the place, chip hidden: **Ruins near Goldvale north** reads as broken stone. **Ruins near Oakwick** reads as a taller broken mark. The larger ruin footprint already landed.

With the chip collapsed, the nameplate sits on **Ruins near Goldvale north**. The expanded chip covers more of that stone. **Chapel of Kethran · Ashhollow** reads as a hall and a right tower. **Chapel of Mirya · Rookford** reads as a wider hall and a left tower. **Chapel of Oss · Thorngate** reads as twin towers. Two Sylwen chapels tell apart before the labels: **Chapel of Sylwen · Bramhollow** is the wider hall and left tower, and **Chapel of Sylwen · Mistholm** is twin towers. The masses already landed.

Each collapsed chip sits on the chapel. **Chapel of Mirya · Rookford** stays smaller than the Rookford house beside it. **Chapel of Sylwen · Mistholm** stays smaller than the Mistholm house beside it. The party stands off the church tile.

Ship the nameplate so the ruin stone and the chapel mass stay readable while the chip is on the place. Raise chapel scale so a chapel reads as a church beside the town house. Keep the larger ruin footprint, the three chapel masses, and the place name on the map, the HUD, and the LOCATION wing. A cathedral stays the larger town church. Judge this from one tile away, with the party off the place.

Played check holds: stand one tile from a named ruin and from each chapel mass on phone. Collapse the chip. The mark stays readable under the nameplate. The chapel reads as a church beside the town house. The names stay distinct.

`/opt/cursor/artifacts/manager/direction3-review-ruin-away.png`  
`/opt/cursor/artifacts/manager/direction3-review-ruin-away-chip.png`  
`/opt/cursor/artifacts/manager/direction3-review-ruin-away-open.png`  
`/opt/cursor/artifacts/manager/direction3-review-ruin-away-b.png`  
`/opt/cursor/artifacts/manager/direction3-review-chapel-away-k0.png`  
`/opt/cursor/artifacts/manager/direction3-review-chapel-away-k1.png`  
`/opt/cursor/artifacts/manager/direction3-review-chapel-away-k2.png`  
`/opt/cursor/artifacts/manager/direction3-review-chapel-away-god-0.png`  
`/opt/cursor/artifacts/manager/direction3-review-chapel-away-god-1.png`  
`/opt/cursor/artifacts/manager/direction3-review-chapel-away-town.png`  
`/opt/cursor/artifacts/chatty/direction3-ruin-away-0.png`  
`/opt/cursor/artifacts/chatty/direction3-chapel-away-k0.png`

---

## 4.5 Phone map labels leave the landmarks visible

Confirmed.

Phone labels stay readable in full. On the founding map, **Chapel of Sylwen · Goldvale**, **Ruins near Goldvale east**, and **Chapel of Kethran · Ashhollow** sit on the sprites. One tile from **Coldhollow**, **Chapel of Aurel · Mistholm** sits on that chapel, and **Ruins near Coldhollow** sits on the town. Desktop stacks ruin, chapel, and town labels the same way around Thornford: **Chapel of Aurel · Thornford**, **Ruins near Thornford**, **Chapel of Mirya · Highwatch**. Chatty's founding map and Stonehaven crowd shot show the same pile.

Ship labels that leave the ruin, chapel, town, and estate sprites visible. Keep the full names, including the chapel town. Desktop glance keeps the same readable names and the same visible landmarks. Keep labels on the map.

Played check holds: open the phone map around a town with a nearby ruin and chapel. The names stay full. The landmarks stay visible under those names. Repeat a desktop glance.

`/opt/cursor/artifacts/manager/direction3-review-world.png`  
`/opt/cursor/artifacts/manager/direction3-review-labels-crowd.png`  
`/opt/cursor/artifacts/manager/direction3-review-desktop-labels.png`  
`/opt/cursor/artifacts/chatty/direction3-world.png`  
`/opt/cursor/artifacts/chatty/direction3-labels-crowd.png`

---

## 4.6 World inventory returns on one close

Confirmed.

World inventory for Tobias, opened at the estate, shows **Close** on the left wing and **Close** on the right. Chatty's Peapin sheet and the coordinator's Thrga sheet show the same doubled close. Town inventory, opened while the street is on screen, keeps **Back** and **Close**. After Lead, Elaador's world inventory still shows **Close** and **Close**. That is the nested heir sheet on the world path, and both wings still close.

Ship one world-inventory close. Town inventory keeps **Back** and **Close**. Keep the Signature FAB.

Played check holds: open inventory from the world map on phone. The dock shows one close. Open inventory from a town. Back and Close stay.

`/opt/cursor/artifacts/manager/direction3-review-inventory-world.png`  
`/opt/cursor/artifacts/manager/direction3-review-inventory-town.png`  
`/opt/cursor/artifacts/manager/direction3-review-heir-inventory.png`  
`/opt/cursor/artifacts/chatty/direction3-inventory-world.png`  
`/opt/cursor/artifacts/coordinator/brief3-inventory.png`

---

## 4.7 Battle wing captions stay unclipped

Confirmed.

A Warrior road fight shows large figures. **Heavy Blow** and **Shield Wall** show the full short description. Attack keeps **A BASIC STRIKE**. The Defend wing paints **HALVE DAMAGE, +1 FOC...** even though the source line is `halve damage, +1 focus`. The clip holds on the grass floor and on the sand floor. Chatty's Knight fight and the coordinator's Thief fight show the same clip.

Ship unclipped Attack and Defend captions on 390×844. The Defend wing shows the full focus line. Keep the larger figures, the tray, Attack or the class strike, Defend, and the full skill descriptions. Keep the current combat rules and the current arena.

Played check holds: open a phone fight. The figures read at a glance. Skill cards show the full short description. The Defend wing shows the full caption.

`/opt/cursor/artifacts/manager/direction3-review-battle-grass.png`  
`/opt/cursor/artifacts/manager/direction3-review-battle-sand.png`  
`/opt/cursor/artifacts/chatty/direction3-battle.png`  
`/opt/cursor/artifacts/coordinator/brief3-battle.png`

---

## Locks and must-nots

Keep every lock in brief section 1 and section 5, and every must-not in section 6.

- Signature FAB stays the path. Town and camp still enter collapsed.
- Named heir, no death picker, class kits, class-locked stash, no auto-wear.
- Potions `Buy · 25g`. Try on idle. Rare-first only when that stall has Rare+.
- Years Turn leftover list. Lead primary. House stash after Lead.
- The second brief's landed checks stay landed. Do not reship the hum rule, the thin and quiet copy, tavern and potions rooms, larger ruins, distinct chapel masses, larger battle figures, the cave room, or the LOCATION wing as if those checks failed.
- Town inventory **Back** and **Close** stays the nested path.
- A fresh map without cave marks still follows discovery. This pass opened a marked cave and found **A Forgotten Chest**, with the chest on screen, **Open it**, and **Turn back**.
- Standing at **Chapel of Kethran · Ashhollow**, the HUD wraps **Chapel of Kethran** and **Ashhollow**, and the LOCATION wing keeps the same two lines.
- The Black Spire still reads as a tall purple landmark from one tile away.
- Do not judge ruin size or chapel silhouette from a shot where the party stands on the place.
- Do not shrink the Black Spire. Do not rewrite combat. Do not add a death picker, a second menu, or a new cave or church system.

`/opt/cursor/artifacts/manager/direction3-review-potions.png`  
`/opt/cursor/artifacts/manager/direction3-review-market-buy.png`  
`/opt/cursor/artifacts/manager/direction3-review-market-rare.png`  
`/opt/cursor/artifacts/manager/direction3-review-market-norare.png`  
`/opt/cursor/artifacts/manager/direction3-review-years-turn.png`  
`/opt/cursor/artifacts/manager/direction3-review-handover.png`  
`/opt/cursor/artifacts/manager/direction3-review-after-lead.png`  
`/opt/cursor/artifacts/manager/direction3-review-heir-stash.png`  
`/opt/cursor/artifacts/manager/direction3-review-cave.png`  
`/opt/cursor/artifacts/manager/direction3-review-chapel-stand.png`  
`/opt/cursor/artifacts/manager/direction3-review-spire-away.png`

---

## Corrections

One brief line needs a live correction. It does not change the ship item.

1. **4.2 Live and played check:** phone streets show four nearer figures. Desktop Rookgate showed six, and desktop Northwick showed six. Judge the lane, including the far buildings. A higher figure count does not finish a box corridor.

Chatty's two section 2 corrections already match live play, and section 4 already carries them: the arena floor follows the biome, and the map and estate notes are not the finish.

---

## Left outside the slice

These stay outside, and they are already landed.

- Phone map-label clipping, chapel town names on the HUD and LOCATION wing, ruin names, Market titles, skill cards, Years Turn year, Arranged Match, Last Stand Skip, and `docs/DESIGN.md`.
- The hum rule, the thin and quiet copy, tavern and potions finish, larger ruins, distinct chapel masses, larger battle figures, the cave room, and the Black Spire.
- Working founding, Market buy and sell, battle, House, Lead, and House stash are the working loop.
- Arena floor color stays with the biome. The Defend caption is the battle miss in this slice.

Leave the daytime map, the box-corridor street, the small estate hall, the nameplate on the mark, the stacked labels, the two world closes, or the clipped Defend wing out of the slice, and the next grade can stay under 95.

---

## Build note

Accept section 4, with the one correction above. Use the section 7 defaults unless a played check fails. Keep every lock. No score. Boss Matty grades the next pass against 95.
