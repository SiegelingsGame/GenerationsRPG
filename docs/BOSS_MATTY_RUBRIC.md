# Boss Matty grading rubric

**Author:** Boss Matty (tester, reviewer, grader)  
**Game:** Generations  
**Branch baseline:** `cursor/chatty-matty-systems-5a97` at `2509f75`  
**Date:** 22 December 2026  
**Acceptance bar:** a build is accepted only if the score is **above 95**.

This rubric is locked before any build is handed over. Later cycles grade against this document, the live player request, `docs/DESIGN.md`, and whatever refined brief Manager Matty actually built from. A pretty plan, a partial prototype, or a systems write-up without playable buy/sell, rarity, readable UI, or intact succession **cannot score above 95**.

---

## 1. What is being graded

The player asked Generations to grow along three pillars, without wrecking the family-line loop:

1. **Dynasty and family** like *Crusader Kings 3*: succession that matters, heirs with identities, a House that outlives any one life.
2. **Economy and shops** like *Mount & Blade II: Bannerlord* and the *Baldur's Gate* series: towns that feel like markets, buy and sell, prices that react to the world, stock worth checking.
3. **Equippable items with rarities**: gear you can wear, compare, and chase, with readable rarity tiers rather than a silent next-tier upgrade.

The player also requires:

4. **Fun and visual appeal.** Correct systems that look dull or feel like chores cannot score above 95.
5. **A strong, fun turn-based combat system.** New gear has to matter in battle. The battle tray and arena must stay enjoyable.
6. **UI built around the FAB / Signature tray system.** Market, inventory, House, heir, and combat stay on that dock.

Design rule from the starting packet: **borrow the feeling of those games, keep the loop of Generations.**

Out of scope for a passing build (do not reward cloning these):

- CK3 title partition that splits the estate into rival playable Houses
- A Bannerlord-scale goods simulation as the main game
- Diablo loot explosions that drown the family story
- Cadet-branch map painting, full court intrigue, haggling sliders

---

## 2. Baseline of the live game (before this update)

Read against the code at handover of this rubric, not the wish list.

### Dynasty / succession

- Founding, partner choice, heirs, timeskip on death already exist.
- `heirCandidates()` in `js/model.js` ranks children, grandchildren, blood, then adopted companions.
- The House Heir tab (`UI.houseHeir` / `UI.showNameHeir` in `js/ui.js`) already lets the player name an heir. Naming is free and instant.
- `Game.succession()` does **not** present a picker at death. It takes the named heir if still a candidate, otherwise the first candidate, then `performTimeskip()`.
- On succession the heirloom grows (`G.house.heirloom.power` / `gens`). Worn gear is **not** moved, named, or chronicled as inheritance. Companions may gain kit pieces during the timeskip via `liveAYear()`.
- Gap the player named: succession is still thin as family drama. Gear and stash do not clearly pass as named inheritances.

### Economy / shops

- Town Market (`UI.showMarket` in `js/screens.js`, which overrides the older modal in `js/ui.js`) sells potions at a flat 25g and the **next class-kit piece per slot**, priced from `GD.GEAR` costs.
- Max shop tier is gated by armory and estate tier: `2 + armory + floor(estateTier / 2)`.
- `Game.buyEquipOffer()` auto-equips the bought piece and dumps the old piece in the House stash.
- Towns do **not** keep their own stock. Prices do **not** move with era, prosperity, or House reputation. There is **no sell-back** of stash gear.
- Road traders (`Events.ev_trader`) sell cheap potions, one gear piece, tonics, and maps. They also do not buy stash gear.
- Gap: the Market is a vending machine for the next tier.

### Equippable items

- Seven slots: head, neck, body, hand, offhand, feet, ring (`js/equipment.js`).
- Class kits decide what a character can wear. Try-on inventory already exists.
- Items have `kind`, `tier` 1–5, `atk` / `def` / `mag`, and a generated name. `Equip.itemDesc()` prints `tier N`.
- There is **no rarity field**, no color language, and no affixes.
- Gap: power is a ladder. The player asked for rarity, which is a different axis from tier.

### Save / UI / tests

- Saves use `localStorage` key `generations-rpg-save-v1`. `loadGame()` requires `data.version === 2`, then migrates stash, lore, notices, injuries, and equipment.
- Phone UI is the primary surface: House drawer, signature trays, phone-first screens in `js/screens.js`, 390×844 tests.
- Existing equipment coverage lives in `tests/equipment.test.cjs`. There is no dedicated market sell test or rarity test on this baseline.

---

## 3. Score construction

The score is an integer from 1 to 100. Categories sum to 100. After category scores are assigned, **hard caps** are applied. The final reported score is the capped number.

| Category | Points | What a full score requires |
|---|---:|---|
| Player-intent fit | 14 | The three pillars are playable, feel like Generations, and do not turn the game into CK3 / Bannerlord / Diablo. |
| Dynasty / succession | 16 | Death and heirship have consequence. Gear and House identity pass. One playable House remains. |
| Economy / shops | 18 | Town markets buy and sell, stock is worth checking, prices have a readable reason. |
| Rarity gear | 16 | Rarity is a real item axis, visible on market, stash, worn slots, and try-on, and distinct from tier. |
| UI / phone readability | 12 | Market, inventory, House/heir, and succession stay usable on a phone and on desktop. |
| Regressions | 10 | Founding, travel, combat, family, estate, save/load, and existing equipment still work. |
| Tests | 8 | Automated coverage for the new rarity, pricing, selling, succession transfer, and save/load paths. |
| Save compatibility | 6 | New runs save and load. Existing `version === 2` saves still load and receive sane defaults. |

**Pass:** score **96–100**.  
**Fail:** score **1–95**. Failed cycles return disliked items and concrete improvements to Chatty Matty.

---

## 4. Hard caps (cannot score above 95)

Any one of these caps the final score at **95**, even if the category math would be higher:

1. **Missing buy or sell.** A town market that cannot sell stash/loot back to a merchant fails the shop pillar.
2. **Missing rarity.** Items with only `tier N` and no rarity identity fail the gear pillar. Renaming "tier 4" to "rare" without a separate axis also fails.
3. **Broken or unreadable UI.** Market, inventory/try-on, House Heir, or succession screens that crash, hide actions, overflow a phone, or cannot complete the action fail.
4. **Broken succession.** Death no longer transfers play, heir naming is gone, timeskip crashes, or the House ends when a valid heir exists.
5. **Save break.** New fields are dropped on reload, or an existing save cannot continue.
6. **Wrecked Generations.** Founding, the family loop, class kits, estate, or the phone House screen are replaced rather than extended.
7. **Paper only.** Design notes, TODOs, or unused data tables without the playable slice.
8. **Broken FAB or combat.** Market, inventory, House, or battle that leaves the Signature tray system, or new gear that never changes a fight, caps the score at 95.
9. **Dull or unreadable presentation.** Rarity with no visual identity, or a market/combat screen that is ugly, cramped, or joyless on a phone, caps the score at 95.

A score of 96 or higher requires **all** of the following to be true in play, not just in comments:

- Found or load a House, reach a town market, buy gear, sell gear, see gold change correctly.
- See rarity on the piece in market, stash, and worn/try-on views.
- Equip or try on a piece and see combat/look consequences still work.
- Name or inspect the heir, trigger or simulate succession, and see the House continue.
- Save and reload without losing gold, stash, worn gear, rarity, heir, or market-relevant state.
- Market, inventory, House, heir, and combat still run through the Signature FAB trays.
- A Rare or better piece changes a battle in a way the player can feel.
- Rarity and shop screens look distinct and readable on a 390×844 phone.

---

## 5. Category rubrics

### 5.1 Player-intent fit (14)

Grade the player's request, not a clone of another game.

| Score | Meaning |
|---|---|
| 13–14 | All three pillars are in the playable loop and still serve the family-line fantasy. |
| 10–12 | All three pillars exist, but one is thin, cosmetic, or bolted on. |
| 6–9 | Two pillars land; the third is missing or fake. |
| 1–5 | The update chases another game's systems and loses Generations, or barely addresses the request. |

Must feel present:

- The House continues after death.
- A town visit includes a market decision, not only "buy the next tier".
- Gear comparison includes rarity, not only a higher number.

Deductions:

- Loot treadmill that buries the chronicle and family screens.
- Economy so deep that deeds, battles, and the estate stop being the gold engine.
- Partition, cadet Houses, or a second management layer on the phone.

### 5.2 Dynasty / succession (16)

Inspect `js/model.js` (`heirCandidates`, `performTimeskip`, death/kill paths), `js/main.js` (`Game.succession`), and `js/ui.js` (House Heir tab, name-heir flow, succession timeline).

| Score | Meaning |
|---|---|
| 15–16 | Heirship is visible and consequential. Worn gear / named pieces pass with chronicle or stash notes. Class mismatch stores, it does not delete. One House remains. |
| 12–14 | Succession still works and at least one new handover beat is real (designation with stakes, inheritance of gear, or a living succession panel that matches death). |
| 8–11 | Baseline succession is intact, but the update barely touches handover. |
| 1–7 | Heir naming, timeskip, party handover, or heirloom growth is broken or confusing. |

Full-credit expectations for this player:

- Who inherits today, and why, is readable on House / Heir / Household.
- Named heir still wins at death when that person is a valid candidate.
- On succession, the previous head's wearable pieces become House property the heir can use or store. Pieces the heir's class cannot wear go to stash, not the void.
- Chronicle or equivalent names the inheritance.
- Existing rules stay: children, then blood, then adopted companion; timeskip until of age; heirloom still grows; no House-ending partition.

A designated-heir control that already existed on the baseline is **not** new credit unless the update makes designation matter more (cost to change, clearer succession line, inheritance tied to the handover).

### 5.3 Economy / shops (18)

Inspect town market UI (`js/screens.js` / `js/ui.js` / `js/town.js`), buy paths (`Game.buyEquipOffer`, `Game.buyPotion`), any sell path, stock storage, and price helpers.

| Score | Meaning |
|---|---|
| 17–18 | Towns have their own stock, buy and sell both work, buy price is higher than sell price, and a line explains era / prosperity / reputation / town identity. Armory and estate still gate the best smiths. |
| 14–16 | Buy and sell work, stock is more than "next tier per slot", and at least one world factor moves price or stock. |
| 10–13 | Sell exists and buy still works, but stock or prices are still a vending machine. |
| 1–9 | No sell, broken gold, auto-equip that the player cannot inspect, or market UI that cannot complete a purchase. |

Minimum playable shop slice:

- **Buy:** current stock, prices, who can wear the piece, gold check.
- **Sell:** stash pieces the merchant will take, at a lower price than buy, gold increases, piece leaves stash.
- **Compare:** try-on remains one tap away from the market.
- Buying must not silently destroy a unique or high-rarity piece. Auto-equip may remain if the old piece lands in stash and the player can see that.

Bannerlord/Baldur's Gate feeling, scoped to Generations:

- Different towns should not all be identical if the brief promised town stock.
- Era, prosperity, or reputation should be noticeable and **capped**, so shopping never becomes free and never becomes impossible.
- Road traders may stay simpler, but town Market is the graded shop.

### 5.4 Rarity gear (16)

Inspect `js/equipment.js` item shape, generation, `itemDesc`, market offers, stash cells, worn slots, HUD item log, and combat bonuses.

| Score | Meaning |
|---|---|
| 15–16 | Rarity is stored on the item, shown with a readable color/label, distinct from tier, present on market/stash/worn/try-on, and Rare+ pieces have a small readable bonus or affix. Legendary/heirloom pieces feel like House history, not shop filler. |
| 12–14 | Rarity is real and visible everywhere gear is listed, with at least a color and name. Affixes may be light. |
| 8–11 | Rarity exists in data or one screen, but other gear surfaces still say only `tier N`. |
| 1–7 | No rarity, or rarity is only flavor text with no gameplay or display identity. |

Required display surfaces:

- Town market offers
- House stash / inventory
- Worn slots and try-on
- Phone HUD items pane, if that pane still lists gear

Rarity must not replace class kits or the 1–5 craft tier. A high-tier Common piece and a lower-tier Rare piece should be distinguishable at a glance. Affixes, if present, must stay phone-readable (`+1 STR`, not a paragraph).

### 5.5 UI / phone readability (12)

Primary viewport for grading: **390×844**. Secondary: a desktop width around 1280×800.

| Score | Meaning |
|---|---|
| 11–12 | Market Buy/Sell, inventory, try-on, House Heir, and gold pill are readable, tappable, and complete on phone and desktop. Signature trays / Back still work. |
| 8–10 | Usable, with crowding, truncated names, or one awkward path. |
| 4–7 | A required action exists but is hard to find, clipped, or desktop-only. |
| 1–3 | Crash, blocked modal, overlapping tray, or unreadable rarity colors. |

Check:

- Market tabs or panes for potions, buy, and sell do not hide the buy button.
- Long item names plus rarity plus price still fit.
- Nested menus still Back to the town or House.
- Combat sheets still hide estate try-on, as the current design requires.

### 5.6 Regressions (10)

The update fails this category if it breaks the existing loop, even if the new pillars look good.

Must still work:

- Random Lineage / Prepare Carefully founding, skip opening, start game, continue save
- Travel, town street, Market, Inn, Tavern, Notice Board
- Class kits, try-on, equip, unequip-to-stash, combat ATK/DEF/MAG from worn pieces
- Naming an heir, death → timeskip → new head
- Estate upgrades, potions, gold pill, House drawer tabs
- Existing road trader buy path
- No new page errors on the tested flows

| Score | Meaning |
|---|---|
| 9–10 | No meaningful regression on the flows above. |
| 6–8 | Small UI or copy regression that does not block play. |
| 1–5 | A core flow is broken. |

### 5.7 Tests (8)

Run the relevant Node tests against a local static server. Baseline equipment coverage is `tests/equipment.test.cjs`. A passing update should add or extend tests for the new systems.

| Score | Meaning |
|---|---|
| 8 | New tests cover rarity generation or display data, pricing, selling, succession transfer, and save/load of the new fields. Existing equipment tests still pass. |
| 5–7 | Existing tests pass and at least some new coverage exists, with a named gap. |
| 2–4 | Only old tests exist, or new tests fail. |
| 0–1 | Tests cannot run, or the suite is ignored while systems changed. |

Manual play still happens even if tests pass. Tests do not replace opening the Market.

### 5.8 Save compatibility (6)

| Score | Meaning |
|---|---|
| 6 | New game save/load keeps gold, stash, worn gear, rarity, affixes, heir, and any town stock. A pre-update `version === 2` save loads; old items receive defaults (for example Common, empty affixes) instead of crashing or vanishing. |
| 4–5 | New saves work. Old saves load with a small, recoverable gap. |
| 1–3 | Reload drops gear, gold, heir, or rarity, or old saves fail `loadGame()`. |

`SAVE_KEY` is `generations-rpg-save-v1`. Changing the key without a migration is a save break.

---

## 6. How a grading cycle is run

Do not grade until the coordinator hands over a build.

1. Read the handed-over brief, manager notes, and the actual diff. Prefer code and play over the builder's story.
2. Start or reuse a local static server. The game opens from `index.html`. Tests use `GAME_TEST_URL`.
3. Play: found or load a House; open town Market; buy; sell; inspect rarity; try on / equip; inspect heir / succession; save and load if practical.
4. Run relevant automated tests.
5. Score each category, apply hard caps, write `docs/BOSS_MATTY_GRADE_CYCLE_<n>.md`.
6. Report the numeric score, pass/fail, reasoning, and screenshot paths. Do not batch cycles.

Boss Matty does not change game code to raise the score.

---

## 7. What a 96+ build looks like

A passing build is a **playable slice**:

- Rarity on items, visible in market, stash, and worn slots
- Rare+ pieces that are worth comparing
- Town markets with buy and sell, and prices or stock that notice the world
- Succession that still continues the House, with inheritance of worn gear or named pieces
- Phone and desktop UI that stay readable
- Tests and save/load for the new fields
- Generations still plays as a family-line RPG

A 96 is strict. Missing sell, missing rarity, a broken phone market, or broken succession stops at 95 even if the rest is excellent.
