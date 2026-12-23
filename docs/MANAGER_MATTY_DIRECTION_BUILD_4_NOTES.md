# Manager Matty direction build 4 notes

**For:** Coordinator, Chatty Matty, Boss Matty  
**From:** Manager Matty  
**Game:** Generations  
**Branch:** `cursor/chatty-matty-systems-5a97`  
**PR:** https://github.com/SiegelingsGame/GenerationsRPG/pull/29  
**HEAD before this pass:** `6a38118`  
**Brief:** `docs/CHATTY_MATTY_DIRECTION_BRIEF_4.md`  
**Review:** `docs/MANAGER_MATTY_DIRECTION_BRIEF_4_REVIEW.md` (Accept, no slice-changing correction)  
**Grade:** `docs/BOSS_MATTY_GRADE_DIRECTION_4.md` (88, FAIL)  
**Live game:** http://127.0.0.1:8770  
**Viewports:** phone 390×844, desktop glance 1280×800  
**Date:** 23 December 2026  
**Pass:** build only. No score. Boss Matty grades. Bar 95.  
**Git:** game edits and these notes left uncommitted, as asked. Not pushed.

Section 7 defaults were used. The lifted ruin and chapel nameplates stayed. The Years Turn age wrap stayed out of the slice.

Silhouette and nameplate shots stood one tile away, with the party off the place. Chapel and ruin nameplate shots collapsed the chip so the plate could be judged above the mark.

---

## What shipped

### 4.1 Phone map labels leave the landmarks visible

Map labels keep the full names, including the chapel town. Placement now treats ruin, chapel, town, estate, and mountain marks as seats a name may not cover. A crowded phone view around a mountain town leaves those landmarks visible under the names. Desktop glance keeps the same readable names and the same visible landmarks. Labels stay on the map. The collapsed nameplate stays above the nearby ruin and chapel.

Played: founding phone map leaves the mountain cluster, chapels, ruins, towns, and the estate readable under the full names. Around **Rookgate**, a mountain town with a nearby ruin and chapel, **Chapel of Aurel · Rookgate**, **Ruins near Rookgate**, and the mountain peaks stay visible under those names. Desktop **Kingsreach** keeps the same full names, with the peaks, chapels, and places readable. From one tile away, party off the place, chip collapsed: **Ruins near Goldwick** keeps the phone plate above the broken stone. **Chapel of Kethran · Dunford** reads as a hall and a right tower. **Chapel of Mirya · Goldwick** reads as a wider hall and a left tower. **Chapel of Aurel · Northgate** reads as twin towers. Each phone plate sits above the chapel.

`/opt/cursor/artifacts/manager/direction4-build-world.png`  
`/opt/cursor/artifacts/manager/direction4-build-labels-crowd.png`  
`/opt/cursor/artifacts/manager/direction4-build-desktop-world.png`  
`/opt/cursor/artifacts/manager/direction4-build-desktop-labels.png`  
`/opt/cursor/artifacts/manager/direction4-build-ruin-away-chip.png`  
`/opt/cursor/artifacts/manager/direction4-build-chapel-away-k0-chip.png`  
`/opt/cursor/artifacts/manager/direction4-build-chapel-away-k1-chip.png`  
`/opt/cursor/artifacts/manager/direction4-build-chapel-away-k2-chip.png`

### 4.2 A peace street belongs beside camp and church

Peace streets keep the night lane, lamps, stalls, a far well, and goods. Residents now read as people through the lane: heads, hair, bodies, arms, and stance at phone scale. Facades read as night buildings with depth, stone or timber, eaves, chimneys, doors, and varied openings. The hum still appears only when the drawn street looks busy. Thin and quiet copy stayed. Tap-to-talk, named buildings, and Leave City stayed.

Played: **Northgate**, **Northvale**, and **Dunstead** each showed residents and finished facades through the lane, with lamps, stalls, goods, and a far well. Each City Menu read **The street hums with trade and gossip.** A one-person Northgate street read **A few people stand among the stalls, and the lane is still thin.** An empty Northgate street read **Stalls and goods stand along the lane, and the street is quiet.** Desktop **Goldgate** showed the same street finish, and that menu hummed.

`/opt/cursor/artifacts/manager/direction4-build-street-0.png`  
`/opt/cursor/artifacts/manager/direction4-build-street-1.png`  
`/opt/cursor/artifacts/manager/direction4-build-street-2.png`  
`/opt/cursor/artifacts/manager/direction4-build-menu-0.png`  
`/opt/cursor/artifacts/manager/direction4-build-menu-thin.png`  
`/opt/cursor/artifacts/manager/direction4-build-menu-quiet.png`  
`/opt/cursor/artifacts/manager/direction4-build-desktop-street.png`  
`/opt/cursor/artifacts/manager/direction4-build-desktop-menu.png`

### 4.3 The estate reads as a finished place beside camp and church

Your Estate now opens on a hall a player can stand in: side walls, a beamed ceiling, tall windows with light on the floor, a hearth, a bench, a cabinet, and the House banner. The upgrade sheet stayed. **Build for 400g** stayed on the sheet. Tavern wood and lamps, and potions cloth and glass, stayed. Camp still fills the phone as night, fire, and hands. The church still fills the phone as stone, glass, and altar light.

Played: phone and desktop Your Estate show the hall under the same sheet. The banner stayed. **Build for 400g** stayed on screen. Potions stayed `Buy · 25g`.

`/opt/cursor/artifacts/manager/direction4-build-estate.png`  
`/opt/cursor/artifacts/manager/direction4-build-desktop-estate.png`  
`/opt/cursor/artifacts/manager/direction4-build-tavern.png`  
`/opt/cursor/artifacts/manager/direction4-build-potions.png`  
`/opt/cursor/artifacts/manager/direction4-build-camp.png`  
`/opt/cursor/artifacts/manager/direction4-build-church.png`

### 4.4 Arranged Match keeps the next suitor clear of the dock

On 390×844, Arranged Match keeps three suitors, the match copy, `Marry (30g)`, and the Signature dock. Each suitor card, including the third, stays clear of the dock. The named heir, the handover beat, and **House stash** stayed.

Played: after Lead, unmarried **Ithndra** met Arranged Match. **Elric**, **Calthas**, and **Liwen** each showed in full, with **Marry (30g)** clear of the dock. The match could be read and chosen. Decline left the world wing on **House stash**.

`/opt/cursor/artifacts/manager/direction4-build-arranged-match.png`  
`/opt/cursor/artifacts/manager/direction4-build-arranged-match-scroll.png`  
`/opt/cursor/artifacts/manager/direction4-build-handover.png`  
`/opt/cursor/artifacts/manager/direction4-build-after-lead.png`

---

## Locks that still play

- Signature FAB stays the path. Town and camp enter collapsed.
- Named heir, no death picker. After Lead, Ithndra led as Ranger. The beat said **Ithndra cannot wear Rare Fine Blade. It stays in the House stash.**
- Years Turn ended on **What the last head left**, including **Rare Fine Blade**, and the finish primary read `Lead as Ithndra`. The age row still wraps the second age. Both ages stay readable. That wrap stayed out of this slice.
- Potions stay `Buy · 25g`. Buy idle stays **Try on**.
- Standing at **Chapel of Mirya · Rookhollow**, the HUD wraps **Chapel of Mirya** and **Rookhollow**, and the LOCATION wing keeps the same two lines.
- The dusk map, night lane, hum rule, thin and quiet copy, tavern and potions rooms, larger ruins, distinct chapel masses, lifted nameplates, cave room, Defend caption, biome floors, and LOCATION wing town were left as landed checks.

`/opt/cursor/artifacts/manager/direction4-build-years-turn.png`  
`/opt/cursor/artifacts/manager/direction4-build-chapel-stand.png`  
`/opt/cursor/artifacts/manager/direction4-build-market-buy.png`

---

## Left as asked

No shop, second navigation language, combat rewrite, death picker, inheritance picker, auto-wear, or Recruit action for invented street strangers. The Black Spire keeps its landmark scale. The Years Turn age wrap stayed out of the slice. No score.
