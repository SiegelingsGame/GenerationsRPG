// What the sprite baker renders. Paths are relative to the packs folder (see README.md).
// Every source model is CC0 (Quaternius). Swap or add outfits here when more packs are present.

const BASE = 'base/Base Characters/Godot - UE';
const HAIR = 'base/Hairstyles/Rigged to Head Bone/glTF (Godot -Unreal)';
const OUTFIT = 'outfits/Exports/glTF (Godot-Unreal)/Outfits';
const WPN = 'weapons/FBX';

// One cell per frame. Feet sit on `origin`; `ppm` is pixels per metre.
const CELL = { w: 96, h: 96, origin: [44, 86], ppm: 34, azimuth: 30, elevation: 30, supersample: 4, levels: 14 };

const ANIM_FILES = {
  ual1: 'ual1/Unreal-Godot/UAL1_Standard.glb',
  ual2: 'ual2/Unreal-Godot/UAL2_Standard.glb',
};

// Game animation -> source clip. `once` clips run from first to last pose; loops wrap.
const ANIMS = {
  idle:   { file: 'ual1', clip: 'Idle_Loop',          frames: 6, fps: 6,  loop: true },
  walk:   { file: 'ual1', clip: 'Walk_Loop',          frames: 8, fps: 10, loop: true },
  attack: { file: 'ual2', clip: 'Sword_Regular_A',    frames: 6, fps: 16, loop: false },
  cast:   { file: 'ual1', clip: 'Spell_Simple_Shoot', frames: 6, fps: 12, loop: false },
  hit:    { file: 'ual1', clip: 'Hit_Chest',          frames: 3, fps: 10, loop: false },
  death:  { file: 'ual1', clip: 'Death01',            frames: 6, fps: 10, loop: false },
  block:  { file: 'ual2', clip: 'Sword_Block',        frames: 1, fps: 1,  loop: false, at: 0.5 },
  sit:    { file: 'ual1', clip: 'Sitting_Idle_Loop',  frames: 1, fps: 1,  loop: false, at: 0.2 },
};

const BODIES = { man: `${BASE}/Superhero_Male_FullBody.gltf`, woman: `${BASE}/Superhero_Female_FullBody.gltf` };

// Race proportions are baked into the skeleton (bone scale), so a dwarf is short-legged
// and broad rather than a squashed human. `size` is overall, `girth` widens x/z.
const RACES = {
  human:    { size: 1.0,  girth: 1.0,  bones: {} },
  elf:      { size: 1.06, girth: 0.9,  bones: { Head: 0.96 }, extras: ['ears'] },
  orc:      { size: 1.08, girth: 1.14, bones: { Head: 1.04, upperarm_l: 1.06, upperarm_r: 1.06 }, extras: ['tusks', 'orcEars'] },
  dwarf:    { size: 0.8,  girth: 1.28, bones: { thigh_l: 0.8, thigh_r: 0.8, Head: 1.12 } },
  halfling: { size: 0.68, girth: 1.02, bones: { Head: 1.16, thigh_l: 0.92, thigh_r: 0.92 } },
};

// Elders stoop: extra forward bend (radians) added after the animation pose.
const POSTURES = { adult: { stoop: 0 }, old: { stoop: 0.32 } };

// Layers. `tint` layers are baked as grey shading and coloured in the game.
//   from: 'body' = the base body; a path = another model rebound to the body's skeleton.
//   pick: which meshes (by material name / mesh name) belong to the layer.
const SKIN_MAT = /Superhero_|Regular_|Teen_/;
const LAYERS = [
  { name: 'skin',  from: 'body', pick: { mat: SKIN_MAT }, tint: 'skin', extras: ['ears', 'orcEars'] },
  { name: 'face',  from: 'body', pick: { mat: /Eyes/ }, extras: ['tusks'] },
  { name: 'brows', from: 'body', pick: { mat: /Hair/ }, tint: 'hair' },

  { name: 'hair_short', from: `${HAIR}/Hair_SimpleParted.gltf`, tint: 'hair' },
  { name: 'hair_long',  from: `${HAIR}/Hair_Long.gltf`, tint: 'hair' },
  { name: 'hair_bun',   from: `${HAIR}/Hair_Buns.gltf`, tint: 'hair' },
  { name: 'hair_crop',  from: { man: `${HAIR}/Hair_Buzzed.gltf`, woman: `${HAIR}/Hair_BuzzedFemale.gltf` }, tint: 'hair' },
  { name: 'beard',      from: `${HAIR}/Hair_Beard.gltf`, tint: 'hair', only: 'man' },

  // Outfits split into cloth (fixed colours), bare skin (tinted) and headgear.
  ...['peasant', 'ranger'].flatMap((o) => {
    const from = { man: `${OUTFIT}/Male_${cap(o)}.gltf`, woman: `${OUTFIT}/Female_${cap(o)}.gltf` };
    return [
      { name: `${o}_skin`, from, pick: { mat: SKIN_MAT }, tint: 'skin' },
      { name: `${o}`,      from, pick: { notMat: SKIN_MAT, notMesh: /_Head_/ } },
      { name: `${o}_head`, from, pick: { mesh: /_Head_/ }, optional: true },
    ];
  }),

  // Procedural headgear, tinted by tier in the game.
  { name: 'helm',  proc: 'helm', bone: 'Head', tint: 'metal' },
  { name: 'crown', proc: 'crown', bone: 'Head', tint: 'gold' },

  // Weapons ride a hand bone. pos/rot are in the bone's space (metres, degrees).
  { name: 'w_sword',  from: `${WPN}/Sword.fbx`,       bone: 'hand_r', grip: 'blade' },
  { name: 'w_axe',    from: `${WPN}/Axe.fbx`,         bone: 'hand_r', grip: 'blade' },
  { name: 'w_lance',  from: `${WPN}/Spear.fbx`,       bone: 'hand_r', grip: 'pole' },
  { name: 'w_dagger', from: `${WPN}/Dagger.fbx`,      bone: 'hand_r', grip: 'blade' },
  { name: 'w_bow',    from: `${WPN}/Bow_Wooden.fbx`,  bone: 'hand_l', grip: 'bow' },
  { name: 'w_shield', from: `${WPN}/Shield_Heater.fbx`, bone: 'lowerarm_l', grip: 'shield' },
  { name: 'w_banner', proc: 'banner', bone: 'hand_r', grip: 'pole' },
  { name: 'w_flag',   proc: 'flag',   bone: 'hand_r', grip: 'pole', tint: 'house' },
  { name: 'w_staff',  proc: 'staff', bone: 'hand_r', grip: 'pole' },
  { name: 'w_orb',    proc: 'orb',   bone: 'hand_r', grip: 'orb' },
  { name: 'w_lute',   proc: 'lute',  bone: 'spine_03', grip: 'lute' },
];

function cap(s) { return s[0].toUpperCase() + s.slice(1); }

// Grips, in world space with the rig in its first idle frame (character faces +z, its left is +x).
//   dir: where the model's long axis points; at: grip point along it (0 = one end, 1 = the other);
//   flip: reverse the model's axis; spin: degrees about the axis; offset: metres from the bone.
const GRIPS = {
  blade:  { dir: [0.15, -0.45, 1], at: 0.12, flip: true, offset: [0, -0.01, 0.03] },
  pole:   { dir: [0, 1, 0.22], at: 0.36, offset: [0, 0, 0.03] },
  bow:    { dir: [0.1, 1, 0.15], at: 0.5, offset: [0.02, 0, 0.04] },
  shield: { dir: [0, 1, 0], at: 0.5, spin: 90, offset: [0.09, 0, 0.03] },
  orb:    { dir: [0, 1, 0], at: 0.5, offset: [0, 0.03, 0.1] },
  lute:   { dir: [-0.75, 0.65, 0.1], at: 0.3, offset: [0, -0.18, 0.19] },
};

module.exports = { CELL, GRIPS, ANIM_FILES, ANIMS, BODIES, RACES, POSTURES, LAYERS };
