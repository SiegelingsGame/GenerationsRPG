# Sprite baker

Turns CC0 3D characters into the pixel-art people the game draws (`assets/sprites/`). You only need this to
re-bake or add outfits. Playing the game needs nothing from here.

Each rig (race × gender × adult/old) is posed through the game's animations and rendered with an
isometric camera at 4× size. It is then reduced to pixel art, one sheet per layer: skin, face, brows, each
hairstyle, beard, outfit cloth, outfit skin, headgear and each weapon. The game stacks the layers for a
look, tints skin, hair, metal and banner colours, and draws a 1-pixel outline (`js/sprites.js`).

## Run

```sh
cd scripts/sprite-bake && npm i three@0.170.0 && cd ../..   # once (the repo ignores package.json)
SPRITE_PACKS=/path/to/packs node scripts/sprite-bake/bake.cjs --fresh
```

Options: `--rigs=human_man_adult,orc_woman_old` bakes only those rigs (the rest of the manifest is kept),
`--layers=w_sword,helm` bakes only those layers, `--dry` writes nothing, and `--preview=sheet.png
"--combo=skin:#e2b48c,face,peasant,w_axe"` writes a contact sheet of the given layer stacks (`;`
separates stacks). A full bake of 20 rigs takes about 3 minutes in headless Chromium (Playwright).

## Packs

All are by Quaternius and CC0. The free downloads are at https://quaternius.com. Unzip them so that
`SPRITE_PACKS` holds:

| Folder | Pack | Used for |
|---|---|---|
| `base/` | Universal Base Characters | Bodies, eyes, brows, hairstyles, beard |
| `outfits/` | Modular Character Outfits – Fantasy | Outfits (`Exports/glTF (Godot-Unreal)/Outfits`) |
| `ual1/` | Universal Animation Library | Idle, walk, cast, hit, death, sit |
| `ual2/` | Universal Animation Library 2 | Sword attack, block |
| `weapons/` | Medieval Weapons Pack (`FBX/`) | Sword, axe, spear, dagger, bow, shield |

Staff, orb, lute, banner, flag, helm, crown, elf ears and orc tusks are simple shapes built in `bake.html`.

The **free** Standard versions hold 2 of the 12 outfits (Peasant, Ranger) and only the muscular
"Superhero" bodies. So armour and robes currently borrow those two outfits (`Sprites.OUTFIT` in
`js/sprites.js`).

### Adding the full packs

With the Source versions of *Modular Character Outfits – Fantasy* and *Universal Base Characters*:

1. Unzip them over `outfits/` and `base/`.
2. In `config.cjs`, add the outfit names to the `['peasant', 'ranger']` list and point `BODIES` at the
   Regular bodies if you prefer them.
3. In `js/sprites.js`, map body styles to the new outfits (`Sprites.OUTFIT`, e.g. `armor: 'knight'`,
   `robe: 'wizard'`).
4. Re-bake with `--fresh`.

## Tuning

`config.cjs` holds everything that shapes the result:
- `CELL`: frame size, foot point, pixels per metre, camera angle, supersampling, colour levels.
- `ANIMS`: which source clip each game animation uses.
- `RACES`: bone scales for proportions.
- `POSTURES`: the elder stoop.
- `GRIPS`: how each weapon sits in the hand, given in the idle stance.
