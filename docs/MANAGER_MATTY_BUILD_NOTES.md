# Manager Matty build notes

**Slice:** dynasty inheritance, town markets, rarity gear  
**Cycle:** 2 play-feel repair  
**Branch:** `cursor/chatty-matty-systems-5a97`  
**Date:** 22 December 2026  
**Brief:** `docs/CHATTY_MATTY_CYCLE2_BRIEF.md` plus locks in `docs/MANAGER_MATTY_CYCLE2_REVIEW.md`

Game code is uncommitted. Coordinator handles git.

---

## What shipped

### Rarity

- Every item stores `rarity` and `affixes`, separate from craft `tier` 1–5.
- Tiers: Common, Uncommon, Rare, Epic, Legendary.
- Colors: bone, green, blue, purple, gold. Names and card/slot edges use those colors on Market, stash, worn slots, try-on, and the HUD items pane.
- `Equip.itemDesc()` starts with the rarity name, then stats, affixes, and `tier N`.
- Uncommon stays close to old stats, with +1 on the piece's main combat number. No Uncommon affix.
- Rare: one fight affix. Epic: two affixes, or one stronger affix. Legendary: named, two fight affixes, uncommon in shops.
- Old items missing rarity become Common on load. Save version stays 2.

### Combat

Rare+ affixes hook live battle:

- `+atk` / `+def` / `+mag` add onto the item bonuses combat already sums
- `+STR` / `+AGI` / `+INT` / `+WIL` / `+VIT` apply in `stat()`
- `+% vs undead` uses the existing undead set
- `Venom on hit` applies the existing poison status
- `+% crit` feeds `Battle.physical`
- `+1 focus` raises starting focus, still clamped by `Battle.maxFocus`
- Epic House pieces may also carry `+prestige on deeds`

Try-on stays out of battle. The battle tray still overlays the arena.

### Town markets

- Each town keeps persistent stock, refreshed on the yearly tick.
- Live Market Signature tray tabs: **Potions / Buy / Sell**.
- Buy shows stock, rarity color, who will wear the piece, price, and one reason line such as `Peace prices · Village smith, tier 2`.
- Default wearer is the head when the head can wear the piece. Buy rows say `{name} wears this` or `Goes to stash`.
- Buying takes the stock piece itself. Toast is honest: `{wearer} wears {rarity} {item}.`, or the replaced piece went to stash, or the new piece went to stash.
- Sell buys stash pieces only, cheaper than the buy price. Worn gear is refused. The House heirloom cannot be sold.
- Market Buy FAB: right wing is **Try on** while no stock row is selected. Tapping a row marks it **Selected** with a gold edge and fill, and the wing becomes **Buy · Ng** for that row. Sell stays disabled until a stash row is tapped.
- **Try on & equip** closes Market first, then opens **Wearing** after a successful wear, or **Stash** when a replaced or unworn piece is waiting. Back returns to Market Buy.

### Succession

- Heir naming stays free. No death picker and no inheritance picker.
- On death, before timeskip, the previous head's worn gear moves into the House stash.
- Chronicle: `{heir} inherited {head}'s {rarity} {item}.`
- Years Turn finish shows those inheritance lines in full, then **What the last head left** with each rarity-colored piece, then **Lead as {heir}**. The feed no longer clips `inherited {head}'s` mid-line.
- After Lead, the first heir inventory visit can open **Stash** if inherited pieces are waiting.
- Class mismatch stays in stash. Pieces are never deleted.
- The House heirloom remains its own relic and still grows each generation.

### UI

- Market, inventory, House, heir, and combat stay on the Signature FAB.
- Phone stash cells wrap rarity and affix text.
- Desktop HUD Items keeps slot and name readable.
- Legendary doll trim is present when try-on stays readable.

---

## How to test

Local server:

```bash
python3 -m http.server 8770
```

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

Manual, phone width 390×844:

1. Found or load a House. Walk into a town. Open Market from the street.
2. Confirm tabs Potions / Buy / Sell. Buy a potion. FAB wing should read `Buy · 25g` in Peace.
3. Open Buy with no row tapped. FAB wing reads **Try on**. Tap a stock row. The row shows **Selected**, and the wing becomes `Buy · Ng` for that row.
4. Buy a piece. Confirm gold drops, the piece is kept with its rarity, and the toast names the wearer or the stash.
5. Try on & equip from Buy. Confirm only the inventory tray is visible. A worn buy lands on Wearing. Back returns to Market Buy.
6. Unequip something, open Sell, sell a stash piece, confirm gold rises and sell < buy.
7. Name an heir. Kill the head. Confirm no picker. On Years Turn, read the full inheritance lines and **What the last head left**, then Lead as the heir.
8. Save and reload. Confirm gold, stash, worn gear, rarity, heir.
9. Start a fight. Confirm the battle tray still overlays the arena. Wear a Rare+ piece and watch damage, crit, venom, undead bonus, or starting focus.

Screenshots from this build:

- `/opt/cursor/artifacts/manager/market-buy.png`
- `/opt/cursor/artifacts/manager/market-buy-fab.png`
- `/opt/cursor/artifacts/manager/market-sell.png`
- `/opt/cursor/artifacts/manager/tryon-from-market.png`
- `/opt/cursor/artifacts/manager/stash-rarity.png`
- `/opt/cursor/artifacts/manager/years-turn-inherit.png`

`market-buy-fab.png` is taken after the first stock row is tapped. That row shows **Selected**, and the FAB reads `Buy · 29g` for the selected Leather Boots. With no row tapped, the same Buy tab keeps the wing on **Try on**.

`years-turn-inherit.png` shows the full feed lines `Daiie inherited Tobias's …` and the finish panel **What the last head left**, with **Lead as Daiie** still on screen.

---

## Tests run this cycle

All passed:

- `tests/systems-rarity-market.test.cjs` (rarity, buy/sell, succession, save/load, Market tabs, selected Buy row, Years Turn inheritance visibility, Market-to-inventory stacking)
- `tests/equipment.test.cjs`
- `tests/context-trays.test.cjs`
- `tests/battle-tray-overlay.test.cjs`
- `tests/packs.test.cjs`

---

## Known limits

- No bow-town / robe-town specialty tag this slice. Stock varies by town size, era, and Guard kits.
- Road traders do not buy stash junk.
- Companion deaths do not auto-stash that companion's gear.
- `docs/DESIGN.md` still describes a death picker and spouse regent. Live succession does neither.
- Opening Market away from a town uses the nearest live town's stock.
- Legendary shop stock is rare and kept across yearly restock until sold. Most visits will not show one.
- Years Turn finish puts the inherited pieces at the top of the feed. Later skip events stay below and can be scrolled.

---

## Source ideas rejected for this slice

- CK3 partition, cadet Houses, death pickers, and a cost to change heir
- Bannerlord workshops, grain webs, and caravan arbitrage as the gold engine
- Diablo loot explosions and six-piece sets
- BG3 barter grids, haggling sliders, and gold-dump attitude
- Binding a Legendary stash weapon over the existing House heirloom
- An inheritance offer screen at death, because the heir is often still a child

These would fight Generations' family loop, phone tray, or existing succession.
