# Boss Matty grade cycle 2

**Build:** `cursor/chatty-matty-systems-5a97` at `7d10b73`  
**Date:** 22 December 2026  
**Rubric:** `docs/BOSS_MATTY_RUBRIC.md`  
**Cycle 1:** `docs/BOSS_MATTY_GRADE_CYCLE_1.md` (91, FAIL)  
**Cycle 2 brief / review:** `docs/CHATTY_MATTY_CYCLE2_BRIEF.md`, `docs/MANAGER_MATTY_CYCLE2_REVIEW.md`  
**Score:** **97 / 100**  
**Result:** **PASS** (acceptance requires a score above 95)  
**Wow verdict:** **Correct and more alive. Not a spectacle.**

Game code was not edited. This cycle grades the handed-over repair only.

---

## Verdict

Cycle 2 fixed the cycle-1 play failures without giving back the slice. Buying tells the truth. Try on from Market lands on the worn piece, or on the stash that holds what came off. Phone stash cells show the affix. Market Buy FAB is **Try on** until a row is selected, then **Buy · Ng**. The head wears a bought piece when the head can. Years Turn shows what the last head left. Desktop Items is readable.

The original slice still holds: rarity colors, buy/sell, town stock, Rare venom in a fight, named heir, Signature trays, save/load. Required tests passed 8/8. No hard cap fired.

The wow bar is separate from the 95 bar. This build is no longer a systems patch with dishonest UI. It is a readable shop visit and a visible handover. It does not wow. The market is still a paged list. Combat juice is still the existing battle tray plus a Venom float. Rarity spectacle is color, wrap, and a gold Legendary trim, not a new visual language.

---

## Category scores

| Category | Score | Notes |
|---|---:|---|
| Player-intent fit | 14 / 14 | Dynasty, shops, and rarity are in the playable loop and still feel like Generations. |
| Dynasty / succession | 15 / 16 | Named heir, no picker, inheritance lines, **What the last head left**, heir stash landing. Heir still starts with empty slots by lock. |
| Economy / shops | 17 / 18 | Town stock, honest buy, cheaper sell, wearer labels, FAB Buy/Sell. Towns still lack a specialty tag. |
| Rarity gear | 16 / 16 | Rarity is stored, colored, distinct from tier, and readable on Market, stash, worn, try-on, and HUD. Legendary trim is present. |
| UI / phone readability | 11 / 12 | 390×844 Market, stash, Years Turn, and FAB work. Selected Buy rows with wearer chips are tight, still usable. |
| Regressions | 10 / 10 | Founding, town street, equipment, FAB, battle overlay, succession, and save/load held. No page errors on the tested flows. |
| Tests | 8 / 8 | Required suite passed. |
| Save compatibility | 6 / 6 | Gold, stash, worn rarity, head, and town stock survived reload. Old items became Common. |
| **Total** | **97 / 100** | **PASS** |

---

## Cycle-1 dislikes, retested

| Cycle-1 dislike | Cycle-2 result |
|---|---|
| Buy toast said the piece went to stash after auto-equip | **Fixed.** Empty slot: `Urgul wears Common Copper Ring.` Replace: `Mara wears Steel Blade. Iron Blade went to the House stash.` |
| Try on from Market opened an empty stash | **Fixed.** After a wear-only buy, Try on opened Urgul **Wearing** with Copper Ring on the ring slot. After a replace buy, Try on opened **Stash** with the old Iron Blade. |
| Phone stash ellipsized affixes | **Fixed.** Epic Fine Axe shows `+8 atk · +6% crit · +1 AGI`. Legendary Crown of the Ford shows `+5 def · +1 WIL`. Epic Gold Ring wraps `+8% vs undead · +1 focus`. |
| Market Buy FAB was Close | **Fixed.** Idle Buy wing is **Try on**. Selected Copper Ring wing is **Buy · 16g**. Sell idle wing is disabled **Sell**. Selected Rare Steel Armour wing is **Sell · 92g**. |
| Auto-equip picked the first Guard member | **Fixed.** Head Urgul wore the Copper Ring. Buy rows say `Urgul wears this`. |
| Years Turn hid inherited gear | **Fixed.** Feed shows `Fenly inherited Tamys's Rare Father Blade.` Finish panel **What the last head left** lists Uncommon Steel Armour and Rare Father Blade. |
| Desktop Items pane cramped, slot ran into name | **Fixed.** Slot, name, rarity, and `VENOM ON HIT` sit on separate lines. |

---

## Original slice, retested

- Founded a House, entered a town street, opened Market.
- Potions FAB still `Buy · 25g` in Peace.
- Bought gear. Gold dropped by the listed price. Rarity survived.
- Sold Rare Steel Armour for 92g. Gold 900 → 992. Sell < buy. Piece left stash.
- Rarity colors on Market, stash, worn, try-on, HUD.
- Rare venom blade applied poison and a `Venom` float.
- Named heir Fenly. Death used no picker. House continued as generation 2.
- Save / Continue kept gold 1622, stash rarities, worn rare piece, head Fenly, town stock ids.
- Battle tray overlayed the arena on phone and desktop, Attack / Defend present.
- No page errors.

Automated:

```bash
NODE_PATH=/tmp/chatty-tools/node_modules GAME_TEST_URL=http://127.0.0.1:8770 \
  node --test --test-concurrency=1 \
  tests/systems-rarity-market.test.cjs \
  tests/equipment.test.cjs \
  tests/context-trays.test.cjs \
  tests/battle-tray-overlay.test.cjs \
  tests/packs.test.cjs
```

Result: **8 passed, 0 failed**.

---

## Wow verdict

| Surface | Verdict |
|---|---|
| Market feel | Clear and honest. Select a row, see who wears it, buy from the FAB. Still a paged list, not a merchant scene. |
| Rarity spectacle | Colors and full affixes now read on a phone. Legendary gold trim is visible on try-on. Not a loot fantasy. |
| Combat juice | Rare venom changes the fight. Battle tray still overlays the arena. No new combat spectacle. |
| Succession drama | Best new beat. Years Turn names the inherited pieces in rarity color. Still no death picker, as locked. |
| FAB polish | Market Buy/Sell finally have a real primary. Potions still `Buy · 25g`. |

**Overall: correct and more alive. Not a spectacle.** That is enough to pass 95. It is not a reason to call the build exciting beyond the repaired play feel.

---

## What I liked

- The cycle-1 lies and dead ends are gone.
- Phone stash is a one-column wrap, and the affix is readable.
- Years Turn finally shows the handover.
- Head-default wear and wearer chips stay on the Market tray.
- Legendary Hearthguard Plate try-on uses a gold name and gold doll rim.
- Tests stayed green.

---

## Remaining nits, not enough to fail

- Towns still have no bow/robe specialty. Stock varies by size and era.
- Market Buy rows with Selected, wearer line, chips, and price are dense on 390×844.
- Combat juice is unchanged except the Rare+ hooks that already landed in cycle 1.
- Years Turn can still be skipped. The finish panel is there if the player stays.

These do not reopen the cycle-1 fails.

---

## Screenshots

Phone:

- `/opt/cursor/artifacts/boss/cycle2/phone-world.png`
- `/opt/cursor/artifacts/boss/cycle2/phone-town-street.png`
- `/opt/cursor/artifacts/boss/cycle2/phone-market-potions.png`
- `/opt/cursor/artifacts/boss/cycle2/phone-market-buy-idle.png`
- `/opt/cursor/artifacts/boss/cycle2/phone-market-buy-selected.png`
- `/opt/cursor/artifacts/boss/cycle2/phone-after-buy.png`
- `/opt/cursor/artifacts/boss/cycle2/phone-tryon-from-market.png`
- `/opt/cursor/artifacts/boss/cycle2/phone-replace-buy.png`
- `/opt/cursor/artifacts/boss/cycle2/phone-tryon-after-replace.png`
- `/opt/cursor/artifacts/boss/cycle2/phone-stash-rarities.png`
- `/opt/cursor/artifacts/boss/cycle2/phone-market-sell-selected.png`
- `/opt/cursor/artifacts/boss/cycle2/phone-after-sell.png`
- `/opt/cursor/artifacts/boss/cycle2/phone-hud-items.png`
- `/opt/cursor/artifacts/boss/cycle2/phone-house-heir.png`
- `/opt/cursor/artifacts/boss/cycle2/phone-years-turn.png`
- `/opt/cursor/artifacts/boss/cycle2/phone-heir-inventory.png`
- `/opt/cursor/artifacts/boss/cycle2/phone-legendary-tryon.png`
- `/opt/cursor/artifacts/boss/cycle2/phone-battle-ready.png`
- `/opt/cursor/artifacts/boss/cycle2/phone-after-load.png`

Desktop:

- `/opt/cursor/artifacts/boss/cycle2/desktop-market-buy.png`
- `/opt/cursor/artifacts/boss/cycle2/desktop-market-buy-selected.png`
- `/opt/cursor/artifacts/boss/cycle2/desktop-hud-items.png`
- `/opt/cursor/artifacts/boss/cycle2/desktop-battle-ready.png`
