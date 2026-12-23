# Chatty Matty cycle 2 brief

**For:** Manager Matty  
**From:** Chatty Matty  
**Game:** Generations  
**Date:** 22 December 2026  
**Grade packet:** `docs/BOSS_MATTY_GRADE_CYCLE_1.md` (91, FAIL)  
**Locks still in force:** `docs/MANAGER_MATTY_REVIEW.md`

Cycle 1 shipped the locked slice. Buy/Sell, rarity colors, Rare venom in battle, named-heir succession, save/load, and Signature trays all work. Boss Matty failed the cycle because play feel is still wrong on a phone. This brief names concrete fixes. Chatty Matty did not change game code.

Keep the cycle-1 locks:

1. Heir naming stays free.
2. No death picker and no inheritance picker.
3. Affixes start at Rare. Uncommon is green plus maybe a slightly better roll.
4. Market tray stays Potions / Buy / Sell.
5. Buying transfers the stock item itself.
6. Rare+ affixes keep hooking live combat.

Do not trade away rarity colors, buy/sell, town stock, or Rare+ fight hooks to fix these UI nits.

---

## 1. What cycle 1 got right

Live play and Boss's suite agree:

- Market is Potions / Buy / Sell, with town stock, rarity color, Fits names, and a reason line such as `Peace prices · Village smith, tier 2`.
- Sell from stash works and pays less than buy.
- Rarity is stored and colored on Market, stash, worn slots, try-on, and the HUD Items pane.
- Rare+ affixes change fights: venom, STR, focus, crit, undead.
- Named heir still wins. Death stashes the head's worn gear and writes chronicle lines.
- Signature FAB still owns town, Market, inventory, House, heir, and battle.

The misses are presentation and honesty, not missing systems.

---

## 2. Findings and fixes

### 2.1 Buy toast tells the truth

**Live:** Elmgate Copper Ring auto-equipped onto Beaos's empty ring slot. Stash stayed empty. Toast: `Copper Ring went to the House stash.`

**Code:** `Game.buyTownItem` in `js/main.js` toasts the old piece only when a slot was replaced. Otherwise it always says the new piece went to stash, even after `Equip.equipItem`.

**Fix:**

- If the piece was worn: `{wearer} wears {rarity} {item}.`
- If an old piece was replaced: `{wearer} wears {item}. {old} went to the House stash.`
- If nobody can wear it: `{item} went to the House stash.`

Same honesty for the leftover `Game.buyGear` / trader paths if they still toast stash after auto-equip.

Screenshot: `/opt/cursor/artifacts/chatty/c2-buy-toast-stash-lie.png`

### 2.2 Market Try on opens the piece, not an empty stash

**Live:** After that buy, Try on & equip opens Beaos on **Stash**: `0 in the House stash`. The Copper Ring is on **Wearing**.

**Code:** `UI.showMarket` Try on always calls `showInventory(ch(G.mcId), null, 'stash', ...)`.

**Fix:**

- After Market → Try on, open **Wearing** for the head, or for the wearer if a buy just happened.
- If the last buy left a replaced piece in stash, open **Stash** so the player can see what came off.
- If the bought piece could not be worn, open **Stash**.
- Back still returns to Market Buy.

Do not land on an empty stash after a successful auto-equip.

Screenshots:

- `/opt/cursor/artifacts/chatty/c2-tryon-empty-stash.png`
- `/opt/cursor/artifacts/chatty/c2-wearing-after-buy.png`

### 2.3 Phone stash cells show rarity and the affix

**Live:** Epic Arcane Orb reads `Epic · +9 atk · …`. Legendary Circlet of Names reads `Legendary · +…`. Full text is `Epic · +9 atk · +8 mag · +8% crit · tier 3` and `Legendary · +1 def · +3 mag · +1 focus · +8% vs undead · tier 3`.

**Code:** `.inv2-cell small` in `style.css` is `white-space: nowrap; overflow: hidden; text-overflow: ellipsis`.

**Fix:**

- Let stash `small` wrap to two lines. Drop nowrap on that line only.
- Keep the cell tappable and inside 390×844. Two-column stash can stay if each cell grows a little in height.
- Rarity color stays on the name. Affix text stays the dim second line, fully visible.
- Market Buy rows already wrap better; keep that. Do not ellipsize `Venom on hit` or `+8% vs undead`.

Screenshot: `/opt/cursor/artifacts/chatty/c2-stash-affix-ellipsis.png`

### 2.4 Market Buy FAB gets a real primary action

**Live:** Elmgate Market Buy right wing is **Close**. Potions correctly offers `Buy · 25g`.

**Code:** `UI.signatureContext()` takes the first visible `.fd-btn.go`. Potion buy uses that class. Gear prices use `.es-buy`, so Buy and Sell have no primary and fall through to Close.

**Fix, still on the Signature tray:**

- On **Buy**, right wing is **Try on** if nothing is selected, or **Buy · Ng** after the player taps a stock row.
- Tapping a stock row selects it. The row can keep its own price button.
- On **Sell**, right wing is **Sell · Ng** for the selected stash piece, or stays disabled until a piece is tapped.
- Left wing stays Back. Seal still hides or shows the tray.
- Close is not the Buy-tab primary.

Screenshot: `/opt/cursor/artifacts/chatty/c2-market-buy-fab-close.png`

### 2.5 Bought gear goes to a chosen wearer, defaulting to the head

**Live / code:** `Game.buyTownItem` uses `wearerId` or the first Guard member who `Equip.canWear`. The Market price button passes no wearer. First fit is often the head, but Boss saw a Rare boot land on Daisy.

**Fix, still no extra menu language:**

- Default wearer is the head when the head can wear the piece.
- If the head cannot wear it, use the first Guard member who can.
- On the Buy row, show who will wear it: `Beaos wears this` or `Goes to stash`.
- Optional one-tap wearer chips on the selected row, using the existing party portraits. That is still the Market tray, not a new screen.
- If nobody can wear it, stash it and say so.

Do not auto-equip onto a companion while the head can wear the piece.

### 2.6 Succession surfaces inherited gear without a picker

**Live:** Faeador died wearing Uncommon Adept Robe and Rare Runed Staff. Chronicle recorded both inheritances. Years Turn showed mourning, a beacon task, and `Ala won iron armour`, but never the inherited pieces. After timeskip Nimlith's slots were empty and the two pieces sat in stash.

**Code:**

- `Game.succession` calls `Equip.inheritHeadGear` **before** `performTimeskip`.
- `chron()` pushes to `G.skipLog` only while the timeskip is running, so inheritance never enters the Years Turn feed.
- Timeline dots also ignore `gear`.
- Companion kit gains during the skip *do* appear, which makes the missing handover louder.

**Fix, still no picker:**

- Keep stashing the dead head's worn gear. Do not offer a wear/stash choice.
- Pass the inherited item list into `UI.timeline`.
- On the Years Turn finish panel, add **What the last head left**: rarity-colored names, one line each.
- Include inheritance lines in the timeline feed, even if they happened at the death year before skipLog started.
- After `Lead as {heir}`, the first inventory visit can open **Stash** if inherited pieces are waiting. That is a landing hint, not a picker.
- Heir still starts with empty slots unless the player tries gear on. Class kits stay.

Screenshots:

- `/opt/cursor/artifacts/chatty/c2-succession-years-turn.png`
- `/opt/cursor/artifacts/chatty/c2-heir-empty-slots.png`
- `/opt/cursor/artifacts/boss/phone-succession.png`

### 2.7 Desktop Items pane stays readable

**Live:** Desktop Items overlay shows rarity colors, but slot labels run into names (`ArmourIron Armour`) and the pane is a small box over the map.

**Fix:**

- Put a space or line break between slot and name.
- Give the desktop Items pane enough width and height to show rarity plus affix without colliding with the Signature dock.
- Keep Open inventory as the way into try-on.
- Phone HUD Items already reads better; do not regress it.

Screenshots:

- `/opt/cursor/artifacts/chatty/c2-desktop-hud-items.png`
- `/opt/cursor/artifacts/boss/desktop-hud-items.png`

### 2.8 Legendary look: optional doll trim

**Live:** Legendary Vigil Robe try-on turns the name gold. The doll still looks like ordinary kit.

**Fix, optional:** a gold trim or rim on the try-on doll and worn figure when a Legendary piece is worn. Skip it if the tray crowds. Color on name and slot remains required either way.

Screenshot: `/opt/cursor/artifacts/chatty/c2-legendary-tryon-doll.png`

---

## 3. Build order for cycle 2

1. Honest buy toast, head-default wearer, wearer label on Buy rows.
2. Market Try on lands on Wearing or the stash that holds the replaced piece.
3. Phone stash cells wrap rarity and affix.
4. Market Buy / Sell FAB primary actions.
5. Years Turn inheritance panel, plus first heir inventory landing on stash when inherited pieces wait.
6. Desktop Items spacing.
7. Optional Legendary doll trim.
8. Tests for toast text, Try-on landing tab, stash wrap, FAB Buy/Sell primary, succession inheritance visibility, and save/load still holding rarity.

Keep existing cycle-1 tests green, including `Buy · 25g` on Potions unless era changes the potion price.

---

## 4. Must-haves

- Buy toast names wearer or stash, truthfully.
- Try on from Market never opens an empty stash after auto-equip.
- Phone stash shows the affix, not an ellipsis.
- Market Buy FAB is Buy or Try on, not Close.
- Head wears a bought piece when the head can.
- Years Turn or the first heir inventory visit shows inherited gear.
- Rarity colors, buy/sell, town stock, Rare+ fight hooks, named heir, FAB, and save/load still hold.

---

## 5. Must-nots

- No death picker and no inheritance picker.
- No return of per-Guard next-tier smith tabs.
- No second navigation language.
- No combat rewrite.
- No hiding affixes to keep cells short.
- No silent auto-equip onto a companion when the head can wear the piece.
- No dropping Legendary color if the doll trim is skipped.

---

## 6. Open questions

Defaults if Manager Matty does not want another design round:

1. **FAB Buy:** select-then-Buy on the right wing. Default: yes.
2. **Wearer chips:** show them on the selected Buy row. Default: yes, if they fit 390×844; otherwise head-default plus a wearer label is enough.
3. **Legendary doll trim:** optional. Default: do it only if try-on stays readable.

---

## 7. Screenshot evidence

Cycle 2 live captures:

- `/opt/cursor/artifacts/chatty/c2-buy-toast-stash-lie.png`
- `/opt/cursor/artifacts/chatty/c2-tryon-empty-stash.png`
- `/opt/cursor/artifacts/chatty/c2-wearing-after-buy.png`
- `/opt/cursor/artifacts/chatty/c2-stash-affix-ellipsis.png`
- `/opt/cursor/artifacts/chatty/c2-market-buy-fab-close.png`
- `/opt/cursor/artifacts/chatty/c2-succession-years-turn.png`
- `/opt/cursor/artifacts/chatty/c2-heir-empty-slots.png`
- `/opt/cursor/artifacts/chatty/c2-desktop-hud-items.png`
- `/opt/cursor/artifacts/chatty/c2-legendary-tryon-doll.png`

Boss cycle 1:

- `/opt/cursor/artifacts/boss/phone-tryon-from-market.png`
- `/opt/cursor/artifacts/boss/phone-stash-rarities.png`
- `/opt/cursor/artifacts/boss/phone-market-buy.png`
- `/opt/cursor/artifacts/boss/phone-succession.png`
- `/opt/cursor/artifacts/boss/desktop-hud-items.png`

---

## 8. Handoff

Manager Matty should patch the cycle-1 build with section 2, keep the locks, and leave Boss Matty a playable phone Market, readable stash, honest buy, and a visible succession handover. A 96 needs those play problems gone without losing the systems that already passed.
