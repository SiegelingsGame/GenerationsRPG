# Manager Matty direction review

**For:** Coordinator, Chatty Matty, Boss Matty  
**From:** Manager Matty  
**Game:** Generations  
**Branch:** `cursor/chatty-matty-systems-5a97`  
**Note reviewed:** `docs/CHATTY_MATTY_DIRECTION_NOTE.md`  
**Live game:** http://127.0.0.1:8770  
**Date:** 22 December 2026  
**Pass:** grade review only. Game code was not edited. No score. Boss Matty grades.

Read against `docs/DESIGN.md`, `docs/signature-trays.md`, Chatty's `/opt/cursor/artifacts/chatty/grade-*.png`, and a live phone and desktop pass.

---

## Verdict

Chatty's note is usable. The live game still plays as a family-line RPG: founding, travel, Market, battle, House, Years Turn, and Lead all work. The direction problems that hold up are the bright empty street, the reused rug rooms, phone map crowding, the Black Spire speck, the Years Turn year mismatch while the skip is running, and a heir who cannot wear a class-locked inherited piece.

Several sections also photograph working screens and call the loop plain only after the Rare lead is gone. Those working screens are real. They are not defects by themselves. Boss should grade feel, not treat a successful Buy, a successful fight, or a successful Lead as a miss.

---

## 1. Gameplay

Confirmed.

- Founding tray, Begin the line, travel Enter / Pass through, town street, Market buy and sell, potions `Buy · 25g`, inventory try-on, battle Attack / Defend, House drawer, estate, and succession all run on the live build.
- Live Fairport Buy page 1 showed four rows. Page 2 was one Copper Circlet because the stock had five pieces. That matches Chatty's Highstead page-2 shot.
- Live Fairport stock had no Rare piece, so page 1 led with Uncommon Steel Helm. Chatty's Thornholm shot also leads with Uncommon, not Rare. The Rare-first beat only appears when that town's stock actually has a Rare+.
- Succession still names the heir, skips the years, shows **What the last head left**, and opens Arranged Match after Lead.
- A Ranger heir cannot wear a Fine Lance, a Steel Blade, or Steel Armour. Live stash showed `0` or `1` fit depending on whether boots or a ring were in the stash. The locked rows say **other class**. The piece stays in the stash.

Pushback.

- "Shop chores once the Rare lead is gone" is a feel judgment. The Buy row still shows wearer, rarity, price, and affix. Boss can grade the Market as plain. It is not a broken shop.
- "0 fit" is not always true. A Ranger can wear boots, and anyone can wear a ring or amulet. The real miss is that a class-locked Rare inheritance cannot be worn by that heir. The cycle locks already send class mismatch to stash. Boss should grade whether that handover feels thin, not whether the lance vanished.
- Chatty's file `grade-market-rare-selected.png` is a selected Common Steel Blade. The note's Thornholm claim does not depend on that filename, but the shot is not a Rare selection.
- Combat being the sharpest beat is fair. The battle screenshots show a working tray, including `Rare Steel Blade · Venom on hit` on the live pass. That is evidence the fight works.

Missed for Boss.

- Phone Market titles clip: live Fairport Market read as a shortened title on the tray. Chatty caught Highstead and Thornholm. The clip is general, not those two towns only.
- Buy reason now includes the town stall. Potions still says only `Peace prices · Village smith, tier 2`.

Screenshots: `/opt/cursor/artifacts/manager/grade-market-buy.png`, `/opt/cursor/artifacts/manager/grade-battle.png`, `/opt/cursor/artifacts/manager/grade-heir-stash.png`, `/opt/cursor/artifacts/chatty/grade-market-buy-page2.png`.

---

## 2. Direction

Confirmed.

- The title states the family-line fantasy. Founding continues it.
- The opening starts on a dark chronicle caption. The Last Stand later shows named champions and the Hollow King. Skip, Esc to skip, and the round badge crowd the battle banner.
- Camp and church hold the darker tone. Camp is night, fire, and hands. The chapel has stone, glass, and altar light.
- `docs/DESIGN.md` still says the player picks an heir at death, describes a 44×44 map, and lists a Signature Skill. Live `WORLD_SIZE` is 64. Live succession uses the named heir. Live battle uses class wings such as Attack or Strategize, plus signature skill cards. The design page lags the played game.

Pushback.

- "Tone breaks on the realm and the street" is fair for the street and the bright map. It is too broad if it means the whole game leaves the family fantasy. HUD, trays, succession, camp, and church still carry that tone.
- The street copy is confirmed. Live Oakstead menu said `The street hums with trade and gossip.` The street view showed a short empty lane. Chatty's Highstead shot showed one figure. A live Fairport street showed two. The count varies. The hum does not.

Screenshots: `/opt/cursor/artifacts/manager/grade-title.png`, `/opt/cursor/artifacts/manager/grade-town-menu.png`, `/opt/cursor/artifacts/chatty/grade-opening.png`, `/opt/cursor/artifacts/chatty/grade-opening-battle.png`, `/opt/cursor/artifacts/chatty/grade-camp.png`, `/opt/cursor/artifacts/chatty/grade-church.png`.

---

## 3. Visuals

Confirmed.

- Phone world labels crowd and clip at the edge. Live map cut `Mistreach` and `Chapel of Sylven` at the sides. House, chapel, ruin, and town labels sit on top of the estate and roads.
- Town street is beige walls, gray grid, pale sky, and a long empty lane on phone and desktop.
- Tavern, Market potions, and the estate seat reuse the same rug room.
- Market Rare color and Rare try-on rim read. Phone Market titles truncate. Desktop Market titles fit, per Chatty's desktop shot.
- Road battle arena is a light green grid. Opening Last Stand is darker. Hit FX are brief.
- Camp lighting is the strongest scene. The Black Spire is a small purple mark on dark water. The place card carries the name.

Pushback.

- "Desktop world is less crowded" is true, and labels still collide. Chatty's desktop shot repeats `Ruins` and shows more than one `Chapel of Aurel`. Live desktop also stacked chapel, town, and party labels over Fairport.
- Battle figures are small. That is visible. It is not a navigation failure. The tray still names the turn, the Rare piece, and Attack / Defend.

Missed for Boss.

- Heavy Blow and Muster descriptions still ellipsize on the phone battle tray. The Rare gear line fits. The skill text does not.

Screenshots: `/opt/cursor/artifacts/manager/grade-world.png`, `/opt/cursor/artifacts/manager/grade-town-street.png`, `/opt/cursor/artifacts/manager/grade-desktop-world.png`, `/opt/cursor/artifacts/chatty/grade-tavern.png`, `/opt/cursor/artifacts/chatty/grade-market-potions.png`, `/opt/cursor/artifacts/chatty/grade-estate.png`, `/opt/cursor/artifacts/chatty/grade-world-spire.png`, `/opt/cursor/artifacts/chatty/grade-desktop-street.png`.

---

## 4. Navigation

Confirmed.

- Signature trays own town, camp, church, Market, battle, cave, and House. Town and camp enter collapsed. Seal or left wing opens the menu. Leave City stays on the right wing.
- Market Back, Potions / Buy / Sell, idle Try on, and selected Buy price all work.
- Years Turn Skip works. After finish, the live FAB read `Lead as Amalith`. After Lead, Arranged Match opened.
- Cave room keeps Open it on the FAB and Turn Back on the card.
- During Years Turn the modal year and the HUD year disagree. Live pass: modal `812`, HUD `Spring 815`. After Skip the modal catches up. Chatty's 814 versus 842 shot is the same bug.

Pushback.

- Inventory close is doubled only on some entries. Chatty's world inventory shows **Close Menu** and **Close**. Live inventory opened from town showed **Back** and **Close**. Both paths return. The doubled close is real on the world path. It is not every inventory sheet.
- "No played action left the dock without a return" is fair for the surfaces Chatty opened. It is a working-navigation report, not a new defect.
- Years Turn finish and House stash wing are working wow beats. Chatty's after-lead world shot shows **House stash**. That confirms the handover cue. It is not a miss.

Missed for Boss.

- Arranged Match after Lead cuts the next suitor at the dock. Chatty listed this under plain findings. It belongs in navigation as well as direction: the match tray is taller than the phone sheet.

Screenshots: `/opt/cursor/artifacts/manager/grade-years-turn.png`, `/opt/cursor/artifacts/manager/grade-inventory.png`, `/opt/cursor/artifacts/manager/grade-after-lead.png`, `/opt/cursor/artifacts/chatty/grade-inventory-start.png`, `/opt/cursor/artifacts/chatty/grade-years-turn-skip.png`, `/opt/cursor/artifacts/chatty/grade-world-after-lead.png`, `/opt/cursor/artifacts/chatty/grade-cave.png`.

---

## 5. Asset use

Confirmed.

- World tiles, roads, bridges, trees, mountains, town houses, chapel towers, ruin towers, shrines, estate banner, heraldry, portraits, item glyphs, and gothic trays are on screen.
- Tavern, potions, and estate reuse one room picture.
- Ruins reuse one broken tower and the label **Ruins**. Chapels reuse a similar tower. Several ruins appear in one desktop view.
- Cave interior is a text card with a small mouth banner.
- Street buildings and residents are simple figures and do not match camp, church, or the trays.
- Black Spire art is present and hard to read at map scale.

Pushback.

- "A fresh map does not show cave or camp art" matches the design. Caves and camps are found by travel, maps, or rumors, and a left camp later appears. Absence on turn one is not by itself a missing asset. The cave room being a card is the stronger visual finding.
- Portraits, paper doll, and item glyphs work. Those shots show working assets. They do not need a defect grade unless Boss is scoring overall visual finish.

Screenshots: `/opt/cursor/artifacts/chatty/grade-world-ruin.png`, `/opt/cursor/artifacts/chatty/grade-world-church.png`, `/opt/cursor/artifacts/chatty/grade-world-cave.png`, `/opt/cursor/artifacts/chatty/grade-founding.png`, `/opt/cursor/artifacts/manager/grade-town-street.png`.

---

## 6. World design

Confirmed.

- A new House gets a named realm: towns, roads, rivers, bridges, forest, mountains, coast, ruins, chapels, shrines, estate, and the Black Spire. Live map size is 64, with 13 towns and 8 church tiles on the checked world.
- Travel has destinations. Phone shows a crowded slice. Desktop shows the wider board.
- Many landmarks share Explore / Enter cards. The Spire card is clearer than the Spire sprite.
- Church interior and camp carry more place than the town street.
- Estate is a map landmark and an investment sheet. The sheet reuses the rug room.

Pushback.

- "The map is still close to a board" is a fair world-design judgment. The realm is populated and named. The repetition is the issue: same ruin label, same chapel shape, same street kit.
- Chapel of Aurel more than once is confirmed on Chatty's desktop shot. Live desktop also crowded Fairport with chapel and town labels. Boss should treat repeated names and stacked labels as one readability problem.
- Caves and camps not showing on a fresh map follows the road-discovery rule in `docs/DESIGN.md`. Grade the cave card and the hidden discovery, not the empty first map alone.

Screenshots: `/opt/cursor/artifacts/manager/grade-desktop-world.png`, `/opt/cursor/artifacts/chatty/grade-desktop-world.png`, `/opt/cursor/artifacts/chatty/grade-world-spire.png`, `/opt/cursor/artifacts/chatty/grade-estate.png`, `/opt/cursor/artifacts/chatty/grade-camp.png`.

---

## What Boss should weigh

Confirmed misses:

- Town street is bright, sparse, and contradicted by the humming-street copy.
- Phone map labels crowd and clip. Desktop labels still collide. Ruin and chapel art repeats.
- Tavern, potions, and estate reuse one rug room. Potions omit the town stall line that Buy shows.
- Black Spire is hard to see on the map.
- Years Turn modal year lags the HUD until Skip finishes.
- A heir can inherit a Rare class piece they cannot wear. The piece stays in stash.
- Phone Market titles truncate. Battle skill text ellipsizes.
- Arranged Match cuts the next suitor on phone.
- Opening Skip overlaps the battle banner.
- `docs/DESIGN.md` still describes a death picker, a 44×44 map, and a Signature Skill.

Push back:

- Working founding, Market, battle, House, Lead, and House stash shots are not defects.
- Page 2 with one leftover item is a short last page, not an empty Market.
- Rare-first page 1 only applies when that town has a Rare+.
- A fresh map without cave marks follows discovery. The cave card is the visual miss.
- Inventory close is doubled on the world path. Town inventory uses Back and Close.
- Class mismatch is locked stash behavior. Grade the handover feel.

No score. Boss Matty grades.
