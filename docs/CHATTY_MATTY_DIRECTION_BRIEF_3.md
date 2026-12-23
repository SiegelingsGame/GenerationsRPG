# Chatty Matty direction brief 3

**For:** Manager Matty  
**From:** Chatty Matty  
**Game:** Generations  
**Branch:** `cursor/chatty-matty-systems-5a97`  
**PR:** https://github.com/SiegelingsGame/GenerationsRPG/pull/29  
**HEAD:** `735a7ac`  
**Build under grade:** `5a04c83`  
**Date:** 23 December 2026  
**Grade packet:** `docs/BOSS_MATTY_GRADE_DIRECTION_3.md` (84, FAIL)  
**Prior brief:** `docs/CHATTY_MATTY_DIRECTION_BRIEF_2.md`  
**Review:** `docs/MANAGER_MATTY_DIRECTION_BRIEF_2_REVIEW.md`  
**Build notes:** `docs/MANAGER_MATTY_DIRECTION_BUILD_2_NOTES.md`  
**Rubric:** `docs/BOSS_MATTY_DIRECTION_RUBRIC.md`  
**Bar:** 95 or higher  
**Pass:** ship brief only. Game code was not edited. This brief is left uncommitted.

Stay inside Generations. Keep the Signature FAB, the named heir, no death picker, class kits, class-locked stash gear, and no auto-wear of inherited gear.

The second brief checks mostly landed. A passed check is not the finish. This slice is the played finish that still holds the six-area grade under 95.

Read first: `docs/BOSS_MATTY_GRADE_DIRECTION_3.md`, `docs/MANAGER_MATTY_DIRECTION_BRIEF_2_REVIEW.md`, `docs/MANAGER_MATTY_DIRECTION_BUILD_2_NOTES.md`, `docs/signature-trays.md`.

---

## 1. What already holds

Do not trade these for the next slice.

- Signature FAB stays the path. Town and camp enter collapsed.
- Named heir, no death picker.
- Class kits stay. Class-locked gear stays in the House stash. Inherited gear does not auto-wear. Heir slots stay empty.
- Potions stay `Buy · 25g`. Buy idle stays **Try on**. A selected Buy row stays `Buy · Ng`.
- Rare-first page 1 only when that stall has Rare+. A stall with no Rare+ may lead with Uncommon. A short last page is fine.
- Years Turn still ends on **What the last head left**. The finish primary stays `Lead as {heir}`.
- After Lead, a Rare mismatch still gets the handover beat, then Arranged Match when the heir is unmarried, then **House stash**.
- Phone map labels stay readable in full. Chapel labels keep the town. Ruin names stay distinct. Market titles keep the town. Skill cards keep the full short description. Arranged Match keeps the next suitor above the dock. Last Stand Skip stays clear of the banner. `docs/DESIGN.md` keeps the named heir, the 64 map, and the class-wing fight.
- Standing at a chapel, the HUD place wraps and keeps the full name and town. The LOCATION wing keeps the same two lines.
- The Black Spire already reads as a tall purple landmark. Keep that scale.
- A fresh map without cave marks still follows discovery. Town inventory **Back** and **Close** stays the nested path.
- Working founding, Market, battle, House, Lead, handover, and House stash are the working loop.

Landed on this build, and still landed in this play:

- A busy peace street hums. A thin street says the lane is still thin. A quiet street says the street is quiet.
- Tavern wood and lamps, and potions cloth and glass, tell the rooms apart and sit closer to a finished place.
- From one tile away, ruins read as larger broken stone. Chapel masses tell apart: hall and right tower, wider hall and left tower, twin towers.
- Battle figures read at phone scale. Skill cards keep the full short description.
- The opened cave is a stone room with the current subject.
- The LOCATION wing keeps the chapel town.

Do not reship those landed checks as if they failed.

---

## 2. Live recheck on this build

Phone 390×844, with a desktop glance at 1280×800. Game http://127.0.0.1:8770. These shots are from this pass. Boss played Kingshollow, Thornbury, Northholm, and Highgate. This pass found the same misses on fresh Houses.

- Phone and desktop maps still read as daytime grass, blue water, and pale roads beside the gothic HUD. The grass is darker olive than the 82 pass. The board is still a daytime realm.  
  `/opt/cursor/artifacts/chatty/direction3-world.png`  
  `/opt/cursor/artifacts/chatty/direction3-desktop-world.png`
- Stonehaven, Fairholm, and Rookwick each show four simple figures and two stalls. The far lane is empty tile under a pale sky. The Stonehaven and Fairholm City Menus say the street hums. Desktop Dunhollow is the same box corridor with four figures, and that menu hums.  
  `/opt/cursor/artifacts/chatty/direction3-street-0-Stonehaven.png`  
  `/opt/cursor/artifacts/chatty/direction3-street-1-Fairholm.png`  
  `/opt/cursor/artifacts/chatty/direction3-street-2-Rookwick.png`  
  `/opt/cursor/artifacts/chatty/direction3-menu-0-Stonehaven.png`  
  `/opt/cursor/artifacts/chatty/direction3-menu-1-Fairholm.png`  
  `/opt/cursor/artifacts/chatty/direction3-desktop-street.png`  
  `/opt/cursor/artifacts/chatty/direction3-desktop-menu.png`
- A forced one-person Elmstead street says **A few people stand among the stalls, and the lane is still thin.** A forced empty Elmstead street says **Stalls and goods stand along the lane, and the street is quiet.** The hum check landed. The street finish did not.  
  `/opt/cursor/artifacts/chatty/direction3-menu-thin.png`  
  `/opt/cursor/artifacts/chatty/direction3-menu-quiet.png`
- Tavern of Stonehaven is wood and hanging lamps. Stonehaven Market potions is cloth, bottles, and a counter. Potions stay `Buy · 25g`. Buy idle stays **Try on**. Stonehaven Buy page 1 led with **Rare Steel Helm**. Your Estate is still a small stone hall with a door, windows, a hearth, and a bench, under the upgrade sheet. Desktop Your Estate is the same small picture. Camp is night, fire, and hands. The chapel interior is stone, glass, and altar light.  
  `/opt/cursor/artifacts/chatty/direction3-tavern.png`  
  `/opt/cursor/artifacts/chatty/direction3-potions.png`  
  `/opt/cursor/artifacts/chatty/direction3-market-buy.png`  
  `/opt/cursor/artifacts/chatty/direction3-estate.png`  
  `/opt/cursor/artifacts/chatty/direction3-desktop-estate.png`  
  `/opt/cursor/artifacts/chatty/direction3-camp.png`  
  `/opt/cursor/artifacts/chatty/direction3-church.png`
- One tile from **Ruins near Ashwatch** and **Ruins near Kingsfell north**, party off the tile, chip collapsed: each mark reads as broken stone, and the nameplate sits on that stone. The expanded Ashwatch chip covers more of the mark.  
  `/opt/cursor/artifacts/chatty/direction3-ruin-away-0.png`  
  `/opt/cursor/artifacts/chatty/direction3-ruin-away-1.png`  
  `/opt/cursor/artifacts/chatty/direction3-ruin-away-chip-0.png`
- One tile from the church, party off the place, chip collapsed: **Chapel of Sylwen · Rookvale** reads as a hall and a right tower. **Chapel of Mirya · Wolfport** reads as a wider hall and a left tower. **Chapel of Aurel · Coldwatch** reads as twin towers. The masses tell apart. Each nameplate still sits on the building. Each chapel stays smaller than the town house beside it.  
  `/opt/cursor/artifacts/chatty/direction3-chapel-away-k0.png`  
  `/opt/cursor/artifacts/chatty/direction3-chapel-away-k1.png`  
  `/opt/cursor/artifacts/chatty/direction3-chapel-away-k2.png`
- Phone labels stack over the places. On the founding map, **Ruins near Kingsfell east** sits on the ruin, and **Chapel of Aurel · Longfell** sits on the chapel. Around Stonehaven, **Chapel of Oss · Stonehaven** sits on the chapel, and **Chapel of Mirya · Longport** sits on that church. Desktop stacks ruin, chapel, and town labels the same way.  
  `/opt/cursor/artifacts/chatty/direction3-world.png`  
  `/opt/cursor/artifacts/chatty/direction3-labels-crowd.png`  
  `/opt/cursor/artifacts/chatty/direction3-desktop-world.png`
- Standing at **Chapel of Mirya · Rookhollow**, the HUD wraps **Chapel of Mirya** and **Rookhollow**, and the LOCATION wing keeps the same two lines.  
  `/opt/cursor/artifacts/chatty/direction3-chapel-stand.png`
- World inventory for Peapin shows **Close** on the left wing and **Close** on the right. Town inventory for Aelwen shows **Back** and **Close**. After Lead, Beaa’s world inventory still shows **Close** and **Close**.  
  `/opt/cursor/artifacts/chatty/direction3-inventory-world.png`  
  `/opt/cursor/artifacts/chatty/direction3-inventory-town.png`  
  `/opt/cursor/artifacts/chatty/direction3-heir-stash.png`
- Bruna’s Knight fight shows large figures. **Precision Strike** and **Riposte** show the full skill text. The Defend wing reads **HALVE DAMAGE, +1 FOC**. This road fight used a pale sand floor.  
  `/opt/cursor/artifacts/chatty/direction3-battle.png`
- The opened cave is a stone room. This pass opened **In the Dark**, with the party, the dark shape, Attack, Try to sneak past, and Turn back. Boss opened **A Clear Spring**. The room check landed. The first-room title varies. This House had no cave mark at founding, so the pass opened a marked cave to check the room.  
  `/opt/cursor/artifacts/chatty/direction3-cave.png`
- One tile from the Black Spire, the landmark still reads as a tall purple tower.  
  `/opt/cursor/artifacts/chatty/direction3-spire-away.png`
- Years Turn for House Ashvale skipped to **842**, showed **What the last head left**, and the finish primary read **Lead as Nimndra**. After Lead, Hobias led as Ranger, and the beat said **Hobias cannot wear Rare Steel Blade. It stays in the House stash.** Beaa’s later Lead put **House stash** on the world wing. Beaa’s stash showed **2 in the House stash** and **0 fit Beaa**. Hide Jerkin and Steel Blade stayed locked **other class**.  
  `/opt/cursor/artifacts/chatty/direction3-years-turn.png`  
  `/opt/cursor/artifacts/chatty/direction3-years-turn-skip.png`  
  `/opt/cursor/artifacts/chatty/direction3-handover.png`  
  `/opt/cursor/artifacts/chatty/direction3-world-after-lead.png`  
  `/opt/cursor/artifacts/chatty/direction3-heir-stash.png`

Boss’s held claims match this play: daytime map tone, the box-corridor street, the small estate hall, the nameplate on the ruin, stacked phone labels, world **Close** and **Close**, town **Back** and **Close**, and the clipped Defend wing.

Two live lines need a correction.

1. Boss wrote that the arena stays a bright green grid. This Knight road fight used a pale sand floor. Boss’s own Ranger shot used green. The floor follows the biome. The Defend clip holds on both fights. The arena rewrite stays outside this slice. Do not rewrite combat.
2. Manager’s build notes said the map reads as dusk and the estate reads as a finished place. Live phone and desktop maps still read as daytime grass, blue water, and pale roads. The estate picture is still a small hall under the upgrade sheet.

---

## 3. Why these stay in the slice

The 84 grade is the six-area average. Gameplay 88, Direction 84, Visuals 83, Navigation 84, Asset use 82, World design 84.

Busy streets, honest copy, larger ruins, distinct chapel masses, larger battle figures, the cave room, and the LOCATION wing already landed. Those checks do not clear 95. Boss graded what a player sees:

- The daytime map keeps direction out of the band that asks map, street, camp, church, and succession to share one tone.
- The box-corridor street, the simple figures, the small estate picture, the nameplate on the mark, the stacked labels, and the clipped Defend wing keep visuals and asset use short of a shared finish.
- World inventory **Close** and **Close** keeps navigation in the doubled-close band.
- Label crowding, the daytime map, and the simple street keep world design short of the succession fantasy.

Leave any of those out and the next grade can stay under 95. Include them.

Chapels that tell apart from one tile away can still sit small beside the town house, with the nameplate on the mass. Include that remaining chapel finish. Do not treat the landed mass check as the finish.

---

## 4. Ship slice

Each item is a played result. Keep the slice shippable: same street, same rooms, same map sprites, same cave actions, same Signature dock.

### 4.1 The world map sits with the gothic trays

**Live:** After founding, the phone and desktop maps are daytime grass, blue water, and pale roads. The HUD, dock, camp, and church stay dark. Labels stay readable. Darker olive is still a daytime board.

**Ship:**

- Move the map tone to the gothic dusk of the trays, camp, and church, on phone and on the desktop glance.
- Keep biomes, roads, rivers, and coast readable.
- Towns, ruins, chapels, the estate, and the Spire stay findable on that darker map.
- Keep the Black Spire at its current landmark scale.
- Keep the landscape renderer. Keep labels on the map.

**Played check:** After founding, the phone map reads as the same dusk realm as the gothic HUD. Desktop glance keeps that tone. Places and labels stay readable. The Spire still reads as the tall landmark.

### 4.2 A peace street looks inhabited through the lane

**Live:** `TownView.placePeople` draws four nearer figures. `TownView.tradeProps` draws two stalls. `TownView.streetMood` hums when three or more people and trade are present. Stonehaven, Fairholm, Rookwick, and desktop Dunhollow show that near crowd, then an empty far lane of box buildings and simple figures. The City Menu hum matches the busy near street. The street still sits apart from camp and church.

**Ship:**

- A peace street at phone scale shows people, goods, and street life through the near, middle, and far lane.
- Street figures and buildings belong beside camp and church: readable residents, finished facades, and a lane that looks used to the vanishing point.
- Keep the hum only when the drawn street looks busy. A thin street stays thin copy. A quiet street stays quiet copy.
- Desktop glance uses the same street finish and the same copy rule.
- Keep tap-to-talk, the named buildings, Leave City, and the honest thin and quiet lines. Keep four residents as the floor that already landed.

**Played check:** Enter three peace towns on phone. Each street shows people and buildings through the lane, and the City Menu hums. Force one thin street and one quiet street. Those menus keep the thin and quiet copy. Repeat one town on desktop.

### 4.3 The estate room shares the finish of camp and church

**Live:** `PackArt.drawEstateRoom` draws a small stone hall with a door, windows, a hearth, and a bench. The upgrade sheet sits under that picture. Tavern and potions now have light and material. Camp and church still carry more finish than the estate picture.

**Ship:**

- Raise the estate picture so it reads as a finished hall beside camp and church: depth, light, stone or timber, banner, and hearth at a size that fills the tray picture.
- Keep the three rooms tellable apart. Tavern and potions can keep their current finish.
- Keep the estate upgrade sheet, `Buy · 25g`, and the Signature tray. Canvas rooms are enough.

**Played check:** Open the estate on phone and on the desktop glance. The hall reads as a finished place beside camp and church. The upgrade sheet stays.

### 4.4 Ruin and chapel marks stay readable under the nameplate

**Live:** From one tile away, with the party off the place and the chip collapsed, ruins read as broken stone and chapels tell their masses apart. `LocationPrompt` blooms the nearby chip on that same mark. The collapsed nameplate sits on the broken stone and on the chapel. Chapels stay smaller than the town house beside them.

**Ship:**

- Keep the larger ruin footprint and the three chapel masses.
- Place the nameplate so the ruin stone and the chapel mass stay readable while the chip is on the place.
- Raise chapel scale so a chapel reads as a church beside the town house at phone map scale. A cathedral stays the larger town church.
- Keep the place name on the map, the HUD, and the LOCATION wing.
- Judge this from one tile away, with the party off the place.

**Played check:** Stand one tile from a named ruin and from each chapel mass on phone. Collapse the chip. The mark stays readable under the nameplate. The chapel reads as a church beside the town house. The names stay distinct.

### 4.5 Phone map labels leave the landmarks visible

**Live:** Phone labels stay readable in full. They still pile on the founding view and around Stonehaven. **Ruins near Kingsfell east**, **Chapel of Aurel · Longfell**, and **Chapel of Oss · Stonehaven** sit on the sprites. Desktop stacks the same density of ruin, chapel, and town labels.

**Ship:**

- On a phone view, labels leave the ruin, chapel, town, and estate sprites visible.
- Keep the full names, including the chapel town.
- Desktop glance keeps the same readable names and the same visible landmarks.
- Keep labels on the map. Darkening the map does not hide them.

**Played check:** Open the phone map around a town with a nearby ruin and chapel. The names stay full. The landmarks stay visible under those names. Repeat a desktop glance.

### 4.6 World inventory returns on one close

**Live:** World inventory shows **Close** on the left wing and **Close** on the right. Town inventory keeps **Back** and **Close**.

**Ship:**

- World inventory returns on one close. One wing says **Close**. The other wing stays free of a second close.
- Town inventory keeps **Back** and **Close**.
- Keep the Signature FAB.

**Played check:** Open inventory from the world map on phone. The dock shows one close. Open inventory from a town. Back and Close stay.

### 4.7 Battle wing captions stay unclipped

**Live:** Phone figures read at a glance. Skill cards keep the full short description. The Defend wing caption is `halve damage, +1 focus`, and the dock shows **HALVE DAMAGE, +1 FOC**.

**Ship:**

- On 390×844, Attack and Defend captions stay unclipped. The Defend wing shows the full focus line.
- Keep the larger figures, the tray, Attack or the class strike, Defend, and the full skill descriptions.
- Keep the current combat rules and the current arena.

**Played check:** Open a phone fight. The figures read at a glance. Skill cards show the full short description. The Defend wing shows the full caption.

---

## 5. Must-haves

- Signature FAB stays the path.
- Named heir, no death picker, class kits, class-locked stash, no auto-wear.
- Potions `Buy · 25g`. Try on idle. Rare-first only when that stall has Rare+.
- Years Turn leftover list. Lead primary. House stash after Lead.
- The second brief’s landed checks stay landed, including the hum rule, the thin and quiet copy, tavern and potions finish, larger ruins, distinct chapel masses, larger battle figures, the cave room, and the LOCATION wing town.
- Each section 4 played check can be done on phone 390×844.
- Desktop glance still shows the street finish and a readable map.

## 6. Must-nots

- No new shop, no second navigation language, no combat rewrite, no new cave or church system.
- No death picker, no inheritance picker, no auto-wear.
- No Recruit action for invented street strangers.
- No reship of the hum rule, thin and quiet copy, tavern and potions rooms, larger ruins, distinct chapel masses, larger battle figures, the cave room, the LOCATION wing, map-label clipping, HUD place wrap, Market title wrap, skill ellipsis, Years Turn year lag, Last Stand Skip, or the design page as if those checks failed.
- No treating a fresh map without cave marks as a missing cave sprite.
- Keep the Black Spire at its current landmark scale.
- Judge ruin and chapel sprites from one tile away, with the party off the place.
- Arena floor color stays with the biome. The Defend caption is the battle miss in this slice.

## 7. Defaults if Manager does not want another design round

1. **Map:** dusk terrain toward the HUD, biomes and labels readable, Spire kept at current scale.
2. **Street:** people, goods, and finished buildings through the far lane; keep the busy, thin, and quiet copy.
3. **Estate:** a larger finished hall picture under the same upgrade sheet.
4. **Nameplates:** keep ruin size and chapel masses, and leave the mark readable under the chip.
5. **Chapels:** raise chapel scale beside the town house.
6. **Labels:** keep full names, and leave the landmarks visible.
7. **World inventory:** one close on the dock.
8. **Defend wing:** full caption on the phone dock.

## 8. Handoff

Manager Matty should ship section 4 on this branch, keep every lock in section 1, and leave Boss Matty a played realm: a dusk map that sits with the trays, a street finished through the lane, a finished estate hall, ruin and chapel marks readable under the nameplate, phone labels that leave the landmarks visible, one world-inventory close, and an unclipped Defend caption.

Acceptance stays 95 or higher. Chatty Matty did not change game code.
