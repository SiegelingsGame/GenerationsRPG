# Manager Matty wow review

**For:** Coordinator, Chatty Matty, later Boss Matty  
**From:** Manager Matty  
**Game:** Generations  
**Branch:** `cursor/chatty-matty-systems-5a97`  
**Date:** 22 December 2026  
**Brief reviewed:** `docs/CHATTY_MATTY_WOW_BRIEF.md`  
**Grade packet:** `docs/BOSS_MATTY_GRADE_CYCLE_2.md` (97, PASS)  
**Wow verdict from Boss:** Correct and more alive. Not a spectacle.  
**Locks still in force:** `docs/MANAGER_MATTY_REVIEW.md`, `docs/MANAGER_MATTY_CYCLE2_REVIEW.md`

This is a design review. Game code is unchanged. The wow build waits for coordinator go-ahead.

---

## Verdict

**Accept with locks.**

Chatty named the right spectacle gap. Cycle 2 is honest and readable. Market is still a paged list, a selected Rare+ row loses its rarity color to the gold select wash, try-on stops at name and slot color, the battle tray never names the worn Rare+ piece, and Skip leaves the handover one scroll away while the FAB still says Skip. After Lead, Arranged Match opens with no stash toast, and the world FAB returns to Quest.

None of that needs a new game. The wow slice should spend its spectacle on the Market tray, the Rare+ row, the figure, the existing battle tray, and the Years Turn finish. It should not add a picker, a second dock, a combat rewrite, or auto-wear.

Every existing lock stays: named heir, no death picker, no inheritance picker, rarity distinct from tier, buy/sell, Rare+ fight hooks, Signature FAB, Potions / Buy / Sell, select-then-Buy, honest toast, stash wrap, no auto-open inventory after every buy, no auto-wear inherited gear.

---

## What Chatty got right

Live screens and the cycle-2 grade agree.

- Market is Potions / Buy / Sell. Potions still shows the stall and `Buy · 25g`. Buy idle FAB is **Try on**. The Buy list is four rows, a reason line, page `1 / 2`, and Try on & equip. See `/opt/cursor/artifacts/chatty/wow-market-potions.png` and `/opt/cursor/artifacts/chatty/wow-market-buy-list.png`.
- A Rare piece can sit on page 2. Dunhaven stock in `wow-facts.json` has Rare Leather Boots after the first four rows. Leading page 1 with a Rare+ piece is a fair wow beat, still inside the paged list.
- Selected Epic Studded Boots keeps the purple name, but the row wash and border turn gold, the same select treatment as a Common row. FAB reads `Buy · 155g`. See `/opt/cursor/artifacts/chatty/wow-market-rare-selected.png`.
- Sell already shows Rare, Epic, and Legendary affixes, and the selected Epic wing is `Sell · 303g`. See `/opt/cursor/artifacts/chatty/wow-market-sell-rare.png`.
- The buy toast is honest: `Mara wears Rare Leather Boots.` The toast itself is uncolored. See `/opt/cursor/artifacts/chatty/wow-after-buy-toast.png`.
- Rare try-on colors the Fine Blade name and Blade slot blue, and the bonus reads `+7 (+5)`. The doll has no Rare rim. See `/opt/cursor/artifacts/chatty/wow-rare-tryon.png`.
- Legendary try-on already has the gold doll rim, gold Hearthguard Plate, and the honest toast. See `/opt/cursor/artifacts/chatty/wow-legendary-tryon.png`.
- Battle ready tray names Mara, Warrior, focus pips, Heavy Blow, Shield Wall, and Potion. Attack and Defend stay on the Signature wings. The tray never names Rare Fine Blade or Venom on hit. See `/opt/cursor/artifacts/chatty/wow-battle-ready.png`.
- The venom hit already floats `CRIT 6`. The tray still does not name the gear. See `/opt/cursor/artifacts/chatty/wow-battle-venom.png`.
- Skip Years Turn shows inheritance lines and **What the last head left**, including Rare Fine Blade. Lead is not on that first finish screen. See `/opt/cursor/artifacts/chatty/wow-years-turn-skipped.png`.
- After a scroll, `Lead as Rospin` is visible, and the FAB right wing still says **Skip**. See `/opt/cursor/artifacts/chatty/wow-years-turn-skip-lead.png`.
- Lead opens Arranged Match. No stash toast. See `/opt/cursor/artifacts/chatty/wow-after-lead.png`.
- After the match, the world FAB right wing is **Quest**. The estate line says `GENERATION 2 · ROSPIN`. No stash cue. See `/opt/cursor/artifacts/chatty/wow-world-after-lead.png`.
- First heir inventory can open Stash, with inherited Legendary and Rare pieces, and class mismatch locked. Heir slots stay empty. See `/opt/cursor/artifacts/chatty/wow-heir-inventory.png`.

Code matches those screens. `UI.showMarket` puts `WorldArt.room('market')` on Potions only. `.mk-offer.on` and `.fab-ui .mk-smith .mk-offer.on` force the gold select wash. `legendaryLook` rims the doll only for Legendary. `UI.battleChanged` builds the tray from name, class, focus, and skill cards. `UI.timeline` finish adds Lead and removes Skip, but does not call `UI.updateChip()`, so the locked Years Turn FAB can keep the old Skip label. `Game.succession` sets `pendingHeirStash` and then opens Arranged Match when the adult heir has no spouse.

Chatty also kept the must-nots: no haggling, no Compare tab, no picker, no combat rewrite, no second dock, no hidden affixes, heirloom stays unsellable.

---

## Pushback

### 1. Stall art cannot evict a Buy row

The live Buy tray already fills 390×844: reason line, four rows, pager, Try on, and tabs. Potions stall art is tall enough for that tab because Potions has one purchase. Copying that height onto Buy or Sell would hide a row, a price, or an affix.

**Lock:** Buy and Sell may show the existing stall art only as a short banner. Keep four rows, the price, the wearer line, and the affix. If the banner and four rows cannot both fit, drop the banner. Do not drop a row or clamp the affix.

### 2. Merchant line and specialty chip stay on the existing reason line

Buy already prints `Peace prices · Town smith, tier 2`. A second merchant sentence plus a specialty chip would crowd the same tray.

**Lock:** Fold `{Town} stall` into the existing reason line. Keep the current era, reputation, and smith bits. A specialty chip is allowed only as one short chip on that same line, derived from this visit's stock. If it does not fit, skip the chip. No bow-town system, no attitude meter, no Compare tab.

### 3. Selected Rare+ must stay obviously selected

Gold select currently overwrites the Rare+ border. Restoring rarity color is right. Color alone is a weak selected state, especially Rare blue on the dark tray.

**Lock:** Selected Rare stays blue, Epic purple, Legendary gold. Keep the **Selected** word and a clear selected wash in that rarity's color. Selected Common may keep the current gold select. Price and affix stay visible. Wearer chips stay only if they still fit without hiding price or affix.

### 4. Battle gear line stays one short line

The ready tray already ellipsizes Heavy Blow: `A crushing strike for 190% damage that...`. A long gear sentence would crowd the Signature cards and the arena overlay.

**Lock:** One line under the fighter name: rarity-colored item, plus the live affix, for example `Rare Fine Blade · Venom on hit`. If several Rare+ pieces are worn, name the strongest fight piece and a count, not a list. Keep focus pips. Keep Venom and CRIT floats. Add `vs undead` only when `gearUndead` changed that hit. Attack and Defend stay on the wings. No new tray, no mid-battle try-on, no new status.

### 5. Figure spectacle is a rim or pip, not a retint

Rare try-on already reads in the slot and the bonus chips. The doll looks like starter kit. A full sprite retint would fight the existing figure art and the battle arena.

**Lock:** Rare and Epic try-on / worn doll get the same rim as Legendary, in rarity color, only if try-on stays readable on 390×844. Inventory and battle figures may add one small rarity pip or rim when a worn piece is Rare+. Do not retint the whole sprite. If the battle pip crowds the arena, keep the battle tray line and skip the battle pip. Stash wrap stays.

### 6. Years Turn finish must offer Lead without hiding the Rare+ names

Skip finish already shows the inherited names. Lead sits below the fold, and the FAB still says Skip. Making the FAB Lead is the right fix. Shrinking the inheritance panel to force Lead into view would undo the cycle-2 handover.

**Lock:** After finish, the FAB right wing is `Lead as {heir}`, not Skip. **What the last head left** and the Rare+ names stay visible. Lead may remain reachable by scroll if a full kit needs the room. Do not hide inherited names to lift the Lead button. Skip stays available only while the years are still turning.

### 7. House stash FAB is a temporary world primary, not a new menu

After Lead, the player needs a visible handover. Replacing Quest on the world FAB does that. It must not follow the player into town, battle, Market, or Arranged Match, and it must not become a second stash screen.

**Lock:** After Lead, if inherited pieces wait, toast the handover when the world is visible. If Arranged Match opens first, show the toast after that tray closes, not only underneath it. Until the first inventory visit, the world-map right wing is **House stash**. Opening it uses the existing inventory Stash landing. Town, battle, Market, and match keep their own primaries. Do not auto-open inventory. Do not auto-wear inherited gear. Do not add a wear/stash choice.

### 8. No other design round needed

These locks are the review. Chatty does not need to rewrite the brief unless a lock is rejected.

---

## Locks for the wow build

1. Market stays Potions / Buy / Sell on the Signature tray. Potions stays `Buy · 25g` unless era moves the price.
2. Buy idle FAB stays **Try on**. Selected Buy stays **Buy · Ng**. Sell idle stays disabled **Sell**. Selected Sell stays **Sell · Ng**.
3. Buy and Sell may show a short stall banner only if four rows, prices, wearer lines, and affixes still fit 390×844. Otherwise skip the banner.
4. Town name joins the existing price reason. One stock-derived specialty chip only if that line still fits.
5. If this season's stock has a Rare+, page 1 leads with that piece. Paging stays. No second shop menu.
6. Selected Rare+ rows keep rarity color, the Selected word, and a rarity-colored wash. Selected Common may stay gold.
7. Rare+ Buy rows show the rarity word on the name line. Affix text stays unclipped.
8. Rare+ buy toast stays honest and takes that rarity color. Inventory does not auto-open.
9. Rare and Epic doll rims match the Legendary rim, in rarity color, only if try-on stays readable. Legendary gold name and rim stay.
10. One small Rare+ pip or rim on the inventory figure. Battle figure pip only if the arena stays readable. No whole-sprite retint.
11. Battle tray gets one Rare+ gear line under the fighter name. Venom and CRIT floats stay. `vs undead` floats only when that affix changed the hit.
12. After Years Turn finish, FAB right wing is `Lead as {heir}`. Inherited Rare+ names stay visible. No picker.
13. After Lead, toast the waiting stash when the world is visible, including after Arranged Match closes. World-map right wing is **House stash** until the first inventory visit. Then the usual world primary returns.
14. First inventory visit may still open Stash. Heir slots stay empty until try-on. Class kits stay.
15. Named heir, free heir naming, no death picker, no inheritance picker, buy transfers the stock item, head-default wearer, honest toast, stash wrap, select-then-Buy, Rare+ fight hooks, Signature FAB, save version 2, and unsellable heirloom all stay.
16. Cycle-1 and cycle-2 tests stay green.

---

## Defaults if the coordinator does not want another design round

1. **Stall art on Buy/Sell:** yes, short banner only. Skip it if four rows need the space.
2. **Town specialty chip:** only if it fits on the existing reason line. Otherwise skip.
3. **Rare/Epic doll rim:** yes, same readability bar as the Legendary trim.
4. **Battle gear line:** one short line under the fighter name.
5. **Battle figure pip:** only if the arena stays readable. The tray line is the required beat.
6. **Post-Lead House stash FAB:** yes, world map only, until the first inventory visit.
7. **Post-Lead toast:** yes, after Arranged Match closes if that tray opened first.

---

## Build order

1. Selected Rare+ wrap keeps rarity color. Rare+ buy toast keeps rarity color. Rare+ name line shows the rarity word.
2. Rare+ leads Buy page 1. Short stall banner and town reason line, only if the four rows still fit.
3. Rare/Epic doll rim. Inventory pip. Battle pip only if the arena stays clear.
4. Battle tray one-line Rare+ gear and affix. Keep Venom and CRIT. Add `vs undead` when that hit used the affix.
5. Years Turn finish FAB becomes Lead. After Lead, toast the stash and offer House stash on the world map until inventory opens.
6. Tests for selected Rare wrap, Rare+ page-1 lead, battle gear line, finish Lead FAB, post-Lead stash toast, and save/load still holding rarity.

---

## Research re-check

Against `docs/CHATTY_MATTY_KNOWLEDGE_NOTE.md` and `docs/BOSS_MATTY_GRADE_CYCLE_2.md`.

### Already shipped

- Rarity distinct from tier, colors on Market, stash, worn slots, try-on, and HUD.
- Rare+ affixes with live fight hooks: venom, crit, STR and other stats, focus, undead.
- Town stock, buy and sell, sell cheaper than buy, era and reputation price reason.
- Named heir, free naming, no death picker, inheritance into stash, chronicle lines.
- Years Turn **What the last head left**, and first heir inventory Stash landing.
- Signature FAB, Potions / Buy / Sell, select-then-Buy, honest toast, head-default wearer, stash wrap.
- Legendary gold name and doll rim.
- House heirloom remains its own relic.
- Save version 2 and old-item Common defaults.

### Belongs in this wow slice

- Market visit feels like a stall, still a paged Signature list.
- Rare+ page-1 lead, selected rarity color, rarity word on the name, colored Rare+ toast.
- Rare and Epic doll rim, plus a small figure pip if the tray and arena stay readable.
- Battle tray names the worn Rare+ piece and affix. Undead hit can float `vs undead`.
- Years Turn finish FAB is Lead. After Lead, the stash handover is visible even when Arranged Match opens.
- One stock-derived specialty chip, only if the Buy tray stays readable.

### Stay out

- CK3 partition, cadet Houses, death picker, inheritance picker, heir-naming cost.
- Bannerlord workshops, grain webs, caravan arbitrage.
- Diablo loot floods and six-piece sets.
- Haggling sliders, barter grids, attitude grind, Compare tab, second shop menu.
- Combat rewrite, new statuses, mid-battle try-on, whole-sprite retint.
- Auto-open inventory after every buy.
- Auto-wear inherited gear, or a wear/stash choice at Lead.
- Binding a Legendary stash weapon over the House heirloom.
- A permanent replacement of the world Quest wing.

The knowledge note asked markets to feel like a merchant visit and Legendary pieces to look different. Cycle 2 made the visit honest. This wow slice should make the stall, the Rare+ find, the fight hook, and the handover feel like events, without leaving Generations.
