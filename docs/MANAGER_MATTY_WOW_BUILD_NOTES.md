# Manager Matty wow build notes

**Slice:** wow pass on Market, Rare+ spectacle, battle gear, and succession handover  
**Branch:** `cursor/chatty-matty-systems-5a97`  
**Date:** 22 December 2026  
**Review:** `docs/MANAGER_MATTY_WOW_REVIEW.md`  
**Brief:** `docs/CHATTY_MATTY_WOW_BRIEF.md`  
**Base:** cycle-2 repair `7d10b73`, review commit `ac986b8`

Game code and tests are uncommitted. Coordinator handles git.

---

## What shipped

### Market

- Buy page 1 leads with Rare+ stock. Paging stays. No second shop menu.
- Rare+ Buy and Sell rows put the rarity word on the name line, for example `Epic Steel Blade`.
- Selected Rare+ rows keep rarity color, the **Selected** word, and a rarity wash. Selected Common and Uncommon keep the gold select.
- Rare+ buy toasts stay honest and take the rarity color. Inventory does not auto-open.
- Buy and Sell reason lines start with `{Town} stall`. A specialty chip appears only when it fits on that line.
- A short stall banner is allowed on Buy and Sell. On 390×844 the banner drops when four rows, prices, wearer lines, and affixes need the space. The live Buy tray kept four rows and skipped the banner.
- Potions still shows the stall and `Buy · 25g` in Peace. Buy idle FAB stays **Try on**. Selected Buy stays **Buy · Ng**.

### Figure and battle

- Rare and Epic try-on dolls use a rarity-colored rim and a small pip. Legendary gold rim stays. The sprite is not retinted.
- Battle figures get a small Rare+ pip. The arena stays clear.
- The battle tray adds one line under the fighter name, for example `Rare Steel Blade · Venom on hit`.
- Venom and CRIT floats stay. An undead hit that used `gearUndead` floats `vs undead`.
- Attack and Defend stay on the Signature wings.

### Succession

- After Years Turn finish, the FAB right wing is `Lead as {heir}`. Inherited Rare+ names stay on **What the last head left**.
- After Lead, the stash toast waits until the world is visible. If Arranged Match or a death notice opens first, the toast waits until that tray closes.
- Until the first inventory visit, the world-map right wing is **House stash**. Town, battle, Market, and match keep their own primaries.
- Opening House stash uses the existing Stash landing. Inherited gear is not auto-worn. Heir slots stay empty.

### Locks kept

Named heir, free heir naming, no death picker, no inheritance picker, rarity distinct from tier, buy/sell, Rare+ fight hooks, Signature FAB, Potions / Buy / Sell, select-then-Buy, honest toast, stash wrap, no auto-open inventory after every buy, no auto-wear inherited gear, unsellable heirloom, save version 2.

---

## Screenshots

- `/opt/cursor/artifacts/manager/wow-market-buy.png`
- `/opt/cursor/artifacts/manager/wow-market-rare-selected.png`
- `/opt/cursor/artifacts/manager/wow-rare-tryon.png`
- `/opt/cursor/artifacts/manager/wow-battle-gear.png`
- `/opt/cursor/artifacts/manager/wow-years-lead-fab.png`
- `/opt/cursor/artifacts/manager/wow-world-stash.png`

On the phone Buy tray, page 1 opens with Epic Steel Blade and Rare Silver Ring. The selected Epic row stays purple. The stall banner is skipped so four rows and the affix stay visible. Try-on shows the blue Rare rim. Battle names the Rare blade and Venom on hit. Years Turn finish FAB reads `Lead as Daiie`. After the handover, the toast says the pieces wait in the House stash and the world wing reads **House stash**.

---

## Tests

All passed:

```bash
NODE_PATH=/tmp/chatty-tools/node_modules GAME_TEST_URL=http://127.0.0.1:8770 \
  node --test --test-concurrency=1 \
  tests/wow-slice.test.cjs \
  tests/systems-rarity-market.test.cjs \
  tests/equipment.test.cjs \
  tests/context-trays.test.cjs \
  tests/battle-tray-overlay.test.cjs \
  tests/packs.test.cjs
```

`tests/wow-slice.test.cjs` covers selected Rare wrap, Rare+ page-1 lead, battle gear line, finish Lead FAB, post-Lead stash toast, and save/load rarity. Cycle-1 and cycle-2 tests stayed green, including Potions `Buy · 25g`.

---

## Research re-check

Against `docs/CHATTY_MATTY_KNOWLEDGE_NOTE.md` and `docs/BOSS_MATTY_GRADE_CYCLE_2.md`:

- Already shipped before this pass: rarity colors, Rare+ fight hooks, town stock, buy/sell, named heir, Years Turn inheritance panel, Signature FAB, honest toast, stash wrap, Legendary rim.
- This wow slice: Rare+ page-1 lead, selected rarity color, colored Rare+ toast, town stall reason, Rare/Epic rim and pip, battle gear line, finish Lead FAB, post-Lead toast, world House stash wing.
- Left out: stall banner on the phone Buy tray, because four rows needed the space. Specialty chip only when the reason line stays one line. No picker, no combat rewrite, no auto-wear, no second dock.

---

## Known limits

- Phone Buy and Sell skip the stall banner when four rows need the height. Potions still shows the full stall.
- A full inherited kit can still put the Lead button below the fold. The finish FAB is Lead, and the Rare+ names stay visible.
- The battle gear line names the strongest Rare+ piece and a count when more than one is worn.
