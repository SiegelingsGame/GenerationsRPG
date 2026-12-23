# Manager Matty direction build 5 notes

**For:** Coordinator, Chatty Matty, Boss Matty  
**From:** Manager Matty  
**Game:** Generations  
**Branch:** `cursor/chatty-matty-systems-5a97`  
**PR:** https://github.com/SiegelingsGame/GenerationsRPG/pull/29  
**HEAD before this pass:** `392306a`  
**Brief:** `docs/CHATTY_MATTY_DIRECTION_BRIEF_5.md`  
**Review:** `docs/MANAGER_MATTY_DIRECTION_BRIEF_5_REVIEW.md` (Accept, no slice-changing correction)  
**Grade:** `docs/BOSS_MATTY_GRADE_DIRECTION_5.md` (91, FAIL)  
**Live game:** http://127.0.0.1:8770  
**Viewports:** phone 390×844, desktop glance 1280×800  
**Date:** 23 December 2026  
**Pass:** build only. No score. Boss Matty grades. Bar 95.  
**Git:** game edits and these notes left uncommitted, as asked. Not pushed. PR 29 was not updated.

Section 7 defaults were used. Every lock in sections 1, 5, and 6 stayed. The City Menu tray stayed. Landed checks were not reshipped. The Years Turn age wrap and the cave wing wrap stayed out of the slice.

This pass founded House Ashford. Phone Tobias, a Warrior, played the world map, Ironstead mountain labels, Goldford forest labels, Goldford / Ironstead / Elmwatch streets, City Menu, thin and quiet copy, the estate, camp, the church, a ruin from one tile away, and chapels from one tile away. Desktop Aelwen, a Knight, played the world, the Thornmere mountain glance, the Ashvale street and City Menu, and the estate. Silhouette and nameplate shots stood one tile away, with the party off the place and the chip collapsed.

---

## What shipped

### 4.1 Phone map labels leave the mountain peaks and the forest visible

Map labels keep the full names, including the chapel town. Mountain tiles and forest tiles are now seats a name may not cover. A crowded phone view wraps a long full name onto two lines when a one-line clear seat is missing, and the name still stays on the map. A crowded mountain view leaves the peaks visible under the names. A crowded forest view leaves the trees visible under the names. Desktop glance keeps the peaks visible under the full names. The collapsed nameplate stays above the nearby ruin and chapel.

Played: the founding phone map keeps **Chapel of Mirya · Wolfholm**, **Chapel of Sylwen · Sungate**, and the nearby ruin names in full. **Ruins near Goldgate 2** sits above the mountain cluster, and the peaks stay visible under that name. **Ruins near Goldford** sits beside the cluster, with the forest visible below. Around **Ironstead**, a mountain town with nearby ruins, **Ruins near Ironstead north**, **Ruins near Ironstead east**, **Ruins near Elmwatch north**, and **Chapel of Oss · Elmwatch** stay full, and the peaks on the right stay visible under those names. Around **Goldford**, a forest town with nearby ruins, **Ruins near Goldgate 2**, **Ruins near Goldford**, **Chapel of Sylwen · Sungate**, and **Chapel of Kethran · Goldgate** stay full, and the trees stay visible under those names. Desktop **Thornmere** keeps **Ruins near Ashvale 2**, **Ruins near Thornmere 2**, **Ruins near Thornmere 3**, and **Chapel of Sylwen · Ashvale** in full, with the peak cluster visible beside those names. Desktop founding keeps the same full names, with the peaks and the forest readable. From one tile away, party off the place, chip collapsed: **Ruins near Wolfholm south** keeps the phone plate above the broken stone. **Chapel of Mirya · Rookmere** reads as a hall and a right tower. **Chapel of Mirya · Stonefell** reads as a wider hall and a left tower. **Chapel of Mirya · Wolfgate** reads as twin towers. Each phone plate sits above the chapel.

`/opt/cursor/artifacts/manager/direction5-build-world.png`  
`/opt/cursor/artifacts/manager/direction5-build-labels-mountain.png`  
`/opt/cursor/artifacts/manager/direction5-build-labels-forest.png`  
`/opt/cursor/artifacts/manager/direction5-build-desktop-world.png`  
`/opt/cursor/artifacts/manager/direction5-build-desktop-mountain.png`  
`/opt/cursor/artifacts/manager/direction5-build-ruin-away.png`  
`/opt/cursor/artifacts/manager/direction5-build-chapel-away-k0.png`  
`/opt/cursor/artifacts/manager/direction5-build-chapel-away-k1.png`  
`/opt/cursor/artifacts/manager/direction5-build-chapel-away-k2.png`

### 4.2 Peace towns stop sharing one street lane

Peace streets keep the night lane, lamps, stalls, a far well, goods, finished residents, and finished facades. Towns now tell apart on the street. One lane keeps the tavern and inn on the left and the market on the right, with the well far in the center. A second lane puts the market and notice board on the left and the tavern and inn on the right, with the well far on the right. A third lane puts the inn and tavern on the left and the notice board and market on the right, with the well far on the left and goods on the near cobble. The hum still appears only when the drawn street looks busy. Thin and quiet copy stayed. Tap-to-talk, named buildings, City Menu, Leave City, and the Signature tray stayed. Towns still enter collapsed.

Played: **Goldford**, **Ironstead**, and **Elmwatch** each showed four residents and night buildings, and each street read as its own lane beside the other two. Goldford kept the tavern left, the market right, and the well far in the center. Ironstead put the market and notice board left, the tavern and inn right, and the well far right. Elmwatch put the inn and tavern left, the notice board and market right, the well far left, and goods on the near cobble. Each town entered with the tray collapsed. Each City Menu opened the Signature tray and read **The street hums with trade and gossip.** A one-person Goldford street read **A few people stand among the stalls, and the lane is still thin.** An empty Goldford street read **Stalls and goods stand along the lane, and the street is quiet.** Desktop **Ashvale** showed five residents and the same night finish, and that menu hummed.

`/opt/cursor/artifacts/manager/direction5-build-street-0.png`  
`/opt/cursor/artifacts/manager/direction5-build-street-1.png`  
`/opt/cursor/artifacts/manager/direction5-build-street-2.png`  
`/opt/cursor/artifacts/manager/direction5-build-menu-0.png`  
`/opt/cursor/artifacts/manager/direction5-build-menu-1.png`  
`/opt/cursor/artifacts/manager/direction5-build-menu-2.png`  
`/opt/cursor/artifacts/manager/direction5-build-menu-thin.png`  
`/opt/cursor/artifacts/manager/direction5-build-menu-quiet.png`  
`/opt/cursor/artifacts/manager/direction5-build-desktop-street.png`  
`/opt/cursor/artifacts/manager/direction5-build-desktop-menu.png`

### 4.3 The estate reads as a finished place beside camp and church

Your Estate now opens as a hall a player can stand in, filling the phone the way camp and church fill the phone. The hall keeps the side walls, beamed ceiling, tall windows, light on the floor, hearth, and House banner. The upgrade sheet stayed. **Build for 400g** stayed visible. The Signature tray stayed. Hide Menu and Leave Estate stay on the dock. Camp still fills the phone as night, fire, and hands. The church still fills the phone as stone, glass, and altar light. Tavern and potions kept their current finish.

Played: phone Your Estate fills the view with the lit hall, windows, hearth, and green banner above the upgrade sheet. **Build for 400g** stays on the sheet. Desktop Your Estate shows the same hall across the glance, with the purple banner, hearth, bench, upgrade sheet, and **Build for 400g**. The sheet still reads **Hut of House Ashford. The hall is lit, and the House banner hangs above the hearth.**

`/opt/cursor/artifacts/manager/direction5-build-estate.png`  
`/opt/cursor/artifacts/manager/direction5-build-desktop-estate.png`  
`/opt/cursor/artifacts/manager/direction5-build-camp.png`  
`/opt/cursor/artifacts/manager/direction5-build-church.png`

---

## Locks that still play

- Signature FAB stays the path. Town and camp enter collapsed. City Menu still opens the Signature tray: Tavern, Market, Inn, Notice Board, Buy rumors, Seek match, Leave town, House.
- Named heir stayed. This pass did not open a death picker.
- The dusk map, night lane, people and night facades, hum rule, thin and quiet copy, tavern and potions rooms, distinct chapel masses, lifted nameplates, and Black Spire were left as landed checks.
- Phone map labels stay readable in full. Chapel labels keep the town.
- Camp and church still fill the phone as places.

---

## Tests

`GAME_TEST_URL=http://127.0.0.1:8770`, Chrome `/usr/local/bin/google-chrome`:

- `tests/systems-rarity-market.test.cjs`
- `tests/equipment.test.cjs`
- `tests/wow-slice.test.cjs`

8 tests, 8 pass, 0 fail.

---

## Left as asked

No shop, second navigation language, combat rewrite, death picker, inheritance picker, auto-wear, or Recruit action for invented street strangers. The City Menu tray was not replaced. The Black Spire keeps its landmark scale. The Years Turn age wrap stayed out of the slice. The cave wing wrap stayed out of the slice. Game code and these notes stay uncommitted. No score.
