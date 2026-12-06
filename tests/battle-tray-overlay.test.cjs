const { test } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const fs = require('fs');

const URL = process.env.GAME_TEST_URL || 'http://127.0.0.1:8780';
function chromePath() {
  if (fs.existsSync('/usr/bin/chromium')) return '/usr/bin/chromium';
  if (fs.existsSync('/usr/local/bin/google-chrome')) return '/usr/local/bin/google-chrome';
}

test('battle tray overlays the arena without shoving it under the top banner', async () => {
  const b = await chromium.launch({
    headless: true,
    ...(chromePath() ? { executablePath: chromePath() } : {}),
    args: ['--no-sandbox'],
  });
  try {
    for (const size of [{ width: 390, height: 844 }, { width: 320, height: 740 }]) {
      const p = await b.newPage({ viewport: size });
      const errors = [];
      p.on('pageerror', (e) => errors.push(e.message));
      await p.goto(URL);
      await p.evaluate(() => {
        UI.closeAll();
        newGame();
        const c = makeChar({ name: 'Aewen', house: G.house.name, status: 'party', cls: 'noble' });
        G.mcId = G.founderId = c.id;
        G.party = [c.id];
        G.house.heroes = [c.id];
        G.house.heirloom = makeHeirloom();
        Game.enterWorld(false);
        Battle.start({ enemies: [{ type: 'wolf', lvl: 3 }, { type: 'boar', lvl: 3 }], hold: true, noResolve: true, title: 'A Hunt off the Road' });
        Battle.cur = Battle.units.find((u) => u.charId === G.mcId);
        Battle.waiting = true;
        UI.battleChanged();
        Render.drawBattle();
      });
      await p.waitForTimeout(200);
      const r = await p.evaluate(() => {
        const banner = document.querySelector('.signature-battle-banner').getBoundingClientRect();
        const sheet = UI.mob.sheet.getBoundingClientRect();
        const canvas = document.querySelector('#view').getBoundingClientRect();
        const view = Render.bview;
        const inset = Render.battleInset || 0;
        const pushedCy = Math.max((Render.h - inset) / 2 + 12, (Render.h - inset) * 0.55);
        const corners = [[0, 0], [6, 0], [0, 4], [6, 4]].map(([gx, gy]) => {
          const p = Render.biso(gx + 0.5, gy + 0.5);
          return view.cy + (p.y - view.fy) * view.s;
        });
        const arenaTop = Math.min(...corners);
        const unit = Battle.units.find((u) => u.side === 'party');
        const up = Render.unitScreen(unit);
        const unitY = view.cy + (up.y - view.fy) * view.s;
        return {
          cy: view.cy,
          h: Render.h,
          inset,
          bannerBottom: banner.bottom - canvas.top,
          sheetTop: sheet.top - canvas.top,
          pushedCy,
          arenaTop,
          unitY,
          centered: Math.abs(view.cy - Render.h / 2) < 2,
          clearOfBanner: arenaTop > banner.bottom - canvas.top + 8,
          unitAboveTray: unitY < sheet.top - canvas.top - 4,
          notPushed: view.cy > pushedCy + 40,
        };
      });
      assert.ok(r.inset > 80, `tray inset should still be measured (${size.width}): ${JSON.stringify(r)}`);
      assert.equal(r.centered, true, `arena must stay mid-canvas (${size.width}): ${JSON.stringify(r)}`);
      assert.ok(r.clearOfBanner, `diamond must clear the top banner (${size.width}): ${JSON.stringify(r)}`);
      assert.ok(r.unitAboveTray, `acting unit should remain above the tray overlay (${size.width}): ${JSON.stringify(r)}`);
      assert.ok(r.notPushed, `arena must not use the old tray-push center (${size.width}): ${JSON.stringify(r)}`);
      await p.screenshot({ path: `/tmp/battle-tray-overlay-${size.width}.png` });
      assert.deepEqual(errors, []);
      await p.close();
    }
  } finally {
    await b.close();
  }
});
