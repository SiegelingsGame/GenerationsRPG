# Boss Matty grade cycle 1

**Build:** `cursor/chatty-matty-systems-5a97` at `e77aa20`  
**Date:** 22 December 2026  
**Rubric:** `docs/BOSS_MATTY_RUBRIC.md`  
**Brief / locks:** `docs/CHATTY_MATTY_REFINED_BRIEF.md`, `docs/MANAGER_MATTY_REVIEW.md`  
**Score:** **91 / 100**  
**Result:** **FAIL** (acceptance requires a score above 95)

Game code was not edited. This cycle grades the handed-over build only.

---

## Verdict

The slice is real and playable. Town Market now has Potions / Buy / Sell, items carry rarity separate from tier, Rare+ affixes hook battle, and succession stashes the dead head's worn gear with no death picker. The required automated suite passed.

It does **not** clear the above-95 bar. Phone stash cells hide affixes, buying lies about the stash, Try on from Market opens an empty stash after auto-equip, and Market Buy leaves the FAB right wing on Close. Those are play problems, not paper problems. A 96 also needs cleaner handover and shop feel than this cycle showed.

No hard cap fired. Buy and sell work. Rarity is a real axis. Succession continues the House. Saves hold. Signature trays still own Market, inventory, House, heir, and battle. A Rare venom blade applied poison in a fight. The score stays under 96 because the category marks are not high enough.

---

## Category scores

| Category | Score | Notes |
|---|---:|---|
| Player-intent fit | 13 / 14 | All three pillars are in the loop and still feel like Generations. Dynasty handover is thinner than the CK3 feeling the player asked for. |
| Dynasty / succession | 14 / 16 | Named heir wins, no picker, worn gear goes to stash, chronicle names the inheritance, House continues. After the timeskip the player is not shown what was inherited. |
| Economy / shops | 16 / 18 | Town stock, buy, sell, cheaper sell prices, era/size reason line. Buy toast and auto-equip target are wrong or opaque. |
| Rarity gear | 15 / 16 | Rarity is stored, colored, and distinct from tier on Market, stash, worn, try-on, and HUD. Phone stash descriptions ellipsize the affix. |
| UI / phone readability | 10 / 12 | Usable on 390×844 and desktop. Stash truncation, empty Try-on landing, and Buy-tab FAB Close keep this off full marks. |
| Regressions | 9 / 10 | Founding, town street, equipment, FAB, battle overlay, and save/load still work. No page errors on the tested flows. |
| Tests | 8 / 8 | Required suite passed: rarity/market, equipment, context trays, battle overlay, packs. |
| Save compatibility | 6 / 6 | Gold, stash, rarity, head, and town stock survived reload. Old items without rarity became Common. Missing town stock regenerated. Save version stays 2. |
| **Total** | **91 / 100** | **FAIL** |

---

## What was tested

Local server: `python3 -m http.server 8770` (already running). Viewports: 390×844 and 1280×800.

Manual / scripted play:

1. Found a House with Random Lineage, skip opening, Begin the line.
2. Enter a town street and open Market from the street.
3. Potions tab, FAB `Buy · 25g`, potion count 3 → 4, gold 150 → 125.
4. Buy tab: stock, rarity words, Fits names, prices, `Peace prices · Town smith, tier 2`.
5. Bought pieces. Gold dropped by the listed buy price. Bought Rare Studded Boots auto-equipped and kept `rarity: rare`.
6. Sold a stash Hide Jerkin for 18g after unequip. Listed buy value 45g. Sell < buy. Gold rose.
7. Try on from Market: one inventory tray, no Market title bleed, Back returned to Market Buy.
8. Wore a Rare Hardened Leather. Name and slot edge were blue. Try-on preview used the same color.
9. HUD Items pane showed `RARE · +7 ATK · VENOM ON HIT · TIER 3` in blue.
10. House → Heir on the Signature tray. Named heir Draka.
11. Rare venom blade: `Battle.damage` applied poison and a `Venom` float. `+1 STR` raised unit ATK. Focus affix raised starting focus.
12. Battle tray overlayed the arena on phone and desktop, with Attack / Defend and Signature cards.
13. Debug death: no heir picker, Years Turn timeline, generation 2, Father Blade rare piece in stash, chronicle `inherited`.
14. Save / Continue kept gold, stash ids and rarities, head, and town stock ids.
15. Old item `{name: Steel Helm}` loaded as Common with empty affixes.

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

## What I liked

- Market is no longer a next-tier vending machine. Buy shows mixed stock, including Rare pieces such as Adept Robe with `+1 WIL`.
- Rarity colors read on a phone: Common bone, Uncommon green, Rare blue, Epic purple, Legendary gold.
- Sell works from stash only. Worn gear is refused. Sell prices are lower than buy prices.
- Market-to-inventory stacking is fixed: one tray, Back returns to Buy.
- Rare+ combat hooks are live. Venom showed in battle FX. STR, focus, crit, and undead bonuses attach to the unit.
- Succession keeps the current no-picker rule and finally moves worn gear off the corpse.
- Signature FAB still owns town, Market, inventory, House, heir, and battle.
- Tests for the new slice exist and passed.

---

## What I disliked

1. **Buy toast lies.** After buying Leather Boots or Copper Amulet onto an empty slot, the toast said the piece went to the House stash. The piece was worn. Stash stayed empty. See `js/main.js` `Game.buyTownItem`.
2. **Try on from Market opens an empty stash.** `UI.showMarket` calls `showInventory(..., 'stash')`. After auto-equip the player sees `0 in the House stash` even though the bought Rare boots are on a Guard member. Screenshot: `/opt/cursor/artifacts/boss/phone-tryon-from-market.png`.
3. **Phone stash hides affixes.** `.inv2-cell small` is nowrap ellipsis. Epic Fine Bow read `Epic · +7 atk · …`. Legendary Road Hood read `Legendary · +…`. The fight text the player needs is cut off. Screenshot: `/opt/cursor/artifacts/boss/phone-stash-rarities.png`.
4. **Market Buy FAB is Close.** Potions correctly offers `Buy · 25g`. Buy and Sell leave the right wing as Close. The player cannot buy from the dock.
5. **Auto-equip picks the first Guard member who can wear the piece**, not a chosen wearer. A Rare boot bought in town can land on Daisy while the head is someone else.
6. **Succession inheritance is easy to miss.** Gear reaches stash and the chronicle, but the Years Turn screen never shows the inherited pieces. After timeskip the heir starts with empty slots unless the player opens stash.
7. **Desktop HUD Items pane is cramped.** Rarity is present, but the pane is a tiny overlay. Screenshot: `/opt/cursor/artifacts/boss/desktop-hud-items.png`.
8. **Legendary look stops at color.** Road Hood is gold text. The 2.5D doll does not change. The review allowed this for the slice; it still keeps rarity from feeling special on the figure.

---

## Concrete improvements for the next research pass

Chatty Matty should treat these as the cycle-1 packet:

1. Make the buy toast tell the truth: worn, or stashed, and on whom.
2. After Market → Try on, open the Wearing tab or the stash that actually holds the new or replaced piece. Do not land on an empty stash.
3. Let phone stash cells show rarity plus the affix, wrapping or using a second line instead of ellipsis.
4. Put a real Buy action on the Market Buy FAB when a stock piece can be bought, or keep Try on as the right wing. Close is the wrong primary.
5. Ask who wears a bought piece, or default to the head when the head can wear it.
6. After succession, surface the inherited stash on the Years Turn screen or the first heir inventory visit.
7. Keep rarity colors, buy/sell, town stock, and Rare+ fight hooks. Do not trade those away to fix the UI nits.
8. Optional if the tray stays readable: a Legendary trim on the doll.

A later build can score above 95 only if those play problems are gone **and** buy/sell, rarity, succession, FAB, combat, and phone readability all still hold.

---

## Screenshots

Phone:

- `/opt/cursor/artifacts/boss/phone-world.png`
- `/opt/cursor/artifacts/boss/phone-town-street.png`
- `/opt/cursor/artifacts/boss/phone-market-potions.png`
- `/opt/cursor/artifacts/boss/phone-market-after-potion.png`
- `/opt/cursor/artifacts/boss/phone-market-buy.png`
- `/opt/cursor/artifacts/boss/phone-market-after-buy.png`
- `/opt/cursor/artifacts/boss/phone-tryon-from-market.png`
- `/opt/cursor/artifacts/boss/phone-back-to-market.png`
- `/opt/cursor/artifacts/boss/phone-market-sell.png`
- `/opt/cursor/artifacts/boss/phone-market-sell-stocked.png`
- `/opt/cursor/artifacts/boss/phone-after-sell.png`
- `/opt/cursor/artifacts/boss/phone-inventory-worn.png`
- `/opt/cursor/artifacts/boss/phone-tryon-rare.png`
- `/opt/cursor/artifacts/boss/phone-worn-rare.png`
- `/opt/cursor/artifacts/boss/phone-stash-rarities.png`
- `/opt/cursor/artifacts/boss/phone-hud-items.png`
- `/opt/cursor/artifacts/boss/phone-house-heir.png`
- `/opt/cursor/artifacts/boss/phone-battle-ready.png`
- `/opt/cursor/artifacts/boss/phone-succession.png`
- `/opt/cursor/artifacts/boss/phone-after-load.png`

Desktop:

- `/opt/cursor/artifacts/boss/desktop-market-potions.png`
- `/opt/cursor/artifacts/boss/desktop-market-buy.png`
- `/opt/cursor/artifacts/boss/desktop-market-sell.png`
- `/opt/cursor/artifacts/boss/desktop-inventory.png`
- `/opt/cursor/artifacts/boss/desktop-battle-ready.png`
- `/opt/cursor/artifacts/boss/desktop-hud-items.png`

Intro frames `/opt/cursor/artifacts/boss/phone-battle.png`, `desktop-battle.png`, and `phone-battle-venom.png` caught battle transitions. The ready-state battle shots are the ones that show the overlay.
