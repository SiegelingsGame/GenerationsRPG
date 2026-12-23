const { test } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const fs = require('fs');

const URL = process.env.GAME_TEST_URL || 'http://127.0.0.1:8770';
function chromePath() {
  if (fs.existsSync('/usr/bin/chromium')) return '/usr/bin/chromium';
  if (fs.existsSync('/usr/local/bin/google-chrome')) return '/usr/local/bin/google-chrome';
}

async function openGame() {
  const b = await chromium.launch({
    headless: true,
    ...(chromePath() ? { executablePath: chromePath() } : {}),
    args: ['--no-sandbox'],
  });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  await p.goto(URL);
  await p.evaluate(() => {
    UI.closeAll();
    newGame();
    const c = makeChar({ name: 'Tobias', house: G.house.name, status: 'party', cls: 'warrior' });
    G.mcId = G.founderId = c.id;
    G.party = [c.id];
    G.house.heroes = [c.id];
    G.house.heirloom = makeHeirloom();
    G.house.gold = 800;
    Equip.seedStarter(c, 1);
    Game.enterWorld(false);
  });
  return { b, p, errors };
}

test('selected Rare wrap keeps rarity color and Buy page 1 leads with Rare+', async () => {
  const { b, p, errors } = await openGame();
  try {
    await p.evaluate(() => {
      const town = G.world.towns[0];
      G.pos = { x: town.x, y: town.y };
      G.ppos = { ...G.pos };
      TownView.start(tileAt(town.x, town.y));
      Equip.ensureTownMarket(town);
      town.market.stock = [
        Equip.makeItem('boots', 1, { rarity: 'common' }),
        Equip.makeItem('helm', 1, { rarity: 'uncommon' }),
        Equip.makeItem('ring', 2, { rarity: 'rare', affixes: [{ key: 'crit', n: 6 }] }),
        Equip.makeItem('armor', 2, { rarity: 'common' }),
        Equip.makeItem('blade', 2, { rarity: 'epic', affixes: [{ key: 'venom', n: 1 }] }),
      ];
      UI.marketSel = {};
      UI.showMarket('buy');
    });
    await p.locator('.mk-offer').first().waitFor();
    const page = await p.evaluate(() => {
      const rows = [...document.querySelectorAll('.mk-offer')].map((row) => ({
        name: row.querySelector('b') && row.querySelector('b').textContent,
        rare: row.classList.contains('rar-rare') || row.classList.contains('rar-epic') || row.classList.contains('rar-legendary'),
        desc: [...row.querySelectorAll('small')].map((s) => s.textContent).join(' '),
      }));
      const banner = document.querySelector('.mk-banner');
      const reason = document.querySelector('.mk-smith .mk-reason');
      return {
        firstRare: rows[0] && rows[0].rare,
        names: rows.map((r) => r.name),
        affix: rows.every((r) => /tier/.test(r.desc)),
        banner: !!(banner && banner.getClientRects().length),
        reason: reason && reason.textContent,
        rows: rows.length,
      };
    });
    assert.equal(page.firstRare, true);
    assert.ok(page.names.some((n) => /^Rare |^Epic /.test(n)));
    assert.equal(page.affix, true);
    assert.ok(page.rows >= 4);
    assert.match(page.reason || '', /stall/);
    await p.locator('.mk-offer.rar-epic, .mk-offer.rar-rare').first().click();
    const selected = await p.evaluate(() => {
      const row = document.querySelector('.mk-offer.on');
      const cs = row && getComputedStyle(row);
      return {
        picked: row && row.querySelector('.mk-picked') && row.querySelector('.mk-picked').textContent,
        border: cs && cs.borderTopColor,
        name: row && row.querySelector('b') && row.querySelector('b').textContent,
        fab: UI.signatureContext() && UI.signatureContext().right,
      };
    });
    assert.equal(selected.picked, 'Selected');
    assert.match(selected.name, /Rare|Epic/);
    assert.match(selected.fab, /^Buy · \d+g$/);
    assert.equal(/224,\s*184,\s*76/.test(selected.border) && /Rare/.test(selected.name), false);
    assert.ok(/90,\s*160,\s*230/.test(selected.border) || /192,\s*132,\s*232/.test(selected.border) || /224,\s*184,\s*76/.test(selected.border));
    await p.screenshot({ path: '/opt/cursor/artifacts/manager/wow-market-rare-selected.png' });
    await p.screenshot({ path: '/opt/cursor/artifacts/manager/wow-market-buy.png' });
    await p.evaluate(() => UI.signatureContext().primary());
    const toast = await p.evaluate(() => {
      const t = document.querySelector('.toast');
      return { text: t && t.textContent, cls: t && t.className, screens: document.querySelectorAll('.scr-wrap').length };
    });
    assert.match(toast.text || '', /wears|stash/);
    assert.match(toast.cls || '', /rar-rare|rar-epic/);
    assert.equal(toast.screens, 1);
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
});

test('Rare try-on rim and battle tray name the worn Rare piece', async () => {
  const { b, p, errors } = await openGame();
  try {
    await p.evaluate(() => {
      const c = ch(G.mcId);
      const blade = Equip.makeItem('blade', 2, { rarity: 'rare', affixes: [{ key: 'venom', n: 1 }] });
      Equip.addToStash(blade);
      UI.showInventory(c, blade.id, 'worn');
    });
    await p.locator('.inv2-doll').waitFor();
    const doll = await p.evaluate(() => {
      const el = document.querySelector('.inv2-doll');
      return { cls: el && el.className, pip: !!(el && el.querySelector('.rar-pip')), border: el && getComputedStyle(el).borderTopColor };
    });
    assert.match(doll.cls, /rar-rare/);
    assert.equal(doll.pip, true);
    assert.match(doll.border, /90,\s*160,\s*230/);
    await p.screenshot({ path: '/opt/cursor/artifacts/manager/wow-rare-tryon.png' });
    await p.evaluate(() => {
      const c = ch(G.mcId);
      const blade = (G.house.stash || []).find((it) => it && it.rarity === 'rare');
      Equip.equipItem(c, blade, true);
      UI.closeAll();
      Game.battle([{ name: 'Ghoul', type: 'ghoul', hp: 30, atk: 3, def: 1, maxHp: 30 }], { kind: 'wild', title: 'Road fight' });
    });
    await p.locator('.bt-gear').waitFor();
    const battle = await p.evaluate(() => ({
      line: document.querySelector('.bt-gear') && document.querySelector('.bt-gear').textContent,
      attack: [...document.querySelectorAll('button')].some((b) => /Attack/.test(b.textContent)),
    }));
    assert.match(battle.line || '', /Rare/);
    assert.match(battle.line || '', /Venom on hit/);
    await p.screenshot({ path: '/opt/cursor/artifacts/manager/wow-battle-gear.png' });
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
});

test('Years Turn finish FAB is Lead and post-Lead toast waits for the world', async () => {
  const { b, p, errors } = await openGame();
  try {
    await p.evaluate(() => {
      const mc = ch(G.mcId);
      mc.born = G.day - 28 * DAYS_PER_YEAR;
      const heir = makeChar({ name: 'Daiie', house: G.house.name, status: 'household', cls: 'warrior', parents: [mc.id], born: G.day - 22 * DAYS_PER_YEAR });
      mc.children = [heir.id];
      G.heirId = heir.id;
      const blade = Equip.makeItem('blade', 3, { rarity: 'rare', affixes: [{ key: 'crit', n: 6 }] });
      Equip.ensureChar(mc);
      if (mc.equip.hand) Equip.addToStash(mc.equip.hand);
      mc.equip.hand = blade;
      Equip.syncLegacy(mc);
      kill(mc, 'a test death');
      Game.succession();
    });
    await p.locator('button.act', { hasText: 'Skip' }).click();
    await p.getByText('What the last head left').waitFor();
    const finish = await p.evaluate(() => ({
      fab: UI.signatureContext() && UI.signatureContext().right,
      rare: [...document.querySelectorAll('.tl-inherit')].some((el) => /Rare/.test(el.textContent)),
      heading: [...document.querySelectorAll('h4')].some((el) => /What the last head left/.test(el.textContent)),
    }));
    assert.match(finish.fab || '', /^Lead as /);
    assert.equal(finish.rare, true);
    assert.equal(finish.heading, true);
    await p.screenshot({ path: '/opt/cursor/artifacts/manager/wow-years-lead-fab.png' });
    await p.evaluate(() => UI.signatureContext().primary());
    await p.waitForTimeout(200);
    const after = await p.evaluate(() => ({
      match: /Arranged Match/.test(document.body.innerText),
      toast: [...document.querySelectorAll('.toast')].map((t) => t.textContent).join(' | '),
      pending: !!G.pendingHeirStash,
      town: !!(typeof TownView !== 'undefined' && TownView.open),
    }));
    if (after.match) {
      assert.equal(/wait in the House stash/.test(after.toast), false);
      await p.evaluate(() => UI.closeAll());
      await p.evaluate(() => Game.after());
    }
    const news = p.getByRole('button', { name: 'Continue', exact: true });
    if (await news.count()) await news.click();
    const world = await p.evaluate(() => ({
      toast: [...document.querySelectorAll('.toast')].map((t) => t.textContent).join(' | '),
      wing: document.querySelector('.signature-right') && document.querySelector('.signature-right').textContent,
      pending: !!G.pendingHeirStash,
      context: UI.signatureContext(),
    }));
    assert.match(world.toast, /wait in the House stash/);
    assert.equal(world.pending, true);
    assert.equal(world.context, null);
    assert.match(world.wing || '', /House stash/i);
    await p.screenshot({ path: '/opt/cursor/artifacts/manager/wow-world-stash.png' });
    await p.evaluate(() => UI.showInventory(ch(G.mcId)));
    const opened = await p.evaluate(() => ({
      stash: !!document.querySelector('.inv2-stash'),
      pending: !!G.pendingHeirStash,
      worn: Object.values(ch(G.mcId).equip || {}).filter(Boolean).length,
    }));
    assert.equal(opened.stash, true);
    assert.equal(opened.pending, false);
    assert.equal(opened.worn, 0);
    saveCheck: {
      const saved = await p.evaluate(() => {
        saveGame();
        const raw = JSON.parse(localStorage.getItem('generations-rpg-save-v1'));
        return { version: raw.version, rarity: (raw.house.stash || []).some((it) => it && it.rarity === 'rare') };
      });
      assert.equal(saved.version, 2);
      assert.equal(saved.rarity, true);
    }
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
});
