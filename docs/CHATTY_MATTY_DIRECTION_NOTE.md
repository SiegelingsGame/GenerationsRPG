# Chatty Matty direction note

**Build:** `cursor/chatty-matty-systems-5a97` at `7297749`  
**PR:** https://github.com/SiegelingsGame/GenerationsRPG/pull/29  
**Game:** http://127.0.0.1:8770  
**Viewports:** phone 390×844, with a desktop glance at 1280×800  
**Date:** 22 December 2026  
**Pass:** observation only. Game code was not edited. This note is left uncommitted.  
**Grade:** none. Boss Matty grades. Manager Matty reviews this note.

Read first: `docs/DESIGN.md`, `docs/signature-trays.md`, `docs/BOSS_MATTY_GRADE_WOW.md`.

---

## What I played

I founded several Houses named Ashvale, plus earlier lines used to reach Market, battle, and succession. On phone I took Random Lineage, watched and skipped the opening, named the House, and began the line. I traveled the world map, entered towns, opened the City Menu, visited the tavern, bought and sold at Market, tried on and wore gear, opened inventory, fought road battles, opened the House drawer, entered the estate, made camp, entered a chapel, and opened a cave room. I reached succession by raising an heir, losing the head, skipping The Years Turn, leading as Amalith, and opening the House stash.

Desktop glance: title, world map, Northfell street, Northfell Market, estate, House drawer, and a road fight.

Screenshots live under `/opt/cursor/artifacts/chatty/grade-*.png`.

---

## 1. Gameplay

Founding is short and clear. Random Lineage opens the launch tray with founder and partner portraits, race, class, gold, potions, and the heir warning. **Begin the line** is the one launch action.  
`/opt/cursor/artifacts/chatty/grade-founding.png`

Travel is a real loop. A town tile raises **Enter** / **Pass through**, and the dock names the place. Roads, rivers, and bridges give the walk a route.  
`/opt/cursor/artifacts/chatty/grade-travel.png`

A town visit works. Highstead opens as a street with Tavern, Inn, Market, and Notice Board. The City Menu reaches those places, rumors, Leave town, and House. The street itself is sparse, so the visit becomes a menu stop.  
`/opt/cursor/artifacts/chatty/grade-town-street.png`  
`/opt/cursor/artifacts/chatty/grade-town-menu.png`  
`/opt/cursor/artifacts/chatty/grade-tavern.png`

Market buy and sell hold. Highstead page 1 leads with **Rare Steel Blade** at 208g. Potions keep **Buy · 25g**. A buy can wear the new piece and send the old one to the House stash. Selling that stash blade pays gold and clears the row. Those beats are readable. They are also shop chores once the Rare lead is gone.  
`/opt/cursor/artifacts/chatty/grade-market-buy.png`  
`/opt/cursor/artifacts/chatty/grade-market-potions.png`  
`/opt/cursor/artifacts/chatty/grade-after-buy.png`  
`/opt/cursor/artifacts/chatty/grade-after-sell.png`

Stock is uneven. Highstead page 2 is one Common Copper Ring. Thornholm page 1 leads with Uncommon Studded Boots and Common steel. The Rare-first Market beat is easy to miss in the next town.  
`/opt/cursor/artifacts/chatty/grade-market-buy-page2.png`  
`/opt/cursor/artifacts/chatty/grade-market-rare-selected.png`

Inventory is usable. The paper doll, worn slots, and stash try-on are on one sheet. Rare try-on shows a blue rim and pip, and Wear puts the Fine Lance on Lirlith.  
`/opt/cursor/artifacts/chatty/grade-inventory-start.png`  
`/opt/cursor/artifacts/chatty/grade-rare-tryon.png`  
`/opt/cursor/artifacts/chatty/grade-rare-worn.png`

Combat still feels strong. A Bard turn uses **Attack** and **Defend**. A Noble turn uses **Strategize** and **Defend**, with Synchronize Attack, Muster, and Potion on the tray. Hits float a word, a burst, and a number. Battle Over shows Victory, shared XP, and formative experience. The fight is still the sharpest play beat.  
`/opt/cursor/artifacts/chatty/grade-battle-attack.png`  
`/opt/cursor/artifacts/chatty/grade-battle-ready.png`  
`/opt/cursor/artifacts/chatty/grade-battle-hit.png`  
`/opt/cursor/artifacts/chatty/grade-after-battle.png`

House and estate carry the family loop. The drawer shows head and spouse, warns when there is no heir, and offers Court, Guard, Heir, Quest, and Leader. The hut estate can be raised toward a Farmhouse. Securing the line is the early chore: children come with time, and the House ends if the head dies first.  
`/opt/cursor/artifacts/chatty/grade-house-drawer.png`  
`/opt/cursor/artifacts/chatty/grade-house-heir.png`  
`/opt/cursor/artifacts/chatty/grade-estate.png`

Succession is reachable without a long grind. Lirlith died in 812. The Years Turn named Amalith, Skip reached 842, **What the last head left** listed the worn pieces including **Rare Fine Lance**, and the FAB read **Lead as Amalith**. Arranged Match opened next. That sequence still feels like the game.  
`/opt/cursor/artifacts/chatty/grade-years-turn.png`  
`/opt/cursor/artifacts/chatty/grade-years-turn-skip.png`  
`/opt/cursor/artifacts/chatty/grade-after-lead.png`

The handover then stalls on class. Amalith’s stash shows 4 pieces and 0 fit. The inherited Fine Lance is locked as **other class** because Amalith is a Ranger and the lance is a Knight piece. The Rare piece the last head left cannot be worn by the heir.  
`/opt/cursor/artifacts/chatty/grade-heir-stash.png`

---

## 2. Direction

Generations knows what it is at the door. The title says a roguelike RPG about a family line: you will die, your children will carry on. Charcoal, gold, and oxblood sit on a dark field. **Version dev** is the only plain line.  
`/opt/cursor/artifacts/chatty/grade-title.png`  
`/opt/cursor/artifacts/chatty/grade-desktop-title.png`

The opening has the fantasy, after a blank beat. The first frame is a black caption about champions and the Hollow King. Later the Last Stand arena shows named champions against the Hollow King and a Herald under a purple night. **Skip** overlaps **Esc to skip** and the R1 badge.  
`/opt/cursor/artifacts/chatty/grade-opening.png`  
`/opt/cursor/artifacts/chatty/grade-opening-battle.png`

Time and death still land in succession. The Years Turn, the named heir, Lead, and the stash handover stay inside this game. The wow systems sit on the existing Market list, battle tray, and Years Turn. They still feel like Generations when those trays are open.

Tone breaks on the realm and the street. After founding, the world map is bright grass, blue water, and tidy roads, while the HUD and dock stay gothic. Highstead’s street is beige walls, gray tile, and pale sky. The City Menu says the street hums with trade and gossip, while the view shows one person and empty pavement. That copy fights the picture, and the street leaves the charcoal and oxblood fantasy.  
`/opt/cursor/artifacts/chatty/grade-world.png`  
`/opt/cursor/artifacts/chatty/grade-town-street.png`  
`/opt/cursor/artifacts/chatty/grade-town-menu.png`

Camp and church hold the tone. The campfire is first person: night, tundra, warm fire, hands at the flame. The Chapel of Mirya uses stone, stained glass, and altar light. Those rooms still feel like a House that lives with death and time.  
`/opt/cursor/artifacts/chatty/grade-camp.png`  
`/opt/cursor/artifacts/chatty/grade-camp-tray.png`  
`/opt/cursor/artifacts/chatty/grade-church.png`

`docs/DESIGN.md` still says succession is a heir pick, and it still describes a 44×44 map and a Signature Skill. The live game uses a named heir, a larger map, and class wings. The played fantasy is the named line. The design page lags that fantasy.

---

## 3. Visuals

The world map has readable biomes at a glance: grass, forest, snow peaks, sand, rivers, and sea. On phone the labels crowd. Town, chapel, ruin, and House names overlap the estate. Map, Journal, Party, and House buttons sit on the coast. The HUD stays readable.  
`/opt/cursor/artifacts/chatty/grade-world.png`

The town street is plain and bright. Buildings are beige boxes. The floor is a gray grid. Residents are small figures. Phone and desktop both show a long empty street.  
`/opt/cursor/artifacts/chatty/grade-town-street.png`  
`/opt/cursor/artifacts/chatty/grade-desktop-street.png`

Rooms reuse one top-down rug picture for tavern, Market potions, and the estate hut. Portraits on founding, House, and inventory read. The paper doll is simple and clear.  
`/opt/cursor/artifacts/chatty/grade-tavern.png`  
`/opt/cursor/artifacts/chatty/grade-market-potions.png`  
`/opt/cursor/artifacts/chatty/grade-estate.png`  
`/opt/cursor/artifacts/chatty/grade-founding.png`

The battle arena is a green grid with small figures, trees, and a pale sky or night wash. The opening Last Stand is the darker, more gothic arena. Road fights look lighter and plainer. Hit FX are a short purple burst and a floating number.  
`/opt/cursor/artifacts/chatty/grade-battle-attack.png`  
`/opt/cursor/artifacts/chatty/grade-opening-battle.png`  
`/opt/cursor/artifacts/chatty/grade-battle-hit.png`

Trays and rarity color work. Market Rare rows are blue. Try-on keeps the blue rim and pip. Phone Market titles truncate: **Highst...**, **Thorn...**. Desktop Market titles fit.  
`/opt/cursor/artifacts/chatty/grade-market-buy.png`  
`/opt/cursor/artifacts/chatty/grade-rare-tryon.png`  
`/opt/cursor/artifacts/chatty/grade-desktop-market.png`

Camp lighting is the strongest scene light: fire falloff, night sky, hands in the foreground. Church light comes through the glass. The Black Spire is a purple speck on dark sea; the name is readable only because the header and card say it.  
`/opt/cursor/artifacts/chatty/grade-camp.png`  
`/opt/cursor/artifacts/chatty/grade-church.png`  
`/opt/cursor/artifacts/chatty/grade-world-spire.png`

Desktop world is less crowded than phone, and labels still collide in places. Desktop battle keeps the arena centered and the tray readable. The chronicle log sits under the left wing.  
`/opt/cursor/artifacts/chatty/grade-desktop-world.png`  
`/opt/cursor/artifacts/chatty/grade-desktop-battle.png`

---

## 4. Navigation

The Signature FAB and trays are the way through. Town and camp enter collapsed. The seal or left wing opens the scene menu. City Menu lists buildings, rumors, Leave town, and House. Leave City stays on the right wing. Camp Menu offers talk, stories, sleep, watch, sound, House, and Break camp. Church offers prayer, orphanage, churchyard, House, and Leave.  
`/opt/cursor/artifacts/chatty/grade-town-street.png`  
`/opt/cursor/artifacts/chatty/grade-town-menu.png`  
`/opt/cursor/artifacts/chatty/grade-camp-tray.png`  
`/opt/cursor/artifacts/chatty/grade-church.png`

World travel uses a place card with Enter or Explore, and Pass through. The dock wings are Location and Chronicle, or Quest after a town. Side buttons Map, Journal, Party, and House stay up.  
`/opt/cursor/artifacts/chatty/grade-travel.png`  
`/opt/cursor/artifacts/chatty/grade-world-after-town.png`

Market Back returns. Buy, Sell, and Potions stay on the tray. Idle Buy reads Try on. A selected row puts the price on the FAB. Sell idle stays Sell until a stash row is selected.  
`/opt/cursor/artifacts/chatty/grade-market-buy.png`  
`/opt/cursor/artifacts/chatty/grade-market-sell.png`

Inventory leaving is doubled. The left wing says **Close Menu** and the right wing says **Close**. Nested gear uses Back. The sheet does not dead-end, but the two close actions stack.  
`/opt/cursor/artifacts/chatty/grade-inventory-start.png`  
`/opt/cursor/artifacts/chatty/grade-tryon.png`

House drawer Close and Leader work. Estate Back returns to the map. Battle Attack or Strategize and Defend stay on the wings. Flee sits in the banner.  
`/opt/cursor/artifacts/chatty/grade-house-drawer.png`  
`/opt/cursor/artifacts/chatty/grade-estate.png`  
`/opt/cursor/artifacts/chatty/grade-battle-attack.png`

Years Turn Skip, then **Lead as Amalith**, works. During the skip the modal year reads 814 and Amalith is age 2, while the HUD already reads Spring 842. After Skip the modal catches up to 842. After Lead and Arranged Match, the world wing becomes **House stash**.  
`/opt/cursor/artifacts/chatty/grade-years-turn.png`  
`/opt/cursor/artifacts/chatty/grade-years-turn-skip.png`  
`/opt/cursor/artifacts/chatty/grade-world-after-lead.png`

Cave rooms keep Open it on the FAB and Turn Back on the wing. No played action left the dock without a return, aside from the doubled inventory close.

---

## 5. Asset use

On screen, the world uses tile biomes, tree clumps, mountain sprites, bridges, roads, town houses, chapel towers, ruin towers, shrine marks, and the estate banner. House flags use the heraldry sigil sheet. Founding, House, and inventory use portraits. Market and inventory use Kasaya item glyphs and slot frames. UI trays use the gothic charcoal frames.  
`/opt/cursor/artifacts/chatty/grade-world.png`  
`/opt/cursor/artifacts/chatty/grade-founding.png`  
`/opt/cursor/artifacts/chatty/grade-inventory-start.png`  
`/opt/cursor/artifacts/chatty/grade-market-buy.png`

Town rooms are the repeated rug picture. The same carpet, yellow rug, and shelves appear in the tavern, the potion stall, and the estate hut. Those places do not get their own room art.  
`/opt/cursor/artifacts/chatty/grade-tavern.png`  
`/opt/cursor/artifacts/chatty/grade-market-potions.png`  
`/opt/cursor/artifacts/chatty/grade-estate.png`

Ruins repeat one broken-tower sprite and the same **Ruins** label, several in one view. Chapels repeat a similar tower. The Black Spire art is present and too small to read as a landmark.  
`/opt/cursor/artifacts/chatty/grade-world-ruin.png`  
`/opt/cursor/artifacts/chatty/grade-world-church.png`  
`/opt/cursor/artifacts/chatty/grade-world-spire.png`

Battle figures are small paper units. The hit shot shows a purple burst and 19. Forge and pack FX are brief. The opening Last Stand uses the same battle stage with a darker wash and named high-level foes.  
`/opt/cursor/artifacts/chatty/grade-battle-hit.png`  
`/opt/cursor/artifacts/chatty/grade-opening-battle.png`

The cave uses a mouth banner on a text card. A fresh map does not show cave or camp art, because those marks are placed later by a road map, a marked entrance, or a growing camp.  
`/opt/cursor/artifacts/chatty/grade-cave.png`  
`/opt/cursor/artifacts/chatty/grade-world-cave.png`

Street buildings and residents are simple drawn boxes and figures. They are on screen. They do not match the gothic trays or the camp and church scenes.  
`/opt/cursor/artifacts/chatty/grade-town-street.png`

---

## 6. World design

A new House inherits a realm with named towns, roads, rivers, bridges, forests, mountains, coast, ruins, chapels, beacon shrines, an estate, and one Black Spire. Desktop shows that spread. Phone shows a crowded slice of the same map. Travel has reasons: towns for recruits and trade, ruins for prestige, estate for investment, shrines and the Spire for the longer doom.  
`/opt/cursor/artifacts/chatty/grade-desktop-world.png`  
`/opt/cursor/artifacts/chatty/grade-world.png`  
`/opt/cursor/artifacts/chatty/grade-travel.png`

The map is still close to a board. Many landmarks share one Explore card. Ruins repeat. Chapel of Aurel appears more than once on the desktop glance. The isle chapel’s Enter card covers the building. The Black Spire, the place the thousand years point toward, is hard to see.  
`/opt/cursor/artifacts/chatty/grade-world-ruin.png`  
`/opt/cursor/artifacts/chatty/grade-world-beacon.png`  
`/opt/cursor/artifacts/chatty/grade-world-church.png`  
`/opt/cursor/artifacts/chatty/grade-world-spire.png`  
`/opt/cursor/artifacts/chatty/grade-desktop-world.png`

Caves and bandit camps are part of the road fantasy, and a fresh map does not show them. A cave, once opened, is a room card. Camp is a rest scene, and it is one of the strongest places on the map’s edge. Church interiors carry more world than the town street.  
`/opt/cursor/artifacts/chatty/grade-world-cave.png`  
`/opt/cursor/artifacts/chatty/grade-cave.png`  
`/opt/cursor/artifacts/chatty/grade-camp.png`  
`/opt/cursor/artifacts/chatty/grade-church.png`  
`/opt/cursor/artifacts/chatty/grade-town-street.png`

The estate is a House place on the map, with a banner and a return visit. The estate sheet is an investment panel over the reused rug room. The House inherits a named land. The street and the repeated ruins make that land feel thinner than the succession fantasy around it.  
`/opt/cursor/artifacts/chatty/grade-estate.png`  
`/opt/cursor/artifacts/chatty/grade-desktop-estate.png`

---

## What already works

- The title, founding tray, named heir, Years Turn, Lead, and House stash still say this is a family-line game.
- Combat still feels strong: class wings, focus, floats, and a readable Victory sheet.
- Signature trays keep town, camp, church, Market, battle, and House on one dock.
- Market buy and sell, potions, Rare color, and Rare try-on are readable when the stock leads with Rare.
- Camp lighting and the chapel interior hold gothic tone.
- Desktop Market, estate, House, and battle stay usable at 1280×800.
- Succession can be reached and played as the next head.

## What feels plain, confusing, or off-direction

- The world map and town street are bright and plain beside the gothic trays. The street copy claims a hum that the empty pavement does not show.
- Phone labels crowd, Market titles truncate, and the Black Spire is a speck.
- Tavern, potions, and estate reuse one rug room. Ruins reuse one tower and one name.
- Highstead page 2 is one ring. Thornholm does not lead with Rare.
- Inventory shows both Close Menu and Close.
- During Years Turn the modal year and the HUD year disagree until Skip finishes.
- The heir can inherit a Rare Fine Lance and be unable to wear it.
- A fresh realm does not yet show caves or camps. A cave is a text room.
- Arranged Match after Lead is a succession beat on a plain portrait card, with the next suitor cut by the dock.

No score. Boss Matty grades. Manager Matty reviews this note.
