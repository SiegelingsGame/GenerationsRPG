# Generations

A 2.5D roguelike, turn-based RPG about a family line. You play the head of a House, choose a partner, raise heirs, and try to leave a better world for the next generation. You will die. Time skips ahead. Your heir takes your place.

**Play online (phone or desktop):** https://siegelingsgame.github.io/GenerationsRPG/. It's published by `.github/workflows/pages.yml` on every push. On a phone, use your browser's "Add to Home Screen" to install it like an app.

**Play locally:** open `index.html` in a browser. No build step and no dependencies. The world is drawn procedurally with Canvas 2D. People are pixel-art sprites baked from CC0 3D models (see below).

**Controls:** click a tile to travel; mouse wheel or + / − to zoom; Q / E or the on-screen buttons to rotate the map.

**Design:** see [`docs/DESIGN.md`](docs/DESIGN.md) for the full concept (pillars, systems, numbers and roadmap).

## What's in the playable concept

| System | Where |
|---|---|
| Founding: house name and colour, race, birth status, choosing 1 of 3 partners | `js/main.js` (`Game.create`, `Game.choosePartner`) |
| Random Lineage opening cutscene (Hollow King last stand → spirit seeks bloodline) | `js/opening-cutscene.js` (`Game.playOpeningCutscene`) |
| Aging, life stages, XP modifiers, formative points, lifespans per race | `js/model.js` (`stageKey`, `ageMod`, `xpMod`) |
| Genetics, birth status (highborn / lowborn / bastard / orphan), hidden lineages | `js/model.js` (`childBase`, `haveChild`, `birthKey`) |
| Yearly world simulation: births, marriages, affairs, deaths, corruption, rivals, eras | `js/model.js` (`yearTick`) |
| Succession, heir choice, timeskip with flat-only growth | `js/model.js` (`heirCandidates`, `performTimeskip`) |
| Turn-based combat: focus, signature skills, retinue volleys, flee, permanent death | `js/combat.js` |
| Enemy lore (House familiarity → modest damage/resist vs studied types) | `js/model.js` (`EnemyLore`), `js/classes.js` |
| Isometric overworld, estate that changes with its tier, era lighting, battle arena | `js/render.js` |
| Estate tiers, upgrades, retinue, heirloom, arranged matches, taverns, deeds, family tree | `js/ui.js`, `js/main.js` |
| Remarriage after spouse death (Seek a new spouse, court/propose, prospect road event) | `js/model.js`, `js/main.js`, `js/ui.js`, `js/town.js`, `js/events.js` |
| Big biome map, islands, technology, towns rising and falling, culture, kinship and taboo, attractiveness, the 1,000-year doom and its quests | `js/world.js` |
| Road events (traders, people in need, mines, cave and dungeon crawls, bandit camps that grow) and the first-person campfire | `js/events.js` |
| The campfire scene as lit pixel art: a low-resolution frame where the fire and moon light the ground, stones, logs, companions and your hands pixel by pixel, snapped to ramp steps; biome horizons; companions cast shadows away from the fire. It falls back to the older painted scene if it fails | `js/campfire-scene.js` |
| First-person town streets: buildings, residents to talk to, recruiting, rumors and intel | `js/town.js` |
| Notice-board contracts: deliveries, fetches, camp bounties, raider intercepts, caravan escorts, vigils, hunts, patrols, rescues and herb gathers | `js/notices.js`, `js/town.js` |
| Living map: seamless movement, caravans, bandit war bands, refugees and rivals that move only when you do; sight, danger and encounter cards | `js/living.js` |
| Continuous landscape: height field, rivers, roads, bridges and fords, painted terrain, fine navigation grid and free-movement paths | `js/landscape.js` |
| Classes (Warrior, Berserker, Sorcerer, Priest, Bard, Ranger, Knight, Thief, Noble, Warlock), multi-class (inherited, squire and mentor training), abilities, status effects and the battle AI that uses them | `js/classes.js` |
| Equipment slots and inventory try-on (armour/robes, helms/crowns, weapons/staves, boots/shoes by class) | `js/equipment.js`, `js/ui.js` |
| Phone House screen in tabs (Court: head, spouse, heir, blood, adopted, court · Guard · Heir · Quest · More), partner page with child odds, tabbed character sheet | `js/ui.js` (`renderDrawer`, `showPartner`, `charBody`), `js/model.js` (`birthOdds`) |
| Churches by the towns, each sworn to its region's god: first-person nave with the god in stained glass; pray for fortune, orphanage wards, burials; House morale | `js/church.js` |
| Mobile Here / Menu actions and news popups for births, marriages, deaths and yearly income | `js/ui.js`, `js/model.js` |
| Static data: races, eras, enemies, estate, gear | `js/data.js` |
| People as baked pixel sprites: every race, gender and age, with outfits, hair, headgear and weapons stacked per look, skin and hair tinted, and idle, walk, attack, cast, hit, death and sitting animations. The old procedural figures remain as a fallback while sheets load | `js/sprites.js`, `assets/sprites/`, baker in `scripts/sprite-bake/` |
| PixelForge: procedural pixel attack-effect and cutscene generator shared with Siegelings TCG and ANIME VS+ (editor, CLI, runtime player, `cutscene-lineage` preset) | `pixelforge/` (open `pixelforge/index.html`; see `pixelforge/README.md`) |

## Quick tips

- Youths level ×1.5 and earn **formative points** that protect them in old age. Get your heirs fighting early.
- An elf partner gives gifted heirs who take **30 years** to come of age. An orc partner gives heirs in 11.
- Ruins and rivals are deadly, and fallen fighters can die for good. Keep potions on hand and build a chapel.
- Raise **prosperity** to 95 with deeds, cleared ruins and slain rivals to bring about the **Golden Age**.

The game saves to browser storage automatically after most actions.

PixelForge gameplay effects are prebaked into `assets/forge/`. Run `node scripts/bake-game-forge.cjs` after editing presets. Attack skills select element-specific effects; enhancement and protection cues follow existing statuses and shield absorption. Trait sparkles at battle start are cosmetic. The battle camera, reduced-motion preference, and existing VFX fallback remain in control.

### Squires in battle

A living adult squire accompanies their deployed liege as a separate support unit, outside the four Guard slots. Before the liege's action, each squire automatically assists with an affordable attack skill, a healing skill or potion when the liege needs it, or self-defense when badly hurt. They gain focus and process statuses once per assist, and share normal battle XP and battle-result handling.

Allies may target squires with healing and support. While their liege stands, ordinary enemies cannot select or damage them, including with group attacks or traps. Assassins and thief-class opponents can bypass the targeting screen. When the liege falls, every enemy can target the squire. A standing liege also screens their squire for 35% less direct incoming damage. This ends when the liege falls; a surviving squire then takes ordinary AI turns. Neither side can target a fallen unit. Existing saves with squires in the Guard list deploy each squire only once. Explicit cinematic rosters remain unchanged.

When a road battle interrupts a journey, the party keeps its destination and recalculates the path after victory or escape, once battle results and other blocking screens are closed. Stop or a new map destination cancels the old itinerary. Defeat, a changed House leader, or a vanished pursuit target does not restart the journey.

Open-world conversations, trading, camp visits, nearby-place detours, and road events keep the original travel marker. Once their screens close, the party recalculates its route and announces the resumed destination. Stop, a new destination, defeat, or a leader change cancels that itinerary. Arriving at the destination does not restart it.

Road encounters include stranded carts, field healers, pilgrims, old waystones, wild remedies, couriers, celebrations, and animal tracks in addition to the existing encounters. Merchant weights are lower, roaming caravans have longer encounter cooldowns, and the saved recent-event history reduces repetition.

Escort activities create temporary travelling guests and replace the current travel marker with a reachable destination town. Guests are visible with the House and in House → Guard, without consuming combat slots. They persist through save/load. Bringing every guest to the named town releases them as town NPCs, displays their thanks, and pays the advertised reward once. Pilgrims, refugee groups and couriers offer these journeys. Other help, donations and scouting remain immediate activities.

Town notice boards post yearly contracts (deliveries, fetches, camp bounties, raider intercepts, caravan escorts, vigils, hunts, rescues, patrols, herb gathers). Accept up to three. Objectives show on the map; rewards pay on completion.

Nested menus have Back controls. Opening a character from the House remembers the originating tab; Back or X returns there. Character links can be followed and backed out of without reopening the House.

The main ward chain now follows seven beacon trials. Existing ward progress and active non-beacon quests are retained. Every beacon has guardians; victory alone raises its ward. Base guardian levels are 4, 8, 13, 19, 26, 34 and 44, with a fourth guardian from trial four. Rushing later trials adds resistance; passing years and inherited House experience reduce that extra resistance, while the base level never scales down to a new party. The current threat is shown in the quest description. There are no hard age, generation, or waiting requirements, so exceptional builds can try early. This curve targets multi-generation play; full-campaign balance still needs playtesting.
