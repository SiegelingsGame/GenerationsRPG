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
    Equip.seedStarter(c, 1);
    Game.enterWorld(false);
  });
  return { b, p, errors };
}

test('rarity is distinct from tier, migrates old items, and shows in descriptions', async () => {
  const { b, p, errors } = await openGame();
  try {
    const r = await p.evaluate(() => {
      const plain = Equip.makeItem('blade', 3);
      const rare = Equip.makeItem('blade', 2, { rarity: 'rare', affixes: [{ key: 'undead', n: 8 }] });
      const old = { id: 'old1', kind: 'helm', tier: 2, slot: 'head', name: 'Steel Helm', atk: 0, def: 2, mag: 0 };
      Equip.migrateItem(old);
      Equip.addToStash(rare);
      return {
        plainRarity: plain.rarity,
        plainTier: plain.tier,
        rareRarity: rare.rarity,
        rareAffix: rare.affixes[0] && rare.affixes[0].key,
        desc: Equip.itemDesc(rare),
        oldRarity: old.rarity,
        oldAffixes: old.affixes.length,
        commonHasAffix: (plain.affixes || []).length,
      };
    });
    assert.equal(r.plainRarity, 'common');
    assert.equal(r.plainTier, 3);
    assert.equal(r.rareRarity, 'rare');
    assert.equal(r.rareAffix, 'undead');
    assert.match(r.desc, /Rare/);
    assert.match(r.desc, /undead/);
    assert.equal(r.oldRarity, 'common');
    assert.equal(r.oldAffixes, 0);
    assert.equal(r.commonHasAffix, 0);
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
});

test('town market buys and sells, sell is cheaper, worn gear is refused', async () => {
  const { b, p, errors } = await openGame();
  try {
    const r = await p.evaluate(() => {
      const town = G.world.towns[0];
      G.pos = { x: town.x, y: town.y };
      G.ppos = { ...G.pos };
      Equip.ensureTownMarket(town);
      const item = town.market.stock[0];
      const buy = Equip.buyPrice(item, town);
      const sell = Equip.sellPrice(item, town);
      const gold0 = G.house.gold;
      G.house.gold = buy + 50;
      const id = item.id;
      const bought = Game.buyTownItem(id);
      const inStashOrWorn = G.house.stash.some((it) => it.id === id) || Object.values(ch(G.mcId).equip).some((it) => it && it.id === id);
      const goldAfterBuy = G.house.gold;
      const worn = Object.values(ch(G.mcId).equip).find((it) => it && it.id === id);
      let sellWorn = false;
      if (worn) sellWorn = Game.sellStashItem(id);
      if (worn) Equip.unequip(ch(G.mcId), worn.slot);
      const stashItem = Equip.findInStash(id);
      const sold = stashItem ? Game.sellStashItem(id) : false;
      return {
        stock: town.market.stock.length,
        buy, sell, cheaper: sell < buy,
        bought, inStashOrWorn, goldAfterBuy, gold0,
        sellWorn, sold,
        gone: !Equip.findInStash(id),
        reason: Equip.priceReason(town),
        potion: Equip.potionPrice(),
      };
    });
    assert.ok(r.stock >= 3, 'town keeps a handful of stock');
    assert.equal(r.cheaper, true);
    assert.equal(r.bought, true);
    assert.equal(r.inStashOrWorn, true);
    assert.equal(r.sellWorn, false);
    assert.equal(r.sold, true);
    assert.equal(r.gone, true);
    assert.match(r.reason, /prices|House|smith/i);
    assert.equal(r.potion, 25);
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
});

test('succession stashes the dead head worn gear and old saves keep rarity', async () => {
  const { b, p, errors } = await openGame();
  try {
    const r = await p.evaluate(() => {
      const mc = ch(G.mcId);
      const heir = makeChar({ name: 'Daiie', house: G.house.name, status: 'household', cls: 'warrior', parents: [mc.id], born: G.day - 20 * DAYS_PER_YEAR });
      mc.children = mc.children || [];
      mc.children.push(heir.id);
      G.heirId = heir.id;
      const blade = Equip.makeItem('blade', 3, { rarity: 'rare', affixes: [{ key: 'crit', n: 6 }] });
      Equip.ensureChar(mc);
      if (mc.equip.hand) Equip.addToStash(mc.equip.hand);
      mc.equip.hand = blade;
      Equip.syncLegacy(mc);
      const wornId = blade.id;
      kill(mc, 'a test death');
      Game.succession();
      const stashed = (G.house.stash || []).find((it) => it.id === wornId);
      const stillWorn = mc.equip.hand && mc.equip.hand.id === wornId;
      saveGame();
      const raw = JSON.parse(localStorage.getItem('generations-rpg-save-v1'));
      const saved = (raw.house.stash || []).find((it) => it.id === wornId);
      loadGame();
      const loaded = (G.house.stash || []).find((it) => it.id === wornId);
      return {
        pending: G.pendingSuccession,
        stashed: !!(stashed && stashed.rarity === 'rare'),
        stillWorn: !!stillWorn,
        heirAlive: !!(heir && G.chars[heir.id]),
        savedRarity: saved && saved.rarity,
        loadedRarity: loaded && loaded.rarity,
        version: G.version,
        chron: (G.log || []).some((e) => /inherited/i.test(e.text || '')),
      };
    });
    assert.equal(r.stashed, true);
    assert.equal(r.stillWorn, false);
    assert.equal(r.savedRarity, 'rare');
    assert.equal(r.loadedRarity, 'rare');
    assert.equal(r.version, 2);
    assert.equal(r.chron, true);
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
});

test('market tray shows potions, buy, and sell with rarity color', async () => {
  const { b, p, errors } = await openGame();
  try {
    await p.evaluate(() => {
      const town = G.world.towns[0];
      G.pos = { x: town.x, y: town.y };
      G.ppos = { ...G.pos };
      TownView.start(tileAt(town.x, town.y));
      UI.showMarket('buy');
      const rare = town.market.stock.find((it) => it.rarity === 'rare' || it.rarity === 'epic' || it.rarity === 'uncommon') || town.market.stock[0];
      rare.rarity = rare.rarity === 'common' ? 'rare' : rare.rarity;
      UI.showMarket('buy');
    });
    await p.locator('.scr-tabs').waitFor();
    const labels = await p.locator('.scr-tabs button').allTextContents();
    assert.ok(labels.some((t) => /Potions/.test(t)));
    assert.ok(labels.some((t) => /Buy/.test(t)));
    assert.ok(labels.some((t) => /Sell/.test(t)));
    assert.equal(labels.some((t) => t.trim() === 'Tobias'), false);
    const color = await p.evaluate(() => {
      const name = document.querySelector('.mk-offer b');
      return name ? getComputedStyle(name).color : '';
    });
    assert.ok(color && color !== 'rgb(236, 228, 212)', 'rarity name is not the default body color');
    await p.screenshot({ path: '/opt/cursor/artifacts/manager/market-buy.png' });
    await p.evaluate(() => UI.showMarket('sell'));
    await p.screenshot({ path: '/opt/cursor/artifacts/manager/market-sell.png' });
    await p.evaluate(() => {
      Equip.addToStash(Equip.makeItem('blade', 3, { rarity: 'rare', affixes: [{ key: 'crit', n: 6 }] }));
      Equip.addToStash(Equip.makeItem('armor', 2, { rarity: 'uncommon' }));
      Equip.addToStash(Equip.makeItem('ring', 4, { rarity: 'epic', affixes: [{ key: 'focus', n: 1 }, { key: 'agi', n: 1 }] }));
      UI.showMarket('buy');
    });
    await p.getByRole('button', { name: '🧥 Try on & equip' }).click();
    await p.locator('.inv2-stash').waitFor();
    const stacked = await p.evaluate(() => ({
      screens: document.querySelectorAll('.scr-wrap').length,
      marketText: [...document.querySelectorAll('.scr-title b, .mk-reason')].map((el) => el.textContent).join(' | '),
      stashTitle: document.querySelector('.scr-title b') && document.querySelector('.scr-title b').textContent,
    }));
    assert.equal(stacked.screens, 1, 'Market must close before inventory opens');
    assert.equal(/Market|Merchants buy/.test(stacked.marketText), false, stacked.marketText);
    assert.equal(stacked.stashTitle, 'Tobias');
    await p.screenshot({ path: '/opt/cursor/artifacts/manager/stash-rarity.png' });
    await p.getByRole('button', { name: 'Back', exact: true }).click();
    await p.locator('.mk-offer, .mk-smith').first().waitFor();
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
});
