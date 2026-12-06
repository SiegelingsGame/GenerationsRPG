const { test } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const fs = require('fs');

const URL = process.env.GAME_TEST_URL || 'http://127.0.0.1:8781';
function chromePath() {
  if (fs.existsSync('/usr/bin/chromium')) return '/usr/bin/chromium';
  if (fs.existsSync('/usr/local/bin/google-chrome')) return '/usr/local/bin/google-chrome';
}

test('battle limb loss is chronicled and listed on About + Story', async () => {
  const b = await chromium.launch({
    headless: true,
    ...(chromePath() ? { executablePath: chromePath() } : {}),
    args: ['--no-sandbox'],
  });
  try {
    const p = await b.newPage({ viewport: { width: 1100, height: 800 } });
    const errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    await p.goto(URL);
    await p.evaluate(() => {
      UI.closeAll();
      newGame();
      const c = makeChar({ name: 'Aewen', house: G.house.name, status: 'party', race: 'elf', gender: 'woman' });
      G.mcId = G.founderId = c.id;
      G.party = [c.id];
      G.house.heroes = [c.id];
      G.house.heirloom = makeHeirloom();
      Game.enterWorld(false);
    });

    const fresh = await p.evaluate(() => {
      const mc = ch(G.mcId);
      const before = (G.ledger || []).filter((e) => (e.ids || []).includes(mc.id) && e.type === 'injury').length;
      // Force the battle injury path: knock-out survival always injures with a fixed roll.
      const realChance = R.chance;
      let rolls = 0;
      R.chance = (prob) => {
        // First roll in death/injury block is death (p ~0.05–0.9): survive.
        // Second is injury (0.18): always take it.
        rolls++;
        if (rolls === 1) return false;
        if (rolls === 2) return true;
        return realChance(prob);
      };
      const realWeighted = R.weighted;
      R.weighted = (obj) => ('lostArm' in obj ? 'lostArm' : realWeighted(obj));

      Battle.start({ enemies: [{ type: 'bandit', lvl: 1 }], kind: 'wild', title: 'Ambush', noResolve: false });
      const u = Battle.units.find((x) => x.charId === mc.id);
      u.alive = false;
      u.hp = 0;
      const res = resolveBattle('victory', Battle);
      R.chance = realChance;
      R.weighted = realWeighted;
      Battle.active = false;
      Battle.over = true;

      const injuryLines = (G.ledger || []).filter((e) => (e.ids || []).includes(mc.id)
        && e.text && e.text.includes('lost an arm'));
      return {
        before,
        injured: !!(res.injured && res.injured.length),
        hasLostArm: (mc.injuries || []).includes('lostArm'),
        ledgerCount: injuryLines.length,
        ledgerText: injuryLines.map((e) => e.text),
        hp: mc.hp,
      };
    });
    assert.equal(fresh.hasLostArm, true, 'lostArm applied');
    assert.equal(fresh.injured, true, 'battle results list the injury');
    assert.ok(fresh.ledgerCount >= 1, 'injury chronicle line written');
    assert.ok(fresh.ledgerText.some((t) => /lost an arm when struck down in battle/i.test(t)), fresh.ledgerText.join(' | '));

    const ui = await p.evaluate(() => {
      const mc = ch(G.mcId);
      // Simulate an older save that kept the injury but dropped the ledger line.
      G.ledger = (G.ledger || []).filter((e) => !(e.text && e.text.includes('lost an arm')));
      assertOk = (cond, msg) => { if (!cond) throw new Error(msg); };
      assertOk(!injuryLedgered(mc, 'lostArm'), 'ledger cleared for backfill test');

      UI.charTab = 'about';
      const aboutBody = UI.charBody(mc);
      const about = aboutBody.querySelector('.cs-about')?.innerText || '';
      UI.charTab = 'story';
      const storyBody = UI.charBody(mc);
      const pane = storyBody.querySelector('.tabset-pane[data-k="story"]');
      const life = storyBody.querySelector('details.life');
      const story = (pane && pane.innerText) || (life && life.innerText) || '';
      const backfilled = (G.ledger || []).some((e) => e.text && e.text.includes('lost an arm'));
      return {
        about, story, backfilled,
        storyHtml: !!life,
        tabs: [...storyBody.querySelectorAll('.tabset-nav button')].map((b) => b.dataset.k),
        ledgerForMc: (G.ledger || []).filter((e) => (e.ids || []).includes(mc.id)).map((e) => e.text),
      };
    });
    assert.equal(ui.backfilled, true, 'opening the sheet restores a missing injury chronicle line: ' + JSON.stringify(ui.ledgerForMc));
    assert.match(ui.about, /Lasting marks/i);
    assert.match(ui.about, /Lost an arm/i);
    assert.match(ui.about, /STR\s*-3/);
    assert.ok(ui.tabs.includes('story'), 'Story tab present: ' + ui.tabs.join(','));
    assert.match(ui.story, /lost an arm/i);
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
});
