# Chatty Matty direction brief

**For:** Manager Matty  
**From:** Chatty Matty  
**Game:** Generations  
**Branch:** `cursor/chatty-matty-systems-5a97`  
**PR:** https://github.com/SiegelingsGame/GenerationsRPG/pull/29  
**Date:** 22 December 2026  
**Grade packet:** `docs/BOSS_MATTY_GRADE_DIRECTION.md` (71, FAIL)  
**Rubric:** `docs/BOSS_MATTY_DIRECTION_RUBRIC.md`  
**Bar:** 95 or higher  
**Pass:** ship brief only. Game code was not edited. This brief is left uncommitted.

Stay inside Generations. Keep the Signature FAB. Keep the named heir, no death picker, class kits, and class-locked gear in the House stash. Do not auto-wear inherited gear.

Read first: `docs/BOSS_MATTY_GRADE_DIRECTION.md`, `docs/MANAGER_MATTY_DIRECTION_REVIEW.md`, `docs/CHATTY_MATTY_DIRECTION_NOTE.md`, `docs/DESIGN.md`, `docs/signature-trays.md`.

---

## 1. What already holds

The wow pass at 96 and the cycle locks still play. Do not trade them for this slice.

- Market stays Potions / Buy / Sell. Potions stay `Buy · 25g`. Buy idle stays **Try on**. A selected Buy row stays `Buy · Ng`. A selected Sell row stays `Sell · Ng`.
- When that stall has Rare+, page 1 leads with it. A short last page is fine. A town with no Rare+ may lead with Uncommon.
- Rarity color, Rare+ names, affixes, Rare try-on rim and pip, battle Rare line, and floats stay.
- Attack or the class strike, and Defend, stay on the battle wings. Skill cards stay on the tray.
- Years Turn Skip still ends on **What the last head left**. The finish primary stays `Lead as {heir}`.
- After Lead, the world wing may still become **House stash**. Heir slots stay empty. Inherited gear stays in the stash.
- Named heir, no death picker, rarity distinct from tier, buy/sell, Rare+ fight hooks, Signature FAB, and save/load rarity stay.
- A fresh map without cave or camp marks still follows discovery. Town inventory **Back** and **Close** stays the nested path.
- Working founding, Market, battle, House, Lead, and House stash are the working loop. This slice is the played finish around that loop.

---

## 2. Live recheck on this build

Phone 390×844, game http://127.0.0.1:8770. Game code is still the wow ship. These shots confirm the misses Boss graded.

- Ashport street: three small figures, pale lane, beige walls. City Menu still says the street hums with trade and gossip.  
  `/opt/cursor/artifacts/chatty/direction-town-street.png`  
  `/opt/cursor/artifacts/chatty/direction-town-menu.png`
- Phone world: **Ruins**, **Chapel of Aurel**, **Kingswick**, and **Stonehaven** clip. Labels crowd the estate. The estate card sits on the House. This world repeats **Chapel of Mirya** and **Chapel of Aurel**.  
  `/opt/cursor/artifacts/chatty/direction-world.png`
- Tavern, Market potions, and the estate still read as one rug room. Potions title reads **Ashpor...**. Estate title reads **Your E...**.  
  `/opt/cursor/artifacts/chatty/direction-tavern.png`  
  `/opt/cursor/artifacts/chatty/direction-potions.png`  
  `/opt/cursor/artifacts/chatty/direction-estate.png`
- Buy header reads **Ashpor...**. The FAB still says **ASHPORT MARKET**. Buy still leads with **Rare Crystal Orb**.  
  `/opt/cursor/artifacts/chatty/direction-market-title.png`
- Ruins still share one broken tower and the word **Ruins**. A chapel close-up is still one tower; the card carries **Chapel of Mirya**.  
  `/opt/cursor/artifacts/chatty/direction-ruins.png`  
  `/opt/cursor/artifacts/chatty/direction-chapel.png`
- Black Spire close-up is still a purple speck on dark water. Header and card carry the name.  
  `/opt/cursor/artifacts/chatty/direction-spire.png`
- Years Turn mid-skip: modal **814**, HUD **Spring 828**. After Skip both read 828 and the FAB reads **Lead as Isaia**.  
  `/opt/cursor/artifacts/chatty/direction-years-turn.png`  
  `/opt/cursor/artifacts/chatty/direction-years-turn-skip.png`
- After Lead, Bard Isaia’s stash shows 5 pieces, 1 fit, and bows locked **other class**. No handover beat names the kit. This run’s leftover pieces were Common. Boss’s Rare 0-fit sheet is the same thin handover.  
  `/opt/cursor/artifacts/chatty/direction-heir-stash.png`
- Ranger Wilias: **Aimed Shot** reads `200% damage with a much higher chance t…`. **Volley** reads `Rain arrows on every enemy for 70%…`. Attack and Defend stay on the wings.  
  `/opt/cursor/artifacts/chatty/direction-battle-skills.png`
- Arranged Match shows Drath in full. The next suitor is cut by the dock.  
  `/opt/cursor/artifacts/chatty/direction-arranged-match.png`
- Last Stand: **Skip** sits on the battle banner beside **R1**, and **Esc to skip** crowds the Skip corner.  
  `/opt/cursor/artifacts/chatty/direction-opening-skip.png`

`docs/DESIGN.md` still says choose an heir, a 44×44 map, and a Signature Skill. Live succession names the heir. Live `WORLD_SIZE` is 64. Live battle uses class wings plus class skill cards.

---

## 3. Ship slice

Each item is a played result. A working tray is not the finish.

### 3.1 Town street looks inhabited, and the menu copy matches the street

**Live:** `TownView.placePeople` can place residents, and the peace greet in `TownView.greet` always says `The street hums with trade and gossip.` The Ashport shot shows three small figures far down a pale lane.

**Ship:**

- Draw the town’s actual residents large enough to read on 390×844, nearer the camera, not only as specks at the vanishing point. Keep tap-to-talk.
- Give the peace street visible trade: stalls, goods, smoke, or hanging signs, so the lane looks used when several residents are out.
- Keep war, famine, and golden copy tied to that era’s street. Peace copy may keep the hum only when the street shows people and trade. If the drawn street is thin, the City Menu says what the street shows.
- Darken the street toward the gothic trays, camp, and church. Keep the perspective street, the named buildings, and Leave City on the right wing.
- Do not invent recruitable strangers who are not town residents.

**Played check:** Enter a peace town. The street shows residents and trade at phone scale. Open the City Menu. The sentence matches that street.

### 3.2 Phone map labels stay readable

**Live:** Landscape labels in `Render` sit at a fixed offset with no collision pass. Names clip at the phone edge. The estate card covers **House {name}**. Repeated gods make **Chapel of Aurel** appear more than once with the same string.

**Ship:**

- On 390×844, every on-screen town, estate, chapel, ruin, shrine, and Spire label stays inside the view. No clipped last letters.
- Labels do not stack on the estate sprite, the estate card, or each other. Nudge or hide the covered label; do not drop the place.
- Repeated chapel names are distinguishable. `Church.nameFor` already knows the town. Use that town on the map label, for example `Chapel of Mirya · Ashport`. The church interior can keep the god name.
- Keep the Signature side buttons. Labels stay clear of Map, Journal, Party, and House.

**Played check:** After founding, the phone map shows the estate and nearby names. Each visible label can be read in full. Two chapels of the same god do not share one identical map label. Desktop glance at 1280×800 does not reintroduce the pile.

### 3.3 Tavern, Market potions, and the estate read as different places

**Live:** `UI.showTavern`, Market potions, and `UI.showEstate` all call `WorldArt.room` / `PackArt.room`. Prop plans and captions differ. The played pictures still share one carpet, one yellow rug, and shelves.

**Ship:**

- Tavern, potions, and estate must be tellable apart at a glance on phone, without reading the caption.
- Tavern: common room, tables, cups, warm light.
- Potions: stall counter, bottles, trade goods. Keep `Buy · 25g`.
- Estate: House hall, banner or hearth, seat of the House. Keep the upgrade sheet.
- Canvas rooms are enough. Do not add a second menu. Buy and Sell may keep the shorter stall banner the wow pass allowed.

**Played check:** Open tavern, Market potions, and the estate in one town visit. The three pictures read as three places.

### 3.4 Ruins and chapels do not collapse into one sprite and one name

**Live:** Founding ruins in `js/world.js` get `feature = 'ruins'` and no `ruinOf`, so the map label is **Ruins**. `Render.drawRuins` is one broken tower. `Render.drawChurch` is one hall and bell tower. Fallen towns already set `ruinOf`.

**Ship:**

- Give each founding ruin a stable place name, from the nearest town or a generated ruin name. Fallen-town ruins keep `Ruins of {town}`. The map label, HUD place, and Explore card use that name.
- Vary the ruin sprite so two ruins in one phone view are not the same tower. Cleared ruins stay readable as cleared.
- Vary chapel and cathedral silhouettes enough that two churches in one view are not one sprite. Keep the god glass. Cathedral remains the larger town church.
- Do not add a new ruin crawl or a new church system.

**Played check:** On the phone map, two ruins show different names or silhouettes. Two chapels show different names, and they do not share one identical tower.

### 3.5 The Black Spire reads as a landmark at map scale

**Live:** `Render.drawSpire` is a narrow dark shaft with a small purple glow. On the phone map the card carries **The Black Spire**.

**Ship:**

- At default phone zoom, when the Spire tile is in view, the tower reads as a landmark: taller and wider than a town house, with a readable shaft, crown, and crown light.
- The map label **The Black Spire** stays on the sprite and stays inside the phone view.
- Keep Explore / Pass through. Do not move the Spire off its far tile.

**Played check:** Travel until the Spire tile is on the phone map. The tower is readable before the card is opened.

### 3.6 Years Turn shows one year on the modal and the HUD

**Live:** `Game.succession` runs `performTimeskip` before `UI.timeline`. The HUD `year()` is already the destination. The modal animates from `d.startYear`. Recheck: modal **814**, HUD **Spring 828**.

**Ship:**

- While the skip runs, the modal year and the HUD season-year are the same year.
- The HUD may follow the modal year, or both may stay on the death year until the skip commits. They may not disagree.
- Skip still jumps to the finish. After finish, modal, HUD, **What the last head left**, and `Lead as {heir}` agree.
- Do not add a death picker.

**Played check:** Start Years Turn and watch two mid-skip frames. Modal year and HUD year match on each frame. After Skip they still match.

### 3.7 After Lead, a class-locked Rare kit gets a handover beat

**Live:** `Equip.inheritHeadGear` moves worn gear to the stash and does not auto-wear. `Equip.canWear` locks the wrong class as **other class**. After Lead, an unmarried adult heir goes straight to Arranged Match. The stash later shows the fit count. Boss played Warrior Silwen, **0 fit**, Rare pieces locked. This recheck’s Bard stash is the same thin sheet with Common locks.

**Ship:**

- After Lead, if any inherited Rare+ piece fails `Equip.canWear` for the new head, show one handover beat before the heir is left with the stash count alone.
- The beat names the heir, the class, and each locked Rare+ piece, and says the piece stays in the House stash. Example shape: `{Heir} cannot wear {Rare piece}. It stays in the House stash.`
- The lock stays. Do not auto-wear. Do not open a picker. Do not sell or destroy the piece.
- If Arranged Match follows, the beat comes first, then the match. The House stash wing can still appear after the match.
- If every inherited Rare+ piece fits, skip this beat. A Common lock alone does not need a new screen, but the Rare mismatch must not land as a bare **0 fit** sheet.
- Keep heir slots empty.

**Played check:** Lead a heir whose class cannot wear the last head’s Rare kit. The handover names that mismatch. The stash still locks the piece as other class. The heir is not wearing it.

### 3.8 Phone Market titles keep the town name

**Live:** `UI.showMarket` sets the title to `{town.name} Market`. `.scr-title b` ellipsizes. Ashport reads **Ashpor...** on Potions and Buy. The FAB keeps the full name.

**Ship:**

- On 390×844, Potions, Buy, and Sell headers show the full `{Town} Market` title, including a longer town name.
- Wrap or shrink the title. Do not drop the town name. Do not hide the gold pill.
- The same header rule may also keep **Your Estate** fully visible. Market titles are the required check.

**Played check:** Open Market in a town whose name is at least as long as Ashport. The header reads the full town name plus Market.

### 3.9 Phone battle skill cards show the full short description

**Live:** Skill buttons use `{cost} focus · {A.desc}`. Phone CSS clamps that small text to two lines. Aimed Shot and Volley ellipsize. Boss also saw Heavy Blow and Shield Wall cut.

**Ship:**

- On 390×844, each visible class skill card shows the whole `GD.ABILITIES` short description.
- Let the card grow, or drop the two-line clamp. Do not rewrite the skill text to fit the clamp.
- Keep Attack or the class strike, and Defend, on the wings. Keep focus cost on the card.
- Check a Warrior turn for Heavy Blow and Shield Wall, and a Ranger turn for Aimed Shot and Volley.

**Played check:** Open a phone fight. Every skill card on that turn shows its full short description, with no ellipsis.

### 3.10 Arranged Match shows the next suitor above the dock

**Live:** `Game.matchmaker` draws three full portrait cards. On phone the first suitor fits and the next portrait is cut by the Signature dock.

**Ship:**

- After Lead, the Arranged Match sheet shows the next suitor above the dock: portrait or name, readable without the dock covering it.
- Keep three suitors, Marry, and Decline for now. Paging or shorter cards are both fine.
- Keep the match on the Signature tray. Do not add a second match menu.

**Played check:** After Lead, open Arranged Match on phone. The next suitor is visible above the dock before scrolling past the first card.

### 3.11 Opening Skip sits clear of the Last Stand banner

**Live:** `.opening-cutscene .oc-chrome` pins **Skip** to the top-right. On Last Stand that corner is the battle banner, **R1**, and **Esc to skip**.

**Ship:**

- During Last Stand, **Skip** sits clear of the battle banner, the R1 badge, and the Esc hint.
- Skip still skips. Esc still skips. The chronicle caption can keep Skip where it already fits, as long as Last Stand is clear.
- Do not remove the opening.

**Played check:** Start Random Lineage and wait for **The Last Stand**. Skip does not cover the banner, R1, or Esc to skip.

### 3.12 `docs/DESIGN.md` describes the live game

**Ship:** Update the written page to the played game. Do not change the live rules to match the old page.

- Core loop and §4: the heir is named by custom, the designated heir or else the eldest of the blood. There is no death picker and no regency pick.
- §7b: new worlds are 64×64. The later living-map line already says 64; the 44×44 line must match it.
- §8: the fight uses class wings, Attack or the class strike such as Strategize or Arcane Bolt, plus Defend, and class skill cards. The old Signature Skill by highest stat is not the live main action.
- Prototype checklist: succession is the named heir and the timeskip, not heir choice.

**Played check:** The design page matches named-heir succession, the 64 map, and the class-wing fight.

---

## 4. Must-haves

- Signature FAB stays the path. Town and camp still enter collapsed.
- Named heir, no death picker, class kits, class-locked stash, no auto-wear.
- Wow Market, Rare+ fight hooks, Years Turn leftover list, and Lead primary stay.
- Each section 3 played check can be done on phone 390×844.
- Desktop glance at 1280×800 still shows readable map labels and a Market title.

## 5. Must-nots

- No new shop, no second navigation language, no combat rewrite.
- No death picker, no inheritance picker, no auto-wear.
- No fake street residents who can be recruited.
- No hiding Rare+ affixes, rarity color, or skill names to make room.
- No treating a fresh map without cave marks as a missing cave sprite.
- World inventory **Close Menu** and **Close** is a leftover doubled close. It is outside this slice. Town inventory keeps **Back** and **Close**.

## 6. Defaults if Manager does not want another design round

1. **Street:** nearer residents plus peace stalls; copy follows the drawn street.
2. **Chapel map label:** `Chapel of {god} · {town}`.
3. **Ruin name:** `ruinOf` when set, otherwise `Ruins near {nearest town}`.
4. **Years Turn clock:** HUD follows the modal year until the skip finishes.
5. **Handover beat:** one Signature card after Lead, only when an inherited Rare+ piece does not fit; then Arranged Match if the heir is unmarried.
6. **Market title:** wrap the header so the town name stays.
7. **Skill cards:** remove the phone two-line clamp.
8. **Arranged Match:** shorter cards or one suitor page, with the next suitor visible above the dock.
9. **Opening Skip:** move Skip below the Last Stand banner.

## 7. Handoff

Manager Matty should ship section 3 on this branch, keep every lock in section 1, and leave Boss Matty a played realm: an inhabited street, a readable phone map, three different rooms, named ruins and chapels, a Spire that reads at map scale, one Years Turn year, a Rare handover beat, full Market titles, full skill text, a visible next suitor, a clear Last Stand Skip, and a design page that matches the live named heir, the 64 map, and the class-wing fight.

Acceptance stays 95 or higher. Chatty Matty did not change game code.
