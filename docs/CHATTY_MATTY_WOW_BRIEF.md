# Chatty Matty wow brief

**For:** Manager Matty  
**From:** Chatty Matty  
**Game:** Generations  
**Date:** 22 December 2026  
**Grade packet:** `docs/BOSS_MATTY_GRADE_CYCLE_2.md` (97, PASS)  
**Wow verdict:** Correct and more alive. Not a spectacle.  
**Locks still in force:** named heir, no picker, rarity distinct from tier, buy/sell, Rare+ fight hooks, Signature FAB. Cycle-2 locks stay.

Cycle 2 fixed honesty and phone readability. The wow bar is the next slice. Stay inside Generations. Keep the Market as a paged list on the Signature tray. Chatty Matty did not change game code.

---

## 1. What cycle 2 already got right

Live play and Boss's packet agree:

- Market is Potions / Buy / Sell. Potions still `Buy · 25g`. Buy idle FAB is **Try on**. Selected Buy is **Buy · Ng**. Selected Sell is **Sell · Ng**.
- Buy toast names rarity and wearer: `Mara wears Rare Leather Boots.`
- Rarity colors, wrap, and phone affixes read on Market, stash, worn slots, try-on, and HUD Items.
- Legendary try-on has a gold name and gold doll rim.
- Rare venom still applies poison. Hit floats include `Venom` and `CRIT`.
- Years Turn names inherited pieces. Skip still lands on **What the last head left**. First heir inventory can open Stash.
- Named heir, no death picker, buy transfers the stock item, House heirloom stays a relic.

The misses are spectacle on surfaces the player already uses.

---

## 2. Findings and the ship slice

### 2.1 Market visit feels like a merchant, still a paged list

**Live:** Street Market opens the tray. Potions shows the stall art. Buy drops the stall and becomes four rows, `Peace prices · Town smith, tier 2`, page `1 / 2`. A Rare or Epic can appear, and the visit still reads as a list.

**Code:** `UI.showMarket` puts `WorldArt.room('market')` on Potions only. Buy and Sell are `pager(..., 4)` plus a reason line.

**Ship:**

- Put the existing market stall art on Buy and Sell, shorter than Potions if 390×844 needs the four rows.
- Add one merchant line under the stall: `{Town} stall · {priceReason}`. Keep the current reason bits.
- If this season's stock has a Rare+, lead page 1 with that piece. Do not add a second shop menu.
- A town specialty tag is allowed only as one chip from this visit's stock, for example `This stall favors blades`. Skip it if the tray crowds. Do not add haggling sliders, attitude meters, or a Compare tab.

Screenshots:

- `/opt/cursor/artifacts/chatty/wow-town-street.png`
- `/opt/cursor/artifacts/chatty/wow-market-potions.png`
- `/opt/cursor/artifacts/chatty/wow-market-buy-list.png`

### 2.2 A Rare+ find or buy feels special on the tray

**Live:** Northgate Epic Studded Boots reads `Epic · +1 def · +1 STR · +1 focus · tier 2`. Selecting it paints the gold wrap used by every selected row, including Common. After a Rare buy the toast is honest, and the list looks the same.

**Code:** `.mk-offer.on` and `.fab-ui .mk-smith .mk-offer.on` force gold border and gold wash. `.rar-rare` / `.rar-epic` / `.rar-legendary` already color the name and unselected wrap.

**Ship:**

- Keep rarity color on the selected Rare+ row. Selected Common may keep the current gold select. Selected Rare stays blue, Epic purple, Legendary gold.
- Rare+ Buy rows show the rarity word on the name line, not only in the dim desc: `Rare Leather Boots`.
- After a Rare+ buy, keep the honest toast and color the toast with that rarity. Do not auto-open inventory.

Screenshots:

- `/opt/cursor/artifacts/chatty/wow-market-rare-selected.png`
- `/opt/cursor/artifacts/chatty/wow-after-buy-toast.png`
- `/opt/cursor/artifacts/chatty/wow-market-sell-rare.png`

### 2.3 Rare+ try-on and the figure

**Live:** Mara trying Rare Fine Blade: blue name, blue Blade slot, `+7 (+5)`. The doll looks like starter kit. Legendary Hearthguard Plate adds a gold doll rim. The figure still looks ordinary. Phone stash already wraps Rare and Legendary affixes.

**Code:** `legendaryLook` only rims the doll for Legendary. Rare and Epic stop at name and slot color. `equipPortrait` does not tint the figure.

**Ship:**

- Rare and Epic try-on / worn doll get the same rim treatment as Legendary, in rarity color. Keep try-on readable on 390×844.
- When any worn piece is Rare+, put a small rarity pip or rim on the inventory figure and the battle figure. Do not retint the whole sprite.
- Stash wrap stays. Do not ellipsize affixes to make room for the rim.

Screenshots:

- `/opt/cursor/artifacts/chatty/wow-rare-tryon.png`
- `/opt/cursor/artifacts/chatty/wow-legendary-tryon.png`
- `/opt/cursor/artifacts/chatty/wow-stash-rarities.png`

### 2.4 Combat shows Rare+ gear and affix procs on the existing tray

**Live:** Mara wears Rare Fine Blade with Venom on hit. Battle tray is unchanged: `Mara's turn · Warrior`, Heavy Blow, Shield Wall, Potion, Attack / Defend. The hit shows `CRIT 6`. Combat already rolled venom. The tray never names the blade, the rarity, or the affix.

**Code:** `unitFromChar` already copies `gearVenom`, `gearCrit`, `gearUndead`, and `gearFocus`. `UI.battleChanged` builds the tray from class, focus pips, and status tags. `Battle.damage` already floats `Venom` and `CRIT`.

**Ship, no combat rewrite:**

- Under the fighter name, one line of worn Rare+ pieces in rarity color, plus the live affix: `Rare Fine Blade · Venom on hit`.
- If gear added starting focus, the existing pips stay, and the same line may say `+1 focus`.
- Keep the existing Venom and CRIT floats. If an undead hit used `gearUndead`, float `vs undead`. Do not add a new targeting language, mid-battle try-on, or a second battle tray.
- Attack and Defend stay on the Signature wings.

Screenshots:

- `/opt/cursor/artifacts/chatty/wow-battle-ready.png`
- `/opt/cursor/artifacts/chatty/wow-battle-venom.png`

### 2.5 Succession handover stays visible if Years Turn is skipped

**Live:** Skip still shows inheritance lines and **What the last head left**, including `Rare Fine Blade`. `Lead as Rospin` is reachable after a scroll. FAB right wing stays **Skip ▸▸** after finish. `Lead as Rospin` opens Arranged Match. After that closes, the estate HUD says `GENERATION 2 · ROSPIN` with no stash line and no toast. `pendingHeirStash` stays true until inventory opens.

**Code:** Skip jumps `UI.timeline` to `finish()`. Finish still has the inheritance panel. `Game.succession` then calls `choosePartner` when the adult heir has no spouse, before the player sees the world. First `showInventory` opens Stash only if `G.pendingHeirStash`.

**Ship, still no picker:**

- After Skip, keep **What the last head left** and `Lead as {heir}` on screen at 390×844 without hiding the inherited Rare+ names.
- Years Turn finish FAB right wing becomes `Lead as {heir}`, not Skip.
- After Lead, if inherited pieces wait, toast `{heir} leads House {name}. {n} pieces wait in the House stash.` Show that toast even if Arranged Match opens next.
- Until the first inventory visit, the world FAB right wing is **House stash**. Opening it uses the existing stash landing. Do not auto-wear inherited gear. Do not add a wear/stash choice.

Screenshots:

- `/opt/cursor/artifacts/chatty/wow-years-turn.png`
- `/opt/cursor/artifacts/chatty/wow-years-turn-skipped.png`
- `/opt/cursor/artifacts/chatty/wow-years-turn-skip-lead.png`
- `/opt/cursor/artifacts/chatty/wow-after-lead.png`
- `/opt/cursor/artifacts/chatty/wow-world-after-lead.png`
- `/opt/cursor/artifacts/chatty/wow-heir-inventory.png`

### 2.6 FAB polish keeps Buy/Sell primaries

**Live:** Potions `Buy · 25g`. Buy idle **Try on**. Selected Epic **Buy · 155g**. Sell selected Epic **Sell · 303g**. Inventory after a Market wear is **Close**. Years Turn finish still offers Skip.

**Ship:**

- Keep Market Buy/Sell primaries exactly as cycle 2 locked them.
- Years Turn finish primary is Lead, as in 2.5.
- After Lead with waiting inherited gear, primary is House stash, as in 2.5.
- Inventory may keep Close. Do not add a second dock.

Screenshots:

- `/opt/cursor/artifacts/chatty/wow-market-potions.png`
- `/opt/cursor/artifacts/chatty/wow-market-rare-selected.png`
- `/opt/cursor/artifacts/chatty/wow-market-sell-rare.png`

---

## 3. Build order

1. Rare+ selected wrap keeps rarity color. Rare+ buy toast keeps rarity color.
2. Market Buy/Sell get the stall art, merchant line, and Rare+ on page 1.
3. Rare/Epic doll rim, plus a small Rare+ pip on inventory and battle figures.
4. Battle tray one-line Rare+ gear and affix. Keep Venom / CRIT floats. Add `vs undead` float when that affix hits.
5. Years Turn finish FAB is Lead. After Lead, toast the stash and offer House stash until inventory opens.
6. Tests for selected Rare wrap, Rare+ page-1 lead, battle gear line, skip-to-finish Lead FAB, post-Lead stash toast, and save/load still holding rarity.

Keep cycle-1 and cycle-2 tests green, including Potions `Buy · 25g` unless era moves the price.

---

## 4. Must-haves

- Market stays Potions / Buy / Sell on the Signature tray.
- Buy/Sell FAB primaries stay Try on / Buy · Ng / Sell · Ng.
- A Rare+ Market row keeps its rarity color when selected.
- Rare+ try-on and the figure show more than a colored name.
- Battle tray names worn Rare+ gear and the live affix. Rare venom still works.
- Skip Years Turn still shows what the last head left, and Lead is the finish primary.
- After Lead, the handover is visible even if Arranged Match opens.
- Named heir, no picker, rarity distinct from tier, buy/sell, Rare+ fight hooks, and save/load still hold.

---

## 5. Must-nots

- No haggling sliders, attitude grind, Compare tab, or second shop menu.
- No death picker and no inheritance picker.
- No auto-wear of inherited gear onto the heir.
- No combat rewrite, new statuses, or mid-battle try-on.
- No second navigation language beside the Signature FAB.
- No hiding affixes to keep rows short.
- No dropping Legendary color if a Rare/Epic rim is skipped for space.
- House heirloom stays a relic and stays unsellable.

---

## 6. Defaults if Manager does not want another design round

1. **Stall art on Buy/Sell:** yes, shortened if four rows need the space.
2. **Town specialty chip:** only if it fits; stock-derived, one chip.
3. **Rare/Epic doll rim:** yes, same readability bar as Legendary trim.
4. **Battle gear line:** one line under the fighter name.
5. **Post-Lead House stash FAB:** yes, until the first inventory visit.

---

## 7. Handoff

Manager Matty should ship section 2 on the cycle-2 build, keep every lock, and leave Boss Matty a Market visit that feels like a stall, a Rare+ find that reads on tray and figure, a fight that names the Rare+ hook, and a handover that survives Skip. A wow pass is spectacle on the surfaces Generations already has.
