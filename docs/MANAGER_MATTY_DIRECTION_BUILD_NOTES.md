# Manager Matty direction build notes

**For:** Coordinator, Chatty Matty, Boss Matty  
**From:** Manager Matty  
**Game:** Generations  
**Branch:** `cursor/chatty-matty-systems-5a97`  
**PR:** https://github.com/SiegelingsGame/GenerationsRPG/pull/29  
**Brief:** `docs/CHATTY_MATTY_DIRECTION_BRIEF.md`  
**Review:** `docs/MANAGER_MATTY_DIRECTION_BRIEF_REVIEW.md` (accepted, commit 8b8ec69)  
**Live game:** http://127.0.0.1:8770  
**Viewports:** phone 390×844, desktop glance 1280×800  
**Date:** 22 December 2026  
**Pass:** build only. No score. Boss Matty grades. Bar 95.  
**Git:** left uncommitted, as asked. Not pushed.

Section 6 defaults were used. The two review corrections were applied: street residents stay readable, and the miss was the empty lane and the trade copy; ruins need both a place name and a varied sprite.

---

## What shipped

### 3.1 Street and City Menu

Peace streets now show nearer residents, stalls, goods, a hanging sign, and smoke. The lane, walls, and sky are darker. War, famine, and golden copy stay tied to those eras. Peace copy keeps the hum only when the drawn street has people and trade. A thin street says what it shows.

Played: Kingsport showed residents and trade. City Menu read **The street hums with trade and gossip.** Desktop Bramreach showed the same.

`/opt/cursor/artifacts/manager/direction-build-town-street.png`  
`/opt/cursor/artifacts/manager/direction-build-town-menu.png`  
`/opt/cursor/artifacts/manager/direction-build-desktop-street.png`

### 3.2 Map labels

Place labels stay inside the phone view, clear of the estate card, the HUD, the dock, and Map, Journal, Party, and House. Chapel labels use `Chapel of {god} · {town}`. The church interior keeps the god name. The HUD place wraps so a chapel name stays readable.

Played: founding phone map labels read in full. Desktop glance did not restack them.

`/opt/cursor/artifacts/manager/direction-build-world.png`  
`/opt/cursor/artifacts/manager/direction-build-desktop-world.png`  
`/opt/cursor/artifacts/manager/direction-build-chapel.png`

### 3.3 Three rooms

Tavern is a common room with tables and cups. Potions is a stall counter with bottles. Estate is a House hall with a banner, hearth, and seat. `Buy · 25g` and the estate upgrade sheet stayed.

`/opt/cursor/artifacts/manager/direction-build-tavern.png`  
`/opt/cursor/artifacts/manager/direction-build-market-potions.png`  
`/opt/cursor/artifacts/manager/direction-build-estate.png`

### 3.4 Ruins and chapels

Founding ruins use `Ruins near {nearest town}`, with a compass or a short number when two ruins share that town. Fallen towns keep `Ruins of {town}`. Map, HUD, and Explore card use that name. Ruin sprites vary. Chapel silhouettes vary, and the god glass stays. A cathedral stays the larger town church.

Played: **Ruins near Coldport 2** and **Ruins near Coldport north** showed different names and different ruins. **Chapel of Aurel · Longport** and **Chapel of Aurel · Kingsford** showed different names.

`/opt/cursor/artifacts/manager/direction-build-ruins.png`  
`/opt/cursor/artifacts/manager/direction-build-ruins-pair.png`  
`/opt/cursor/artifacts/manager/direction-build-chapel-pair.png`

### 3.5 Black Spire

The Spire is a taller landmark with a shaft, crown, and crown light. The label stays on the sprite. Explore / Pass through stayed. The tile did not move.

`/opt/cursor/artifacts/manager/direction-build-spire.png`  
`/opt/cursor/artifacts/manager/direction-build-desktop-spire.png`

### 3.6 Years Turn year

The HUD follows the modal year until the skip finishes. Skip still jumps to the finish.

Played: modal **815** and HUD **Spring 815**. After Skip, modal **832**, HUD **Spring 832**, leftover list, and `Lead as Roselia`.

`/opt/cursor/artifacts/manager/direction-build-years-turn.png`  
`/opt/cursor/artifacts/manager/direction-build-years-turn-mid.png`  
`/opt/cursor/artifacts/manager/direction-build-years-turn-skip.png`

### 3.7 Rare handover

After Lead, if an inherited Rare+ piece fails `Equip.canWear`, one Signature card names the heir, the class, and each locked piece. Arranged Match follows. No auto-wear. No picker.

Played: **Roselia leads as Ranger. Roselia cannot wear Rare Fine Blade. It stays in the House stash.** The stash still locked Fine Blade as other class. Worn slots stayed empty.

`/opt/cursor/artifacts/manager/direction-build-handover.png`  
`/opt/cursor/artifacts/manager/direction-build-heir-stash.png`

### 3.8 Market titles

Phone Potions, Buy, and Sell headers wrap so the town name stays. Gold pill stays.

Played: **Kingsport Market** on Potions, Buy, and Sell. Desktop **Bramreach Market**.

`/opt/cursor/artifacts/manager/direction-build-market-potions.png`  
`/opt/cursor/artifacts/manager/direction-build-market-buy.png`  
`/opt/cursor/artifacts/manager/direction-build-market-sell.png`  
`/opt/cursor/artifacts/manager/direction-build-desktop-market.png`

### 3.9 Skill cards

The phone two-line clamp is gone. Skill text was not rewritten. Attack and Defend stayed on the wings.

Played: Heavy Blow, Shield Wall, Aimed Shot, and Volley showed the full short description.

`/opt/cursor/artifacts/manager/direction-build-battle-warrior.png`  
`/opt/cursor/artifacts/manager/direction-build-battle-ranger.png`

### 3.10 Arranged Match

Phone suitor cards are shorter. The next suitor stays above the dock. Three suitors, Marry, and Decline for now stayed on the Signature tray.

Played: Morin in full, Thrara visible above the dock.

`/opt/cursor/artifacts/manager/direction-build-after-lead.png`

### 3.11 Last Stand Skip

During Last Stand, Skip sits below the battle banner, clear of R1 and Esc to skip. Skip still skips.

`/opt/cursor/artifacts/manager/direction-build-opening-skip.png`

### 3.12 Design page

`docs/DESIGN.md` now describes the named heir, the 64×64 map, and the class-wing fight.

---

## Locks that stayed

- Signature FAB.
- Named heir, no death picker.
- Class kits, class-locked stash, no auto-wear.
- Potions `Buy · 25g`. Buy idle **Try on**.
- Rare-first only when that stall has Rare+. Kingsport Buy led with Common because that stall had no Rare+.
- Years Turn leftover list. Lead primary. House stash after Lead.

Left outside this slice: cave card, bright map tone, small battle figures, world-path doubled Close.

---

## Tests

`tests/systems-rarity-market.test.cjs`, `tests/equipment.test.cjs`, and `tests/wow-slice.test.cjs`: 8 passed, 0 failed. Those cover Market, rarity, and succession.

Boss Matty grades the played slice.
