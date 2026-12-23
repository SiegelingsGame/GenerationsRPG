# Manager Matty direction brief review

**For:** Coordinator, Chatty Matty, Boss Matty  
**From:** Manager Matty  
**Game:** Generations  
**Branch:** `cursor/chatty-matty-systems-5a97`  
**PR:** https://github.com/SiegelingsGame/GenerationsRPG/pull/29  
**Brief reviewed:** `docs/CHATTY_MATTY_DIRECTION_BRIEF.md`  
**Grade:** `docs/BOSS_MATTY_GRADE_DIRECTION.md` (71, FAIL)  
**Live game:** http://127.0.0.1:8770  
**Viewports:** phone 390×844, desktop glance 1280×800  
**Date:** 22 December 2026  
**Pass:** review only. Game code was not edited. No score. Boss Matty grades.

Read against `docs/BOSS_MATTY_DIRECTION_RUBRIC.md`, `docs/MANAGER_MATTY_DIRECTION_REVIEW.md`, `docs/DESIGN.md`, `docs/signature-trays.md`, Chatty's `/opt/cursor/artifacts/chatty/direction-*.png`, Boss's `/opt/cursor/artifacts/boss/grade-*.png`, and a live phone and desktop pass.

---

## Verdict

Accept the slice.

Section 3 matches what the live game shows. The twelve ship items are played misses Boss already graded, and each played check can be done on the phone. The locks in section 1 still hold: Signature FAB, named heir, no death picker, class kits, class-locked stash, no auto-wear, and the wow Market, Rare+, Years Turn, and Lead beats.

A few brief lines are thinner than the live picture. Those lines do not change the ship items. Build section 3 as written. Do not widen it into a combat rewrite, a second menu, or a death picker.

---

## Live recheck

Phone play covered title, Last Stand, founding, world, Saltholm and Rookhollow streets, City Menu, tavern, Market potions / Buy / Sell, estate, ruins, chapel, Black Spire, a Warrior turn, a Ranger turn, Years Turn, Lead, Arranged Match, and the heir stash. Desktop glance covered the world, Northstead street, Northstead Market, and the Spire.

Locks that still play:

- Market stays Potions / Buy / Sell. Potions stay `Buy · 25g`. Buy idle stays **Try on**.
- Rookhollow Buy page 1 led with Uncommon Silver Amulet because that stall had no Rare. That is the Rare-first rule, not a miss.
- After Skip, Years Turn showed **What the last head left**, including **Rare Fine Blade**, and the finish primary read `Lead as Gormok`.
- After Lead, Ranger Gormok wore nothing. The stash showed **1 fit Gormok**. Rare Fine Blade stayed locked **other class**.
- Live `WORLD_SIZE` is 64. Succession named the heir. No death picker appeared.

---

## 3.1 Town street and menu copy

Confirmed, with one correction.

Live Saltholm is a peace town. The lane is pale tile, beige walls, and pale sky. Two residents stand on the street. There are no stalls, goods, smoke, or hanging signs. The City Menu says **The street hums with trade and gossip.** Rookhollow showed one resident and the same empty lane. Desktop Northstead showed three residents and the same unused pavement.

Pushback: Chatty's line that the Ashport figures are only specks at the vanishing point is overstated. Those three figures are small, and farther figures do shrink, but live Saltholm and Rookhollow residents are readable at phone scale. The miss is the empty street and the trade copy, not unreadability of every resident.

Ship the nearer residents, visible peace trade, and copy that matches the drawn street. Keep tap-to-talk, the perspective street, named buildings, and Leave City. Do not add recruitable strangers. War, famine, and golden copy can stay tied to those eras.

Played check holds: enter a peace town, look at the street, open the City Menu.

Screenshot: `/opt/cursor/artifacts/manager/direction-brief-town-street-busy.png`, `/opt/cursor/artifacts/manager/direction-brief-town-menu.png`, `/opt/cursor/artifacts/manager/direction-brief-desktop-street.png`.

---

## 3.2 Phone map labels

Confirmed.

Live phone map clips names at the edge. **Road to** runs off the right. **Ruins** repeats. The estate card sits on **House Redfern**. This world repeats **Chapel of Mirya** three times and **Chapel of Kethran** twice. `Church.nameFor` returns only the god name. Desktop is wider and still repeats **Ruins**, and the left edge still cuts town names.

Ship the collision pass, full labels inside the phone view, and a town on a repeated chapel label. `Chapel of {god} · {town}` is a sound default. Keep Map, Journal, Party, and House clear. Do not drop the place.

Played check holds.

Screenshot: `/opt/cursor/artifacts/manager/direction-brief-world.png`, `/opt/cursor/artifacts/manager/direction-brief-desktop-world.png`, `/opt/cursor/artifacts/manager/direction-brief-world-after-lead.png`.

---

## 3.3 Tavern, potions, and estate

Confirmed.

Live Tavern of Saltholm, Rookhollow Market potions, and Your Estate share one carpet, one yellow rug, and shelves. The tavern caption already says common room. The picture does not. Potions keep `Buy · 25g`. The estate keeps the upgrade sheet. Phone potions title reads **Rookh...**. Estate title reads **Your E...**.

Ship three tellable rooms. Canvas rooms are enough. Do not add a second menu. Buy and Sell may keep the shorter stall banner.

Played check holds: open all three in one town visit.

Screenshot: `/opt/cursor/artifacts/manager/direction-brief-tavern.png`, `/opt/cursor/artifacts/manager/direction-brief-market-potions.png`, `/opt/cursor/artifacts/manager/direction-brief-estate.png`.

---

## 3.4 Ruins and chapels

Confirmed.

A fresh live world labels all 16 founding ruins **Ruins**. The close-up is one broken tower, and the HUD place is **Ruins**. Fallen-town ruins already keep `ruinOf`; this fresh map had none. The chapel close-up is one hall and bell tower. The card carries **Chapel of Mirya**.

Pushback: the played check says two ruins show different names **or** silhouettes. The ship line asks for both a place name and a varied sprite. Build the ship line. A new name on the same tower still leaves two ruins looking like one place.

`Ruins near {nearest town}` is a sound default when `ruinOf` is empty. Keep **Ruins of {town}** for fallen towns. Vary chapel silhouettes and keep the god glass. Do not add a ruin crawl or a church system.

Screenshot: `/opt/cursor/artifacts/manager/direction-brief-ruins.png`, `/opt/cursor/artifacts/manager/direction-brief-chapel.png`.

---

## 3.5 Black Spire

Confirmed.

At default phone zoom the Spire tile shows a purple speck on dark water. Closing the card does not reveal a tower. The header and the Explore card carry **The Black Spire**. Desktop glance shows the same speck.

`Render.drawSpire` draws a shaft, but the played landmark does not read at map scale. Ship a tower taller and wider than a town house, with shaft, crown, and crown light. Keep the label inside the phone view. Keep Explore / Pass through. Do not move the Spire.

Played check holds.

Screenshot: `/opt/cursor/artifacts/manager/direction-brief-spire.png`, `/opt/cursor/artifacts/manager/direction-brief-spire-nocard.png`, `/opt/cursor/artifacts/manager/direction-brief-desktop-spire.png`.

---

## 3.6 Years Turn year

Confirmed.

`Game.succession` runs the timeskip before `UI.timeline`. Live mid-skip frames disagreed twice: modal **813** and **816** against HUD **Spring 828**, and later modal **819** against HUD **Spring 837**. After Skip, modal **823** and HUD **Spring 823** agreed, and the FAB read `Lead as Gormok`.

Ship one year on the modal and the HUD while the skip runs. HUD following the modal year is a sound default. Skip still jumps to the finish. Do not add a death picker.

Played check holds: watch two mid-skip frames, then Skip.

Screenshot: `/opt/cursor/artifacts/manager/direction-brief-years-turn.png`, `/opt/cursor/artifacts/manager/direction-brief-years-turn-mid.png`, `/opt/cursor/artifacts/manager/direction-brief-years-turn-skip.png`.

---

## 3.7 Rare kit handover

Confirmed.

Live Lead named Gormok. Gormok is a Ranger. The last head left **Rare Fine Blade**. The stash shows **4 in the House stash** and **1 fit Gormok**. Fine Blade reads **other class**. Heir slots stay empty. No handover beat names the kit. Arranged Match opens first.

Chatty's Bard stash of Common locks is the same thin sheet, and it is weaker evidence than Boss's Rare **0 fit** sheet. The brief is right to require the beat only when an inherited Rare+ piece fails `Equip.canWear`. A Common lock alone does not need a new screen. A Rare mismatch must not land as a bare fit count.

Keep the lock. Do not auto-wear, open a picker, sell, or destroy the piece. If Arranged Match follows, the beat comes first.

Played check holds.

Screenshot: `/opt/cursor/artifacts/manager/direction-brief-years-turn-skip.png`, `/opt/cursor/artifacts/manager/direction-brief-heir-stash.png`, `/opt/cursor/artifacts/boss/grade-heir-stash.png`.

---

## 3.8 Phone Market titles

Confirmed.

Live Rookhollow Market title is **Rookhollow Market** in the DOM and **Rookh...** on Potions, Buy, and Sell. The FAB keeps **ROOKHOLLOW MARKET**. The gold pill stays. Desktop **Northstead Market** fits. Estate **Your E...** clips on the same header rule.

Ship the full `{Town} Market` title on phone, including a name at least as long as Ashport. Wrap or shrink. Do not drop the town name. Estate may use the same rule. Market titles are the required check.

Played check holds.

Screenshot: `/opt/cursor/artifacts/manager/direction-brief-market-potions.png`, `/opt/cursor/artifacts/manager/direction-brief-market-buy.png`, `/opt/cursor/artifacts/manager/direction-brief-market-sell.png`, `/opt/cursor/artifacts/manager/direction-brief-desktop-market.png`.

---

## 3.9 Phone battle skill cards

Confirmed.

Live Warrior turn: **Heavy Blow** reads `A crushing strike for 190% damage that…`. **Shield Wall** reads `The party takes 35% less damage for 2…`. The full strings are `A crushing strike for 190% damage that ignores a third of armour.` and `The party takes 35% less damage for 2 rounds; draws enemy attacks.` Each description box is 26px tall and 59px of text. Phone CSS clamps that small text to two lines.

Live Ranger turn: **Aimed Shot** reads `200% damage with a much higher chance t…`. **Volley** reads `Rain arrows on every enemy for 70%…`. Attack and Defend stay on the wings. Focus cost stays on the card.

Chatty's Ranger cards ellipsize as claimed. Chatty's `/opt/cursor/artifacts/chatty/direction-battle-warrior.png` is a broken canvas. Boss's Warrior shot already showed the cut, and this recheck shows the same cut on a clean Warrior turn.

Ship the full short description. Drop the two-line clamp or let the card grow. Do not rewrite the skill text.

Played check holds for Warrior and Ranger.

Screenshot: `/opt/cursor/artifacts/manager/direction-brief-battle-warrior.png`, `/opt/cursor/artifacts/manager/direction-brief-battle-ranger.png`, `/opt/cursor/artifacts/boss/grade-battle-skills.png`.

---

## 3.10 Arranged Match

Confirmed.

After Lead, Arranged Match shows Dairy in full. The next suitor, Bomur, is a portrait cut by the Signature dock. Bomur's name is below the fold. The first card ends above the dock. The second card runs through the dock.

Ship the next suitor above the dock, portrait or name readable. Keep three suitors, Marry, and Decline for now. Paging or shorter cards are both fine. Keep the match on the Signature tray.

Played check holds.

Screenshot: `/opt/cursor/artifacts/manager/direction-brief-after-lead.png`, `/opt/cursor/artifacts/chatty/direction-arranged-match.png`, `/opt/cursor/artifacts/boss/grade-after-lead.png`.

---

## 3.11 Opening Skip

Confirmed.

On Last Stand, **Skip** sits on the battle banner and overlaps the **R1** badge. **Esc to skip** sits on the same corner, beside Skip. The chronicle caption before the fight keeps Skip clear of a battle banner.

Ship Skip clear of the banner, R1, and the Esc hint during Last Stand. Skip and Esc still skip. Do not remove the opening. Moving Skip below the banner is a sound default.

Played check holds.

Screenshot: `/opt/cursor/artifacts/manager/direction-brief-opening-skip.png`, `/opt/cursor/artifacts/boss/grade-opening-last-stand.png`.

---

## 3.12 Design page

Confirmed.

`docs/DESIGN.md` still says the player chooses an heir at death, describes a 44×44 map, lists a Signature Skill set by the highest stat, and checks off heir choice. Live succession names the heir. Live map size is 64. Live battle uses class wings, Attack or the class strike, Defend, and class skill cards.

Update the written page to the played game. Do not change the live rules to match the old page.

Played check holds.

---

## Locks and must-nots

Keep every lock in brief section 1 and every must-not in section 5.

- Signature FAB stays the path. Town and camp still enter collapsed.
- Named heir, no death picker, class kits, class-locked stash, no auto-wear.
- Wow Market, Rare+ fight hooks, Years Turn leftover list, and Lead primary stay.
- World inventory **Close Menu** and **Close** stays outside this slice. Town inventory keeps **Back** and **Close**.
- A fresh map without cave marks still follows discovery.

---

## Left outside the slice

These are real, and they are not reasons to reject section 3. Boss can still weigh them.

- The opened cave is still a text card with a small mouth banner. Boss graded that card. The improve list did not name it. A fresh map without cave marks is not a missing sprite.
- The world map stays bright grass and blue water beside gothic trays. The brief darkens the street only. Boss graded the realm tone separately from the street.
- Battle figures stay small on a light grid. The skill-text miss is the phone cut, not the figure size.
- World inventory still shows both **Close Menu** and **Close**. The brief correctly leaves that doubled close outside this slice.

Do not treat working founding, Market, battle, House, Lead, or House stash as defects. A short last Market page is a short page. Rare-first applies only when that stall has Rare+.

---

## Build note

Accept section 3. Use the section 6 defaults unless a played check fails. No score. Boss Matty grades the next pass against 95.
