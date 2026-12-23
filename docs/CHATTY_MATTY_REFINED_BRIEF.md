# Chatty Matty refined brief

**For:** Manager Matty  
**From:** Chatty Matty  
**Game:** Generations  
**Date:** 22 December 2026  
**Starting packet:** `docs/CHATTY_MATTY_KNOWLEDGE_NOTE.md` (updated to include fun, combat, and FAB taste)  
**Live check:** current checkout, phone viewport 390×844  
**Grade bar:** Boss Matty rubric, pass only above 95

This brief corrects the knowledge note against the live game, re-ranks the reference games for this player's taste, and names the slice Manager Matty should actually build. Chatty Matty did not change game code.

---

## 1. What the player is asking for now

The three pillars still stand:

1. Dynasty and family like *Crusader Kings 3*.
2. Economy and shops like *Mount & Blade II: Bannerlord* and *Baldur's Gate*.
3. Equippable items with readable rarities.

The player then added three taste requirements that change ranking and the build:

4. **Fun and visual appeal.** Markets, gear, and succession have to look good on a phone.
5. **A strong, fun turn-based combat system.** Rare+ gear must change a fight, not only a character sheet.
6. **UI built around the existing FAB / Signature tray.** Market, inventory, House, heir, and combat already live on that dock. New screens join it.

Design rule: **borrow the feeling of those games, keep the loop of Generations, and make the result fun to look at and fun to fight with.**

---

## 2. Corrections to the knowledge note

The note was directionally right about shops and rarity. It understated how much succession UI already exists, and it treated designated heir as missing work.

### Dynasty

| Note claim | Live game | Correction |
|---|---|---|
| Succession is a picker. | `Game.succession()` in `js/main.js` says death offers **no choosing**. It takes `G.heirId` if that person is still a candidate, else `heirCandidates()[0]`, then `performTimeskip()`. | Death is already a transfer of play. The missing piece is **handover consequence**, especially gear. |
| Designated heir is a gap. | House → Heir (`UI.houseHeir`) already shows Next in line, Change heir, and Line of succession. `UI.showNameHeir()` names an heir for free. The first House child is auto-named (`haveChild`). | Keep this tray. Make designation matter more: clearer why, a cost or social beat to change, inheritance tied to the handover. Naming itself is not new credit. |
| Heir order ends with spouse / adopted companion. | `heirCandidates()` ranks children, grandchildren, founder blood, then adopted companions. The living spouse is **excluded** from that last-resort list. | Do not document spouse-as-regent. `docs/DESIGN.md` still says you pick an heir at death and that a surviving spouse can be regent. Live code does neither. |
| Gear and stash do not pass as named inheritances. | Confirmed. `kill()` in `js/model.js` never unequips or stashes worn kit. House stash persists on `G.house.stash`. The heirloom is a separate House object (`makeHeirloom`, grown in `performTimeskip`). | This gap is real. Worn gear currently sits on the corpse. |

### Economy and shops

| Note claim | Live game | Correction |
|---|---|---|
| Town Market is potions plus next class-kit piece. | Confirmed. Street → Market opens **Potions** first, with **Buy · 25g**. Smith tabs then list `Equip.marketOffers()`. | Opening from the street is still a potion vending stall until the player taps a Guard tab. |
| Max shop tier is gated by armory and estate. | Confirmed: `2 + armory + floor(estateTier / 2)` in `UI.showMarket`. | Keep this gate. |
| Buying auto-equips and dumps the old piece. | Confirmed in `Game.buyEquipOffer()`. | Auto-equip may stay if the old piece lands in stash **and the player can see that**. A unique or high-rarity piece must never vanish. |
| No sell-back, no town stock, prices ignore era / prosperity / reputation. | Confirmed. Town objects store `name, x, y, size, founded, fallen, growth` only. | This gap is real. |
| Prices never notice reputation. | Town Market ignores reputation. Road traders already scale gear cost with `repMult()` in `Events.ev_trader`. | Reputation exists (`reputation()`, `reputationInfo()`, bands Revered → Scorned). Markets should use a **small capped** version of that, not a new attitude meter. |
| Potions are always 25g. | Town potions are 25g. Road potions are 18g. Inn rest is 10g. | Era can move town potion price; do not flatten every gold sink into one formula. |

### Equippable items

| Note claim | Live game | Correction |
|---|---|---|
| Seven slots, class kits, stash, try-on. | Confirmed in `js/equipment.js` and `UI.showInventory`. Figures already change with `headStyle` / body / feet tier in `js/render.js`. | Gear already changes **look**. Rarity must join that visual language. |
| Items have kind, tier, atk/def/mag, generated names. Descriptions say `tier N`. | Confirmed. `Equip.makeItem` and `Equip.itemDesc`. Live stash showed `Silver Circlet · +1 def · +2 mag · tier 2` with no color. | Rarity is absent. |
| Combat bonuses from worn pieces. | `weaponAtk` / `armorDef` / `gearMag` only sum `Equip.bonus`. | New Rare+ affixes must touch fight feel: existing statuses (`venom`, `slowed`, `marked`, `exposed`, crit, focus) or the numbers the battle tray already shows. |

### UI / FAB

The first note barely mentioned the dock. Live phone play already routes Market, inventory, House, heir, and battle through the Signature tray (`js/ui-fab.js`, `docs/signature-trays.md`).

- World dock: Location / House seal / Chronicle.
- Town street: City Menu / seal / Leave City.
- Market: Back / Market seal / Buy or Try on.
- House: Close / crest seal / Leader, with Court · Guard · Heir · Quest · More.
- Battle: Attack / seal / Defend, with Signature cards over a full-bleed arena.

Any new Buy / Sell / rarity / inheritance beat has to land on these trays.

### What the note got right

- The Market is a next-tier vending machine.
- There is no rarity field, color language, or affix.
- Towns do not keep stock.
- There is no sell-back.
- CK3 partition, Bannerlord workshops, and Diablo loot explosions would bury this game.
- Rarity should not replace tier.

---

## 3. Source re-check

Public pages were re-read. Some live wiki screenshots were blocked:

- Paradox wiki (`ck3.paradoxwikis.com`) returned HTTP 427 to screenshot tools. Succession, Dynasty, and Artifacts were fetched as text and saved as labeled local excerpts.
- Diablo II wiki and Fandom pages for Battle Brothers and Bannerlord returned Cloudflare checks. Those findings are labeled local excerpts of earlier fetches.
- Live captures succeeded for Wikipedia CK3, a Designate Heir guide, bg3.wiki trading, Fire Emblem Inheritance, and the Generations UI.

Facts that survived the re-check:

- **CK3:** death continues as the heir; the primary heir inherits gold, men-at-arms, and artifacts; artifacts have rarity (Common, Masterwork, Famed, Illustrious); Designate Heir exists but is a late, costly CK3 tool; partition splits titles. Generations should steal heir continuity and artifact inheritance, not partition.
- **BG3:** buy price = value × P, sell price = value ÷ P; P uses Persuasion, Attitude, and difficulty; Attitude is per speaker and per trader. Steal a visible merchant relationship and a buy/sell spread. Leave gold-dump Attitude grinding and barter grids.
- **Bannerlord:** towns have markets and smithies; prosperity and supply move stock and prices; workshops are a second game. Steal town stock and era/prosperity feel. Leave grain/hide simulation.
- **Diablo II:** color is the rarity language (blue magic, yellow rare, green set, gold unique). Steal color and a small affix budget. Leave loot explosions.
- **Genealogy:** children inherit usable parent gear; class/use mismatch stores leftovers; holy weapons can pass even when unusable. Steal class-aware inheritance into the House stash.
- **Battle Brothers:** famed items have unique looks and names; relations change prices; towns have markets and specialist smiths. Steal look-and-fight identity for Legendary pieces.

---

## 4. Ranked list, after the new taste

Taste used for this ranking: family-line RPG, succession, towns as places, readable phone UI, gear that looks and fights differently, systems that carry across generations, fun visual appeal, strong turn-based combat, Signature FAB.

The three named pillars stay at the top. After that, games that make gear **look and fight differently**, or that pass gear across a generation, rise. Games that need a second management UI fall.

| Rank | Game | Match | Why it ranks here now |
|---|---|---:|---|
| 1 | Crusader Kings 3 | 96 | The House is the player. Artifacts already show how rarity and inheritance can be the same object. |
| 2 | Baldur's Gate (BG3 shops) | 94 | The shop visit is a character moment, named gear sits beside stock, and the UI is a browse-and-compare tray. |
| 3 | Mount & Blade II: Bannerlord | 88 | Towns as markets still fit. Full economy, workshops, and caravan math fight phone combat and family play, so it drops below BG. |
| 4 | Fire Emblem: Genealogy | 92 | Best family-plus-gear reference. Parent kit passing by class is exactly the succession hole. |
| 5 | Battle Brothers | 87 | Famed items look and fight differently; markets buy and sell; relations change prices. Company fantasy is adjacent, but combat-and-shop fit rose. |
| 6 | Diablo II | 86 | Best rarity color language. Still dangerous as a loot treadmill, but visual identity is now a player requirement. |
| 7 | Kingdom Come: Deliverance | 82 | Reputation prices and clothes that change how people read you. Haggling sliders still fail the FAB rule. |
| 8 | Rogue Legacy 2 | 81 | Heirs and a family seat. Little town life, and the run structure is the wrong combat loop. |
| 9 | Darkest Dungeon | 80 | Rotating trinkets and a smith beat. Weak dynasty, but trinkets already change fights. |
| 10 | Old World | 78 | Mortal rulers and legitimacy. Too 4X for this phone loop. |
| 11 | Norland | 77 | Heir designation and Trade skill. Colony sim first. |
| 12 | The Banner Saga | 74 | Scarcity and travelling family. Weak rarity and shop visit. |
| 13 | Pathfinder: Kingmaker | 70 | Estate-as-realm mood. Advisor screens would invent a second menu language. |
| 14 | Wildermyth | 69 | Legacy memory is lovely. Age reset and thinner shops fight Generations. |
| 15 | Wartales | 66 | Camp and trade cousin. Least dynasty fit, and professions would clutter the FAB. |

Genealogy's match is 92, above Bannerlord's 88, but it sits at rank 4 because the player named CK3, Baldur's Gate, and Bannerlord as the pillars. After those three, Genealogy is still the strongest extra reference. Battle Brothers and Diablo rose because the player now requires gear that looks distinct and changes fights.

---

## 5. Recommended build slice

Ship one playable slice. Do not ship a second game.

### 5.1 Rarity that looks different on a phone

Keep `tier` 1–5 as craft quality (Iron → Mythril). Add `rarity` as a separate field on every item from `Equip.makeItem`.

| Rarity | Color on name and slot | Role |
|---|---|---|
| Common | bone / grey | Plain kit. No affix. |
| Uncommon | green | One small readable bonus, or a slightly better roll. |
| Rare | blue | One clear affix. Worth comparing. |
| Epic | purple | Two affixes, or one strong House bonus. |
| Legendary | gold | Named, few, often inherited or found. |

Show rarity on:

- town Market offers
- House stash
- worn slots and try-on
- phone HUD items pane, if that pane still lists gear

`Equip.itemDesc()` must stop being only `tier N`. A high-tier Common and a lower-tier Rare must be distinguishable at a glance. Long names plus rarity plus price still have to fit 390×844.

Old saves: default missing rarity to Common.

### 5.2 Rare+ gear must change fights

Common and Uncommon can stay close to current tier stats.

Rare and above need one phone-readable affix that a player can feel in the existing battle tray, for example:

- `+1 STR`
- `+8% vs undead`
- `Venom on hit`
- `+1 focus at battle start`
- `Heirloom: +prestige on deeds`

Use hooks combat already has: atk/def/mag, venom, slowed, marked, exposed, crit, focus. Do not invent a second combat language.

Try-on stays out of battle, as `docs/DESIGN.md` already requires. Mid-battle sheets stay combat-only. After a Rare+ piece is worn, the next fight should show the difference in damage, status markers, or focus.

Legendary pieces should look different on the figure when the renderer can do it cheaply (tint, trim, or named slot), and they should have a fixed identity.

### 5.3 Town markets that are worth walking into

Keep the first-person street and the Market Signature tray.

Each town keeps a compact persistent stock, refreshed on the yearly tick:

- potions
- a handful of class-appropriate pieces for the current Guard
- one rotating odd piece
- at most one Rare+ or named offer in larger towns, saved on the town, not restocked every visit

Buy and sell both live on the Market tray:

- **Buy:** stock, rarity color, who can wear it, price, gold check
- **Sell:** stash pieces the merchant will take, at a lower price than buy
- **Compare:** Try on & equip stays one tap away
- **Reason:** one line, such as `Famine prices`, `Revered House`, `Town smith, tier 2`

Price and stock rules:

- Armory and estate still cap max tier.
- Era moves weights: war stocks weapons, famine stocks fewer luxuries and dearer potions, Golden Age stocks more Rare+.
- Prosperity and House reputation nudge price by a small capped percent. Shopping never becomes free and never becomes impossible.
- Town size can change how many offers appear. Towns should not all be identical.

Road traders can stay simpler. Town Market is the graded shop.

Buying may still auto-equip, but the Market tray must show that the old piece went to stash.

### 5.4 Succession that touches inventory

Do not add a death picker. Keep `Game.succession()` and the named heir.

On succession:

- Move the previous head's worn pieces into House property.
- If the heir's class can wear a piece, offer it; otherwise stash it. Never delete it.
- Write a chronicle line: `Daiie inherited Tobias's Rare ash bow.`
- Keep heirloom growth.
- Keep one playable House.

House → Heir should keep showing who inherits today and why. Changing heir can stay on that tray. If designation is made costlier, use a small prestige or family beat, not a new law screen.

### 5.5 FAB / Signature tray, not a second menu

Market, inventory, House, heir, succession timeline, and combat stay on the existing dock:

- left wing, central seal, right wing
- trays that rise in place
- Back history
- battle tray overlaying the full-bleed arena

Do not add a hamburger shop, a Diablo inventory grid as the only path, a CK3 succession-law screen, or a Bannerlord trade map.

Desktop can keep the same screens. Phone 390×844 is the primary surface.

### 5.6 Tests and saves

Add coverage for:

- rarity generation and display fields
- price modifiers and buy/sell gold
- selling a stash piece
- succession transfer of worn gear, including class mismatch to stash
- save/load of rarity, stash, worn gear, heir, gold, and town stock

Existing `version === 2` saves must load with Common defaults and an empty or migrated town stock.

### 5.7 Suggested implementation order

1. Item `rarity` + colors on market, stash, worn, try-on.
2. Rare+ affixes that change a fight.
3. Town stock, Buy / Sell, era and reputation line, all on the Market tray.
4. Succession inheritance of worn gear with chronicle text.
5. Tests and save migration.

---

## 6. Must-haves

- Rarity is a stored item axis, distinct from tier, visible in color on a phone.
- Rare+ gear changes a battle in a way the player can feel.
- Town Market can buy **and** sell. Gold changes correctly. Sell price is lower than buy price.
- Towns have stock worth checking, with a readable price or stock reason.
- Named heir still wins at death when valid. House continues. Timeskip still works.
- Previous head's wearable gear becomes House property the heir can use or store.
- Market, inventory, House, heir, and combat stay on the Signature FAB.
- Try-on portraits and class kits still work. Figures still change with gear.
- Founding, travel, combat, family, estate, and save/load still work.
- Existing saves load.

---

## 7. Must-nots

- No CK3 partition, cadet Houses, or rival-court politics in this slice.
- No Bannerlord workshop / grain / caravan arbitrage game.
- No Diablo loot explosions, six-piece sets, or stash floods.
- No haggling sliders, barter grids, or gold-dump Attitude grinding.
- No Kingmaker advisor layer or Wartales profession board.
- No second navigation language beside the Signature FAB.
- No combat rewrite. New gear joins the existing battle tray.
- No spreadsheet shop, grey rarity text, or rarity that is only a renamed tier.
- No silent deletion of unique, Rare+, or inherited pieces.
- No death picker that undoes the current named-heir rule unless the player later asks for one.

---

## 8. Open questions

These do not block the slice if Manager Matty picks the recommended default.

1. **Changing heir:** keep it free, as now, or add a small prestige cost after the first naming?  
   **Default:** keep it free this slice; make the succession line and inheritance carry the drama.

2. **Auto-equip on buy:** keep it, or put bought gear in stash first?  
   **Default:** keep auto-equip, and show that the old piece went to stash.

3. **Heirloom vs Legendary weapon:** bind one Legendary House blade as the heirloom, or keep the heirloom as its own House relic?  
   **Default:** keep the current heirloom object, and let Legendary wearable pieces pass through stash with names.

4. **Town identity:** give one town a bow bias and another a robe bias now, or wait?  
   **Default:** vary stock by town size and era first; add one specialty tag only if the tray stays readable.

5. **Road traders:** should they also buy stash junk?  
   **Default:** town Market sells; road traders stay buy-only this slice.

6. **DESIGN.md drift:** succession text still describes a death picker and spouse regent.  
   **Default:** leave DESIGN.md unless Manager Matty is asked to update docs after the build.

---

## 9. Screenshot evidence

Live game:

- `/opt/cursor/artifacts/chatty/live-house-heir.png` — designated heir already on the House tray
- `/opt/cursor/artifacts/chatty/live-name-heir.png` — Name an heir already exists
- `/opt/cursor/artifacts/chatty/live-town-street.png` — towns are already places
- `/opt/cursor/artifacts/chatty/live-town-market-from-street.png` — Market opens as potions, Buy 25g, no rarity
- `/opt/cursor/artifacts/chatty/live-market-smith-from-street.png` — smith offers next-tier kit only
- `/opt/cursor/artifacts/chatty/live-inventory-worn.png` — try-on doll and class slots
- `/opt/cursor/artifacts/chatty/live-inventory-stash.png` — stash shows `tier N`, no rarity color
- `/opt/cursor/artifacts/chatty/live-estate-heirloom.png` — heirloom already passes and grows
- `/opt/cursor/artifacts/chatty/live-overworld-fab.png` — Signature FAB on the world map
- `/opt/cursor/artifacts/chatty/live-battle-combat-ui.png` — battle tray, Attack / Defend, Signature cards

Code excerpts:

- `/opt/cursor/artifacts/chatty/source-succession-designated-heir.png`
- `/opt/cursor/artifacts/chatty/source-kill-no-gear-transfer.png`
- `/opt/cursor/artifacts/chatty/source-market-next-tier.png`
- `/opt/cursor/artifacts/chatty/source-item-no-rarity.png`

Research:

- `/opt/cursor/artifacts/chatty/wiki-ck3-succession.png` — local excerpt; Paradox wiki screenshot returned 427
- `/opt/cursor/artifacts/chatty/wiki-ck3-wikipedia-heir.png`
- `/opt/cursor/artifacts/chatty/wiki-ck3-designate-heir.png`
- `/opt/cursor/artifacts/chatty/wiki-ck3-artifacts-excerpt.png`
- `/opt/cursor/artifacts/chatty/wiki-bg3-trading.png`
- `/opt/cursor/artifacts/chatty/wiki-fe4-inheritance.png`
- `/opt/cursor/artifacts/chatty/wiki-diablo2-quality.png` — local excerpt; live wiki was Cloudflare-blocked
- `/opt/cursor/artifacts/chatty/wiki-bb-famed-items.png` — local excerpt; Fandom was Cloudflare-blocked
- `/opt/cursor/artifacts/chatty/wiki-bannerlord-towns.png` — local excerpt; Fandom was Cloudflare-blocked

---

## 10. Handoff

Manager Matty should build the slice in section 5, keep the must-nots, and treat Boss Matty's hard caps as ship gates: buy and sell, real rarity, readable phone UI, intact succession, save compatibility, Signature FAB, combat that feels the new gear, and presentation that looks distinct on a phone.
