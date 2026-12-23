# Chatty Matty direction brief 6

**For:** Manager Matty  
**From:** Chatty Matty  
**Game:** Generations  
**Branch:** `cursor/chatty-matty-systems-5a97`  
**PR:** https://github.com/SiegelingsGame/GenerationsRPG/pull/29  
**HEAD:** `906e548`  
**Build under grade:** `67c6cfc`  
**Date:** 23 December 2026  
**Grade packet:** `docs/BOSS_MATTY_GRADE_DIRECTION_6.md` (93, FAIL)  
**Prior brief:** `docs/CHATTY_MATTY_DIRECTION_BRIEF_5.md`  
**Review:** `docs/MANAGER_MATTY_DIRECTION_BRIEF_5_REVIEW.md`  
**Build notes:** `docs/MANAGER_MATTY_DIRECTION_BUILD_5_NOTES.md`  
**Rubric:** `docs/BOSS_MATTY_DIRECTION_RUBRIC.md`  
**Bar:** 95 or higher  
**Pass:** ship brief only. Game code was not edited. This brief is left uncommitted.

Stay inside Generations. Keep the Signature FAB, the named heir, no death picker, class kits, class-locked stash gear, and no auto-wear of inherited gear.

The fifth brief checks mostly landed. A passed check still leaves the six-area grade short of 95. This slice is the played finish that still holds that grade under the bar.

Read first: `docs/BOSS_MATTY_GRADE_DIRECTION_6.md`, `docs/MANAGER_MATTY_DIRECTION_BRIEF_5_REVIEW.md`, `docs/MANAGER_MATTY_DIRECTION_BUILD_5_NOTES.md`, `docs/signature-trays.md`.

---

## 1. What already holds

Keep these for the next slice.

- Signature FAB stays the path. Town and camp enter collapsed. City Menu still opens the Signature tray.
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

Landed on this build, and still landed in this play. Keep these landed:

- Phone and desktop maps read as dusk beside the gothic HUD.
- Beside a mountain town, a crowded phone view can leave the peaks visible under the full names. Boss's Longwick view and this desktop Saltport glance both kept those peaks visible.
- A peace street is a night lane with lamps, stalls, a far well, and goods. Residents read as people with heads, hair, bodies, arms, and stance. Facades read as night buildings with timber, eaves, chimneys, doors, and varied openings. Building seats now tell towns apart. A busy street hums. A thin street says the lane is still thin. A quiet street says the street is quiet.
- Tavern wood and lamps, and potions cloth and glass, still tell the rooms apart.
- Your Estate opens as a hall a player can stand in, filling the phone, with beams, tall windows, light on the floor, a hearth, a bench, and a banner, under the upgrade sheet. **Build for 400g** stays visible.
- From one tile away, ruins read as broken stone. Chapel masses tell apart: hall and right tower, wider hall and left tower, twin towers.
- From one tile away, with the party off the place and the chip collapsed, the phone nameplate sits above the ruin stone and above chapel kinds 0, 1, and 2. The mark stays readable.
- World inventory returns on one close. The left wing says **Close**. The right wing names the character.
- The Defend wing shows the full **HALVE DAMAGE, +1 FOCUS** caption. Skill cards keep the full short description. Battle figures read at phone scale. The arena floor follows the biome.
- The opened cave is a stone room with the current subject.
- The LOCATION wing keeps the chapel town.
- Years Turn still lists what the last head left, and Lead names the heir. The Rare handover still names the mismatch.
- Arranged Match keeps three readable suitors, each **Marry (30g)** clear of the dock.
- Towns enter with the street visible and the scene tray collapsed. Opening City Menu reveals the Signature tray.

---

## 2. Live recheck on this build

Phone 390×844, with a desktop glance at 1280×800. Game http://127.0.0.1:8770. HEAD `906e548` is the grade record on top of build `67c6cfc`. Game code matches that build. Boss played Ironvale, Wolfmere, Oakfell, Longwick, Rookfell, Greyhollow, Wyndham, Stormvale, Valemont, Ashford, and Oakhart. This pass founded fresh Houses and played the same remaining misses under those worlds' names: Wolfmere for locks, camp, church, battle, cave, succession, and the Spire; Saltport for the first label recheck and the desktop glance; Oakfell, Northfell, Rookfell, Bramhaven, Oakmere, and Bramport for founding and forest views; Briefsix for the continuation phone play of forest, water, Ironbury / Sunfell / Salthaven streets, potions, Buy, sell, and the hall; Briefdesk for the continuation desktop glance; Recap6 for the collapsed nameplate shots and the sell toast over the hall. Named searches walked fresh Houses for a town named Rookfell, a town named Bramport, and a House that held both Saltport and Bramport.

- Phone and desktop maps read as dusk beside the gothic HUD. Biomes, roads, rivers, towns, ruins, chapels, the estate, and the Spire stay findable.  
  `/opt/cursor/artifacts/chatty/direction6-live-world.png`  
  `/opt/cursor/artifacts/chatty/direction6-live-desktop-world.png`  
  `/opt/cursor/artifacts/chatty/direction6-search-0-world.png`  
  `/opt/cursor/artifacts/chatty/direction6-named-8-world.png`  
  `/opt/cursor/artifacts/chatty/direction6-live-named-9-world.png`
- Ironbury keeps the tavern and inn left and the market right. Sunfell puts the market and notice board left and the tavern and inn right. Salthaven puts the inn and tavern left and the notice board and market right, with goods on the near cobble. Oakfell, Bramport, Saltport, Northfell, and Rookfell streets tell apart by those seats. Each street shows people and night buildings. Each town entered collapsed. Each City Menu opened the Signature tray and hummed. Desktop Thornport and desktop Briefdesk show the same finish. Ironbury, Sunfell, Salthaven, and the desktop glance all keep horizon `hz` at the same share of the view. The three lanes still share one vanishing-street camera, one night sky, and one figure craft. Boss's Ironvale, Wolfmere, and Oakfell streets show that same shared camera.  
  `/opt/cursor/artifacts/chatty/direction6-live-street-0-Ironbury.png`  
  `/opt/cursor/artifacts/chatty/direction6-live-street-1-Sunfell.png`  
  `/opt/cursor/artifacts/chatty/direction6-live-street-2-Salthaven.png`  
  `/opt/cursor/artifacts/chatty/direction6-live-menu-0-Ironbury.png`  
  `/opt/cursor/artifacts/chatty/direction6-live-menu-1-Sunfell.png`  
  `/opt/cursor/artifacts/chatty/direction6-live-menu-2-Salthaven.png`  
  `/opt/cursor/artifacts/chatty/direction6-live-desktop-street.png`  
  `/opt/cursor/artifacts/chatty/direction6-last-street-Oakfell.png`  
  `/opt/cursor/artifacts/chatty/direction6-last-street-Bramport.png`  
  `/opt/cursor/artifacts/chatty/direction6-final-street-9-Saltport.png`  
  `/opt/cursor/artifacts/chatty/direction6-final-street-13-Northfell.png`  
  `/opt/cursor/artifacts/chatty/direction6-named-street-8-Rookfell.png`  
  `/opt/cursor/artifacts/boss/grade6-street-0-Ironvale.png`  
  `/opt/cursor/artifacts/boss/grade6-street-1-Wolfmere.png`  
  `/opt/cursor/artifacts/boss/grade6-street-2-Oakfell.png`
- Ironbury Market potions stay `Buy · 25g`. Ironbury Buy page 1 led with **Rare Steel Armour**. Buy idle stays **Try on**. Your Estate fills the phone as a hall with a banner and **Build for 400g**, under the upgrade sheet. Desktop Your Estate shows the same hall. Camp is night, fire, and hands. The church is stone, glass, and altar light. The hall craft is still flatter than that church glass and that camp fire.  
  `/opt/cursor/artifacts/chatty/direction6-live-potions.png`  
  `/opt/cursor/artifacts/chatty/direction6-live-buy.png`  
  `/opt/cursor/artifacts/chatty/direction6-recap-estate-hall.png`  
  `/opt/cursor/artifacts/chatty/direction6-live-desktop-estate.png`  
  `/opt/cursor/artifacts/chatty/direction6-camp.png`  
  `/opt/cursor/artifacts/chatty/direction6-church.png`  
  `/opt/cursor/artifacts/boss/grade6-camp.png`  
  `/opt/cursor/artifacts/boss/grade6-church.png`
- After a real sell, gold moved from 250 to 266, and **Sold Iron Blade for 16g.** sat over Bramwatch Market. Opening Your Estate while that toast still lived left **Sold Iron Blade for 16g.** sitting over the hall. Sellok play, Briefsix play, and Boss play showed the same Market toast after gold rose by 16.  
  `/opt/cursor/artifacts/chatty/direction6-recap-after-sell.png`  
  `/opt/cursor/artifacts/chatty/direction6-recap-estate-toast.png`  
  `/opt/cursor/artifacts/chatty/direction6-final-estate-toast.png`  
  `/opt/cursor/artifacts/boss/grade6-estate-hall.png`
- One tile from **Ruins near Ironwick west**, party off the tile, chip collapsed: the phone nameplate sits above the ruin, and the broken stone stays readable. The HUD wraps **Ruins near Ironwick** and **west**, and the LOCATION wing keeps the same two lines.  
  `/opt/cursor/artifacts/chatty/direction6-recap-ruin-away.png`  
  `/opt/cursor/artifacts/boss/grade6-ruin-clear-a.png`
- One tile from the church, party off the place, chip collapsed: **Chapel of Aurel · Oakgate** reads as a hall and a right tower. **Chapel of Aurel · Bramwatch** reads as a wider hall and a left tower. **Chapel of Sylwen · Goldreach** reads as twin towers. Each phone nameplate sits above the chapel. Each HUD wraps the chapel name and the town, and the LOCATION wing keeps the same two lines.  
  `/opt/cursor/artifacts/chatty/direction6-recap-chapel-k0.png`  
  `/opt/cursor/artifacts/chatty/direction6-recap-chapel-k1.png`  
  `/opt/cursor/artifacts/chatty/direction6-recap-chapel-k2.png`  
  `/opt/cursor/artifacts/boss/grade6-chapel-clear-0-k0.png`  
  `/opt/cursor/artifacts/boss/grade6-final-chapel-k2.png`
- Phone labels still sit on the forest and on town buildings. Around Rookfell, Boss House Wyndham lays **Ruins near Rookfell west** wrapped onto two lines on the Rookfell forest and the town buildings. Around Salthaven, **Ruins near Salthaven 2** sits on the forest. Around Longgate, **Ruins near Longgate north** wraps on the forest. House Name8 founding lays **Chapel of Aurel · Saltgate** on the forest. House Bramhaven founding lays **Ruins near Ironfell**, **Ruins near Rookvale**, **Chapel of Aurel · Elmwick**, and **Ruins near Bramreach east** on the forest. House Oakmere founding lays **Chapel of Sylwen · Thornstead** on the forest. House Bramport founding lays **Ruins near Brammere 2** and **Ruins near Brammere east** on the forest. House Name30 around Bramport lays **Chapel of Sylwen · Bramport** on the forest. House Look9 founding lays **Ruins near Kingsbury 2** and **Ruins near Coldwatch 2** on the forest. Desktop Saltport lays **Ruins near Dunreach**, **Ruins near Saltwick 3**, **Ruins near Saltwick 4**, and **Ruins near Elmholm** on the forest. Goldreach chapel stand lays **Ruins near Fairwatch north** and **Ruins near Fairwatch south** on the forest.  
  `/opt/cursor/artifacts/boss/grade6-recheck-forest-town.png`  
  `/opt/cursor/artifacts/chatty/direction6-live-forest.png`  
  `/opt/cursor/artifacts/chatty/direction6-labels-forest-Longgate.png`  
  `/opt/cursor/artifacts/chatty/direction6-named-8-world.png`  
  `/opt/cursor/artifacts/chatty/direction6-search-3-world.png`  
  `/opt/cursor/artifacts/chatty/direction6-search-4-world.png`  
  `/opt/cursor/artifacts/chatty/direction6-recheck-1-world.png`  
  `/opt/cursor/artifacts/chatty/direction6-named-30-Bramport.png`  
  `/opt/cursor/artifacts/chatty/direction6-live-named-9-world.png`  
  `/opt/cursor/artifacts/chatty/direction6-desktop-forest.png`  
  `/opt/cursor/artifacts/chatty/direction6-recap-chapel-k2.png`
- Phone labels still pile. Around Oakfell, Boss House Stormvale piles ruin and chapel names on the water below the trees. House Oakfell around Highgate piles names on the water. House Northfell around Dunwick piles ruin and chapel names under the forest on the water. House Saltport founding piles names under the forest. House Briefsix founding piles **Chapel of Aurel · Sunfell**, **Ruins near Sunfell south**, **Ruins near Sunfell north**, and **Chapel of Sylwen · Elmholm** on the lower water. Around Rookbury, **Chapel of Oss · Longfell** and **Ruins near Longfell** sit on the water. Oakgate chapel stand lays **Ruins near Mistvale east** on the water.  
  `/opt/cursor/artifacts/boss/grade6-labels-forest.png`  
  `/opt/cursor/artifacts/chatty/direction6-recheck-0-water-Highgate.png`  
  `/opt/cursor/artifacts/chatty/direction6-search-1-forest-Dunwick.png`  
  `/opt/cursor/artifacts/chatty/direction6-search-0-world.png`  
  `/opt/cursor/artifacts/chatty/direction6-live-world.png`  
  `/opt/cursor/artifacts/chatty/direction6-live-water.png`  
  `/opt/cursor/artifacts/chatty/direction6-recap-chapel-k0.png`
- Beside Longwick, Boss left the peaks visible under **Chapel of Sylwen · Longwick**, **Ruins near Longwick north**, **Ruins near Longwick west**, and **Chapel of Kethran · Sunholm**. Desktop Saltport keeps the peaks visible. House Rookfell founding still lays **Ruins near Highgate 2** on the peak cluster. Phone remains the judging view. The remaining map miss that still holds a crowded forest or water view under 95 is the forest-town name and the phone pile.  
  `/opt/cursor/artifacts/boss/grade6-recheck-mountain-town.png`  
  `/opt/cursor/artifacts/chatty/direction6-desktop-mountain.png`  
  `/opt/cursor/artifacts/chatty/direction6-search-2-world.png`
- World inventory for Joria shows **Close** on the left wing and **Joria** on the right. Town inventory shows **Back** and **Close**.  
  `/opt/cursor/artifacts/chatty/direction6-inventory-world.png`  
  `/opt/cursor/artifacts/chatty/direction6-inventory-town.png`
- Galador's Thief fight shows large figures against a Bandit and a Wolf. **Lay Snare** and **Venom Blade** show the full skill text. The Defend wing reads **HALVE DAMAGE, +1 FOCUS**, with **FOCUS** wrapped onto the second line. This road fight used pale sand.  
  `/opt/cursor/artifacts/chatty/direction6-battle.png`
- The opened cave is a stone room. **A Forgotten Chest** keeps the party, the chest, Open it, Leave it, and Turn back. Hide Menu and **Open it** still return.  
  `/opt/cursor/artifacts/chatty/direction6-cave.png`
- One tile from the Black Spire, the landmark still reads as a tall purple tower.  
  `/opt/cursor/artifacts/chatty/direction6-spire-away.png`  
  `/opt/cursor/artifacts/boss/grade6-spire-away.png`
- Years Turn for House Wolfmere skipped to **842**, showed **What the last head left**, including **Rare Steel Blade**, and the finish primary read **Lead as Nimador**. The age row shows Nimador **0** to **30** and Agna **28** to **58**, with the second age wrapping under the arrow. Both ages stay readable. After Lead, the beat said **Nimador cannot wear Rare Steel Blade. It stays in the House stash.** Arranged Match then shows Morur, Rokmok, and Peasy in full, each **Marry (30g)** clear of the dock. The family option is cut on the first screen. A scroll shows **Decline for now**. Nimador's stash then shows **3 in the House stash** and **0 fit Nimador**. Steel Blade stays locked **other class**. Heir slots stay empty.  
  `/opt/cursor/artifacts/chatty/direction6-years-turn-skip.png`  
  `/opt/cursor/artifacts/chatty/direction6-handover.png`  
  `/opt/cursor/artifacts/chatty/direction6-arranged-match.png`  
  `/opt/cursor/artifacts/chatty/direction6-arranged-match-scroll.png`  
  `/opt/cursor/artifacts/chatty/direction6-heir-stash.png`
- Towns enter with the street visible and the scene tray collapsed. City Menu and Leave City stay on the dock. Opening City Menu reveals the Signature tray: Tavern, Market, Inn, Notice Board, Buy rumors, Leave town, House. Hide Menu returns to the street. Tap a building or a person still opens the relevant tray. Camp and church use the same dock. `docs/signature-trays.md` names this path: camps and cities enter collapsed, the seal or left flank opens the menu, and selecting a person or building reveals the relevant tray.  
  `/opt/cursor/artifacts/chatty/direction6-live-street-0-Ironbury.png`  
  `/opt/cursor/artifacts/chatty/direction6-live-menu-0-Ironbury.png`  
  `/opt/cursor/artifacts/chatty/direction6-church.png`  
  `/opt/cursor/artifacts/chatty/direction6-camp.png`

Boss's held claims that match this play: **Ruins near Rookfell west** on the Rookfell forest and the town buildings, Oakfell ruin and chapel names piled on the water, Ironvale / Wolfmere / Oakfell streets that tell apart by building seats and still share one camera, one sky, and one figure craft, a hall flatter than the church glass and the camp fire, and **Sold Iron Blade for 16g.** sitting over the estate hall.

Live lines that need a correction:

1. Boss town names belong to Boss worlds. This pass found the forest-town name at Rookfell on Boss House Wyndham, then under other names: Salthaven, Longgate, Saltgate, Ironfell, Thornstead, Brammere, Bramport, Kingsbury, Coldwatch, Dunreach, and Fairwatch. This pass found the phone pile at Oakfell, Highgate, Dunwick, Saltport founding, Briefsix founding, Rookbury, and Oakgate. This pass found the shared street camera at Ironbury, Sunfell, Salthaven, Oakfell, Bramport, Saltport, Northfell, Rookfell, and desktop Thornport.
2. A coordinator recheck put the **Saltport** name on Bramport forest. This pass founded Houses named Saltport and Bramport, walked named searches for a town named Saltport beside a town named Bramport, and stood beside those towns when they appeared. A continuation search of 36 fresh Houses also found no House that held both town names. House Port9 stood beside a town named Saltport, and the **Saltport** name sat on tundra. House Search0 stood beside a town named Bramport, and the Bramport names sat on grassland and water left of the town. House Name30 around Bramport laid **Chapel of Sylwen · Bramport** on the forest. The forest-name miss holds. The exact Saltport-on-Bramport name stayed unconfirmed, so it stays out of the ship slice.
3. Two fresh Houses with a town named Rookfell sat that town on beach and sea. Boss House Wyndham still shows **Ruins near Rookfell west** on the Rookfell forest and the town buildings. That Boss shot remains the named Rookfell forest evidence.
4. Manager's build notes said a crowded forest view leaves the trees visible under the names. Live phone views around Rookfell, Salthaven, Longgate, Saltgate, Thornstead, Brammere, Bramport, and Fairwatch still lay ruin or chapel names on the trees. Around Rookfell, the wrapped ruin name also sits on the town buildings.
5. The mountain-peak check mostly landed. Longwick and the desktop Saltport glance keep the peaks visible. A remaining peak cover on House Rookfell founding does not replace the forest-town name and the phone pile as the map miss that still holds the grade.
6. This Thief road fight used pale sand. The arena floor follows the biome.

The Years Turn age row wraps the second age on this skip frame. Both ages stay readable. Leave that wrap out of this slice.

The cave wing wrap stayed out of earlier slices. The cave still returns. Leave that wrap out of this slice.

Live play showed both wraps readable, and neither wrap blocks 95.

---

## 3. Why these stay in the slice

The 93 grade is the six-area average. Gameplay 93, Direction 94, Visuals 93, Navigation 93, Asset use 94, World design 93.

Distinct building seats, the standing hall, mountain labels that can leave the peaks visible, and the lifted nameplates already landed. Those checks leave the grade short of 95. Boss graded what a player sees:

- A forest-town ruin name on the trees and the town buildings, and a phone pile of ruin and chapel names on the water, keep visuals and world design short of a land the House can read.
- Streets that swap building seats on one camera, one sky, and one figure craft keep direction, visuals, asset use, and world design short of the craft camp and church already hold.
- A hall flatter than the church glass and the camp fire, with a Market sell toast still sitting over that hall, keeps the estate short of a finished place beside camp and church.

Leave any of those out and the next grade can stay under 95. Include them.

The town menu is the Signature tray. Keep it. A path that already returns stays the path.

The nameplate lift already landed. Keep it. A plate that already leaves the ruin and the chapel readable stays where it is.

The mountain-peak check mostly landed. Keep the peaks visible. The remaining map ship is the forest, the town buildings, and the water pile.

The cave wing wrap is real. The cave still returns. Leave the wrap out of this slice.

The Years Turn age wrap is real. Both ages stay readable. Leave the wrap out of this slice.

---

## 4. Ship slice

Each item is a played result. Keep the slice shippable: same street, same rooms, same map sprites, same cave actions, same Signature dock.

### 4.1 Phone map labels leave the forest, the town buildings, and the water readable

**Live:** Phone labels stay readable in full. `Render.labelBlockers` treats mountain tiles, forest tiles, and place marks as seats a name may not cover. Water tiles are open seats. `Render.drawQueuedPlaceLabels` lifts a label, then tries nearby offsets, then wraps a long full name. When no clear seat fits, a later seat can still land on forest, marks, mountain, or water. Around Rookfell, **Ruins near Rookfell west** sits on the forest and the town buildings. Around Salthaven, Longgate, Saltgate, Brammere, Bramport, and Fairwatch, ruin or chapel names sit on the forest. Around Oakfell, Dunwick, Highgate, Sunfell, and Longfell, ruin and chapel names pile on the water. Desktop Saltport still lays ruin names on the forest.

**Ship:**

- On a phone view, labels leave the ruin, chapel, town, estate, mountain peaks, forest, town buildings, and water readable.
- Keep the full names, including the chapel town.
- A crowded forest town, including a town like Rookfell or Salthaven, keeps the trees and the town buildings visible under the names.
- A crowded phone view, including a town like Oakfell or Sunfell, keeps ruin and chapel names off a dense pile on the water.
- Desktop glance keeps the same readable names and the same visible landmarks, including the forest and the peaks.
- Keep labels on the map. Keep the collapsed nameplate above the nearby ruin and chapel.

**Played check:** Open the phone map around a forest town with nearby ruins. The names stay full. The trees and the town buildings stay visible under those names. Open a crowded phone view that includes water. Ruin and chapel names stay readable, and the water stays visible under those names. Repeat a desktop glance beside forest.

### 4.2 Peace streets stop sharing one camera, one sky, and one figure craft

**Live:** `TownView.lane` uses `this.idx % 3` for three building-seat layouts. `TownView.draw` sets `this.hz = H * 0.36` in every town, paints the same night sky, and draws every resident through `TownView.drawPerson`. Ironbury, Sunfell, Salthaven, Oakfell, Bramport, Saltport, Northfell, Rookfell, and desktop Thornport show people and night buildings, and the seats tell the towns apart. The camera, the sky, and the figure craft stay the same picture. Boss's Ironvale, Wolfmere, and Oakfell streets show that same shared camera. Camp still fills the phone as night, fire, and hands. The church still fills the phone as stone, glass, and altar light.

**Ship:**

- Keep the night street, the lamps, the stalls, the far well, the goods, the finished residents, the finished facades, and the distinct building seats.
- Towns tell apart on the street: the camera, the sky, and the figure craft change enough that Ironbury, Sunfell, and Salthaven no longer read as one repeated picture with the seats swapped.
- Keep the hum only when the drawn street looks busy. A thin street stays thin copy. A quiet street stays quiet copy.
- Desktop glance uses the same street finish and the same copy rule.
- Keep tap-to-talk, the named buildings, City Menu, Leave City, and the Signature tray.

**Played check:** Enter three peace towns on phone. Each street shows people and night buildings, each street keeps its own building seats, and each street reads as its own camera, sky, and figure craft beside the other two. Each City Menu hums. Repeat one town on desktop.

### 4.3 The estate hall craft sits beside camp and church, and the sell toast stays off the hall

**Live:** `EstateView` fills the phone. `PackArt.drawEstateHall` draws simple polygons, flat triangles for the hearth fire, and simple banners. The hall has beams, windows, light on the floor, a hearth, a bench, and a banner, under the upgrade sheet. **Build for 400g** stays visible. Camp still fills the phone as night, fire, and hands. The church still fills the phone as stone, glass, and altar light. The hall craft is flatter than those two places. After Market, `Game.sellStashItem` shows `UI.toast` for 2600ms. **Sold Iron Blade for 16g.** still sat over the hall after the Market closed.

**Ship:**

- The estate reads as a finished place beside camp and church: hall craft closer to the church glass and the camp fire, with depth, light, stone or timber, banner, and hearth that match those two places.
- Keep the hall filling the phone. Keep the three rooms tellable apart. Tavern and potions can keep their current finish.
- Keep the estate upgrade sheet, the banner, **Build for 400g**, and the Signature tray. Canvas rooms are enough.
- After a Market sell, the sell toast stays off the estate hall.

**Played check:** Sell a stash piece at Market. Open Your Estate while the sell toast is still live. The toast stays off the hall. Open the estate on phone and on the desktop glance. The hall reads as a finished place beside camp and church. The upgrade sheet stays. **Build for 400g** stays visible.

---

## 5. Must-haves

- Signature FAB stays the path. Town and camp still enter collapsed. City Menu still opens the Signature tray.
- Named heir, no death picker, class kits, class-locked stash, no auto-wear.
- Potions `Buy · 25g`. Try on idle. Rare-first only when that stall has Rare+.
- Years Turn leftover list. Lead primary. House stash after Lead.
- The fifth brief's landed checks stay landed, including the dusk map, the night lane, people and night facades, the distinct building seats, the hum rule, the thin and quiet copy, tavern and potions rooms, the standing estate hall, distinct chapel masses, the lifted ruin and chapel nameplates, Arranged Match cards clear of the dock, one world-inventory close, the full Defend caption, biome floors, the cave room, the LOCATION wing town, and mountain labels that leave the peaks visible.
- Each section 4 played check can be done on phone 390×844.
- Desktop glance still shows the street finish and a readable map, with the peaks and the forest visible under the full names.

## 6. Must-nots

- No new shop, no second navigation language, no combat rewrite, no new cave or church system.
- No death picker, no inheritance picker, no auto-wear.
- No Recruit action for invented street strangers.
- Keep the dusk map, night lane, people and night facades, distinct building seats, hum rule, thin and quiet copy, tavern and potions rooms, standing estate hall, larger ruins, distinct chapel masses, lifted nameplates, Arranged Match dock clearance, one world close, full Defend caption, biome floors, larger battle figures, the cave room, the LOCATION wing, map-label clipping, HUD place wrap, Market title wrap, skill ellipsis, Years Turn year lag, Last Stand Skip, the design page, and the Longwick mountain-peak view as landed checks.
- No replacement of the town City Menu tray. That tray is the Signature path.
- No treating a fresh map without cave marks as a missing cave sprite.
- Keep the Black Spire at its current landmark scale.
- Judge ruin and chapel sprites from one tile away, with the party off the place. Keep the collapsed nameplate off those marks.
- Arena floor color stays with the biome.
- Keep the Years Turn age row out of this slice. Both ages stay readable, with the second age wrapping under the arrow.
- Keep the cave wing wrap out of this slice. The cave still returns.
- Keep the unconfirmed Saltport-on-Bramport name out of this slice. The forest-name miss ships under the names this play confirmed.

## 7. Defaults if Manager does not want another design round

1. **Labels:** keep full names, and leave the forest, the town buildings, and the water readable on a crowded phone view. Keep the peaks visible.
2. **Street:** keep the people, the facades, the night lane, the honest copy, and the distinct building seats; give the towns their own camera, sky, and figure craft.
3. **Estate:** hall craft closer to the church glass and the camp fire, under the same upgrade sheet, with the sell toast off the hall.
4. **Town menu:** keep the Signature tray. Keep the existing town path.

## 8. Handoff

Manager Matty should ship section 4 on this branch, keep every lock in section 1, and leave Boss Matty a played realm: phone labels that leave the forest, the town buildings, and the water readable, peace towns whose streets no longer share one camera, one sky, and one figure craft, and an estate whose hall craft sits beside camp and church, with the sell toast off the hall.

Acceptance stays 95 or higher. Chatty Matty did not change game code.
