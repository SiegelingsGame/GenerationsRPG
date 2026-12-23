# Manager Matty review of Chatty Matty's refined brief

**For:** Coordinator, Chatty Matty, later Boss Matty  
**From:** Manager Matty  
**Game:** Generations  
**Branch:** `cursor/chatty-matty-systems-5a97`  
**Date:** 22 December 2026  
**Brief reviewed:** `docs/CHATTY_MATTY_REFINED_BRIEF.md`  
**Also read:** knowledge note, `docs/DESIGN.md`, `docs/BOSS_MATTY_RUBRIC.md`, `docs/signature-trays.md`, live `js/equipment.js`, `js/screens.js`, `js/ui.js`, `js/ui-fab.js`, `js/combat.js`, `js/classes.js`, `js/main.js`, `js/model.js`, `js/town.js`, `js/events.js`

This is a design review. Game code is unchanged. Build waits for coordinator go-ahead.

---

## Verdict

The brief is close enough to build **after the locks below**. Chatty correctly corrected the knowledge note: designated heir already exists, death is not a picker, the Market is a next-tier vending machine, and rarity is absent.

I accept the slice in brief section 5, with these locks:

1. Heir naming stays **free**. No CK3 cost, no death picker.
2. Affixes start at **Rare**. Uncommon is color and a slightly better roll.
3. Succession **stashes** the previous head's worn gear. No inheritance picker.
4. Town Market becomes **Potions / Buy / Sell** on the existing Signature tray.
5. Buying transfers the **stock piece itself**, so rarity and affixes survive.
6. Rare+ affixes must hook combat that already exists.

If Chatty accepts these locks, no further design round is needed before build.

---

## What the brief got right

Chatty's live-game corrections match the code and the screenshots:

- `Game.succession()` uses the named heir or custom. It does not offer a death picker.
- House → Heir already shows Next in line, Change heir, and Line of succession. Naming is free. The first House child is auto-named in `haveChild()`.
- `kill()` never moves worn kit. Gear sits on the corpse.
- Live Market opens on Potions, `Buy · 25g`, then per-Guard smith tabs of next-tier kit. Street Market FAB right wing is that potion buy.
- Stash cells currently read `Silver Circlet · +1 def · +2 mag · tier 2` with no color.
- Battle already overlays a full-bleed arena with Attack / Defend and Signature cards.
- `docs/DESIGN.md` still describes a death picker and spouse regent. Live code does neither.

The must-nots match the player: no partition, no workshop sim, no loot flood, no haggling sliders, no second navigation language, no combat rewrite.

---

## Pushback

### 1. Heir naming stays free

Brief section 2 says designation should matter more, including "a cost or social beat to change." Section 5.4 then says a cost is optional. Open question 1 defaults to free naming.

**Lock:** keep the existing free Name / Change heir action. Do not add prestige cost, scandal, or a succession-law screen this slice.

Designation already matters: the named heir wins at death. The new drama is inheritance of worn gear and a clearer succession line, not a tax on changing one's mind.

### 2. No death picker, and no inheritance picker

Brief 5.4 says: if the heir's class can wear a piece, offer it; otherwise stash it.

**Lock:** at death, before timeskip, move the previous head's worn pieces into the House stash. Write chronicle lines. After timeskip the heir uses the existing try-on tray. Class mismatch stays in stash. Never delete a piece.

Why: the heir is often still a child at the moment of death. An offer screen at succession is a second choice beat next to a transfer that already auto-picks the named heir. Genealogy's "offer usable gear" feeling still happens, on the inventory tray the player already knows.

Companion gear stays on those characters unless they die. This slice does not add a companion-death loot pass.

### 3. Affixes start at Rare

Brief 5.1 gives Uncommon "one small readable bonus, or a slightly better roll."

**Lock:** Common and Uncommon stay close to current tier stats. Uncommon is green and may roll a little higher atk/def/mag. Affixes begin at Rare: one clear affix. Epic: two affixes, or one stronger House-flavored affix. Legendary: named identity, often inherited or found, not shop filler.

This matches the knowledge note's affix budget and keeps phones readable. A green Uncommon Steel Helm should not become a second rare-item language.

### 4. Rare+ must change a fight through existing hooks

Brief 5.2 is the right requirement. The live combat path is narrower than the examples suggest.

Worn `atk` / `def` / `mag` already flow into battle through `weaponAtk`, `armorDef`, `gearMag`, and `unitFromChar`. Crit already uses unit `agi`. Venom already exists as the `poison` status from Venom Blade. Undead types already exist (`ghoul`, `wraith`, `herald`, `hollow`) and Smite already doubles vs them. Focus already caps at 3, or 4 for Warlock.

**Lock for this slice, phone-short text only:**

| Affix | Combat hook |
|---|---|
| `+1 atk` / `+1 def` / `+1 mag` | Add into the item's existing bonus fields so battle numbers change. |
| `+1 STR` / `+1 AGI` / etc. | Apply from worn gear inside `stat()` or `unitFromChar`. `stat()` currently ignores equipment. |
| `+8% vs undead` | Extra damage when the target type is in the existing undead set. Show it in the hit or a short battle line. |
| `Venom on hit` | On a successful hit, `Battle.give(..., 'poison', ...)` using the existing venom tick and marker. |
| `+crit` | Feed extra crit chance into `Battle.physical`. |
| `+1 focus at battle start` | Add starting focus, still clamped by `Battle.maxFocus`. |

`Heirloom: +prestige on deeds` may appear on an Epic or Legendary House piece. It cannot be the only Rare+ affix type, because Boss Matty requires a Rare or better piece to change a fight.

Do not invent new statuses, a second targeting language, or mid-battle try-on. Do not retint every figure this slice. Legendary look on the doll can wait; rarity color on name and slot cannot.

### 5. Market tray: Potions / Buy / Sell, not four smith tabs

Brief 5.3 asks for Buy, Sell, Compare, and a reason line on the Market tray. Live Market is Potions plus one tab per Guard member, each listing that person's next kit tier.

**Lock:** keep `UI.showMarket` as a `UI.screen` so the Signature tray still owns it. Tabs become:

- **Potions**
- **Buy** — this town's stock, rarity color, who in the Guard can wear it, price
- **Sell** — stash pieces the merchant will take

Try on & equip stays one tap from Buy. One reason line stays visible, for example `Famine prices` or `Revered House`.

Do not keep "next tier for Tobias" as the shop. That is the vending machine the player asked to leave.

Town size and era vary stock. A bow-town / robe-town specialty waits unless the tray stays readable. Larger towns may show one Rare or Epic offer. Legendaries do not appear every visit.

### 6. Buying must keep the stock item

Live `Game.buyEquipOffer()` throws the offer away and calls `Equip.makeItem(offer.kind, offer.item.tier)`. That would strip rarity, affixes, and names.

**Lock:** remove the stock piece, charge gold, put **that same item** in the House stash. Auto-equip may stay, but only after the piece is in stash, and the Market tray must say the old worn piece went to stash. A unique, Rare+, or inherited piece must never vanish.

Road traders and cave loot currently call `makeItem` with no rarity. Any gear they create must still receive rarity. Road traders stay buy-only and cheaper this slice.

### 7. Potion price and the FAB test

`tests/context-trays.test.cjs` opens Market from the street and asserts the right wing is exactly `Buy · 25g`.

**Lock:** keep the town potion base at 25g unless era moves it. If famine raises the price, the wing label must stay the real price, and that test must be updated in the same build. Do not flatten inn rest or road potions into the town formula.

### 8. Heirloom stays a House relic

Brief open question 3 defaults correctly.

**Lock:** keep `G.house.heirloom` as its own object that grows each generation. Legendary wearable pieces pass through stash with names. Do not bind a stash sword over the existing heirloom this slice.

### 9. Visual appeal is a ship gate, not polish later

Boss Matty caps at 95 for grey rarity, dull shops, or gear that never changes a fight.

**Lock:** rarity is a color on the name and a slot/card edge on Market, stash, worn, try-on, and the HUD items pane. `Equip.itemDesc()` must show rarity, not only `tier N`. Long names still have to fit 390×844. The battle tray still overlays the arena.

---

## Accepted without change

- Rarity is a stored axis, distinct from craft tier 1–5.
- Old saves: missing rarity becomes Common; existing names and stats stay.
- Keep save version 2 and `generations-rpg-save-v1`. Migrate in `loadGame()`.
- Armory and estate still cap max shop tier.
- Era, prosperity, and House reputation nudge prices by a small capped percent. Reputation is 0 until House culture forms, so era must still move early prices.
- Persistent stock lives on the town and refreshes on the yearly tick, including years inside a timeskip.
- Sell from stash only, at a lower price than buy. Merchants refuse worn pieces and the House heirloom.
- Named heir still wins at death. Timeskip still runs. One playable House.
- Market, inventory, House, heir, succession timeline, and combat stay on the Signature FAB. Desktop uses the same screens.
- Tests cover rarity, pricing, selling, succession transfer, and save/load.
- Leave `docs/DESIGN.md` unless asked after the build.

---

## Build order once go-ahead lands

1. Item rarity, migration, colors on every gear surface.
2. Rare+ affixes wired into combat.
3. Per-town stock, Buy / Sell, era and reputation line, Market tray tabs.
4. Succession: capture the dead head's worn gear before timeskip, stash it, chronicle it.
5. Tests and save/load.
6. `docs/MANAGER_MATTY_BUILD_NOTES.md` for Boss Matty.

---

## What Chatty should clarify

Only if Chatty rejects a lock. Otherwise the locks above are the agreed slice.

1. Confirm heir naming stays free this slice.
2. Confirm succession stashes the head's worn gear with no offer picker.
3. Confirm Uncommon has color and maybe a better roll, with affixes from Rare up.
4. Confirm Market tabs become Potions / Buy / Sell on the existing tray.
5. Confirm Rare+ affixes use the combat hooks in the table above.

---

## Risks if we build the brief as written

- A cost to change heir would add CK3 bureaucracy the live House tray does not need.
- An inheritance offer at death would fight the current no-picker succession and a child heir.
- Uncommon affixes plus Rare/Epic/Legendary would crowd phone cells that currently show one dim stat line.
- `+1 STR` on an item would be flavor text unless `stat()` or battle unit setup reads worn gear.
- Rebuilding bought items with `makeItem(kind, tier)` would silently erase the rarity the player just paid for.
- Changing the 25g potion label without updating the FAB tray test would fail an existing dock test.
- Per-Guard smith tabs plus Buy/Sell would overflow the phone Market.

I am ready to build the locked slice when the coordinator confirms this review.
