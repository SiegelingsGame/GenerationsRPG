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
      const wearer = Equip.defaultWearer(item);
      const bought = Game.buyTownItem(id);
      const toast = document.querySelector('.toast') && document.querySelector('.toast').textContent;
      const inStashOrWorn = G.house.stash.some((it) => it.id === id) || Object.values((wearer || ch(G.mcId)).equip).some((it) => it && it.id === id);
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
        toast,
        wearerName: wearer && wearer.name,
        headId: G.mcId,
        wearerId: wearer && wearer.id,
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
    assert.equal(r.wearerId, r.headId);
    assert.match(r.toast || '', /wears|went to the House stash/);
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
        inherited: (Game.inheritedGear || []).some((it) => it.id === wornId),
        heirEmpty: !Object.values(ch(G.mcId).equip || {}).some((it) => it && it.id === wornId),
      };
    });
    await p.locator('button.act', { hasText: 'Skip' }).click();
    const left = p.getByText('What the last head left');
    await left.waitFor();
    const seen = await p.evaluate(() => {
      const inView = (el) => {
        const r = el.getBoundingClientRect();
        return r.top >= 0 && r.bottom <= window.innerHeight && r.height > 0;
      };
      const h = [...document.querySelectorAll('h4')].find((e) => e.textContent.includes('What the last head left'));
      const lines = [...document.querySelectorAll('.tl-inherit')];
      const feed = document.querySelector('.tl-feed');
      const fr = feed && feed.getBoundingClientRect();
      const inheritRows = [...document.querySelectorAll('.tl-feed .lrow')].filter((row) => / inherited /.test(row.textContent || ''));
      const year = document.querySelector('.tl-year');
      return {
        heading: !!(h && inView(h)),
        items: lines.length > 0 && lines.every((line) => inView(line) && line.scrollWidth <= line.clientWidth + 1),
        rare: lines.some((line) => /Rare/.test(line.textContent) && /Fine Blade|Blade/.test(line.textContent)),
        feedInherit: inheritRows.length > 0 && inheritRows.every((row) => {
          const r = row.getBoundingClientRect();
          const text = row.querySelector('.ltext');
          return fr && r.top >= fr.top - 1 && r.bottom <= fr.bottom + 1 && text && text.scrollWidth <= text.clientWidth + 1 && /inherited/.test(text.textContent);
        }) && ![...feed.querySelectorAll('.lrow')].some((row) => {
          const r = row.getBoundingClientRect();
          const overlaps = fr && r.bottom > fr.top + 1 && r.top < fr.bottom - 1;
          const fully = fr && r.top >= fr.top - 1 && r.bottom <= fr.bottom + 1;
          return overlaps && !fully;
        }),
        yearWhole: !!(year && inView(year) && /^\d{3,4}$/.test(year.textContent.trim())),
        lead: !![...document.querySelectorAll('button')].find((b) => /Lead as/.test(b.textContent) && inView(b)),
      };
    });
    assert.equal(seen.heading, true);
    assert.equal(seen.items, true);
    assert.equal(seen.rare, true);
    assert.equal(seen.feedInherit, true);
    assert.equal(seen.yearWhole, true);
    assert.equal(seen.lead, true);
    await p.screenshot({ path: '/opt/cursor/artifacts/manager/years-turn-inherit.png' });
    assert.equal(r.stashed, true);
    assert.equal(r.stillWorn, false);
    assert.equal(r.savedRarity, 'rare');
    assert.equal(r.loadedRarity, 'rare');
    assert.equal(r.version, 2);
    assert.equal(r.chron, true);
    assert.equal(r.inherited, true);
    assert.equal(r.heirEmpty, true);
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
    const buyFab = await p.evaluate(() => UI.signatureContext() && UI.signatureContext().right);
    assert.equal(buyFab, 'Try on');
    await p.evaluate(() => {
      const common = [...document.querySelectorAll('.mk-offer')].find((row) => row.classList.contains('rar-common') || row.classList.contains('rar-uncommon'));
      (common || document.querySelector('.mk-offer')).click();
    });
    const selectedFab = await p.evaluate(() => {
      const row = document.querySelector('.mk-offer.on');
      const border = row && getComputedStyle(row).borderColor;
      const rarePlus = row && (row.classList.contains('rar-rare') || row.classList.contains('rar-epic') || row.classList.contains('rar-legendary'));
      return {
        right: UI.signatureContext() && UI.signatureContext().right,
        selected: document.querySelectorAll('.mk-offer.on').length,
        picked: !!(document.querySelector('.mk-offer.on .mk-picked')),
        gold: !!(border && /224,\s*184,\s*76/.test(border)),
        rarePlus,
        border,
      };
    });
    assert.match(selectedFab.right, /^Buy · \d+g$/);
    assert.equal(selectedFab.selected, 1);
    assert.equal(selectedFab.picked, true);
    if (!selectedFab.rarePlus) assert.equal(selectedFab.gold, true);
    await p.screenshot({ path: '/opt/cursor/artifacts/manager/market-buy-fab.png' });
    await p.evaluate(() => UI.showMarket('sell'));
    await p.screenshot({ path: '/opt/cursor/artifacts/manager/market-sell.png' });
    const sellFab = await p.evaluate(() => UI.signatureContext());
    assert.equal(sellFab.right, 'Sell');
    assert.equal(sellFab.disabled, true);
    await p.evaluate(() => {
      Equip.addToStash(Equip.makeItem('blade', 3, { rarity: 'rare', affixes: [{ key: 'crit', n: 6 }] }));
      Equip.addToStash(Equip.makeItem('armor', 2, { rarity: 'uncommon' }));
      Equip.addToStash(Equip.makeItem('ring', 4, { rarity: 'epic', affixes: [{ key: 'focus', n: 1 }, { key: 'agi', n: 1 }] }));
      UI.showMarket('buy');
    });
    await p.getByRole('button', { name: '🧥 Try on & equip' }).click();
    await p.locator('.inv2-worn').waitFor();
    const stacked = await p.evaluate(() => ({
      screens: document.querySelectorAll('.scr-wrap').length,
      marketText: [...document.querySelectorAll('.scr-title b, .mk-reason')].map((el) => el.textContent).join(' | '),
      title: document.querySelector('.scr-title b') && document.querySelector('.scr-title b').textContent,
      wearing: !!document.querySelector('.inv2-worn'),
    }));
    assert.equal(stacked.screens, 1, 'Market must close before inventory opens');
    assert.equal(/Market|Merchants buy/.test(stacked.marketText), false, stacked.marketText);
    assert.equal(stacked.title, 'Tobias');
    assert.equal(stacked.wearing, true);
    await p.screenshot({ path: '/opt/cursor/artifacts/manager/tryon-from-market.png' });
    await p.evaluate(() => UI.showInventory(ch(G.mcId), null, 'stash'));
    await p.locator('.inv2-stash').waitFor();
    const wrap = await p.evaluate(() => {
      const small = document.querySelector('.inv2-cell small');
      const cs = small ? getComputedStyle(small) : null;
      return { text: small && small.textContent, wrap: cs && cs.whiteSpace, clamp: cs && cs.webkitLineClamp };
    });
    assert.match(wrap.text, /Rare|Uncommon|Epic/);
    assert.equal(wrap.wrap, 'normal');
    await p.screenshot({ path: '/opt/cursor/artifacts/manager/stash-rarity.png' });
    await p.getByRole('button', { name: 'Back', exact: true }).click();
    await p.locator('.mk-offer, .mk-smith, .inv2-worn').first().waitFor();
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
});
