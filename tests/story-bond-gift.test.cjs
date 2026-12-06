const { test } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const fs = require('fs');

const URL = process.env.GAME_TEST_URL || 'http://127.0.0.1:8779';
function chromePath() {
  if (fs.existsSync('/usr/bin/chromium')) return '/usr/bin/chromium';
  if (fs.existsSync('/usr/local/bin/google-chrome')) return '/usr/local/bin/google-chrome';
}

test('spend time and buying gear are chronicled for Story and camp reflection', async () => {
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
      const c = makeChar({ name: 'Osys', house: G.house.name, status: 'party', gender: 'man', orientation: 'straight' });
      G.mcId = G.founderId = c.id;
      G.party = [c.id];
      G.house.heroes = [c.id];
      G.house.heirloom = makeHeirloom();
      Game.enterWorld(false);
    });

    const result = await p.evaluate(() => {
      const mc = ch(G.mcId);
      const sp = makeChar({
        name: 'Bruli',
        gender: 'woman',
        orientation: 'straight',
        race: mc.race,
        house: G.house.name,
        status: 'party',
        born: G.day - DAYS_PER_YEAR * 22,
      });
      marry(mc, sp);
      G.party.push(sp.id);
      G.house.gold = Math.max(G.house.gold, 200);
      const before = (G.ledger || []).length;

      Game.interact(sp, 'time');
      Game.interact(sp, 'gift');

      Equip.ensureChar(sp);
      const offers = Equip.marketOffers(sp, 2);
      const offer = offers[0];
      if (offer) Game.buyEquipOffer(sp, offer);

      const ledger = G.ledger || [];
      const added = ledger.slice(before);
      const bondEv = added.filter((e) => e.type === 'bond');
      const giftEv = added.filter((e) => e.type === 'gift');
      const storyForSp = UI.lifeEvents(sp);
      const campTypes = ['deed', 'ward', 'head', 'camp', 'final', 'forced', 'scandal', 'bond', 'gift'];
      const campPool = ledger.filter((e) => campTypes.includes(e.type));
      return {
        mcId: mc.id,
        spId: sp.id,
        bondCount: bondEv.length,
        giftCount: giftEv.length,
        bondText: bondEv[0] && bondEv[0].text,
        giftTexts: giftEv.map((e) => e.text),
        bondIds: bondEv[0] && bondEv[0].ids,
        hasStory: !!storyForSp,
        campHasBondOrGift: campPool.some((e) => e.type === 'bond' || e.type === 'gift'),
        bought: !!offer,
      };
    });

    assert.ok(result.bondCount >= 1, 'spend time should add a bond chronicle entry');
    assert.match(result.bondText, /spend/);
    assert.ok(result.bondIds.includes(result.mcId) && result.bondIds.includes(result.spId));
    assert.ok(result.giftCount >= 1, 'gift / buy should add gift chronicle entries');
    assert.ok(result.giftTexts.some((t) => /gift/i.test(t)), 'give a gift should be recorded');
    if (result.bought) {
      assert.ok(result.giftTexts.some((t) => /bought/i.test(t)), 'buying gear for someone should be recorded');
    }
    assert.equal(result.hasStory, true);
    assert.equal(result.campHasBondOrGift, true);
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
});
