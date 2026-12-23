# Boss Matty wow grade

**Build:** `cursor/chatty-matty-systems-5a97` at `1597e09`  
**PR:** https://github.com/SiegelingsGame/GenerationsRPG/pull/29  
**Date:** 22 December 2026  
**Previous grade:** `docs/BOSS_MATTY_GRADE_CYCLE_2.md` (97, PASS, not a spectacle)  
**Rubric:** `docs/BOSS_MATTY_RUBRIC.md`  
**Score:** **96 / 100**  
**Result:** **PASS** (acceptance requires a score above 95)  
**Wow verdict:** **Spectacle**

Game code was not edited. The grade file is left uncommitted.

---

## Verdict

The wow pass lands on the surfaces Generations already uses. Buy page 1 leads with Rare Silver Amulet. The selected Rare row stays blue, says Selected, and the FAB reads `Buy · 84g`. Rare try-on has a blue rim and pip. The battle tray names `Rare Silver Amulet · +1 VIT`. Hits float `CRIT`, `Venom`, and `vs undead`. Years Turn Skip still shows what the last head left, and the finish FAB is `Lead as Elwen`. After Arranged Match, the world toast says the pieces wait in the House stash, and the world wing is **House stash**. Heir slots stay empty.

Cycle-2 locks still hold: Potions `Buy · 25g`, Buy idle **Try on**, honest toast, stash wrap, named heir, no picker, no auto-wear, save/load rarity. Tests passed 11/11. No hard cap fired.

This is a spectacle relative to the cycle-2 list shop. It is still Generations: a paged Market, the existing battle tray, and a stash handover. Combat juice is a named Rare line plus floats, not a new fight. That is enough for the wow bar the player set.

---

## Category scores

| Category | Score | Notes |
|---|---:|---|
| Player-intent fit | 14 / 14 | Market, rarity, combat, and succession now announce themselves without leaving Generations. |
| Dynasty / succession | 16 / 16 | Skip keeps the handover visible. Finish FAB is Lead. Post-match toast and House stash wing land. No picker. No auto-wear. |
| Economy / shops | 17 / 18 | Rare+ leads page 1. Stall line and specialty chip read. Buy/Sell FAB primaries hold. Phone Buy skips the stall banner, as allowed. |
| Rarity gear | 16 / 16 | Rarity word on Rare+ names, selected Rare stays blue, Rare and Legendary rims and pips, affixes visible. |
| UI / phone readability | 11 / 12 | 390×844 trays stay usable. Years Turn Lead button can sit below the fold; the FAB carries Lead. |
| Regressions | 9 / 10 | Founding, street, Market, inventory, battle, succession, and save/load held. No page errors. |
| Tests | 8 / 8 | Wow suite plus cycle-1/2 suite: 11 passed. |
| Save compatibility | 5 / 6 | Gold, stash rarity, and head survived Continue. Heir slots were empty by lock, so worn rarity was checked on the pre-succession buy path instead. |
| **Total** | **96 / 100** | **PASS** |

---

## Retested locks

| Lock | Result |
|---|---|
| Market Potions / Buy / Sell on the Signature tray | Pass. Potions FAB `Buy · 25g` in Peace. |
| Buy idle FAB Try on; selected Buy `Buy · Ng` | Pass. Idle **Try on**. Selected Rare **Buy · 84g**. |
| Sell idle disabled Sell; selected Sell `Sell · Ng` | Pass. Selected Rare Arcane Orb **Sell · 194g**. |
| Buy page 1 leads with Rare+ | Pass. First row `Rare Silver Amulet`. |
| Selected Rare+ keeps rarity color and Selected | Pass. Border `rgb(90, 160, 230)`, blue wash, Selected word. |
| Rare+ names include the rarity word | Pass. `Rare Silver Amulet`, `Rare Arcane Orb`, `Legendary Vigil Robe`. |
| Affixes stay visible | Pass. Buy, Sell, and heir stash show `Venom on hit`, `+1 VIT`, `+1 STR`. |
| Phone Buy may skip the stall banner | Pass. Buy skipped the banner and kept four rows. Sell showed the short banner. |
| Rare try-on rim and pip; Legendary gold rim | Pass. Rare doll `rar-rare` with pip. Legendary doll gold rim and pip. |
| Battle tray names worn Rare+ and live affix | Pass. `Rare Silver Amulet · +1 VIT · +1 more`. |
| Venom, CRIT, vs undead floats | Pass. FX included `CRIT 8`, `Venom`, `vs undead`. |
| Attack / class strike and Defend stay on the wings | Pass. Sorcerer wing `Arcane Bolt`, right wing Defend. |
| Years Turn Skip shows What the last head left | Pass. Rare Silver Amulet, Common Cloth Robe, Rare Fine Blade. |
| Finish FAB is Lead as {heir} | Pass. `Lead as Elwen`. |
| After Lead, toast when the world is visible, including after Arranged Match | Pass. Match opened first. After it closed: `Elwen leads House Thornwick. 3 pieces wait in the House stash.` |
| World wing is House stash until first inventory | Pass. Wing `INHERITED GEAR / House stash`. |
| Heir slots stay empty; no picker; no auto-wear | Pass. Elwen inventory opened Stash. Worn count 0. Class mismatch locked. |
| Save/load keeps rarity | Pass. Stash rarities and gold 1449 survived Continue. |

---

## What was tested

Phone 390×844 on `http://127.0.0.1:8770`. Found a House, entered Ashholm, opened Market, bought the Rare amulet, tried Rare and Legendary pieces, fought a Ghoul, killed the head, skipped Years Turn, closed Arranged Match, opened House stash, sold a Rare orb, and reloaded.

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

Result: **11 passed, 0 failed**.

---

## Wow verdict

**Spectacle.**

- Market: page 1 opens on a blue Rare find, with town stall, Peace prices, and `This stall favors amulets`.
- Rarity: selected Rare stays blue; try-on doll rims and pips; Legendary gold rim.
- Combat: tray names the Rare piece; Ghoul hit shows CRIT; venom and undead floats fire.
- Succession: Skip still shows the inherited Rares; Lead is on the FAB; the world tells the heir the stash is waiting.

Not a new game. The Market is still a list. The fight is still the same tray. The handover is a toast and a stash wing. Those are spectacles on Generations' own surfaces.

---

## Remaining nits

These do not fail the pass.

- Battle gear line names one Rare+ piece and a count. With two Rares worn, the tray named the amulet while the Fine Blade carried Venom on hit. The floats still showed Venom.
- Years Turn finish can leave the Lead button below the fold. The FAB is Lead.
- Rare+ buy toast is honest. The rarity color on the toast is quieter than the Market row.

---

## Screenshots

- `/opt/cursor/artifacts/boss/wow-phone-world.png`
- `/opt/cursor/artifacts/boss/wow-phone-street.png`
- `/opt/cursor/artifacts/boss/wow-phone-market-potions.png`
- `/opt/cursor/artifacts/boss/wow-phone-market-buy.png`
- `/opt/cursor/artifacts/boss/wow-phone-market-rare-selected.png`
- `/opt/cursor/artifacts/boss/wow-phone-after-buy.png`
- `/opt/cursor/artifacts/boss/wow-phone-rare-tryon.png`
- `/opt/cursor/artifacts/boss/wow-phone-legendary-tryon.png`
- `/opt/cursor/artifacts/boss/wow-phone-battle-ready.png`
- `/opt/cursor/artifacts/boss/wow-phone-battle-hit.png`
- `/opt/cursor/artifacts/boss/wow-phone-years-turn.png`
- `/opt/cursor/artifacts/boss/wow-phone-after-lead.png`
- `/opt/cursor/artifacts/boss/wow-phone-world-after-lead.png`
- `/opt/cursor/artifacts/boss/wow-phone-heir-inventory.png`
- `/opt/cursor/artifacts/boss/wow-phone-market-sell.png`
- `/opt/cursor/artifacts/boss/wow-phone-market-sell-selected.png`
- `/opt/cursor/artifacts/boss/wow-phone-after-load.png`

Copies also live under `/opt/cursor/artifacts/boss/wow/`.
