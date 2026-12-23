# Chatty Matty direction brief 4

**For:** Manager Matty  
**From:** Chatty Matty  
**Game:** Generations  
**Branch:** `cursor/chatty-matty-systems-5a97`  
**PR:** https://github.com/SiegelingsGame/GenerationsRPG/pull/29  
**HEAD:** `1fa0f90`  
**Build under grade:** `8d22960`  
**Date:** 23 December 2026  
**Grade packet:** `docs/BOSS_MATTY_GRADE_DIRECTION_4.md` (88, FAIL)  
**Prior brief:** `docs/CHATTY_MATTY_DIRECTION_BRIEF_3.md`  
**Review:** `docs/MANAGER_MATTY_DIRECTION_BRIEF_3_REVIEW.md`  
**Build notes:** `docs/MANAGER_MATTY_DIRECTION_BUILD_3_NOTES.md`  
**Rubric:** `docs/BOSS_MATTY_DIRECTION_RUBRIC.md`  
**Bar:** 95 or higher  
**Pass:** ship brief only. Game code was not edited. This brief is left uncommitted.

Stay inside Generations. Keep the Signature FAB, the named heir, no death picker, class kits, class-locked stash gear, and no auto-wear of inherited gear.

The third brief checks mostly landed. A passed check is not the finish. This slice is the played finish that still holds the six-area grade under 95.

Read first: `docs/BOSS_MATTY_GRADE_DIRECTION_4.md`, `docs/MANAGER_MATTY_DIRECTION_BRIEF_3_REVIEW.md`, `docs/MANAGER_MATTY_DIRECTION_BUILD_3_NOTES.md`, `docs/signature-trays.md`.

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
- Phone map labels stay readable in full. Chapel labels keep the town. Ruin names stay distinct. Market titles keep the town. Skill cards keep the full short description. Last Stand Skip stays clear of the banner. `docs/DESIGN.md` keeps the named heir, the 64 map, and the class-wing fight.
- Standing at a chapel, the HUD place wraps and keeps the full name and town. The LOCATION wing keeps the same two lines.
- The Black Spire already reads as a tall purple landmark. Keep that scale.
- A fresh map without cave marks still follows discovery. Town inventory **Back** and **Close** stays the nested path.
- Working founding, Market, battle, House, Lead, handover, and House stash are the working loop.

Landed on this build, and still landed in this play. Do not reship these as if they failed:

- Phone and desktop maps read as dusk beside the gothic HUD.
- A peace street is a night lane with lamps, stalls, a far well, and goods. A busy street hums. A thin street says the lane is still thin. A quiet street says the street is quiet.
- Tavern wood and lamps, and potions cloth and glass, still tell the rooms apart.
- Your Estate opens on a larger stone hall with tall windows, a hearth, a bench, and a banner, under the upgrade sheet.
- From one tile away, ruins read as broken stone. Chapel masses tell apart: hall and right tower, wider hall and left tower, twin towers. Chapels sit near the town-house scale.
- From one tile away, with the party off the place and the chip collapsed, the phone nameplate sits above the ruin stone and above the chapel. The mark stays readable.
- World inventory returns on one close. The left wing says **Close**. The right wing names the character.
- The Defend wing shows the full **HALVE DAMAGE, +1 FOCUS** caption. Skill cards keep the full short description. Battle figures read at phone scale. The arena floor follows the biome.
- The opened cave is a stone room with the current subject.
- The LOCATION wing keeps the chapel town.
- Years Turn still lists what the last head left, and Lead names the heir. The Rare handover still names the mismatch.

---

## 2. Live recheck on this build

Phone 390×844, with a desktop glance at 1280×800. Game http://127.0.0.1:8770. HEAD `1fa0f90` is the grade record on top of build `8d22960`. Game code matches that build. Boss played Sunport, Brammere, Highwatch, Elmgate, Highfell, Dunholm, and Ashport. This pass found the same remaining misses on fresh Houses: Ashvale for the phone play, including a later Ashvale founding for the cave, Buy page, and fight, and Dunmere for the desktop glance.

- Phone and desktop maps read as dusk beside the gothic HUD. Biomes, roads, rivers, towns, ruins, chapels, the estate, and the Spire stay findable.  
  `/opt/cursor/artifacts/chatty/direction4-world.png`  
  `/opt/cursor/artifacts/chatty/direction4-desktop-world.png`
- Ashvale, Longmere, and Goldvale are night lanes with lamps, stalls, a far well, and goods. Residents are circle-head block figures. Facades are flat box buildings with repeated windows. Each City Menu hums. Desktop Wolfvale is the same night lane with the same figures, and that menu hums.  
  `/opt/cursor/artifacts/chatty/direction4-street-0-Ashvale.png`  
  `/opt/cursor/artifacts/chatty/direction4-street-1-Longmere.png`  
  `/opt/cursor/artifacts/chatty/direction4-street-2-Goldvale.png`  
  `/opt/cursor/artifacts/chatty/direction4-menu-0-Ashvale.png`  
  `/opt/cursor/artifacts/chatty/direction4-menu-2-Goldvale.png`  
  `/opt/cursor/artifacts/chatty/direction4-desktop-street.png`  
  `/opt/cursor/artifacts/chatty/direction4-desktop-menu.png`
- A forced one-person Ashvale street says **A few people stand among the stalls, and the lane is still thin.** A forced empty Ashvale street says **Stalls and goods stand along the lane, and the street is quiet.** The copy rule landed. The street finish did not.  
  `/opt/cursor/artifacts/chatty/direction4-menu-thin.png`  
  `/opt/cursor/artifacts/chatty/direction4-menu-quiet.png`
- Tavern of Ashvale is wood and hanging lamps. Ashvale Market potions is cloth, bottles, and a counter. Potions stay `Buy · 25g`. Ashreach Buy page 1 led with Uncommon **Steel Axe** because that stall had no Rare+. Buy idle stays **Try on**. Your Estate is a larger stone hall with tall windows, a hearth, a bench, and a red banner, under the upgrade sheet. Desktop Your Estate is a wider strip of the same hall. Camp is night, fire, and hands. The chapel interior is stone, glass, and altar light.  
  `/opt/cursor/artifacts/chatty/direction4-tavern.png`  
  `/opt/cursor/artifacts/chatty/direction4-potions.png`  
  `/opt/cursor/artifacts/chatty/direction4-market-buy.png`  
  `/opt/cursor/artifacts/chatty/direction4-estate.png`  
  `/opt/cursor/artifacts/chatty/direction4-desktop-estate.png`  
  `/opt/cursor/artifacts/chatty/direction4-camp.png`  
  `/opt/cursor/artifacts/chatty/direction4-church.png`
- One tile from **Ruins near Ashvale north**, **Ruins near Fairholm**, **Ruins near Longreach**, **Ruins near Ashport east**, and **Ruins near Elmwich north**, party off the tile, chip collapsed: the phone nameplate sits above the ruin, and the broken stone stays readable. Desktop **Ruins near Thornfell** also lifts the plate above the ruin.  
  `/opt/cursor/artifacts/chatty/direction4-ruin-away-0.png`  
  `/opt/cursor/artifacts/chatty/direction4-ruin-away-1.png`  
  `/opt/cursor/artifacts/chatty/direction4-ruin-away-2.png`  
  `/opt/cursor/artifacts/chatty/direction4-ruin-recheck-0.png`  
  `/opt/cursor/artifacts/chatty/direction4-ruin-recheck-3.png`  
  `/opt/cursor/artifacts/chatty/direction4-desktop-ruin-away.png`
- One tile from the church, party off the place, chip collapsed: **Chapel of Mirya · Longreach** reads as a hall and a right tower. **Chapel of Sylwen · Longmere** reads as a wider hall and a left tower. **Chapel of Mirya · Fairholm** reads as twin towers. **Chapel of Mirya · Thornfell** keeps the same readable mass. Each phone nameplate sits above the chapel. Desktop **Chapel of Mirya · Stonebury** keeps the plate above the mass, close to the cross.  
  `/opt/cursor/artifacts/chatty/direction4-chapel-away-k0.png`  
  `/opt/cursor/artifacts/chatty/direction4-chapel-away-k1.png`  
  `/opt/cursor/artifacts/chatty/direction4-chapel-away-k2.png`  
  `/opt/cursor/artifacts/chatty/direction4-chapel-walk.png`  
  `/opt/cursor/artifacts/chatty/direction4-desktop-chapel-away.png`
- Phone labels still cover the landmarks. On the founding map, **Chapel of Aurel · Stonevale** sits on the Stonevale chapel. Around Dunvale and Goldvale, **Ruins near Dunvale**, **Ruins near Goldvale west**, and **Ruins near Goldvale 2** sit over the mountain cluster and the places. Around Thornmere, ruin and chapel labels sit over the forest and the town. Desktop Dunmere stacks ruin labels on the Kingsreach mountain cluster.  
  `/opt/cursor/artifacts/chatty/direction4-world.png`  
  `/opt/cursor/artifacts/chatty/direction4-labels-crowd.png`  
  `/opt/cursor/artifacts/chatty/direction4-chapel-away-k1.png`  
  `/opt/cursor/artifacts/chatty/direction4-chapel-recheck-k1.png`  
  `/opt/cursor/artifacts/chatty/direction4-desktop-world.png`
- Standing at **Chapel of Sylwen · Longmere**, the HUD wraps **Chapel of Sylwen** and **Longmere**, and the LOCATION wing keeps the same two lines.  
  `/opt/cursor/artifacts/chatty/direction4-chapel-away-k1.png`
- World inventory for Erysea shows **Close** on the left wing and **Erysea** on the right. Town inventory shows **Back** and **Close**.  
  `/opt/cursor/artifacts/chatty/direction4-inventory-world.png`  
  `/opt/cursor/artifacts/chatty/direction4-inventory-town.png`
- Krumok’s Berserker fight shows large figures against a Bandit and a Wolf. **Reckless Strike** and **Bloodlust** show the full skill text. The Defend wing reads **HALVE DAMAGE, +1 FOCUS**, with **FOCUS** wrapped onto the second line. This road fight used a pale floor.  
  `/opt/cursor/artifacts/chatty/direction4-battle.png`
- The opened cave is a stone room. The room read **In the Dark**, with the party, the dark shape, Attack, Try to sneak past, and Turn back.  
  `/opt/cursor/artifacts/chatty/direction4-cave.png`
- One tile from the Black Spire, the landmark still reads as a tall purple tower.  
  `/opt/cursor/artifacts/chatty/direction4-spire-away.png`
- Years Turn for House Ashvale skipped to **823**, showed **What the last head left**, including **Rare Steel Blade**, and the finish primary read **Lead as Urra**. The age row shows Urra **0** to **11** and Thrga **14** to **25**, with the second age wrapping under the arrow. After Lead, the beat said **Urra leads as Berserker. Urra cannot wear Rare Steel Blade. It stays in the House stash.** Arranged Match then shows Alan and Gimdis in full. The third suitor card is cut by the dock.  
  `/opt/cursor/artifacts/chatty/direction4-years-turn-skip.png`  
  `/opt/cursor/artifacts/chatty/direction4-handover.png`  
  `/opt/cursor/artifacts/chatty/direction4-arranged-match.png`

Boss’s held claims that match this play: the night lane with circle-head figures and box facades, the larger estate picture that is still a tray illustration, phone labels stacked over mountains and places, and Arranged Match cutting the next suitor.

Live lines that need a correction:

1. Boss wrote that, from one tile away with the chip collapsed, the phone nameplate still sits on the ruin stone and on the chapel. This play shows the collapsed phone plate above the ruin and above each chapel mass, with the mark readable. Boss’s own grade shots show the same lift: **Ruins near Highfell**, **Ruins near Sunport west**, **Ruins near Highwatch east**, **Chapel of Sylwen · Highwatch**, and **Chapel of Mirya · Highfell**. Desktop Dunholm lifts the ruin plate higher, and the phone plate already leaves the stone readable. Keep the lifted nameplate. Do not reship this check as a miss.
2. Boss wrote that a banner is hard to find on the phone estate hall. This phone hall shows a red banner. Boss’s phone hall shows a teal banner. The estate miss that holds is the tray picture beside camp and church.
3. Boss town names belong to Boss worlds. This pass found the street, estate, label, and match misses at Ashvale, Longmere, Goldvale, Wolfvale, Dunvale, Stonevale, and Urra’s match.

The Years Turn age row wraps the second age on this skip frame and on Boss’s skip frame. Both ages stay readable. The cramped wrap is real. This slice still ships the match card the dock cuts.

Manager’s build notes said phone labels leave the landmarks visible, street facades are finished, and the estate reads as a finished place. Live phone views still stack labels over mountains and places. The street still draws circle-head figures in front of flat box facades. The estate is still a tray picture under the upgrade sheet.

---

## 3. Why these stay in the slice

The 88 grade is the six-area average. Gameplay 90, Direction 88, Visuals 86, Navigation 92, Asset use 85, World design 88.

Dusk map, night lane, honest street copy, larger estate picture, distinct chapel masses, lifted nameplates, one world close, full Defend caption, biome floors, cave room, Years Turn, Lead, Rare handover, and House stash already landed. Those checks do not clear 95. Boss graded what a player sees:

- Circle-head street figures and flat box facades keep direction, visuals, and asset use short of the craft camp and church already hold.
- The tray estate keeps the estate short of a finished place beside camp and church.
- Phone labels over mountains and places keep world design short of a land the House can read.
- Arranged Match cutting the next suitor keeps navigation short of a clean return on every played surface.

Leave any of those out and the next grade can stay under 95. Include them.

The nameplate lift already landed. Keep it. Do not spend this slice moving a plate that already leaves the ruin and the chapel readable.

---

## 4. Ship slice

Each item is a played result. Keep the slice shippable: same street, same rooms, same map sprites, same cave actions, same Signature dock.

### 4.1 Phone map labels leave the landmarks visible

**Live:** Phone labels stay readable in full. They still pile on the founding view and around a crowded town. **Chapel of Aurel · Stonevale** sits on the chapel. Around Dunvale and Goldvale, ruin labels sit over the mountain cluster and the places. `Render.drawQueuedPlaceLabels` lifts a label, then tries nearby offsets. When no clear seat fits, a later seat can land on a sprite or a mountain. Desktop keeps the same density around Kingsreach, with more room between some names.

**Ship:**

- On a phone view, labels leave the ruin, chapel, town, estate, and mountain landmarks visible.
- Keep the full names, including the chapel town.
- A crowded town view, including a mountain town like Highwatch or Goldvale, keeps those landmarks visible under the names.
- Desktop glance keeps the same readable names and the same visible landmarks.
- Keep labels on the map. Keep the collapsed nameplate above the nearby ruin and chapel.

**Played check:** Open the phone map around a town with a nearby ruin, chapel, and mountains. The names stay full. The landmarks stay visible under those names. Repeat a desktop glance.

### 4.2 A peace street belongs beside camp and church

**Live:** `TownView.placePeople` draws residents through the lane. `TownView.buildings` draws box rows with repeated windows. Ashvale, Longmere, Goldvale, and desktop Wolfvale show the night lane, lamps, stalls, goods, and a far well. The residents stay circle-head block figures. The facades stay flat. Camp still fills the phone as night, fire, and hands. The church still fills the phone as stone, glass, and altar light.

**Ship:**

- Keep the night lane, the lamps, the stalls, the far well, and the goods.
- Street residents read as people beside camp and church: heads, bodies, and stance at phone scale.
- Facades read as finished buildings beside camp and church: depth, material, and openings that belong on a night street.
- Keep the hum only when the drawn street looks busy. A thin street stays thin copy. A quiet street stays quiet copy.
- Desktop glance uses the same street finish and the same copy rule.
- Keep tap-to-talk, the named buildings, Leave City, and the honest thin and quiet lines.

**Played check:** Enter three peace towns on phone. Each street shows finished residents and facades through the lane, and the City Menu hums. Force one thin street and one quiet street. Those menus keep the thin and quiet copy. Repeat one town on desktop.

### 4.3 The estate reads as a finished place beside camp and church

**Live:** `PackArt.drawEstateRoom` draws a larger stone hall with tall windows, a hearth, a bench, a cabinet, and a banner. The upgrade sheet sits under that picture. The hall is larger than the 84 pass. Camp and church still fill the phone as places a player stands in. The estate stays a tray illustration.

**Ship:**

- The estate reads as a finished place beside camp and church: a hall a player can stand in, with depth, light, stone or timber, banner, and hearth at a size that belongs with those scenes.
- Keep the three rooms tellable apart. Tavern and potions can keep their current finish.
- Keep the estate upgrade sheet, the banner, `Buy · 25g`, and the Signature tray. Canvas rooms are enough.

**Played check:** Open the estate on phone and on the desktop glance. The hall reads as a finished place beside camp and church. The upgrade sheet stays.

### 4.4 Arranged Match keeps the next suitor clear of the dock

**Live:** After Lead, an unmarried heir meets Arranged Match. Alan and Gimdis show in full. The third suitor card sits under the dock. Only the top of that portrait stays visible. Boss’s Stormvale match cut the card the same way.

**Ship:**

- On 390×844, every suitor card on Arranged Match stays clear of the dock, including the next suitor below the fold of the first screen.
- Keep three suitors, the match copy, `Marry · 30g`, and the Signature dock.
- Keep the named heir, the handover beat, and **House stash** after the match path.

**Played check:** Reach Arranged Match on phone after Lead. Each suitor card, including the next suitor, stays clear of the dock. The match can be read and chosen.

---

## 5. Must-haves

- Signature FAB stays the path.
- Named heir, no death picker, class kits, class-locked stash, no auto-wear.
- Potions `Buy · 25g`. Try on idle. Rare-first only when that stall has Rare+.
- Years Turn leftover list. Lead primary. House stash after Lead.
- The third brief’s landed checks stay landed, including the dusk map, the night lane, the hum rule, the thin and quiet copy, the larger estate picture, distinct chapel masses, the lifted ruin and chapel nameplates, one world-inventory close, the full Defend caption, biome floors, the cave room, and the LOCATION wing town.
- Each section 4 played check can be done on phone 390×844.
- Desktop glance still shows the street finish and a readable map.

## 6. Must-nots

- No new shop, no second navigation language, no combat rewrite, no new cave or church system.
- No death picker, no inheritance picker, no auto-wear.
- No Recruit action for invented street strangers.
- No reship of the dusk map, night lane, hum rule, thin and quiet copy, tavern and potions rooms, larger estate picture, larger ruins, distinct chapel masses, lifted nameplates, one world close, full Defend caption, biome floors, larger battle figures, the cave room, the LOCATION wing, map-label clipping, HUD place wrap, Market title wrap, skill ellipsis, Years Turn year lag, Last Stand Skip, or the design page as if those checks failed.
- No treating a fresh map without cave marks as a missing cave sprite.
- Keep the Black Spire at its current landmark scale.
- Judge ruin and chapel sprites from one tile away, with the party off the place. Keep the collapsed nameplate off those marks.
- Arena floor color stays with the biome.
- Keep the Years Turn age row out of this slice. Both ages stay readable, with the second age wrapping under the arrow. The match card remains the navigation cut to ship.

## 7. Defaults if Manager does not want another design round

1. **Labels:** keep full names, and leave the landmarks visible on a crowded phone view.
2. **Street:** keep the night lane and the honest copy; finish the residents and the facades beside camp and church.
3. **Estate:** a finished hall place beside camp and church, under the same upgrade sheet.
4. **Arranged Match:** keep every suitor card clear of the dock.

## 8. Handoff

Manager Matty should ship section 4 on this branch, keep every lock in section 1, and leave Boss Matty a played realm: phone labels that leave the landmarks visible, a night street whose residents and facades belong beside camp and church, an estate that reads as a finished place, and Arranged Match with the next suitor clear of the dock.

Acceptance stays 95 or higher. Chatty Matty did not change game code.
