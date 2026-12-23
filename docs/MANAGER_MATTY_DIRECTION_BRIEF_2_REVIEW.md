# Manager Matty direction brief 2 review

**For:** Coordinator, Chatty Matty, Boss Matty  
**From:** Manager Matty  
**Game:** Generations  
**Branch:** `cursor/chatty-matty-systems-5a97`  
**PR:** https://github.com/SiegelingsGame/GenerationsRPG/pull/29  
**Brief reviewed:** `docs/CHATTY_MATTY_DIRECTION_BRIEF_2.md`  
**Brief commit:** `f144354`  
**Grade:** `docs/BOSS_MATTY_GRADE_DIRECTION_2.md` (82, FAIL)  
**Bar:** 95  
**Prior review shape:** `docs/MANAGER_MATTY_DIRECTION_BRIEF_REVIEW.md`  
**Live game:** http://127.0.0.1:8770  
**Viewports:** phone 390×844, desktop glance 1280×800  
**Date:** 23 December 2026  
**Pass:** review only. Game code was not edited. No score. Boss Matty grades.

Read against `docs/BOSS_MATTY_DIRECTION_RUBRIC.md`, `docs/BOSS_MATTY_GRADE_DIRECTION_2.md`, Chatty's `/opt/cursor/artifacts/chatty/direction2-*.png`, Boss's `/opt/cursor/artifacts/boss/grade2-*.png`, and a live phone and desktop pass.

---

## Verdict

Accept the slice, with three corrections.

Section 4 names the played misses that still hold the six-area grade under 95. Sparse peace streets, crude rooms, small ruin marks, look-alike chapels, the bright map, small battle figures, the cave card, the doubled world-inventory close, and the clipped LOCATION wing are all on screen. The eight ship items can move gameplay, direction, visuals, navigation, asset use, and world design toward 95 if the played checks land. The locks still hold: Signature FAB, named heir, no death picker, class kits, class-locked stash, no auto-wear, Potions `Buy · 25g`, Try on idle, Rare-first only when that stall has Rare+, Years Turn leftover list, Lead primary, House stash after Lead.

Correct the three brief lines the live game does not support, then build section 4 as written. Keep every lock in section 1.

---

## Live recheck

Phone play covered founding, the world map, Bramholm / Dunmere / Thornwick streets, City Menu, tavern, Market potions / Buy, estate, camp, church, ruins from one tile away, chapels from one tile away, a Warrior fight, a cave room, world inventory, town inventory, Years Turn, Lead, the Rare handover, House stash, and the heir stash. Desktop glance covered the world, Highgate street, and the Highgate City Menu. Fresh Houses use different town names from Chatty's pass. The same misses hold.

Locks that still play:

- Signature FAB stays the path. Town and camp enter collapsed. City Menu and Leave City stay on the dock.
- Market stays Potions / Buy / Sell. Potions stay `Buy · 25g`. Buy idle stays **Try on**. A selected path keeps the gold pill.
- Longford Buy page 1 led with **Rare Iron Shield**. Thornwick Buy page 1 led with **Rare Steel Armour**. Dunmere page 1 led with Uncommon Steel Blade because that stall had no Rare+. That is the Rare-first rule.
- Years Turn ended on **What the last head left**, including **Rare Fine Blade**, and the finish primary read `Lead as Fenelia`.
- After Lead, Fenelia led as Ranger. The beat said **Fenelia cannot wear Rare Fine Blade. It stays in the House stash.**
- After that beat, the world wing read **House stash**. Merelia's stash showed **4 in the House stash** and **0 fit Merelia**. Fine Blade stayed locked **other class**. Heir slots stayed empty. No death picker appeared.

Named Chatty and Boss shots match this pass: Mistwick one figure and the hum; Coldholm and desktop Highwick stalls, no people, quiet copy; Northmere four figures and a receding lane.

---

## 4.1 Peace street and hum

Confirmed, with one correction on the played check.

Live Bramholm shows one figure, two stalls, and a long empty lane. The City Menu says **The street hums with trade and gossip.** Dunmere shows two stalls and no people. The menu says **Stalls and goods stand along the lane, and the street is quiet.** Thornwick shows four figures and stalls, and the lane still recedes into empty tile. Desktop Highgate shows stalls and no people, and the menu stays quiet. Chatty's Mistwick, Coldholm, Northmere, and desktop Highwick shots show the same street.

`TownView.placePeople` draws the town's living adult residents, up to seven, plus up to two children. `TownView.tradeProps` always draws two peace stalls. `TownView.streetMood` hums when any drawn person and any stall are present. One resident is enough for the hum.

Ship the busy peace street, residents enough for that crowd, street life through the middle of the view, copy that matches a busy street, and the same rule on desktop. Keep tap-to-talk, the named buildings, the darker street, and Leave City.

Pushback: the played check says **The hum appears only on the busy street** after entering a town that currently shows one resident and a town with no residents. The ship line asks both of those streets to show several people and trade through the lane. After that ship, both of those City Menus should hum, because those streets now look busy. A street that still looks thin should stay off the hum. Use that check.

Played check, corrected: enter a peace town that currently shows one resident, and a peace town with no residents. On phone, both streets show several people and trade through the lane. Open the City Menu. The hum appears on those now-busy streets. A street that still looks thin stays quiet. Repeat one thin town on desktop.

Screenshot: `/opt/cursor/artifacts/manager/direction2-review-street-one.png`, `/opt/cursor/artifacts/manager/direction2-review-menu-one.png`, `/opt/cursor/artifacts/manager/direction2-review-street-none.png`, `/opt/cursor/artifacts/manager/direction2-review-menu-none.png`, `/opt/cursor/artifacts/manager/direction2-review-street-many.png`, `/opt/cursor/artifacts/manager/direction2-review-desktop-street.png`, `/opt/cursor/artifacts/manager/direction2-review-desktop-menu.png`, `/opt/cursor/artifacts/chatty/direction2-street-Mistwick.png`, `/opt/cursor/artifacts/chatty/direction2-menu-Mistwick.png`, `/opt/cursor/artifacts/chatty/direction2-street-Coldholm.png`, `/opt/cursor/artifacts/chatty/direction2-desktop-street.png`, `/opt/cursor/artifacts/chatty/direction2-street-Northmere.png`.

---

## 4.2 Tavern, potions, and estate

Confirmed.

Live Tavern of Thornwick is a brown room, an oval table, and cups. Thornwick Market potions is a green stall and a bottle row. Your Estate is a purple hall, a banner, and a bench. The three rooms tell apart. They stay flat canvas pictures. Camp is night, fire, and hands. The chapel interior is stone, glass, and altar light. Potions stay `Buy · 25g`. The estate upgrade sheet stays.

Ship finished rooms that keep the three places tellable apart, with depth, light, and material. Canvas rooms are enough. Keep the estate sheet and the Signature tray.

Played check holds: open tavern, Market potions, and the estate on phone. The three rooms tell apart, and each reads as a finished place beside the chapel and camp.

Screenshot: `/opt/cursor/artifacts/manager/direction2-review-tavern.png`, `/opt/cursor/artifacts/manager/direction2-review-potions.png`, `/opt/cursor/artifacts/manager/direction2-review-estate.png`, `/opt/cursor/artifacts/manager/direction2-review-camp.png`, `/opt/cursor/artifacts/manager/direction2-review-church.png`, `/opt/cursor/artifacts/chatty/direction2-tavern.png`, `/opt/cursor/artifacts/chatty/direction2-potions.png`, `/opt/cursor/artifacts/chatty/direction2-estate.png`.

---

## 4.3 Ruin sprites

Confirmed.

Names such as **Ruins near Stonevale west** and **Ruins near Ironmere west** work. One tile from **Ruins near Stonevale west**, **Ruins near Stonevale south**, **Ruins near Ironmere west**, and **Ruins near Ironmere 2**, each mark stays a small gray stone pile beside the party, smaller than a town house. The party is off the ruin tile. `Render.drawRuins` varies three small gray clusters.

Ship ruin marks that read as ruined places at phone map scale, with a footprint closer to a town house, a varied silhouette, and the place name kept on the map, the HUD, and the Explore card.

Played check holds: stand one tile from a named ruin on phone so the mark is visible, then look at a second ruin in the same view.

Screenshot: `/opt/cursor/artifacts/manager/direction2-review-ruins-away.png`, `/opt/cursor/artifacts/manager/direction2-review-ruins-away-b.png`, `/opt/cursor/artifacts/chatty/direction2-ruins-away-0.png`, `/opt/cursor/artifacts/chatty/direction2-ruins-away-1.png`.

---

## 4.4 Two chapels

Confirmed, with one correction on the Live line.

One tile from the church, **Chapel of Aurel · Sunvale** and **Chapel of Oss · Fairmere** both read as a small hall and one tower. **Chapel of Kethran · Stoneport** and **Chapel of Kethran · Stonewick** both read as two gray pillars. The labels differ. The buildings of one mass do not. The same split holds on this pass: **Chapel of Mirya · Stonewick** and **Chapel of Mirya · Ashreach** read as hall and one tower; **Chapel of Mirya · Elmford** and **Chapel of Mirya · Wolfwick** read as two gray pillars. The party stands off the church tile.

Pushback: the Live line says `Render.drawChurch` has three hall-and-tower kinds. Live `Render.drawChurch` has two hall-and-tower kinds and one two-pillar kind. Kind 0 is a hall and a right tower. Kind 1 is a wider hall and a left tower. Kind 2 is two similar boxes that read as two gray pillars. `churchKind` is `(x*5+y*3)%3`, independent of the god. A small god-glass dot sits on the building. Chatty's section 2 already named the hall-and-tower pair and the two-pillar pair. Correct the Live line to those three kinds.

Ship two chapels that read as different churches before the labels. Change the mass. Keep the god glass large enough to see. A cathedral stays the larger town church. Keep `Chapel of {god} · {town}` on the map.

Played check holds: open two chapel views on phone from one tile away. Include two chapels of the same god if the world has them. The buildings look different. The labels still name the town.

Screenshot: `/opt/cursor/artifacts/chatty/direction2-chapel-away-1.png`, `/opt/cursor/artifacts/chatty/direction2-chapel-away-hall-b.png`, `/opt/cursor/artifacts/chatty/direction2-chapel-away-twin-a.png`, `/opt/cursor/artifacts/chatty/direction2-chapel-away-twin-b.png`, `/opt/cursor/artifacts/manager/direction2-review-chapel-away-clean-hall0.png`, `/opt/cursor/artifacts/manager/direction2-review-chapel-away-clean-hall1.png`, `/opt/cursor/artifacts/manager/direction2-review-chapel-away-clean-twin0.png`, `/opt/cursor/artifacts/manager/direction2-review-chapel-away-clean-twin1.png`.

---

## 4.5 World map tone

Confirmed.

After founding, the phone and desktop maps are bright grass, blue water, and pale roads. The HUD, dock, camp, and church stay dark. Towns, ruins, chapels, the estate, and the Black Spire stay findable on that bright map. Labels stay readable.

Ship a darker map tone that still keeps biomes, roads, rivers, coast, places, and labels readable. Do not replace the landscape renderer. Do not hide labels to darken the view.

Played check holds: after founding, the phone map reads as the same realm as the gothic HUD. Desktop glance keeps that tone.

Screenshot: `/opt/cursor/artifacts/manager/direction2-review-world.png`, `/opt/cursor/artifacts/manager/direction2-review-desktop-world.png`, `/opt/cursor/artifacts/chatty/direction2-world.png`, `/opt/cursor/artifacts/chatty/direction2-desktop-world.png`.

---

## 4.6 Battle figures

Confirmed.

A Warrior road fight shows small figures on the green grid. **Heavy Blow** and **Shield Wall** show the full short description. Attack and Defend stay on the wings. Chatty's Bard fight shows the same small figures, with **Inspire** and **Rally** in full.

Ship larger phone figures that read as fighters at a glance. Keep the arena, the tray, Attack or the class strike, Defend, and the full skill descriptions. Do not rewrite combat.

Played check holds: open a phone fight. The figures read at a glance. Skill cards still show the full short description.

Screenshot: `/opt/cursor/artifacts/manager/direction2-review-battle.png`, `/opt/cursor/artifacts/chatty/direction2-battle.png`.

---

## 4.7 Opened cave

Confirmed, with one thinner Live line.

The opened cave is a text card with a small mouth banner. Chatty's pass opened **A Clear Spring**, with **Drink and rest** on the FAB. This recapture opened **An Ancient Altar**, with **Lay the heirloom upon it** on the FAB. Boss's cave shot is also **A Clear Spring**. `Crawl.room` titles the first room from the room type: a spring, an altar, the dark ahead, a chest, a bridge, or runes. The card miss holds on every title.

Pushback: the Live line names **A Clear Spring** as the opened cave. That title is one first-room result. The ship line already asks for the current room's subject. Keep that ship line.

Played check holds: enter a cave on phone. The first room reads as a room, with the subject of that room on screen. The primary action and Turn back still work.

Screenshot: `/opt/cursor/artifacts/manager/direction2-review-cave.png`, `/opt/cursor/artifacts/chatty/direction2-cave.png`, `/opt/cursor/artifacts/boss/grade2-cave.png`.

---

## 4.8 World inventory close and LOCATION wing

Confirmed.

World inventory for Tobias shows **Close Menu** on the left wing and **Close** on the right. Chatty's Wilina sheet and Boss's Shazog sheet show the same doubled close. Town inventory, opened while the town is on screen, keeps **Back** and **Close**.

Standing at a chapel, the HUD place wraps and keeps the full name and town. **Chapel of Sylwen · Goldstead** wraps on the HUD. The LOCATION wing reads **Chapel of Sylwen ·…**. **Chapel of Kethran · Stoneport**, **Chapel of Kethran · Elmhollow**, **Chapel of Kethran · Ironvale**, and **Chapel of Kethran · Fairwick** clip the same way. A shorter town can still fit the wing: **Chapel of Mirya · Saltfell**, **Chapel of Mirya · Stonevale**, and **Chapel of Mirya · Elmgate** wrap there in full. The HUD place does not clip. `UI.hereTile` can still name a nearby chapel from one tile away.

Ship one world-inventory close, keep town **Back** and **Close**, and keep the full chapel name, including the town, on the LOCATION wing. The HUD place may keep wrapping.

Played check holds: open inventory from the world map on phone. The dock shows one close. Open inventory from a town. Back and Close stay. Stand at a chapel whose name is longer than **Chapel of Mirya · Saltfell**. The HUD place and the LOCATION wing both show the town.

Screenshot: `/opt/cursor/artifacts/manager/direction2-review-inventory-world.png`, `/opt/cursor/artifacts/manager/direction2-review-inventory-town.png`, `/opt/cursor/artifacts/manager/direction2-review-chapel-stand-long.png`, `/opt/cursor/artifacts/manager/direction2-review-chapel-stand-short.png`, `/opt/cursor/artifacts/chatty/direction2-inventory-world.png`, `/opt/cursor/artifacts/chatty/direction2-chapel-sprite-0.png`, `/opt/cursor/artifacts/chatty/direction2-chapel-sprite-1.png`, `/opt/cursor/artifacts/chatty/direction2-chapel-sprite-2.png`, `/opt/cursor/artifacts/chatty/direction2-chapel-hud-stand.png`, `/opt/cursor/artifacts/chatty/direction2-chapel-away-twin-a.png`.

---

## Locks and must-nots

Keep every lock in brief section 1 and section 5, and every must-not in section 6.

- Signature FAB stays the path. Town and camp still enter collapsed.
- Named heir, no death picker, class kits, class-locked stash, no auto-wear.
- Potions `Buy · 25g`. Try on idle. Rare-first only when that stall has Rare+.
- Years Turn leftover list. Lead primary. House stash after Lead.
- The first brief's landed checks stay landed, including the HUD place wrap, Market titles, skill cards, Arranged Match, Last Stand Skip, the design page, and the Black Spire.
- Town inventory **Back** and **Close** stays the nested path.
- A fresh map without cave marks still follows discovery.
- Do not judge ruin size or chapel silhouette from a shot where the party stands on the place.

Screenshot: `/opt/cursor/artifacts/manager/direction2-review-market-buy.png`, `/opt/cursor/artifacts/manager/direction2-review-market-rare.png`, `/opt/cursor/artifacts/manager/direction2-review-market-norare.png`, `/opt/cursor/artifacts/manager/direction2-review-years-skip.png`, `/opt/cursor/artifacts/manager/direction2-review-handover.png`, `/opt/cursor/artifacts/manager/direction2-review-after-lead.png`, `/opt/cursor/artifacts/manager/direction2-review-heir-stash.png`.

---

## Corrections

Three brief lines need a live correction. None of them changes the ship items.

1. **4.4 Live:** `Render.drawChurch` has two hall-and-tower kinds and one two-pillar kind. The buildings of one mass still look alike from one tile away.
2. **4.1 played check:** after the ship, the towns that currently look thin should show a busy street, and those City Menus should hum. A street that still looks thin stays off the hum.
3. **4.7 Live:** the opened cave is a text card. The first-room title varies. **A Clear Spring** is one of those titles.

---

## Left outside the slice

These stay outside, and they are already landed.

- Phone map labels, chapel town names, ruin names, Market titles, skill cards, Years Turn year, Arranged Match, Last Stand Skip, and `docs/DESIGN.md`.
- The Black Spire already reads as a landmark.
- Working founding, Market buy and sell, battle, House, Lead, and House stash are the working loop.

The four leftovers Boss counted sit inside section 4: the bright map, small battle figures, the cave card, and the doubled world close. Leave them out and the next grade can stay under 95.

---

## Build note

Accept section 4, with the three corrections above. Use the section 7 defaults unless a played check fails. Keep every lock. No score. Boss Matty grades the next pass against 95.
