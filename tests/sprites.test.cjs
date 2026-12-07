const { test } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const fs = require('fs');

function chromePath() {
  if (fs.existsSync('/usr/bin/chromium')) return '/usr/bin/chromium';
  if (fs.existsSync('/usr/local/bin/google-chrome')) return '/usr/local/bin/google-chrome';
  return undefined;
}

test('baked sprites draw every race, gender and age, with layers that follow the look', async () => {
  const b = await chromium.launch({
    headless: true,
    ...(chromePath() ? { executablePath: chromePath() } : { channel: 'chrome' }),
    args: ['--no-sandbox'],
  });
  try {
    const p = await b.newPage({ viewport: { width: 1100, height: 720 } });
    const errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    await p.goto(process.env.GAME_TEST_URL || 'http://127.0.0.1:8770/');

    const res = await p.evaluate(async () => {
      UI.closeAll();
      newGame();
      const M = window.SPRITE_MANIFEST;
      const c = document.createElement('canvas'); c.width = 200; c.height = 200;
      const ctx = c.getContext('2d');
      const base = { skin: '#e2b48c', hair: '#3a2418', tunic: '#4a5a6a', stage: 'prime', gender: 'man', hairStyle: 'short', hScale: 1, wScale: 1 };
      const looks = [];
      for (const race of ['human', 'elf', 'dwarf', 'orc', 'halfling']) for (const gender of ['man', 'woman']) for (const stage of ['prime', 'elder'])
        looks.push({ ...base, race, gender, stage });
      // Draw until every sheet has loaded (first calls fall back while images arrive).
      const drawAll = () => looks.map((l) => Sprites.draw(ctx, 100, 180, l, 1, {}));
      const t0 = performance.now();
      let ok = drawAll();
      while (ok.includes(false) && performance.now() - t0 < 15000) { await new Promise((r) => setTimeout(r, 100)); ok = drawAll(); }

      const rigs = looks.map((l) => Sprites.rigFor(l));
      const knight = { ...base, race: 'human', bodyStyle: 'armor', headStyle: 'helm', headTier: 2, weapon: 'shield' };
      const bard = { ...base, race: 'elf', gender: 'woman', hairStyle: 'long', weapon: 'lute' };
      const names = (l, o = {}) => Sprites.layersFor(l, o, Sprites.rigFor(l)).map((x) => x[0]);
      const tints = Sprites.layersFor({ ...base, race: 'orc', skin: '#7f9c55', stage: 'venerable' }, {}, 'orc_man_old');

      // Animation frames follow the battle state.
      const A = M.anims;
      const dead = Sprites.frameFor(base, { dead: true }, 0);
      const lunge = Sprites.frameFor(base, { anim: { type: 'lunge', t0: performance.now() - 150 } }, 0);
      const cast = Sprites.frameFor(base, { anim: { type: 'cast', t0: performance.now() - 200 } }, 0);
      const seatedLayers = names(knight, { seated: true });

      // Fallback: switched off, drawFigure still draws the procedural figure without throwing.
      Sprites.enabled = false;
      Render.ctx = ctx; Render.drawFigure(100, 180, { ...base, race: 'human' }, 1, {});
      Sprites.enabled = true;

      return {
        ok, rigs, dead, lunge, cast, A,
        knight: names(knight), bard: names(bard), seatedLayers,
        skinTint: tints.find((x) => x[0] === 'skin')[1], hairTint: tints.find((x) => x[0] === 'brows')[1],
        cached: Sprites.frames.size,
      };
    });

    assert.ok(res.ok.every(Boolean), `every look drew a sprite: ${res.ok}`);
    assert.equal(new Set(res.rigs).size, 20, 'five races x two genders x adult/old each get their own rig');
    assert.ok(res.rigs.includes('dwarf_woman_old') && res.rigs.includes('halfling_man_adult'));
    assert.equal(res.dead, res.A.death.start + res.A.death.count - 1, 'the dead lie in the last death frame');
    assert.ok(res.lunge >= res.A.attack.start && res.lunge < res.A.attack.start + res.A.attack.count, 'a lunge plays the attack');
    assert.ok(res.cast >= res.A.cast.start && res.cast < res.A.cast.start + res.A.cast.count, 'a cast plays the spell');
    assert.ok(res.knight.includes('helm') && res.knight.includes('w_shield') && res.knight.includes('w_sword'), `knight gear: ${res.knight}`);
    assert.ok(!res.knight.some((n) => n.startsWith('hair_')), 'a helm hides the hair');
    assert.ok(res.bard.includes('hair_long') && res.bard.includes('w_lute'), `bard: ${res.bard}`);
    assert.ok(!res.seatedLayers.some((n) => n.startsWith('w_')), 'weapons are set aside when seated');
    assert.equal(res.skinTint, '#7f9c55', 'orc skin is tinted from the race colour');
    assert.equal(res.hairTint, '#e8e8e8', 'venerable hair is white');
    assert.ok(res.cached > 0);
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
});
