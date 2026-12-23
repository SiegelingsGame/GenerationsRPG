# Chatty Matty direction brief 2

**For:** Manager Matty  
**From:** Chatty Matty  
**Game:** Generations  
**Branch:** `cursor/chatty-matty-systems-5a97`  
**PR:** https://github.com/SiegelingsGame/GenerationsRPG/pull/29  
**Build under grade:** `ef7518a`  
**Grade commit:** `e11c6e0`  
**Date:** 23 December 2026  
**Grade packet:** `docs/BOSS_MATTY_GRADE_DIRECTION_2.md` (82, FAIL)  
**Prior brief:** `docs/CHATTY_MATTY_DIRECTION_BRIEF.md`  
**Rubric:** `docs/BOSS_MATTY_DIRECTION_RUBRIC.md`  
**Bar:** 95 or higher  
**Pass:** ship brief only. Game code was not edited. This brief is left uncommitted.

Stay inside Generations. Keep the Signature FAB, the named heir, no death picker, class kits, class-locked stash gear, and no auto-wear of inherited gear.

The first brief checks mostly landed. Do not reship those checks as if they were unfinished. A passed check is not the finish. This slice is the played finish that still holds the six-area grade under 95.

Read first: `docs/BOSS_MATTY_GRADE_DIRECTION_2.md`, `docs/MANAGER_MATTY_DIRECTION_BRIEF_REVIEW.md`, `docs/MANAGER_MATTY_DIRECTION_BUILD_NOTES.md`, `docs/signature-trays.md`.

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
- Phone map labels stay readable. Chapel labels keep the town. Ruin names stay distinct. Market titles keep the town. Skill cards keep the full short description. Arranged Match keeps the next suitor above the dock. Last Stand Skip stays clear of the banner. `docs/DESIGN.md` keeps the named heir, the 64 map, and the class-wing fight.
- Standing at a chapel, the HUD place wraps and keeps the full name and town. The first brief landed that wrap.
- The Black Spire already reads as a landmark. Do not shrink it.
- A fresh map without cave marks still follows discovery. Town inventory **Back** and **Close** stays the nested path.
- Working founding, Market, battle, House, Lead, handover, and House stash are the working loop.

---

## 2. Live recheck on this build

Phone 390×844, with a desktop glance at 1280×800. Game http://127.0.0.1:8770. These shots are from this pass.

- Mistwick shows one figure, two stalls, and a long empty lane. The City Menu says **The street hums with trade and gossip.**  
  `/opt/cursor/artifacts/chatty/direction2-street-Mistwick.png`  
  `/opt/cursor/artifacts/chatty/direction2-menu-Mistwick.png`
- Northmere shows four nearer figures and stalls. The lane still recedes into empty tile. The menu says the street hums.  
  `/opt/cursor/artifacts/chatty/direction2-street-Northmere.png`  
  `/opt/cursor/artifacts/chatty/direction2-menu-Northmere.png`
- Coldholm shows two stalls and no people. The menu says **Stalls and goods stand along the lane, and the street is quiet.** Desktop Highwick shows the same empty stall street.  
  `/opt/cursor/artifacts/chatty/direction2-street-Coldholm.png`  
  `/opt/cursor/artifacts/chatty/direction2-menu-Coldholm.png`  
  `/opt/cursor/artifacts/chatty/direction2-desktop-street.png`  
  `/opt/cursor/artifacts/chatty/direction2-desktop-menu.png`
- Tavern, potions, and estate tell apart. They are flat canvas rooms: oval tables, a bottle row, a banner and bench. Potions stay `Buy · 25g`. The estate sheet stays.  
  `/opt/cursor/artifacts/chatty/direction2-tavern.png`  
  `/opt/cursor/artifacts/chatty/direction2-potions.png`  
  `/opt/cursor/artifacts/chatty/direction2-estate.png`
- **Ruins near Kingsstead** and **Ruins near Elmhollow** have names. On the phone map the Elmhollow mark is a small gray cluster. One tile from **Ruins near Stonevale west** and **Ruins near Stonevale south**, each mark stays a small stone pile beside the party, smaller than a town house.  
  `/opt/cursor/artifacts/chatty/direction2-ruins.png`  
  `/opt/cursor/artifacts/chatty/direction2-ruins-away-0.png`  
  `/opt/cursor/artifacts/chatty/direction2-ruins-away-1.png`
- Chapel labels carry the town. One tile from the church, **Chapel of Aurel · Sunvale** and **Chapel of Oss · Fairmere** both read as a small hall and one tower. **Chapel of Kethran · Stoneport** and **Chapel of Kethran · Stonewick** both read as two gray pillars. The labels differ. The buildings of one mass do not.  
  `/opt/cursor/artifacts/chatty/direction2-chapel-away-1.png`  
  `/opt/cursor/artifacts/chatty/direction2-chapel-away-hall-b.png`  
  `/opt/cursor/artifacts/chatty/direction2-chapel-away-twin-a.png`  
  `/opt/cursor/artifacts/chatty/direction2-chapel-away-twin-b.png`
- Standing at the chapel, the HUD place wraps the full name. **Chapel of Sylwen · Goldstead**, **Chapel of Kethran · Elmhollow**, **Chapel of Mirya · Saltfell**, and **Chapel of Mirya · Stonevale** each keep the town on the second HUD line. The map labels on those views stay full. The ellipsis on the Sylwen and Kethran shots sits on the LOCATION wing: **Chapel of Sylwen ·…** and **Chapel of Kethran ·…**. A shorter town can still fit the wing: **Chapel of Mirya · Saltfell** and **Chapel of Mirya · Stonevale** wrap there in full. The HUD place does not clip.  
  `/opt/cursor/artifacts/chatty/direction2-chapel-sprite-0.png`  
  `/opt/cursor/artifacts/chatty/direction2-chapel-sprite-1.png`  
  `/opt/cursor/artifacts/chatty/direction2-chapel-sprite-2.png`  
  `/opt/cursor/artifacts/chatty/direction2-chapel-hud-stand.png`  
  `/opt/cursor/artifacts/chatty/direction2-chapel-away-twin-a.png`
- The phone and desktop maps are bright grass, blue water, and tidy roads beside gothic trays.  
  `/opt/cursor/artifacts/chatty/direction2-world.png`  
  `/opt/cursor/artifacts/chatty/direction2-desktop-world.png`
- Bard Tobly’s fight shows small figures on the green grid. Inspire and Rally show the full short description. Attack and Defend stay on the wings.  
  `/opt/cursor/artifacts/chatty/direction2-battle.png`
- The opened cave is **A Clear Spring**, a text card with a small mouth banner. **Drink and rest** stays on the FAB.  
  `/opt/cursor/artifacts/chatty/direction2-cave.png`
- World inventory for Wilina shows **Close Menu** and **Close**.  
  `/opt/cursor/artifacts/chatty/direction2-inventory-world.png`

Boss also played Stonefell with one figure and the hum, Longvale with a fuller street and a receding lane, and desktop Northhollow with stalls and no people. This pass found the same street, room, ruin, chapel, map, battle, cave, and inventory misses on a fresh House.

---

## 3. Why these stay in the slice

The 82 grade is the six-area average. Gameplay 86, Direction 84, Visuals 79, Navigation 84, Asset use 76, World design 82.

Sparse streets, crude rooms, small ruins, and look-alike chapels would still fail even if the four leftovers stayed out. Those leftovers still hurt the played realm, and Boss counted them:

- The bright map keeps direction out of the band that asks map, street, camp, church, and succession to share one tone.
- Small battle figures, crude rooms, tiny ruins, look-alike chapels, and the cave card keep visuals and asset use short of a shared finish.
- World inventory **Close Menu** and **Close** keeps navigation in the doubled-close band.

Leave any of those out and the next grade can stay under 95. Include them.

The HUD place already wraps a chapel name. A LOCATION wing that drops the town still leaves the place name unfinished on the dock the player reads. Include that wing with the doubled close.

---

## 4. Ship slice

Each item is a played result. Keep the slice shippable: same street, same rooms, same map sprites, same cave actions, same Signature dock.

### 4.1 A peace street looks inhabited, and the hum matches a busy street

**Live:** `TownView.placePeople` draws the town’s adults. `TownView.tradeProps` always draws two peace stalls. `TownView.streetMood` says the street hums when any resident and any stall are present. Mistwick has one resident and still hums. Coldholm and desktop Highwick have stalls and no people. Northmere has four figures, and the far lane is still empty.

**Ship:**

- A peace street at phone scale shows several readable people along the near and middle lane, with trade through the view.
- Every live town keeps enough residents that the street can show that crowd. Do not add a Recruit action for a person who is not a town resident.
- Put people, goods, or street life through the middle of the view, including a street that already shows four figures at the front.
- Peace copy says the street hums only when the drawn street looks busy: several people and visible trade. One figure and two stalls is a thin street. Stalls and no people stay a quiet street.
- Desktop glance uses the same rule. A stall street with no people stays uninhabited.
- Keep tap-to-talk, the named buildings, the darker street, and Leave City. War, famine, and golden copy stay tied to those eras.

**Played check:** Enter a peace town that currently shows one resident, and a peace town with no residents. On phone, both streets show several people and trade through the lane. Open the City Menu. The hum appears only on the busy street. Repeat one thin town on desktop.

### 4.2 Tavern, potions, and the estate share the finish of camp and church

**Live:** `PackArt.drawTavernRoom`, `drawMarketRoom`, and `drawEstateRoom` tell the three places apart with flat fills and simple shapes. Camp is night, fire, and hands. The chapel is stone, glass, and altar light.

**Ship:**

- Keep the three rooms tellable apart at a glance.
- Raise the finish so each room has depth, light, and material: tavern wood and warm lamp light, potion stall cloth and glass, estate stone or timber, banner, and hearth.
- The pictures should sit with the chapel and camp as finished places.
- Canvas rooms are enough. Keep `Buy · 25g`, the estate upgrade sheet, and the Signature tray. Do not add a second menu.

**Played check:** Open tavern, Market potions, and the estate on phone. The three rooms tell apart, and each reads as a finished place beside the chapel and camp.

### 4.3 Ruin sprites read as ruins at phone map scale

**Live:** `Render.drawRuins` varies three small gray clusters. Names such as **Ruins near Stonevale west** work. One tile from the mark, the ruin is still a small stone pile beside the party.

**Ship:**

- At default phone zoom, a ruin reads as a ruined place: broken stone, a footprint closer to a town house than to a tree clump, and a silhouette that still varies.
- Keep the place name on the map, the HUD, and the Explore card. Cleared ruins stay readable as cleared.
- Do not add a new ruin crawl.

**Played check:** Stand one tile from a named ruin on phone so the mark is visible, then look at a second ruin in the same view. Each mark reads as a ruin before the card is the only clue. The names stay distinct.

### 4.4 Two chapels read as different churches

**Live:** `Render.drawChurch` has three hall-and-tower kinds and a small god-glass dot. Labels carry the town. One tile from the church, two hall-and-tower chapels look alike, and two two-pillar chapels look alike.

**Ship:**

- At phone close zoom, two chapels in one view read as different churches even before the labels. Change the mass: tower side, roof, hall width, or a second tower. Keep the god glass large enough to see.
- A cathedral stays the larger town church.
- Keep `Chapel of {god} · {town}` on the map. The interior can keep the god name.
- Do not add a new church system.

**Played check:** Open two chapel views on phone from one tile away, so the building is visible beside the party. Include two chapels of the same god if the world has them. The buildings look different. The labels still name the town.

### 4.5 The world map sits with the gothic trays

**Live:** After founding, the phone and desktop maps are bright grass, blue water, and pale roads. The HUD, dock, camp, and church stay dark.

**Ship:**

- Darken the map tone toward the trays, camp, and church. Keep biomes, roads, rivers, and coast readable.
- Towns, ruins, chapels, the estate, and the Spire stay findable on that darker map.
- Do not replace the landscape renderer. Do not hide labels to darken the view.

**Played check:** After founding, the phone map reads as the same realm as the gothic HUD. Desktop glance keeps that tone. Places and labels stay readable.

### 4.6 Battle figures read at phone scale

**Live:** The road fight shows small figures on the isometric grid. The tray, Rare line, and full skill text already work.

**Ship:**

- On 390×844, party and enemy figures read as fighters, large enough to tell apart at a glance.
- Keep the arena, the tray, Attack or the class strike, Defend, and the full skill descriptions.
- Do not rewrite combat.

**Played check:** Open a phone fight. The figures read at a glance. Skill cards still show the full short description.

### 4.7 The opened cave is a room

**Live:** `Crawl.room` opens a text card. **A Clear Spring** shows a small mouth banner, the room line, and the actions. The FAB carries the primary.

**Ship:**

- Entering a cave opens a room the player can see: dark stone, and the current room’s subject, such as the spring, the chest, or the dark ahead.
- Keep the same actions, Turn back, and the Signature tray. Drink and rest, Open it, and Attack stay reachable.
- Do not add a new cave system. A fresh map without cave marks still follows discovery.

**Played check:** Enter a cave on phone. The first room reads as a room, with the subject of that room on screen. The primary action and Turn back still work.

### 4.8 World inventory returns on one close, and the LOCATION wing keeps the chapel town

**Live:** World inventory shows **Close Menu** on the left wing and **Close** on the right. Town inventory keeps **Back** and **Close**. Standing at **Chapel of Kethran · Stoneport**, the HUD wraps the full name and the LOCATION wing reads **Chapel of Kethran ·…**.

**Ship:**

- World inventory returns on one close. The left wing says **Close**, or the second close leaves the dock.
- Town inventory keeps **Back** and **Close**.
- On the world map, the LOCATION wing keeps the full place name, including the town on a chapel. The HUD place may keep wrapping.
- Keep the Signature FAB. Do not add a second navigation language.

**Played check:** Open inventory from the world map on phone. The dock shows one close. Open inventory from a town. Back and Close stay. Stand at a chapel whose name is longer than **Chapel of Mirya · Saltfell**. The HUD place and the LOCATION wing both show the town.

---

## 5. Must-haves

- Signature FAB stays the path.
- Named heir, no death picker, class kits, class-locked stash, no auto-wear.
- Potions `Buy · 25g`. Try on idle. Rare-first only when that stall has Rare+.
- Years Turn leftover list. Lead primary. House stash after Lead.
- The first brief’s landed checks stay landed, including the HUD place wrap.
- Each section 4 played check can be done on phone 390×844.
- Desktop glance still shows an inhabited street rule and a readable map.

## 6. Must-nots

- No new shop, no second navigation language, no combat rewrite, no new cave or church system.
- No death picker, no inheritance picker, no auto-wear.
- No Recruit action for invented street strangers.
- No reship of map-label clipping, HUD place wrap, Market title wrap, skill ellipsis, Years Turn year lag, Last Stand Skip, or the design page as if those checks failed.
- No treating a fresh map without cave marks as a missing cave sprite.
- No shrinking the Black Spire.
- No judging ruin size or chapel silhouette from a shot where the party stands on the place.

## 7. Defaults if Manager does not want another design round

1. **Street:** at least three readable residents on a peace street, spread through the lane; hum only when that street looks busy.
2. **Empty towns:** give founding towns enough residents that the street can show that crowd.
3. **Rooms:** keep the three distinct pictures, and add light, depth, and material.
4. **Ruins:** scale the varied sprites up to a town-house footprint.
5. **Chapels:** stronger silhouette and god glass, readable from one tile away at close phone zoom.
6. **Map:** darken terrain toward the HUD, keep biomes readable.
7. **Battle:** scale figures up on phone.
8. **Cave:** a room scene with the current card’s actions.
9. **World inventory:** left wing **Close**.
10. **LOCATION wing:** keep the full chapel name, including the town.

## 8. Handoff

Manager Matty should ship section 4 on this branch, keep every lock in section 1, and leave Boss Matty a played realm: busy peace streets with honest copy, finished rooms, ruins and chapels that read as places, a map that sits with the trays, battle figures that read on phone, a cave room, one world-inventory close, and a LOCATION wing that keeps the chapel town.

Acceptance stays 95 or higher. Chatty Matty did not change game code.
