# Manager Matty direction build 2 notes

**For:** Coordinator, Chatty Matty, Boss Matty  
**From:** Manager Matty  
**Game:** Generations  
**Branch:** `cursor/chatty-matty-systems-5a97`  
**PR:** https://github.com/SiegelingsGame/GenerationsRPG/pull/29  
**HEAD before this pass:** `a2a8fba`  
**Brief:** `docs/CHATTY_MATTY_DIRECTION_BRIEF_2.md`  
**Review:** `docs/MANAGER_MATTY_DIRECTION_BRIEF_2_REVIEW.md` (accepted, with three live corrections)  
**Grade:** `docs/BOSS_MATTY_GRADE_DIRECTION_2.md` (82, FAIL)  
**Live game:** http://127.0.0.1:8770  
**Viewports:** phone 390×844, desktop glance 1280×800  
**Date:** 23 December 2026  
**Pass:** build only. No score. Boss Matty grades. Bar 95.  
**Git:** game edits and these notes left uncommitted, as asked. Not pushed.

Section 7 defaults were used. The three review corrections were applied: chapel mass changed from two hall-and-tower kinds and one two-pillar kind; after the ship the thin peace towns show a busy street and those City Menus hum; the opened cave is a room for the current room’s subject.

Silhouette shots hid the nearby-place chip so the mark could be judged from one tile away, with the party off the place. The live chip still appears in play.

---

## What shipped

### 4.1 Peace street and hum

Every live town now keeps four adult residents. Peace streets show readable people and trade through the near and middle lane. The hum appears only when the drawn street has several people and visible trade. A street with one figure stays thin. Stalls with no people stay quiet. Tap-to-talk, named buildings, the darker street, and Leave City stayed.

Played: founding towns each had 4 adults. **Wolfford** showed 4 people and stalls. The City Menu read **The street hums with trade and gossip.** **Ironmere** showed 5 people and the same hum. A one-person street read **A few people stand among the stalls, and the lane is still thin.** A stall street with no people read **Stalls and goods stand along the lane, and the street is quiet.** Desktop **Fairgate** showed 5 people and the hum.

`/opt/cursor/artifacts/manager/direction2-build-street-a.png`  
`/opt/cursor/artifacts/manager/direction2-build-menu-a.png`  
`/opt/cursor/artifacts/manager/direction2-build-street-b.png`  
`/opt/cursor/artifacts/manager/direction2-build-menu-b.png`  
`/opt/cursor/artifacts/manager/direction2-build-desktop-street.png`  
`/opt/cursor/artifacts/manager/direction2-build-desktop-menu.png`

### 4.2 Tavern, potions, and estate

The three rooms still tell apart. Tavern is wood and warm lamps. Potions is cloth, glass, and a counter. Estate is stone, windows, a banner, and a hearth. `Buy · 25g`, the estate sheet, and the Signature tray stayed.

Played: Dunreach tavern, potions, and Your Estate each read as a finished place beside camp and the chapel interior.

`/opt/cursor/artifacts/manager/direction2-build-tavern.png`  
`/opt/cursor/artifacts/manager/direction2-build-potions.png`  
`/opt/cursor/artifacts/manager/direction2-build-estate.png`  
`/opt/cursor/artifacts/manager/direction2-build-camp.png`  
`/opt/cursor/artifacts/manager/direction2-build-church.png`  
`/opt/cursor/artifacts/manager/direction2-build-market-buy.png`

### 4.3 Ruin sprites

Ruin marks are larger broken stone, with a footprint closer to a town house. The three kinds still vary. Names stay on the map, the HUD, and the Explore card.

Played from one tile away, party off the ruin: **Ruins near Ashmere east** read as a broken tower. **Ruins near Ashmere south** read as two broken towers and a lintel. Both names stayed distinct. The Black Spire stayed the larger landmark.

`/opt/cursor/artifacts/manager/direction2-build-ruins-away.png`  
`/opt/cursor/artifacts/manager/direction2-build-ruins-away-b.png`

### 4.4 Two chapels

Kind 0 is a hall and a right tower. Kind 1 is a wider hall, a left tower, and a porch. Kind 2 is twin unequal towers. God glass is large enough to see. A cathedral stays the larger town church. Map names stay `Chapel of {god} · {town}`.

Played from one tile away, party off the church: **Chapel of Mirya · Ashhollow** read as hall and right tower with blue glass. **Chapel of Mirya · Ashmere** read as a wider hall and left tower. **Chapel of Sylwen · Northford** read as twin towers. Two Mirya chapels looked different before the labels. A size-4 **Elmwick** drew **Cathedral of Sylwen**, taller and larger than **Chapel of Mirya · Goldhollow**.

`/opt/cursor/artifacts/manager/direction2-build-chapel-away-a.png`  
`/opt/cursor/artifacts/manager/direction2-build-chapel-away-b.png`  
`/opt/cursor/artifacts/manager/direction2-build-chapel-away-c.png`  
`/opt/cursor/artifacts/manager/direction2-build-chapel-away-god.png`  
`/opt/cursor/artifacts/manager/direction2-build-cathedral-away.png`  
`/opt/cursor/artifacts/manager/direction2-build-chapel-away-town.png`

### 4.5 World map tone

Terrain, rivers, and roads are darker toward the HUD, camp, and church. Biomes, labels, towns, ruins, chapels, the estate, and the Spire stay findable.

Played: the phone map after founding reads as the same dusk realm as the gothic HUD. Desktop glance keeps that tone. Labels stay readable.

`/opt/cursor/artifacts/manager/direction2-build-world.png`  
`/opt/cursor/artifacts/manager/direction2-build-desktop-world.png`

### 4.6 Battle figures

Phone figures are larger. The arena, tray, Attack, Defend, and full skill text stayed. Combat was not rewritten.

Played: Tobias, the Bandit, and the Wolf read at a glance. **Heavy Blow** and **Shield Wall** showed the full short description.

`/opt/cursor/artifacts/manager/direction2-build-battle.png`

### 4.7 Opened cave

Entering a cave opens a stone room with the current room’s subject. Actions, Turn back, and the Signature tray stayed.

Played: the first room opened **A Forgotten Chest**, with the chest on screen, **Open it**, and **Turn back**. Turn back left the cave. A spring room opened **A Clear Spring**, with the well on screen and **Drink and rest**.

`/opt/cursor/artifacts/manager/direction2-build-cave.png`  
`/opt/cursor/artifacts/manager/direction2-build-cave-spring.png`

### 4.8 World inventory close and LOCATION wing

World inventory returns on one close. The left wing says **Close**. Town inventory keeps **Back** and **Close**. The LOCATION wing keeps the full chapel name, including the town.

Played: world inventory showed **Close** and **Close**. Town inventory showed **Back** and **Close**. Standing at **Chapel of Aurel · Stonehollow**, the HUD wrapped the full name and the LOCATION wing showed **Chapel of Aurel** and **Stonehollow**. Standing at **Cathedral of Oss · Oakwatch**, the wing showed **Cathedral of Oss** and **Oakwatch**.

`/opt/cursor/artifacts/manager/direction2-build-inventory-world.png`  
`/opt/cursor/artifacts/manager/direction2-build-inventory-town.png`  
`/opt/cursor/artifacts/manager/direction2-build-chapel-stand-long.png`  
`/opt/cursor/artifacts/manager/direction2-build-cathedral-stand.png`

---

## Locks that stayed

- Signature FAB. Town and camp still enter collapsed.
- Named heir, no death picker.
- Class kits, class-locked stash, no auto-wear. Heir slots stayed empty.
- Potions `Buy · 25g`. Buy idle **Try on**. Dunreach Buy page 1 led with **Rare Leather Boots**.
- Years Turn leftover list. Finish primary `Lead as {heir}`.
- After Lead, Rare mismatch handover, then Arranged Match, then **House stash**.

Played: Years Turn ended on **What the last head left**, including **Rare Fine Blade**, and `Lead as Zugra`. The handover said **Zugra cannot wear Rare Fine Blade. It stays in the House stash.** After Lead, the world wing read **House stash**. Zugra’s stash showed **4 in the House stash** and **0 fit Zugra**. Fine Blade stayed locked **other class**.

`/opt/cursor/artifacts/manager/direction2-build-years.png`  
`/opt/cursor/artifacts/manager/direction2-build-handover.png`  
`/opt/cursor/artifacts/manager/direction2-build-after-lead.png`  
`/opt/cursor/artifacts/manager/direction2-build-heir-stash.png`  
`/opt/cursor/artifacts/manager/direction2-build-market-buy.png`

---

## Tests

`tests/systems-rarity-market.test.cjs`, `tests/equipment.test.cjs`, and `tests/wow-slice.test.cjs`: 8 passed, 0 failed.

The slice is played. Boss Matty grades.
