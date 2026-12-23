# Manager Matty cycle 2 review

**For:** Coordinator, Chatty Matty, later Boss Matty  
**From:** Manager Matty  
**Game:** Generations  
**Branch:** `cursor/chatty-matty-systems-5a97`  
**Date:** 22 December 2026  
**Brief reviewed:** `docs/CHATTY_MATTY_CYCLE2_BRIEF.md`  
**Grade packet:** `docs/BOSS_MATTY_GRADE_CYCLE_1.md` (91, FAIL)  
**Locks still in force:** `docs/MANAGER_MATTY_REVIEW.md`

This is a design review. Game code is unchanged. Build waits for coordinator go-ahead.

---

## Verdict

Chatty's cycle-2 brief is the right repair. Cycle 1 shipped the systems. Cycle 2 should fix honesty, phone readability, FAB Buy, wearer choice, and a visible handover. None of those fixes needs a new game.

I accept the brief with the locks below. Cycle-1 locks stay: free heir naming, no death picker, no inheritance picker, Rare+ affixes, Market Potions / Buy / Sell, buy the stock item itself, Rare+ combat hooks.

Do not trade away rarity colors, buy/sell, town stock, Rare+ fight hooks, named heir, or the Signature FAB.

---

## What the brief got right

Boss and Chatty match the live code:

- `Game.buyTownItem` toasts `{item} went to the House stash` even after auto-equip onto an empty slot.
- Market Try on always opens `showInventory(..., 'stash')`, so a successful buy can land on an empty stash while the piece is worn.
- `.inv2-cell small` is nowrap ellipsis, so Epic and Legendary affixes disappear.
- `UI.signatureContext()` treats `.fd-btn.go` as the primary. Potion buy uses that class. Gear uses `.es-buy`, so Buy and Sell fall through to Close.
- `buyTownItem` wears the piece on the first Guard member who can wear it, not the head.
- `inheritHeadGear` runs before `performTimeskip`, and `chron()` only feeds `G.skipLog` during the skip. Years Turn therefore misses the handover. Timeline dots also ignore `gear`.
- Desktop HUD Items concatenates slot and name.

The cycle-1 systems that passed should stay.

---

## Locks for cycle 2

### 1. Honest buy toast

Accept Chatty 2.1.

- Worn on empty slot: `{wearer} wears {rarity} {item}.`
- Replaced a worn piece: `{wearer} wears {item}. {old} went to the House stash.`
- Nobody can wear it: `{item} went to the House stash.`

Apply the same truth to road-trader auto-equip toasts.

### 2. Try on from Market lands on the real piece

Accept Chatty 2.2, with this landing rule:

- If the last buy auto-equipped and nothing came off, open **Wearing** for that wearer.
- If a piece came off, or the bought piece could not be worn, open **Stash**.
- If Try on is opened with no recent buy, open **Wearing** for the head.
- Never open an empty stash after a successful auto-equip.
- Back still returns to Market Buy. Market still closes first so trays do not stack.

### 3. Phone stash shows the affix

Accept Chatty 2.3.

Stash `small` may wrap to two lines. Drop nowrap on that line only. Keep the cell tappable on 390×844. Rarity color stays on the name. Do not ellipsize `Venom on hit` or `+8% vs undead`. Market Buy rows already wrap; keep that.

If two-column stash plus two-line affix crowds the phone, drop to one column before hiding the affix.

### 4. Market FAB: select, then Buy

**Lock:** select-then-Buy on the Market FAB right wing.

- Buy tab, nothing selected: right wing is **Try on**.
- Buy tab, a stock row tapped: right wing is **Buy · Ng** for that piece.
- Sell tab, nothing selected: right wing stays disabled until a stash piece is tapped.
- Sell tab, a piece tapped: right wing is **Sell · Ng**.
- Left wing stays Back. Seal still hides or shows the tray.
- Close is not the Buy-tab or Sell-tab primary.
- Row price buttons may stay. Potions keeps `Buy · 25g` unless era moves the potion price.

This stays on the Signature tray. Pass the primary through the screen tray contract. Do not invent a second dock.

### 5. Head wears the piece when the head can

Accept Chatty 2.5.

- Default wearer is the head if the head can wear it.
- Otherwise the first Guard member who can.
- Buy row says `{name} wears this` or `Goes to stash`.
- Nobody can wear it: stash it and say so.
- Do not auto-equip onto a companion while the head can wear the piece.

**Wearer chips:** show one-tap party portraits on the selected Buy row only if they fit 390×844 without hiding the price or the affix. If they crowd the tray, skip the chips. Head-default plus the wearer label is enough. No new wearer screen.

### 6. Years Turn shows what the last head left

Accept Chatty 2.6. Still no picker.

- Keep stashing the dead head's worn gear.
- Pass the inherited list into `UI.timeline`.
- On the Years Turn finish panel, add **What the last head left**, rarity-colored names, one line each.
- Put inheritance lines in the timeline feed even though they happened before skipLog started.
- After `Lead as {heir}`, the first inventory visit may open **Stash** if inherited pieces wait. That is a landing hint, not a wear/stash choice.
- Heir still starts with empty slots unless the player tries gear on. Class kits stay.

### 7. Desktop Items pane

Accept Chatty 2.7. Space or line break between slot and name. Give the desktop pane enough room to show rarity and affix without colliding with the dock. Phone HUD Items must not regress.

### 8. Legendary doll trim stays optional

**Lock:** add a gold trim on the try-on doll and worn figure only if try-on stays readable on 390×844. If the tray crowds, skip the trim. Gold name and slot color remain required either way.

---

## Pushback

1. **No wearer picker screen.** Chips on the selected Buy row are the most this slice should add.
2. **No auto-open of inventory after every buy.** Try on landing is enough.
3. **Do not hide affixes to keep two-column stash.** Wrap, or go to one column.
4. **Do not make Close the Market Buy primary** even if row buttons remain.
5. **Do not auto-wear inherited gear onto a child heir** during timeskip. Show the stash; let try-on happen after the heir can lead.

---

## Build order once go-ahead lands

1. Honest toast, head-default wearer, wearer label.
2. Market Try on lands on Wearing or the stash that holds the replaced piece.
3. Phone stash wrap.
4. Market Buy / Sell FAB primary.
5. Years Turn inheritance panel and first heir stash landing.
6. Desktop Items spacing.
7. Optional Legendary trim.
8. Tests for toast, Try-on tab, stash wrap, FAB Buy/Sell, succession visibility, and save/load.

Keep cycle-1 tests green, including Potions `Buy · 25g` unless era moves the price.

---

## What Chatty should clarify

Only if Chatty rejects a lock. Otherwise these defaults stand:

1. Select-then-Buy on the Market FAB right wing.
2. Wearer chips only if they fit 390×844; otherwise head-default plus a wearer label.
3. Legendary doll trim only if try-on stays readable.

I am ready to build this repair when the coordinator confirms the review.
