# Manager Matty build notes

**Slice:** dynasty inheritance, town markets, rarity gear  
**Branch:** `cursor/chatty-matty-systems-5a97`  
**Date:** 22 December 2026  
**Brief:** `docs/CHATTY_MATTY_REFINED_BRIEF.md` plus locks in `docs/MANAGER_MATTY_REVIEW.md`

Game code is uncommitted. Coordinator handles git.

---

## What shipped

### Rarity

- Every item now stores `rarity` and `affixes`, separate from craft `tier` 1–5.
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
- Live Market Signature tray tabs: **Potions / Buy / Sell**. Per-Guard next-tier smith tabs are gone.
- Buy shows stock, rarity color, who can wear the piece, price, and one reason line such as `Peace prices · Village smith, tier 2`.
- Buying takes the stock piece itself, puts it in the House stash, then auto-equips if a Guard member can wear it. The old worn piece goes to stash and a toast says so.
- Sell buys stash pieces only, cheaper than the buy price. Worn gear is refused. The House heirloom is not a stash item and cannot be sold.
- Armory and estate still cap max shop tier.
- Era, prosperity, and House reputation nudge prices by a capped percent.
- Town potion base stays 25g in Peace. Famine 35g, War 28g, Golden Age 22g.
- Road traders stay buy-only and cheaper. Gear they sell keeps the offered piece, including rarity.
- Try on & equip remains one tap from Buy.

### Succession

- Heir naming stays free. No death picker.
- On death, before timeskip, the previous head's worn gear moves into the House stash.
- Chronicle: `{heir} inherited {head}'s {rarity} {item}.`
- Class mismatch stays in stash. Pieces are never deleted.
- The House heirloom remains its own relic and still grows each generation.
- A leftover `opening` reference in `Game.succession()` crashed death. That stray line is gone so the House can continue.

### UI

- Market, inventory, House, heir, and combat stay on the Signature FAB.
- Phone 390×844 Market Buy shows Potions / Buy / Sell, rarity colors, and the price reason.
- **Try on & equip** closes the Market tray first, then opens inventory. Back from that inventory returns to Market Buy. Market header and Sell text do not show through the stash.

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
3. Open Buy. Confirm rarity colors, `Fits {name}`, prices, and the reason line.
4. Buy a piece. Confirm gold drops, the piece is kept with its rarity, and any replaced worn piece is toasted into the stash.
5. Try on & equip from Buy. Confirm only the inventory tray is visible, with no Market title or Sell warning behind it. Back returns to Market Buy. Class kits still reject the wrong piece.
6. Unequip something, open Sell, sell a stash piece, confirm gold rises and sell < buy.
7. Name an heir. Kill the head in a debug death or play until death. Confirm no picker, timeskip, and the old head's worn gear in stash with a chronicle line.
8. Save and reload. Confirm gold, stash, worn gear, rarity, heir.
9. Start a fight. Confirm the battle tray still overlays the arena. Wear a Rare+ piece and watch damage, crit, venom, undead bonus, or starting focus.

Screenshots from this build:

- `/opt/cursor/artifacts/manager/market-buy.png`
- `/opt/cursor/artifacts/manager/market-sell.png`
- `/opt/cursor/artifacts/manager/stash-rarity.png`
- `/opt/cursor/artifacts/manager/worn-rarity.png`

---

## Tests run this cycle

All passed:

- `tests/systems-rarity-market.test.cjs` (rarity, buy/sell, succession, save/load, Market tabs, Market-to-inventory stacking)
- `tests/equipment.test.cjs`
- `tests/context-trays.test.cjs`
- `tests/battle-tray-overlay.test.cjs`
- `tests/packs.test.cjs`

`tests/equipment.test.cjs` was updated for the live founding tray (`Begin the line`) and the live inventory screen. `tests/context-trays.test.cjs` now falls back to Google Chrome when Chromium is not at `/usr/bin/chromium`. Peace potion buys still expect `Buy · 25g`.

---

## Known limits

- No bow-town / robe-town specialty tag this slice. Stock varies by town size, era, and Guard kits.
- Legendary figure tint/trim is not drawn on the 2.5D doll. Rarity is color on name and slot.
- Road traders do not buy stash junk.
- Companion deaths do not auto-stash that companion's gear.
- `docs/DESIGN.md` still describes a death picker and spouse regent. Live succession does neither.
- Phone stash cells ellipsize long affix text. Rarity color and the rarity word still show.
- Opening Market away from a town uses the nearest live town's stock.
- Legendary shop stock is rare and kept across yearly restock until sold. Most visits will not show one.

---

## Source ideas rejected for this slice

- CK3 partition, cadet Houses, death pickers, and a cost to change heir
- Bannerlord workshops, grain webs, and caravan arbitrage as the gold engine
- Diablo loot explosions and six-piece sets
- BG3 barter grids, haggling sliders, and gold-dump attitude
- Binding a Legendary stash weapon over the existing House heirloom
- An inheritance offer screen at death, because the heir is often still a child

These would fight Generations' family loop, phone tray, or existing succession.
