# Chatty Matty direction brief 5

**For:** Manager Matty  
**From:** Chatty Matty  
**Game:** Generations  
**Branch:** `cursor/chatty-matty-systems-5a97`  
**PR:** https://github.com/SiegelingsGame/GenerationsRPG/pull/29  
**HEAD:** `35b2341`  
**Build under grade:** `16d4d59`  
**Date:** 23 December 2026  
**Grade packet:** `docs/BOSS_MATTY_GRADE_DIRECTION_5.md` (91, FAIL)  
**Prior brief:** `docs/CHATTY_MATTY_DIRECTION_BRIEF_4.md`  
**Review:** `docs/MANAGER_MATTY_DIRECTION_BRIEF_4_REVIEW.md`  
**Build notes:** `docs/MANAGER_MATTY_DIRECTION_BUILD_4_NOTES.md`  
**Rubric:** `docs/BOSS_MATTY_DIRECTION_RUBRIC.md`  
**Bar:** 95 or higher  
**Pass:** ship brief only. Game code was not edited. This brief is left uncommitted.

Stay inside Generations. Keep the Signature FAB, the named heir, no death picker, class kits, class-locked stash gear, and no auto-wear of inherited gear.

The fourth brief checks mostly landed. A passed check is not the finish. This slice is the played finish that still holds the six-area grade under 95.

Read first: `docs/BOSS_MATTY_GRADE_DIRECTION_5.md`, `docs/MANAGER_MATTY_DIRECTION_BRIEF_4_REVIEW.md`, `docs/MANAGER_MATTY_DIRECTION_BUILD_4_NOTES.md`, `docs/signature-trays.md`.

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
- Phone map labels stay readable in full. Chapel labels keep the town. Ruin names stay distinct. Market titles keep the town. Skill cards keep the full short description. Arranged Match keeps every suitor card clear of the dock. Last Stand Skip stays clear of the banner. `docs/DESIGN.md` keeps the named heir, the 64 map, and the class-wing fight.
- Standing at a chapel, the HUD place wraps and keeps the full name and town. The LOCATION wing keeps the same two lines.
- The Black Spire already reads as a tall purple landmark. Keep that scale.
- A fresh map without cave marks still follows discovery. Town inventory **Back** and **Close** stays the nested path.
- Working founding, Market, battle, House, Lead, handover, and House stash are the working loop.

Landed on this build, and still landed in this play. Do not reship these as if they failed:

- Phone and desktop maps read as dusk beside the gothic HUD.
- A peace street is a night lane with lamps, stalls, a far well, and goods. Residents read as people with heads, hair, bodies, arms, and stance. Facades read as night buildings with timber, eaves, chimneys, doors, and varied openings. A busy street hums. A thin street says the lane is still thin. A quiet street says the street is quiet.
- Tavern wood and lamps, and potions cloth and glass, still tell the rooms apart.
- Your Estate opens on a perspective hall with beams, tall windows, light on the floor, a hearth, a bench, and a banner, under the upgrade sheet. **Build for 400g** stays visible.
- From one tile away, ruins read as broken stone. Chapel masses tell apart: hall and right tower, wider hall and left tower, twin towers.
- From one tile away, with the party off the place and the chip collapsed, the phone nameplate sits above the ruin stone and above chapel kinds 0, 1, and 2. The mark stays readable.
- World inventory returns on one close. The left wing says **Close**. The right wing names the character.
- The Defend wing shows the full **HALVE DAMAGE, +1 FOCUS** caption. Skill cards keep the full short description. Battle figures read at phone scale. The arena floor follows the biome.
- The opened cave is a stone room with the current subject.
- The LOCATION wing keeps the chapel town.
- Years Turn still lists what the last head left, and Lead names the heir. The Rare handover still names the mismatch.
- Arranged Match keeps three readable suitors, each **Marry (30g)** clear of the dock.

---

## 2. Live recheck on this build

Phone 390×844, with a desktop glance at 1280×800. Game http://127.0.0.1:8770. HEAD `35b2341` is the grade record on top of build `16d4d59`. Game code matches that build. Boss played Wolfgate, Goldreach, Kingsvale, Rookhaven, Elmhaven, and Fairwatch. This pass founded fresh Houses and played the same remaining misses under those worlds' names: Northmere for the first phone play, Valewick for the desktop glance, Coldmere, Elmwatch, and Highmere for mountain and forest labels, Sunmere for Buy and quiet copy, and Ashmere for a clean chapel kind 1 stand and the altar cave.

- Phone and desktop maps read as dusk beside the gothic HUD. Biomes, roads, rivers, towns, ruins, chapels, the estate, and the Spire stay findable.  
  `/opt/cursor/artifacts/chatty/direction5-world.png`  
  `/opt/cursor/artifacts/chatty/direction5-desktop-world.png`  
  `/opt/cursor/artifacts/chatty/direction5-recheck-0-world.png`  
  `/opt/cursor/artifacts/chatty/direction5-recheck-1-world.png`  
  `/opt/cursor/artifacts/chatty/direction5-recheck-2-world.png`
- Saltford, Dunford, Wolfbury, Highgate, and desktop Mistreach are night lanes with lamps, stalls, a far well, and goods. Residents read as people with heads, hair, bodies, arms, and stance. Facades read as night buildings. Each City Menu hums. Desktop Mistreach shows the same finish, and that menu hums. The streets still share one lane: tavern left, market right, inn, notice board, well, stalls, people down the same vanishing street. The near cobble stays empty.  
  `/opt/cursor/artifacts/chatty/direction5-street-0-Saltford.png`  
  `/opt/cursor/artifacts/chatty/direction5-street-1-Dunford.png`  
  `/opt/cursor/artifacts/chatty/direction5-street-2-Wolfbury.png`  
  `/opt/cursor/artifacts/chatty/direction5-street-3-Highgate.png`  
  `/opt/cursor/artifacts/chatty/direction5-menu-0-Saltford.png`  
  `/opt/cursor/artifacts/chatty/direction5-menu-1-Dunford.png`  
  `/opt/cursor/artifacts/chatty/direction5-menu-2-Wolfbury.png`  
  `/opt/cursor/artifacts/chatty/direction5-menu-3-Highgate.png`  
  `/opt/cursor/artifacts/chatty/direction5-desktop-street.png`  
  `/opt/cursor/artifacts/chatty/direction5-desktop-menu.png`
- A forced one-person Saltford street says **A few people stand among the stalls, and the lane is still thin.** A forced empty Sunmere street says **Stalls and goods stand along the lane, and the street is quiet.** The copy rule landed.  
  `/opt/cursor/artifacts/chatty/direction5-menu-thin.png`  
  `/opt/cursor/artifacts/chatty/direction5-menu-quiet.png`
- Tavern of Saltford is wood and hanging lamps. Saltford Market potions is cloth, bottles, and a counter. Potions stay `Buy · 25g`. Sunmere Buy page 1 led with **Rare Steel Armour**. Buy idle stays **Try on**. Your Estate is a perspective hall with a banner and **Build for 400g**, under the upgrade sheet. Desktop Your Estate shows the same hall, banner, and Build. Camp is night, fire, and hands. The church is stone, glass, and altar light.  
  `/opt/cursor/artifacts/chatty/direction5-tavern.png`  
  `/opt/cursor/artifacts/chatty/direction5-potions.png`  
  `/opt/cursor/artifacts/chatty/direction5-market-buy.png`  
  `/opt/cursor/artifacts/chatty/direction5-estate.png`  
  `/opt/cursor/artifacts/chatty/direction5-desktop-estate.png`  
  `/opt/cursor/artifacts/chatty/direction5-camp.png`  
  `/opt/cursor/artifacts/chatty/direction5-church.png`
- One tile from **Ruins near Ironwick east** and **Ruins near Ironwick south**, party off the tile, chip collapsed: the phone nameplate sits above the ruin, and the broken stone stays readable. Desktop **Ruins near Goldfell** keeps the plate above the ruin.  
  `/opt/cursor/artifacts/chatty/direction5-ruin-away-0.png`  
  `/opt/cursor/artifacts/chatty/direction5-ruin-away-1.png`  
  `/opt/cursor/artifacts/chatty/direction5-desktop-ruin-away.png`
- One tile from the church, party off the place, chip collapsed: **Chapel of Kethran · Wolfbury** reads as a hall and a right tower. **Chapel of Sylwen · Oakmere** reads as a wider hall and a left tower. **Chapel of Mirya · Ironwick** reads as twin towers. Each phone nameplate sits above the chapel. Desktop **Chapel of Mirya · Goldfell** keeps the plate above the mass. Standing one tile from **Chapel of Sylwen · Oakmere**, the HUD wraps **Chapel of Sylwen** and **Oakmere**, and the LOCATION wing keeps the same two lines.  
  `/opt/cursor/artifacts/chatty/direction5-chapel-away-k0.png`  
  `/opt/cursor/artifacts/chatty/direction5-chapel-away-k1-clean.png`  
  `/opt/cursor/artifacts/chatty/direction5-chapel-away-k2.png`  
  `/opt/cursor/artifacts/chatty/direction5-desktop-chapel-away.png`
- Phone labels still sit on mountain peaks. On the Northmere founding map, **Ruins near Northgate** sits on the white peaks. Beside Kingswick, **Ruins near Kingswick 2** and **Ruins near Dunford** sit on the peaks. Beside Ironreach, **Ruins near Ironreach west**, **Ruins near Kingsvale west**, **Ruins near Ironreach east**, and **Ruins near Kingsvale east** sit on the peaks. The Coldmere founding view lays **Ruins near Sunhollow west** and **Ruins near Thornmere 2** on the mountain cluster. The Ashmere chapel stand lays **Ruins near Thornhollow west** on the peaks. Desktop Valewick keeps more room between some names, and **Ruins near Wolfhaven 2** still sits on the lower peaks.  
  `/opt/cursor/artifacts/chatty/direction5-world.png`  
  `/opt/cursor/artifacts/chatty/direction5-recheck-0-mountain-Kingswick.png`  
  `/opt/cursor/artifacts/chatty/direction5-recheck-2-mountain-Ironreach.png`  
  `/opt/cursor/artifacts/chatty/direction5-recheck-0-world.png`  
  `/opt/cursor/artifacts/chatty/direction5-chapel-away-k1-clean.png`  
  `/opt/cursor/artifacts/chatty/direction5-desktop-labels.png`
- Phone labels still sit on the forest. Around Northgate, **Ruins near Saltford south**, **Ruins near Saltford 2**, **Ruins near Dunford north**, **Ruins near Dunford 2**, and **Ruins near Northgate** sit on the forest. Around Longwatch, **Ruins near Longwatch east**, **Ruins near Stonewatch 2**, **Ruins near Stonewatch 3**, and **Chapel of Kethran · Stonewatch** sit on the forest. Around Sunmere, **Ruins near Sunmere east** and **Ruins near Sunmere west** sit on the forest. Around Ironreach, **Ruins near Ironhaven** sits on the forest. Desktop Valewick lays **Ruins near Oakholm north** on the forest.  
  `/opt/cursor/artifacts/chatty/direction5-labels-forest.png`  
  `/opt/cursor/artifacts/chatty/direction5-recheck-1-forest-Longwatch.png`  
  `/opt/cursor/artifacts/chatty/direction5-recheck-2-forest-Sunmere.png`  
  `/opt/cursor/artifacts/chatty/direction5-recheck-2-mountain-Ironreach.png`  
  `/opt/cursor/artifacts/chatty/direction5-desktop-labels.png`
- World inventory for Merly shows **Close** on the left wing and **Merly** on the right. Town inventory shows **Back** and **Close**.  
  `/opt/cursor/artifacts/chatty/direction5-inventory-world.png`  
  `/opt/cursor/artifacts/chatty/direction5-inventory-town.png`
- Merly's Berserker fight shows large figures against a Bandit and a Wolf. **Reckless Strike** and **Bloodlust** show the full skill text. The Defend wing reads **HALVE DAMAGE, +1 FOCUS**, with **FOCUS** wrapped onto the second line. This road fight used a blue mountain floor.  
  `/opt/cursor/artifacts/chatty/direction5-battle.png`
- The opened cave is a stone room. One room read **A Clear Spring**, with the party, the water, Drink and rest, and Turn back. Another room read **An Ancient Altar**, with the party, the altar, Lay the heirloom upon it, Pray, and Turn back. The altar wing wraps **Lay the** and **heirloom upon it**. The card keeps the full action. Hide Menu and Turn back still return.  
  `/opt/cursor/artifacts/chatty/direction5-cave.png`  
  `/opt/cursor/artifacts/chatty/direction5-cave-altar.png`
- One tile from the Black Spire, the landmark still reads as a tall purple tower.  
  `/opt/cursor/artifacts/chatty/direction5-spire-away.png`
- Years Turn for House Northmere skipped to **832**, showed **What the last head left**, including **Rare Steel Blade**, and the finish primary read **Lead as Merbo**. The age row shows Merbo **0** to **20** and Makga **14** to **34**, with the second age wrapping under the arrow. After Lead, the beat said **Merbo leads as Berserker. Merbo cannot wear Rare Steel Blade. It stays in the House stash.** Arranged Match then shows Katan, Clain, and Alys in full, each **Marry (30g)** clear of the dock. The family option is cut on the first screen. A scroll shows **Decline for now**.  
  `/opt/cursor/artifacts/chatty/direction5-years-turn-skip.png`  
  `/opt/cursor/artifacts/chatty/direction5-handover.png`  
  `/opt/cursor/artifacts/chatty/direction5-arranged-match.png`  
  `/opt/cursor/artifacts/chatty/direction5-arranged-match-scroll.png`
- Towns enter with the street visible and the scene tray collapsed. City Menu and Leave City stay on the dock. Opening City Menu reveals the Signature tray: Tavern, Market, Inn, Notice Board, Buy rumors, Leave town, House. Hide Menu returns to the street. Tap a building or a person still opens the relevant tray. Camp and church use the same dock. `docs/signature-trays.md` names this path: camps and cities enter collapsed, the seal or left flank opens the menu, and selecting a person or building reveals the relevant tray.  
  `/opt/cursor/artifacts/chatty/direction5-street-0-Saltford.png`  
  `/opt/cursor/artifacts/chatty/direction5-menu-0-Saltford.png`  
  `/opt/cursor/artifacts/chatty/direction5-church.png`  
  `/opt/cursor/artifacts/chatty/direction5-camp.png`

Boss's held claims that match this play: ruin names on mountain peaks, ruin names on the forest, night streets that still share one lane, and a hall estate that is still a tray picture beside camp and church. Boss's own Elmhaven shot lays **Ruins near Coldholm north** and **Ruins near Coldholm east** on the peaks. Boss's Rookhaven shot lays ruin names on the forest. Boss's Fairwatch shot leaves the peaks visible.

Live lines that need a correction:

1. Boss town names belong to Boss worlds. This pass found the mountain-peak miss at Northgate, Kingswick, Ironreach, Sunhollow, and Thornhollow. This pass found the forest miss at Northgate, Longwatch, Sunmere, Ironhaven, and Oakholm. This pass found the shared lane at Saltford, Dunford, Wolfbury, Highgate, Mistreach, and Sunmere.
2. Boss wrote that the town visit still ends in a button tray, and that the visit should feel like play after the street. Live play shows the collapsed night street, then the Signature tray from City Menu. That tray is the existing path. Church and camp open the same kind of tray. Shipping a different town path would add a second navigation language. The town miss that holds is the repeated lane.
3. Boss held navigation at 93 in part on the town menu tray. The dock still returns. The remaining cave tightness is the altar wing wrap. The cave room, the full card action, Hide Menu, and Turn back still play. Keep the wrap out of this slice.
4. Boss wrote that desktop Valemont and desktop Wolffell keep the peaks readable. This desktop glance of Valewick still lays **Ruins near Wolfhaven 2** on the lower peaks. Phone remains the judging view. The desktop glance still needs the peaks visible under the full names.
5. Boss graded the opened altar cave. This play's first cave room was **A Clear Spring**. A later altar room showed the same wrap Boss named. The cave check stays landed.
6. This Berserker road fight used a blue mountain floor. Boss's road fight used green grass. The arena floor follows the biome.

The Years Turn age row wraps the second age on this skip frame. Both ages stay readable. Leave that wrap out of this slice.

Manager's build notes said a crowded phone view around a mountain town leaves the peaks visible, and that Your Estate reads as a hall a player can stand in. Live phone views still lay ruin names on the Kingswick and Ironreach peaks. Your Estate still sits inside the tray under the upgrade sheet. Camp and church still fill the phone as places.

---

## 3. Why these stay in the slice

The 91 grade is the six-area average. Gameplay 91, Direction 92, Visuals 90, Navigation 93, Asset use 91, World design 90.

People on the night street, finished facades, the perspective hall, lifted nameplates, and Arranged Match cards clear of the dock already landed. Those checks do not clear 95. Boss graded what a player sees:

- Ruin names on the mountain peaks, and ruin names on the forest, keep visuals and world design short of a land the House can read.
- The repeated street lane keeps direction, visuals, asset use, and world design short of the craft camp and church already hold.
- The tray estate keeps the estate short of a finished place beside camp and church.

Leave any of those out and the next grade can stay under 95. Include them.

The town menu is the Signature tray. Keep it. Do not spend this slice replacing a path that already returns.

The nameplate lift already landed. Keep it. Do not spend this slice moving a plate that already leaves the ruin and the chapel readable.

The cave wing wrap is real. The cave still returns. Leave the wrap out of this slice.

---

## 4. Ship slice

Each item is a played result. Keep the slice shippable: same street, same rooms, same map sprites, same cave actions, same Signature dock.

### 4.1 Phone map labels leave the mountain peaks and the forest visible

**Live:** Phone labels stay readable in full. `Render.labelBlockers` treats mountain tiles and place marks as seats a name may not cover. `Render.drawQueuedPlaceLabels` lifts a label, then tries nearby offsets. When no clear seat fits, a later seat can land on a mountain. Forest tiles are not blockers, so ruin and chapel names can sit on the trees. Beside Kingswick, **Ruins near Kingswick 2** sits on the peaks. Beside Ironreach, four ruin names sit on the peaks. Around Longwatch and Sunmere, ruin names sit on the forest. Desktop keeps more room between some names, and **Ruins near Wolfhaven 2** still sits on the peaks.

**Ship:**

- On a phone view, labels leave the ruin, chapel, town, estate, mountain peaks, and forest landmarks visible.
- Keep the full names, including the chapel town.
- A crowded town view, including a mountain town like Kingswick or Ironreach, keeps those peaks visible under the names.
- A crowded forest view, including a town like Longwatch or Sunmere, keeps the trees and the places visible under the names.
- Desktop glance keeps the same readable names and the same visible landmarks, including the peaks.
- Keep labels on the map. Keep the collapsed nameplate above the nearby ruin and chapel.

**Played check:** Open the phone map around a mountain town with nearby ruins. The names stay full. The peaks stay visible under those names. Open the phone map around a forest town with nearby ruins. The names stay full. The forest stays visible under those names. Repeat a desktop glance beside a mountain cluster.

### 4.2 Peace towns stop sharing one street lane

**Live:** `TownView.buildings` draws the same named seats in every town: tavern and inn on the left, market and hall on the right. `TownView.placePeople` uses the same spots down that lane. Saltford, Dunford, Wolfbury, Highgate, desktop Mistreach, and Sunmere show people and night buildings. The lane composition stays the same. The near cobble stays empty. Camp still fills the phone as night, fire, and hands. The church still fills the phone as stone, glass, and altar light.

**Ship:**

- Keep the night street, the lamps, the stalls, the far well, the goods, the finished residents, and the finished facades.
- Towns tell apart on the street: the lane, the near ground, and the building seats change enough that Saltford, Dunford, and Wolfbury no longer read as one repeated picture.
- Keep the hum only when the drawn street looks busy. A thin street stays thin copy. A quiet street stays quiet copy.
- Desktop glance uses the same street finish and the same copy rule.
- Keep tap-to-talk, the named buildings, City Menu, Leave City, and the Signature tray.

**Played check:** Enter three peace towns on phone. Each street shows people and night buildings, and each street reads as its own lane beside the other two. Each City Menu hums. Force one thin street and one quiet street. Those menus keep the thin and quiet copy. Repeat one town on desktop.

### 4.3 The estate reads as a finished place beside camp and church

**Live:** `PackArt.drawEstateRoom` draws a perspective hall with beams, tall windows, light on the floor, a hearth, a bench, and a banner. The upgrade sheet sits under that picture. The hall is more finished than the 88 pass. Camp and church still fill the phone as places a player stands in. The estate stays a tray picture. Desktop Your Estate shows the same hall inside the same tray.

**Ship:**

- The estate reads as a finished place beside camp and church: a hall a player can stand in, filling the phone the way camp and church fill the phone, with depth, light, stone or timber, banner, and hearth.
- Keep the three rooms tellable apart. Tavern and potions can keep their current finish.
- Keep the estate upgrade sheet, the banner, **Build for 400g**, and the Signature tray. Canvas rooms are enough.

**Played check:** Open the estate on phone and on the desktop glance. The hall reads as a finished place beside camp and church. The upgrade sheet stays. **Build for 400g** stays visible.

---

## 5. Must-haves

- Signature FAB stays the path. Town and camp still enter collapsed. City Menu still opens the Signature tray.
- Named heir, no death picker, class kits, class-locked stash, no auto-wear.
- Potions `Buy · 25g`. Try on idle. Rare-first only when that stall has Rare+.
- Years Turn leftover list. Lead primary. House stash after Lead.
- The fourth brief's landed checks stay landed, including the dusk map, the night lane, people and night facades, the hum rule, the thin and quiet copy, tavern and potions rooms, the perspective estate hall, distinct chapel masses, the lifted ruin and chapel nameplates, Arranged Match cards clear of the dock, one world-inventory close, the full Defend caption, biome floors, the cave room, and the LOCATION wing town.
- Each section 4 played check can be done on phone 390×844.
- Desktop glance still shows the street finish and a readable map, with the peaks visible under the full names.

## 6. Must-nots

- No new shop, no second navigation language, no combat rewrite, no new cave or church system.
- No death picker, no inheritance picker, no auto-wear.
- No Recruit action for invented street strangers.
- No reship of the dusk map, night lane, people and night facades, hum rule, thin and quiet copy, tavern and potions rooms, perspective estate hall, larger ruins, distinct chapel masses, lifted nameplates, Arranged Match dock clearance, one world close, full Defend caption, biome floors, larger battle figures, the cave room, the LOCATION wing, map-label clipping, HUD place wrap, Market title wrap, skill ellipsis, Years Turn year lag, Last Stand Skip, or the design page as if those checks failed.
- No replacement of the town City Menu tray. That tray is the Signature path.
- No treating a fresh map without cave marks as a missing cave sprite.
- Keep the Black Spire at its current landmark scale.
- Judge ruin and chapel sprites from one tile away, with the party off the place. Keep the collapsed nameplate off those marks.
- Arena floor color stays with the biome.
- Keep the Years Turn age row out of this slice. Both ages stay readable, with the second age wrapping under the arrow.
- Keep the cave wing wrap out of this slice. The cave still returns.

## 7. Defaults if Manager does not want another design round

1. **Labels:** keep full names, and leave the mountain peaks and the forest visible on a crowded phone view.
2. **Street:** keep the people, the facades, the night lane, and the honest copy; give the towns distinct lanes.
3. **Estate:** a finished hall place beside camp and church, under the same upgrade sheet.
4. **Town menu:** keep the Signature tray. Do not add a second town path.

## 8. Handoff

Manager Matty should ship section 4 on this branch, keep every lock in section 1, and leave Boss Matty a played realm: phone labels that leave the mountain peaks and the forest visible, peace towns whose streets no longer share one lane, and an estate that reads as a finished place beside camp and church.

Acceptance stays 95 or higher. Chatty Matty did not change game code.
