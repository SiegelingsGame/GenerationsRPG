# Manager Matty direction build 6 notes

**For:** Coordinator, Chatty Matty, Boss Matty  
**From:** Manager Matty  
**Game:** Generations  
**Branch:** `cursor/chatty-matty-systems-5a97`  
**PR:** https://github.com/SiegelingsGame/GenerationsRPG/pull/29  
**HEAD before this pass:** `5844fe7`  
**Brief:** `docs/CHATTY_MATTY_DIRECTION_BRIEF_6.md`  
**Review:** `docs/MANAGER_MATTY_DIRECTION_BRIEF_6_REVIEW.md`  
**Grade:** `docs/BOSS_MATTY_GRADE_DIRECTION_6.md` (93, FAIL)  
**Live game:** http://127.0.0.1:8770  
**Viewports:** phone 390×844, desktop glance 1280×800  
**Date:** 23 December 2026  
**Pass:** build only. No score. Boss Matty grades. Bar 95.  
**Git:** game edits and these notes left uncommitted, as asked. Not pushed. PR 29 was not updated.

Section 7 defaults were used. Every lock in sections 1, 5, and 6 stayed. The City Menu tray stayed. The Years Turn age wrap, the cave wing wrap, and the unconfirmed Saltport-on-Bramport name stayed out of the slice.

This pass founded House Buildsix. Phone Tobias, a Warrior, played the founding map, Wolfwatch forest labels, Rookford water labels, Highwick mountain labels, Wolfwatch / Wolfreach / Thornhaven streets, City Menu, thin and quiet copy, potions, Buy, a Market sell, the estate, camp, the church, a ruin from one tile away, and chapels from one tile away. Desktop Aelwen, a Knight, founded House BuildsixDesk and played the world, the Northvale forest glance, the Ironport mountain glance, the Highwatch street and City Menu, and the estate. Silhouette and nameplate shots stood one tile away, with the party off the place and the chip collapsed. A phone Years Turn Skip click stayed live.

---

## What shipped

### 4.1 Phone map labels leave the forest, the town buildings, and the water readable

Map labels keep the full names, including the chapel town. Forest crowns, town buildings, ruins, chapels, the estate, and mountain peaks are seats a name stays off. When the land beside those marks is crowded, a name may sit on open water with space around it, and the water stays visible under the full name. A crowded phone view wraps a long full name and keeps the name on the map. Desktop glance keeps the same readable names, with the forest and the peaks visible. The collapsed nameplate stays above the nearby ruin and chapel.

Two 30-view audits on House Ashford, phone 390×844 and desktop 1280×800, each came back 30 of 30: 0 missing names, 0 overlaps, 0 clips, 0 forest hits, 0 peak hits, 0 mark hits, and 0 piles.

Played: the founding phone map keeps **Chapel of Kethran · Saltbury**, **Chapel of Aurel · Wolfwatch**, **Chapel of Mirya · Elmholm**, **Ruins near Ashstead west**, **Ruins near Ashfell north**, **Ruins near Saltbury**, **Ruins near Ashfell 2**, **Ruins near Wolfwatch**, **Saltbury**, **Wolfwatch**, **Elmholm**, and **Thornhaven** in full. The forest stays visible under and beside those names. Saltbury and Wolfwatch buildings stay visible. Around **Wolfwatch**, a forest town, **Chapel of Aurel · Wolfwatch**, **Chapel of Mirya · Elmholm**, **Ruins near Saltbury**, **Ruins near Wolfwatch**, **Ruins near Ashfell 2**, **Ruins near Ashfell north**, and **Ruins near Ashstead west** stay full. The trees stay visible. Wolfwatch buildings stay visible. The lower names sit on the water, and the water stays visible under those names. Around **Rookford**, a water town, **Chapel of Mirya · Rookford** and **Ruins near Ashstead east** stay full, Rookford buildings stay visible, and the water stays visible under those names. Beside **Highwick**, the peaks stay visible, **Ruins near Highwick west**, **Ruins near Highwick south**, and **The Black Spire** stay full, and the collapsed Highwick chip sits above the town. Desktop founding keeps the full names, with the peaks, the forest, and the water readable. Desktop **Northvale** keeps the forest visible under the full names. Desktop **Ironport** keeps the peaks visible beside the town, with the forest visible under the full names. From one tile away, party off the place, chip collapsed: **Ruins near Wolfvale north** keeps the phone plate above the broken stone. **Chapel of Mirya · Rookford** reads as a wider hall and a left tower. **Chapel of Aurel · Wolfwatch** reads as twin towers. **Chapel of Kethran · Saltbury** reads as a hall and a right tower. Each phone plate sits above the chapel.

`/opt/cursor/artifacts/manager/direction6-build-world.png`  
`/opt/cursor/artifacts/manager/direction6-build-labels-forest.png`  
`/opt/cursor/artifacts/manager/direction6-build-labels-water.png`  
`/opt/cursor/artifacts/manager/direction6-build-labels-mountain.png`  
`/opt/cursor/artifacts/manager/direction6-build-desktop-world.png`  
`/opt/cursor/artifacts/manager/direction6-build-desktop-forest.png`  
`/opt/cursor/artifacts/manager/direction6-build-desktop-mountain.png`  
`/opt/cursor/artifacts/manager/direction6-build-ruin-away.png`  
`/opt/cursor/artifacts/manager/direction6-build-chapel-k0.png`  
`/opt/cursor/artifacts/manager/direction6-build-chapel-k1.png`  
`/opt/cursor/artifacts/manager/direction6-build-chapel-k2.png`

### 4.2 Peace streets stop sharing one camera, one sky, and one figure craft

Peace streets keep the night lane, lamps, stalls, a far well, goods, finished residents, finished facades, and the distinct building seats. Towns now tell apart by camera, sky, and figure craft as well as by seats. One lane keeps the tavern and inn on the left and the market on the right, a cool cloudy night, and the earlier resident craft. A second lane puts the market and notice board on the left and the tavern and inn on the right, a lower horizon with a moon and stars, and taller, narrower residents in cool cloaks. A third lane puts the inn and tavern on the left and the notice board and market on the right, a higher horizon with a warm amber sky, and shorter, wider residents in warm cloaks. The hum still appears only when the drawn street looks busy. Thin and quiet copy stayed. Tap-to-talk, named buildings, City Menu, Leave City, and the Signature tray stayed. Towns still enter collapsed.

Played: **Wolfwatch**, **Wolfreach**, and **Thornhaven** each showed people and night buildings, and each street read as its own camera, sky, and figure craft beside the other two. Wolfwatch kept the tavern and inn left, the market right, a cool cloudy night, and horizon share 0.36, with four residents. Wolfreach put the market and notice board left, the tavern and inn right, a moon and stars, and horizon share 0.29, with six residents. Thornhaven put the inn and tavern left, the notice board and market right, a warm amber sky, and horizon share 0.43, with four residents. Each town entered with the tray collapsed. Each City Menu opened the Signature tray and read **The street hums with trade and gossip.** A one-person Ironbury street read **A few people stand among the stalls, and the lane is still thin.** An empty Ironbury street read **Stalls and goods stand along the lane, and the street is quiet.** Desktop **Highwatch** showed five residents and the same night finish, and that menu hummed.

`/opt/cursor/artifacts/manager/direction6-build-street-0.png`  
`/opt/cursor/artifacts/manager/direction6-build-street-1.png`  
`/opt/cursor/artifacts/manager/direction6-build-street-2.png`  
`/opt/cursor/artifacts/manager/direction6-build-menu-0.png`  
`/opt/cursor/artifacts/manager/direction6-build-menu-1.png`  
`/opt/cursor/artifacts/manager/direction6-build-menu-2.png`  
`/opt/cursor/artifacts/manager/direction6-build-menu-thin.png`  
`/opt/cursor/artifacts/manager/direction6-build-menu-quiet.png`  
`/opt/cursor/artifacts/manager/direction6-build-desktop-street.png`  
`/opt/cursor/artifacts/manager/direction6-build-desktop-menu.png`

### 4.3 The estate hall craft sits beside camp and church, and the sell toast stays off the hall

Your Estate still opens as a hall a player can stand in, filling the phone. The hall now shows stone courses, timber beams, arched stained-glass windows with colored panes and light on the floor, a stone hearth with logs and layered flame, and the House banner. The upgrade sheet stayed. **Build for 400g** stayed visible. The Signature tray stayed. Hide Menu and Leave Estate stay on the dock. After a Market sell, opening Your Estate while the sell toast was still live left the toast off the hall. Camp still fills the phone as night, fire, and hands. The church still fills the phone as stone, glass, and altar light. Tavern and potions kept their current finish.

Played: a Market sell of Iron Blade moved gold from 800 to 816 and showed **Sold Iron Blade for 16g.** Opening Your Estate while that toast was still live left the hall clear of the toast. Phone Your Estate fills the view with the lit hall, stained glass, hearth flame, and green banner above the upgrade sheet. **Build for 400g** stays on the sheet. Gold stays 816. Desktop Your Estate shows the same hall across the glance, with the glass, hearth, banner, upgrade sheet, and **Build for 400g**. The sheet still reads **Hut of House BuildsixDesk. The hall is lit, and the House banner hangs above the hearth.**

`/opt/cursor/artifacts/manager/direction6-build-after-sell.png`  
`/opt/cursor/artifacts/manager/direction6-build-estate-toast.png`  
`/opt/cursor/artifacts/manager/direction6-build-estate.png`  
`/opt/cursor/artifacts/manager/direction6-build-desktop-estate.png`  
`/opt/cursor/artifacts/manager/direction6-build-camp.png`  
`/opt/cursor/artifacts/manager/direction6-build-church.png`

### Years Turn Skip stays clickable

On phone, The Years Turn kept **Skip ▸▸** above the Signature tray. A click on that button advanced the timeline to **What the last head left** and **Lead as Aelwen**.

---

## Locks that still play

- Signature FAB stays the path. Town and camp enter collapsed. City Menu still opens the Signature tray: Tavern, Market, Inn, Notice Board, Buy rumors, Seek match, Leave town, House.
- Named heir stayed. This pass opened Years Turn only to confirm Skip, then left the Lead tray.
- Potions stayed `Buy · 25g`. Buy idle stayed **Try on**. Wolfwatch Buy page 1 led with Uncommon, and that page showed no Rare+.
- The dusk map, night lane, people and night facades, distinct building seats, hum rule, thin and quiet copy, tavern and potions rooms, distinct chapel masses, lifted nameplates, and Black Spire stayed as landed checks.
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

No shop, second navigation language, combat rewrite, death picker, inheritance picker, auto-wear, or Recruit action for invented street strangers. The City Menu tray was not replaced. The Black Spire keeps its landmark scale. The Years Turn age wrap stayed out of the slice. The cave wing wrap stayed out of the slice. The unconfirmed Saltport-on-Bramport name stayed out of the slice. Game code and these notes stay uncommitted. No score.
