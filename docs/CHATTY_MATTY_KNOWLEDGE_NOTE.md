# Knowledge note for Chatty Matty

**Handoff title:** Chatty Matty — Game systems research for Generations  
**Audience:** Chatty Matty (researcher / communicator)  
**Game:** Generations, a 2.5D family-line RPG in this repository  
**Date:** 22 December 2026  
**Purpose:** Research dynasty, economy/shop, and rarity-equipment systems; rank them against this player's taste; recommend a build that fits Generations.

This note is the starting packet. Chatty Matty reviews it, checks it against the live game and outside sources, and passes a refined brief to Manager Matty. Manager Matty builds. Boss Matty grades. Scores of 95 or below loop back through Chatty Matty.

---

## 1. What the player is asking for

The player wants Generations to grow along three pillars:

1. **Dynasty and family systems** like *Crusader Kings 3*: succession that matters, heirs with identities, a House that outlives any one life.
2. **Economy and shop systems** like *Mount & Blade II: Bannerlord* and the *Baldur's Gate* series: towns that feel like markets, buy and sell, prices that react to the world, stock that is worth checking.
3. **Equippable items with rarities**: gear you can wear, compare, and chase, with readable rarity tiers rather than a silent next-tier upgrade.

The player also named the taste those pillars have to serve:

4. **Fun and visual appeal.** A system that is only correct is not enough. Markets, gear, and succession have to look good and feel good on a phone.
5. **A strong, fun turn-based combat system.** Gear and shops exist so fights stay interesting. Rarity and affixes should change a battle, not only a character sheet.
6. **UI built around the FAB / Signature tray system.** Market, inventory, House, heir, and combat already live in that dock. New screens join it. They do not invent a second navigation language.

Generations is already a family-line game. The player is asking for those pillars to become *play*, not a wiki clone of CK3, Bannerlord, or Diablo.

### Taste inferred from this request and the live game

The player likes:

- A House that continues after death. Succession, heirs, and family trees are the fantasy.
- Time as a cost. Aging, eras, and the next generation matter more than a single hero power fantasy.
- Towns as places: markets, taverns, churches, notice boards, first-person streets.
- Gear that changes how a character looks and fights. Class kits already exist.
- Fun, readable, visually distinct screens. Rarity colors, try-on portraits, town streets, and the gothic FAB dock are part of the fantasy.
- A strong turn-based combat loop: focus, class skills, targeting, retinue, and a battle tray that overlays the arena.
- UI built around the Signature FAB: left/right wings, central seal, trays that rise in place.
- Systems that carry across generations: estate, prestige, heirlooms, stash, culture.

The player is less likely to want:

- A full grand-strategy map of dozens of rival courts.
- A Bannerlord-scale simulated goods economy with workshops and caravan arbitrage as the main game.
- Diablo loot explosions that drown the family story in inventory sorting.
- CK3 partition that splits the estate and ends the playable House.
- Spreadsheet shops, grey rarity text, or combat that ignores the new gear.
- A new menu stack that bypasses the FAB and Signature trays.

Design rule for this update: **borrow the feeling of those games, keep the loop of Generations, and make the result fun to look at and fun to fight with.**

---

## 2. What Generations already has

Read against the live code, not the wish list.

### Dynasty

- Founding a House, choosing a partner, raising heirs, timeskip on death.
- Birth status, genetics, kinship, culture, arranged matches, remarriage, adoption.
- Heir pick: children, grandchildren, blood, then spouse/adopted companion.
- Estate tiers, upgrades, prestige, heirlooms that gain power each generation.
- Yearly simulation of births, marriages, deaths, corruption, rivals.
- Family tree and House screens are already core UI.

Gap: succession is a picker, not a family drama. Gear and stash do not clearly pass as named inheritances. Cadet feeling, designated heir, and "what the last head left you" are thin.

### Economy and shops

- Gold, yearly estate income, livestock income, deeds that cost gold, inn, potions at a flat 25g.
- Town Market: potions plus the next class-kit piece per slot, priced from `GD.GEAR` costs.
- Max shop tier is gated by armory level and estate tier.
- Buying a piece auto-equips it and dumps the old piece in the House stash.
- Road traders sell cheap potions, gear, tonics, maps.
- Caravans can be traded with or robbed.
- There is no sell-back of stash gear. Towns do not keep their own stock. Prices do not move with era, prosperity, or House reputation.

Gap: the Market is a vending machine for the next tier. Bannerlord's living prices and Baldur's Gate's merchant relationship are absent.

### Equippable items

- Seven slots: head, neck, body, hand, offhand, feet, ring.
- Class kits decide what a character can wear.
- Items have `kind`, `tier` 1–5, `atk`/`def`/`mag`, a generated name like "Steel Helm".
- House stash, try-on, party switcher, combat bonuses from worn pieces.
- Item descriptions say `tier N`. There is no rarity field, no color language, no affixes.

Gap: power is a ladder. The player asked for *rarity*, which is a different axis from tier. A Fine Blade of a high tier should not automatically feel rarer than a named heirloom sword.

---

## 3. The three pillars

### Pillar A — Crusader Kings 3 (dynasty and family)

**Taste rank: 1 / 15. Match score: 96.**

CK3 treats the dynasty as the player. Houses and cadet branches sit under one dynasty. A House Head legitimizes bastards and pulls members together. The Dynast spends Renown on dynasty-wide acts. Succession laws decide who inherits, and partition can split a realm among children. Claims, hooks, marriages, and bastards are political tools. Death is a transfer of play, not a reload.

**What fits Generations**

- Designate an heir while the current head still lives, with a cost if you change your mind.
- Show the succession line on the House screen: who inherits today, and why.
- Pass the previous head's worn gear into the stash as inheritances, with chronicle lines.
- Let a named heirloom or legendary piece stay with the House even if a companion dies.
- Use prestige / culture / birth status the way CK3 uses legitimacy: the realm reacts to the House.

**What to leave behind**

- Title partition that breaks the estate into rival playable Houses.
- Cadet-branch map painting.
- Full court intrigue with dozens of AI houses. The design doc lists rival houses as future work; this update should not pretend to ship CK3 politics.

**Suggestion:** Add a living succession panel, designated heir, and inheritance of worn gear and named pieces. Keep one playable House. Make the family tree answer "who wears Father's blade now?"

**Analysis:** This is the closest match because Generations already sells the CK3 fantasy in miniature. The missing piece is *consequence at the handover*, not more family flavor text.

---

### Pillar B — Mount & Blade II: Bannerlord (economy)

**Taste rank: 3 / 15. Match score: 90.**

Bannerlord towns sit on a production web. Villages make raw goods. Workshops turn them into finished goods. Town prosperity sets budgets. Prices move with supply, demand, war, raids, and caravans. Workshops owned by the player or lords compete. Trade skill and town relation change the cut. Gear is bought from town markets whose stock and quality follow the settlement.

**What fits Generations**

- Each town should have its own market stock, refreshed on a yearly or seasonal tick.
- Era and town size should move prices: famine raises food and potion costs; war raises arms; a Golden Age makes luxury gear appear.
- Prosperity already exists as a world stat. Town markets should feel it.
- Selling loot from the stash should be a real choice, not a dead inventory.
- Armory and estate tier can keep gating the *best* smiths, while ordinary stock varies by town.

**What to leave behind**

- A full goods simulation (grain, hides, flax, workshops) as a second game.
- Player-owned workshops in every town.
- Trade-route min-maxing as the main source of gold. Deeds, battles, and the estate should stay primary.

**Suggestion:** Give each town a compact market: potions, a handful of class-appropriate pieces, one rotating "odd piece," buy and sell prices, and a line that explains why prices are high or low this year.

**Analysis:** Bannerlord is the right *feeling* for Generations towns, which already rise and fall. A full economy would bury the family loop. Local stock plus era prices is the honest steal.

---

### Pillar C — Baldur's Gate (shops, barter, named gear)

**Taste rank: 2 / 15. Match score: 93.**

Baldur's Gate shops are character moments. BG3 prices use the speaker's Persuasion, the merchant's Attitude, and difficulty. You can barter, gift gold to raise attitude, and browse a trade inventory that refreshes on rest or level-up. Unique items sit beside rolled stock. BG1/BG2 taught players to hunt named shops for specific weapons and to sell junk to fund the next upgrade. Identification, party inventory, and "this merchant likes us" are the texture.

**What fits Generations**

- House reputation and culture already change how people treat the House. Markets should notice.
- A highborn or bard speaker could get a modest price break.
- Merchants should buy stash items, with a spread between buy and sell so gold still matters.
- Unique or heirloom pieces should appear as *named stock* or quest rewards, not only as the next tier.
- Town identity: one town known for bows, another for robes, a city with a rare dealer.

**What to leave behind**

- Full barter grids and pickpocketing.
- Rest-based shop refresh. Generations refreshes on time and years, not long rests.
- Attitude grinding by dumping gold. A small reputation discount is enough.

**Suggestion:** Market UI with Buy / Sell / Stash, reputation-aware prices, and at least one unique or high-rarity offer in larger towns.

**Analysis:** Baldur's Gate matches Generations better than Bannerlord on the *shop visit*. The player already walks a town street and taps Market. That visit needs a merchant, a price reason, and gear worth comparing.

---

## 4. Twelve additional games, same vein

These branch from the three pillars. Rank is by fit to this player's taste, not by fame.

### 4. Fire Emblem: Genealogy of the Holy War — rank 4, match 91

Children inherit stats, skills, holy blood, and the usable gear of a parent. Substitutes appear if a parent did not marry or survive, and those children inherit nothing. Holy weapons pass by blood.

**Suggestion:** On succession, the heir should be offered the previous head's wearable pieces, with leftovers going to the House stash. Class mismatch should send a piece to storage, not delete it.  
**Analysis:** This is the cleanest "family + equipment" reference in the list. Generations already has class kits; inheritance should respect them.

### 5. Rogue Legacy 2 — rank 5, match 88

Each death offers a new heir with class and traits. Gold upgrades a family castle. Heirlooms are permanent family unlocks. Negative traits buy more gold. The castle is the House.

**Suggestion:** Keep estate upgrades as the Rogue Legacy castle. Let one inherited trait or formative memory color the new head. Do not copy the platformer run structure.  
**Analysis:** Strong generational fantasy, weaker town and shop fantasy. Use it for the handover, not the market.

### 6. Old World — rank 6, match 86

A 4X about a mortal dynasty. Rulers marry, produce heirs, and die. Legitimacy raises Orders. Noble families hold cities and grow restless if ignored. Succession laws are a setup choice.

**Suggestion:** A short "legitimacy" reading on the House screen, drawn from prestige, designated heir, and culture reputation, could tint marriage offers and market welcome.  
**Analysis:** Excellent dynasty cousin. Too strategic to copy wholesale. Steal legitimacy and family standing, not Orders or city grants.

### 7. Norland — rank 7, match 84

A medieval colony led by a capped noble family. You designate an heir, educate children, arrange marriages, and pass the crown. Lords have skills such as Trade. Loyalty collapse causes rebellion. Knowledge dies with the last lord who knows a book.

**Suggestion:** Mentors and the library already exist. A dying head could leave a "teaching" bonus to a child they trained. Market prices could notice a party member with high INT or a Noble class.  
**Analysis:** Family-plus-settlement is close. Generations is a travelling House, not a colony sim. Borrow heir designation and skills that change trade.

### 8. Diablo II — rank 8, match 83

The rarity language players already know: normal (white), magic (blue, 1–2 affixes), rare (yellow, more affixes), set (green, set bonuses), unique (gold, fixed identity). Gambling, shops, and drops share that language. Higher difficulty and magic find raise the chance of better drops.

**Suggestion:** Five rarities with color on name and slot: Common, Uncommon, Rare, Epic, Legendary/Heirloom. Common and Uncommon stay close to current tier stats. Rare and above add one or two affixes. Legendary pieces are named, few, and often inherited or found, not sold every visit.  
**Analysis:** Best rarity teacher. Dangerous if Generations becomes a loot treadmill. Cap affixes. Keep class kits. Make Legendary feel like House history.

### 9. The Banner Saga — rank 9, match 81

A travelling people. Supplies feed the caravan. Renown buys supplies, items, and promotions. Markets change exchange rates. Family events on the road change morale. Death is permanent. The next chapter can change who leads.

**Suggestion:** Potion and provision prices can move with era the way Banner Saga supply rates move. Road events already exist; a market rumor about a town's thin stock would connect them.  
**Analysis:** Strong travelling-House mood. Weaker on dynasty depth and rarity. Use for scarcity and morale, not as the shop model.

### 10. Battle Brothers — rank 10, match 80

A company, not a bloodline. Gold, renown, and relations drive the economy. Settlements have marketplaces and specialist smiths. Stock refreshes every few days. Relations change buy and sell prices. Named "famed" items are the chase loot. Wages punish a bloated roster.

**Suggestion:** Separate a town marketplace (common stock, buys junk) from a smith (better gear, repairs or upgrades). Famed items map cleanly onto Legendary. Selling damaged or low-rarity stash gear funds the next smith visit.  
**Analysis:** Best *shop operations* reference after Bannerlord and Baldur's Gate. The company fantasy is adjacent, not core. Steal market structure and famed items.

### 11. Pathfinder: Kingmaker — rank 11, match 78

A CRPG that becomes a barony. Advisors run Community, Economy, Military, and more. Economy rank caps how much other stats can earn. Buildings and regions feed Build Points. Companions can be equipped to improve advisor rolls. Shops and loot sit beside kingdom turns.

**Suggestion:** Estate upgrades already play the "build the seat" role. A treasurer-like household member is optional flavor, not required. Do not add a second BP economy.  
**Analysis:** Good "House as a realm" mood. Kingdom management screens would fight the phone UI. Keep the estate screen; do not add Kingmaker's advisor layer in this pass.

### 12. Kingdom Come: Deliverance — rank 12, match 76

Merchants have personal reputation. Prices, haggling, and even willingness to trade follow that reputation. Specialist shops sell and repair weapons or armor. Merchant wealth caps how much you can sell. Clothes and gear change how people read you.

**Suggestion:** A House that is Scorned should pay more and sell for less. A Revered House gets a small welcome discount. Cap the effect so shopping never becomes free.  
**Analysis:** Excellent price-and-reputation texture. Haggling sliders are extra UI on a phone. Use reputation, skip the haggle minigame unless it stays one button.

### 13. Darkest Dungeon — rank 13, match 74

The Hamlet is the meta-base. Heirlooms upgrade buildings. The Blacksmith improves weapons and armor. The Nomad Wagon sells rotating trinkets. Provisions are bought before a delve and refunded poorly after. Stress and roster management sit beside loot.

**Suggestion:** Trinkets map to neck and ring slots. A rotating jeweler offer in larger towns would make those slots matter. Heirloom upgrades already exist on the estate; do not add a second heirloom currency.  
**Analysis:** Strong base-and-shop cousin. Weak dynasty. Use the rotating trinket seller and the "prepare before you leave town" beat.

### 14. Wildermyth — rank 14, match 72

Heroes age, retire, and enter a Legacy. Later campaigns can recruit younger tellings of those heroes. Equipment scales down on return but can keep an elemental identity. Relationships and family events write the story. Retirement can pass experience to a younger hero.

**Suggestion:** The chronicle already records lives. A retired or dead head could leave one "story" that the heir can read on the family tree. Do not reset ages; Generations wants true aging.  
**Analysis:** Beautiful legacy storytelling, weaker shops and rarities. Borrow memory and inheritance of identity, not the age reset.

### 15. Wartales — rank 15, match 70

A travelling company with professions, camp jobs, and regional trade. Towns buy and sell. Gear and food are constant pressure. Companions have jobs at camp. The party is a crew more than a dynasty.

**Suggestion:** Camp already exists. A camp action to mend or identify a found piece would give loot a beat between fights. Keep professions light.  
**Analysis:** Good road-and-camp cousin. Lowest dynasty match in this set. Use only if camp needs a gear beat; otherwise leave it.

---

## 5. Full ranking

| Rank | Game | Pillar | Match | Why it ranks here |
|---|---|---|---|---|
| 1 | Crusader Kings 3 | Dynasty | 96 | The House *is* the player. Generations already lives here. |
| 2 | Baldur's Gate (esp. BG3 shops) | Economy / shops | 93 | Town visits, named gear, merchant relationship. |
| 3 | Mount & Blade II: Bannerlord | Economy | 90 | Towns, eras, and prices that belong to a living map. |
| 4 | Fire Emblem: Genealogy | Dynasty + gear | 91 | Parent gear and blood passing to children. Slightly below BG because shops are thinner. |
| 5 | Rogue Legacy 2 | Dynasty | 88 | Heirs and a family castle. Little town life. |
| 6 | Old World | Dynasty | 86 | Mortal rulers and family standing. Too 4X. |
| 7 | Norland | Dynasty + trade | 84 | Heir, family skills, local market. Colony sim first. |
| 8 | Diablo II | Rarity gear | 83 | The rarity language. Risk of loot-first play. |
| 9 | The Banner Saga | Travel economy | 81 | Scarcity, renown, family on the road. |
| 10 | Battle Brothers | Shops + famed gear | 80 | Market vs smith, relations, named items. Company, not House. |
| 11 | Pathfinder: Kingmaker | Realm + CRPG loot | 78 | Estate-as-realm. Heavy management UI. |
| 12 | Kingdom Come: Deliverance | Shops + reputation | 76 | Reputation prices. Haggling is extra. |
| 13 | Darkest Dungeon | Base shops | 74 | Rotating trinkets and smith upgrades. Weak family. |
| 14 | Wildermyth | Legacy story | 72 | Aging heroes and memory. Age reset fights Generations. |
| 15 | Wartales | Camp and trade | 70 | Travelling company. Least dynasty fit. |

Genealogy's match number is 91, one point under Baldur's Gate, but it sits at rank 4 because the player's named pillars put CK3, Baldur's Gate, and Bannerlord first. After those three, Genealogy is the strongest extra reference.

---

## 6. Combined design thoughts

### Rarity should not replace tier

Generations already uses tier 1–5 for power and shop gating. Keep tier as *craft quality* (Iron → Mythril). Add rarity as *how special the piece is*.

Suggested rarities:

| Rarity | Color | Role |
|---|---|---|
| Common | bone / grey | Plain kit. Shop filler. No affix. |
| Uncommon | green | One small bonus or a slightly better roll. |
| Rare | blue | One clear affix. Worth comparing. |
| Epic | purple | Two affixes, or one strong House-flavored bonus. |
| Legendary | gold | Named, unique or nearly unique, often inherited or found. |

Affix budget: Uncommon 0–1, Rare 1, Epic 1–2, Legendary fixed identity plus maybe one House bonus. Affixes should stay readable on a phone: `+1 STR`, `+8% vs undead`, `Heirloom: +prestige on deeds`.

### Shops should sell a decision

A market visit should offer:

- Buy: current stock, prices, rarity colors, who can wear it.
- Sell: stash pieces the merchant will take, at a lower price than buy.
- Compare: try-on already exists; keep it one tap away.
- Reason: "Famine prices", "Revered House discount", "City smith".

Stock rules that fit the existing game:

- Town size and estate/armory still cap max tier.
- Era changes weights: war stocks weapons, famine stocks less luxury, Golden Age stocks more Rare+.
- Prosperity and reputation nudge prices by a small, capped percent.
- Legendary stock is rare, saved on the town, and does not refresh every visit.

### Dynasty should touch the inventory

The family loop and the gear loop should meet at death and birth:

- Designated heir, changeable, shown on the House screen.
- On succession, the old head's worn gear moves to stash with an inheritance note.
- The heir can wear what their class allows.
- A Legendary House piece can be bound as the heirloom, or the existing heirloom can gain a rarity and a name that grows with generations.
- Chronicle lines: "Mara inherited her father's Rare ash bow."

### Scope Manager Matty should actually build

Ship a playable slice, not a second game:

1. Rarity on items, colors in market, stash, and worn slots.
2. Affixes on Rare+ with combat or House effects that already have hooks.
3. Town markets with persistent stock, buy and sell, era/reputation price modifiers.
4. Succession: designated heir plus inheritance of worn gear.
5. Tests for rarity generation, pricing, selling, succession transfer, and save/load.
6. Phone and desktop market/inventory UI that stays readable and stays inside the Signature FAB trays.
7. Combat still feels strong and fun: worn rarity and affixes change battle numbers or targeting, and the battle tray still overlays the arena.
8. Visual appeal: rarity colors, named pieces, and try-on portraits make a find feel like a find.

Leave for later: cadet houses, workshop simulation, haggling sliders, set bonuses of six pieces, rival-house politics.

---

## 7. Pipeline and live reporting

**Chatty Matty** reviews this note, checks the live game, gathers any missing examples, and sends screenshot updates whenever a new idea or finding appears. Those screenshots and notes go to the player in chat as they happen.

**Manager Matty** reviews the refined brief, pushes back if it drifts from what the player wants, works with Chatty Matty, builds, and sends a progress update at each meaningful step.

**Boss Matty** tests and reviews the build, grades 1–100, and delivers a final report at the end of each grading cycle with the numeric score and reasoning. The bar is above 95. A lower score returns to Chatty Matty with what was disliked and what can improve.

The loop continues until Boss Matty grades above 95.

---

## 8. Sources Chatty Matty should re-check

- CK3 dynasties and houses; succession laws.
- Bannerlord economy blogs and town/workshop primers.
- BG3 trading, attitude, and merchant refresh.
- Diablo II item quality colors and affix counts.
- Genealogy inheritance of items.
- Battle Brothers markets, relations, and famed items.
- The live files: `js/equipment.js`, `js/screens.js`, `js/ui.js`, `js/ui-fab.js`, `js/combat.js`, `js/main.js`, `js/model.js`, `js/data.js`, `docs/DESIGN.md`, `docs/signature-trays.md`.
- Combat and FAB references already in the repo: battle tray overlay, Signature dock, class skills, focus.
