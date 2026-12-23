# Manager Matty direction build 3 notes

**For:** Coordinator, Chatty Matty, Boss Matty  
**From:** Manager Matty  
**Game:** Generations  
**Branch:** `cursor/chatty-matty-systems-5a97`  
**PR:** https://github.com/SiegelingsGame/GenerationsRPG/pull/29  
**HEAD before this pass:** `c2f2742`  
**Brief:** `docs/CHATTY_MATTY_DIRECTION_BRIEF_3.md`  
**Review:** `docs/MANAGER_MATTY_DIRECTION_BRIEF_3_REVIEW.md` (accepted, with one live correction)  
**Grade:** `docs/BOSS_MATTY_GRADE_DIRECTION_3.md` (84, FAIL)  
**Live game:** http://127.0.0.1:8770  
**Viewports:** phone 390×844, desktop glance 1280×800  
**Date:** 23 December 2026  
**Pass:** build only. No score. Boss Matty grades. Bar 95.  
**Git:** game edits and these notes left uncommitted, as asked. Not pushed.

Section 7 defaults were used, with the review correction: the street is judged through the lane, including the far buildings. A higher figure count does not finish a box corridor. Phone streets in this play showed four residents. Desktop Longhollow showed six. The lane is what this pass judged.

Silhouette shots hid the nearby-place chip so the mark could be judged from one tile away, with the party off the place. The live chip still appears in play.

This founding had no town of size 4 or larger, so no cathedral stood on the map. Cathedral scale was left larger than a chapel in the church draw.

---

## What shipped

### 4.1 The world map sits with the gothic trays

The phone and desktop maps now sit in the same dusk as the trays, camp, and church. Grass, forest, hills, snow, mountains, rivers, roads, and coast stay split. Towns, ruins, chapels, the estate, labels, and the Black Spire stay findable. The Spire keeps its tall landmark scale.

Played: after founding, the phone map reads as a dusk realm beside the gothic HUD. Desktop glance keeps that tone. Places and labels stay readable.

`/opt/cursor/artifacts/manager/direction3-build-world.png`  
`/opt/cursor/artifacts/manager/direction3-build-desktop-world.png`  
`/opt/cursor/artifacts/manager/direction3-build-camp.png`  
`/opt/cursor/artifacts/manager/direction3-build-church.png`

### 4.2 A peace street looks inhabited through the lane

Peace streets show residents, stalls, goods, a far well, lamps, and finished facades through the near, middle, and far lane. Four residents stay the floor. The hum appears only when the drawn street looks busy. Thin and quiet copy stayed. Tap-to-talk, named buildings, and Leave City stayed.

Played: **Wolfbury**, **Coldgate**, and **Kingsstead** each showed four people, stalls, goods, and a far well and lamps. Each City Menu read **The street hums with trade and gossip.** A one-person Wolfbury street read **A few people stand among the stalls, and the lane is still thin.** An empty Wolfbury street read **Stalls and goods stand along the lane, and the street is quiet.** Desktop **Longhollow** showed six people and the same lane finish, and that menu hummed.

`/opt/cursor/artifacts/manager/direction3-build-street-0.png`  
`/opt/cursor/artifacts/manager/direction3-build-street-1.png`  
`/opt/cursor/artifacts/manager/direction3-build-street-2.png`  
`/opt/cursor/artifacts/manager/direction3-build-menu-0.png`  
`/opt/cursor/artifacts/manager/direction3-build-menu-thin.png`  
`/opt/cursor/artifacts/manager/direction3-build-menu-quiet.png`  
`/opt/cursor/artifacts/manager/direction3-build-desktop-street.png`  
`/opt/cursor/artifacts/manager/direction3-build-desktop-menu.png`

### 4.3 The estate room shares the finish of camp and church

Your Estate now opens on a larger hall picture: stone walls, tall windows, banner, hearth, bench, and floor depth. The upgrade sheet stayed. Tavern wood and lamps, and potions cloth and glass, stayed.

Played: phone and desktop Your Estate show the hall under the same sheet. **Build for 400g** stayed on screen. Potions stayed `Buy · 25g`.

`/opt/cursor/artifacts/manager/direction3-build-estate.png`  
`/opt/cursor/artifacts/manager/direction3-build-desktop-estate.png`  
`/opt/cursor/artifacts/manager/direction3-build-tavern.png`  
`/opt/cursor/artifacts/manager/direction3-build-potions.png`

### 4.4 Ruin and chapel marks stay readable under the nameplate

The larger ruin footprint and the three chapel masses stayed. The collapsed chip sits above the mark, so the stone and the chapel stay readable. Chapels now read as churches beside the town house. Names stayed on the map, the HUD, and the LOCATION wing.

Played from one tile away, party off the place: **Ruins near Dunwatch south** and **Ruins near Dunwatch west** read as broken stone under the chip. **Chapel of Mirya · Kingsbury** reads as a hall and a right tower. **Chapel of Mirya · Ashvale** reads as a wider hall and a left tower. **Chapel of Mirya · Kingsholm** reads as twin towers. Each chapel stands as a church beside the town house. Standing at **Chapel of Kethran · Kingsgate**, the HUD wrapped **Chapel of Kethran** and **Kingsgate**, and the LOCATION wing kept the same two lines.

`/opt/cursor/artifacts/manager/direction3-build-ruin-away.png`  
`/opt/cursor/artifacts/manager/direction3-build-ruin-away-chip.png`  
`/opt/cursor/artifacts/manager/direction3-build-ruin-away-b.png`  
`/opt/cursor/artifacts/manager/direction3-build-chapel-away-k0.png`  
`/opt/cursor/artifacts/manager/direction3-build-chapel-away-k0-chip.png`  
`/opt/cursor/artifacts/manager/direction3-build-chapel-away-k1.png`  
`/opt/cursor/artifacts/manager/direction3-build-chapel-away-k1-chip.png`  
`/opt/cursor/artifacts/manager/direction3-build-chapel-away-k2.png`  
`/opt/cursor/artifacts/manager/direction3-build-chapel-away-k2-chip.png`  
`/opt/cursor/artifacts/manager/direction3-build-chapel-away-town.png`  
`/opt/cursor/artifacts/manager/direction3-build-chapel-stand.png`

### 4.5 Phone map labels leave the landmarks visible

Map labels keep the full names, including the chapel town. Labels lift off the ruin, chapel, town, and estate sprites, and they stay off each other when the view is crowded.

Played: around **Coldgate**, **Chapel of Kethran · Kingsgate**, **Ruins near Coldgate**, and the town stayed readable, and those landmarks stayed visible. Desktop glance around **Longhollow** kept the same full names and visible marks.

`/opt/cursor/artifacts/manager/direction3-build-labels-crowd.png`  
`/opt/cursor/artifacts/manager/direction3-build-world.png`  
`/opt/cursor/artifacts/manager/direction3-build-desktop-labels.png`

### 4.6 World inventory returns on one close

World inventory shows **Close** on the left wing. The right wing shows the character name and does not close. Town inventory keeps **Back** and **Close**. The Signature FAB stayed.

Played: Tobias’s world inventory showed **Close** and **Tobias**. Town inventory showed **Back** and **Close**. After Lead, Morna’s world inventory still showed one close.

`/opt/cursor/artifacts/manager/direction3-build-inventory-world.png`  
`/opt/cursor/artifacts/manager/direction3-build-inventory-town.png`  
`/opt/cursor/artifacts/manager/direction3-build-heir-stash.png`

### 4.7 Battle wing captions stay unclipped

On 390×844 the Defend wing shows the full focus line. Attack stayed **A BASIC STRIKE**. Skill cards kept the full short description. Combat rules and the arena stayed. The floor followed the biome.

Played: a Warrior road fight on grass used a green floor. The same fight on sand used a pale sand floor. Both Defend wings read **HALVE DAMAGE, +1 FOCUS**. **Heavy Blow** and **Shield Wall** showed the full skill text.

`/opt/cursor/artifacts/manager/direction3-build-battle-grass.png`  
`/opt/cursor/artifacts/manager/direction3-build-battle-sand.png`

---

## Locks that stayed

- Signature FAB. Town and camp still enter collapsed.
- Named heir, no death picker.
- Class kits, class-locked stash, no auto-wear. Heir slots stayed empty.
- Potions `Buy · 25g`. Buy idle **Try on**.
- Rare-first page 1 only when that stall has Rare+. Coldgate Buy page 1 led with **Rare Steel Armour**. Wolfbury had no Rare+ and led with Uncommon.
- Years Turn leftover list. Finish primary `Lead as {heir}`.
- After Lead, Rare mismatch handover, then **House stash**.

Played: Years Turn ended on **What the last head left**, including **Rare Fine Blade**, and `Lead as Morna`. The handover said **Morna cannot wear Rare Fine Blade. It stays in the House stash.** After Lead, the world wing read **House stash**. Morna’s stash showed **6 in the House stash** and **0 fit Morna**. Fine Blade stayed locked **other class**.

Landed checks that this slice did not reship: tavern and potions finish, larger ruins, distinct chapel masses, larger battle figures, the cave room, the LOCATION wing town, and the Black Spire. This pass opened a marked cave and found **A Crumbling Bridge**. One tile from the Spire, the landmark still read as a tall purple tower.

`/opt/cursor/artifacts/manager/direction3-build-market-buy.png`  
`/opt/cursor/artifacts/manager/direction3-build-market-rare.png`  
`/opt/cursor/artifacts/manager/direction3-build-market-norare.png`  
`/opt/cursor/artifacts/manager/direction3-build-years-turn.png`  
`/opt/cursor/artifacts/manager/direction3-build-handover.png`  
`/opt/cursor/artifacts/manager/direction3-build-after-lead.png`  
`/opt/cursor/artifacts/manager/direction3-build-heir-stash.png`  
`/opt/cursor/artifacts/manager/direction3-build-cave.png`  
`/opt/cursor/artifacts/manager/direction3-build-spire-away.png`

---

The slice is played. Boss Matty grades.
