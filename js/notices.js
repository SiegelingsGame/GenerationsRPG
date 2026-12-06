// Town notice-board jobs: deliveries, fetches, camp clearances, raider intercepts,
// caravan escorts, vigils, hunts, patrols and related short contracts.
'use strict';

const Notices = {
  MAX_ACTIVE: 3,
  POSTS: 3,
};

Notices.ensure = function () {
  if (!G.notices) G.notices = { jobs: [], boards: {} };
  if (!G.notices.jobs) G.notices.jobs = [];
  if (!G.notices.boards) G.notices.boards = {};
  return G.notices;
};

Notices.active = function () {
  this.ensure();
  return G.notices.jobs.filter((j) => j.state === 'active');
};

Notices.job = function (id) {
  return this.ensure().jobs.find((j) => j.id === id) || null;
};

Notices.townName = function (idx) {
  const t = G.world.towns[idx];
  return t && !t.fallen ? t.name : 'a fallen town';
};

Notices.rewardText = function (r = {}) {
  const bits = [];
  if (r.gold) bits.push(`${r.gold}g`);
  if (r.prestige) bits.push(`${r.prestige} prestige`);
  if (r.xp) bits.push(`${r.xp} XP`);
  if (r.prosperity) bits.push('prosperity');
  return bits.join(' · ') || 'thanks';
};

Notices.spotNear = function (town, opts = {}) {
  const minD = opts.min ?? 3, maxD = opts.max ?? 10;
  const biomes = opts.biomes || ['forest', 'hills', 'grass', 'swamp', 'jungle', 'snow', 'desert'];
  const taken = [...liveTowns(), G.world.estate, ...(G.world.camps || []), ...this.active().filter((j) => j.x != null)];
  const spots = G.world.map.tiles.filter((t) => biomes.includes(t.type) && isLand(t) && !t.feature
    && (!opts.sameLand || t.land === tileAt(town.x, town.y).land)
    && taken.every((o) => Math.abs(o.x - t.x) + Math.abs(o.y - t.y) >= 3)
    && (() => { const d = Math.abs(t.x - town.x) + Math.abs(t.y - town.y); return d >= minD && d <= maxD; })());
  return spots.length ? R.pick(spots) : null;
};

Notices.otherTown = function (fromIdx, preferFar = false) {
  const from = G.world.towns[fromIdx];
  if (!from || !LS.ensure()) return null;
  const here = { x: from.x, y: from.y };
  const list = liveTowns().filter((t) => t !== from && LS.path(here, t));
  if (!list.length) return null;
  list.sort((a, b) => Math.hypot(a.x - from.x, a.y - from.y) - Math.hypot(b.x - from.x, b.y - from.y));
  if (preferFar && list.length > 1) return list[Math.min(list.length - 1, 1 + Math.floor(list.length / 2))];
  return list[0];
};

Notices.baseReward = function (scale = 1) {
  const lvl = Math.max(1, Math.round(partyLevel()));
  return {
    gold: Math.round((35 + lvl * 8 + R.int(0, 20)) * scale * era().income),
    prestige: Math.max(1, Math.round((1 + lvl * 0.15) * scale)),
    xp: Math.round((14 + lvl * 3) * scale),
    prosperity: +(0.2 * scale).toFixed(2),
  };
};

Notices.dirOf = function (from, to) {
  const dx = to.x - from.x, dy = to.y - from.y;
  return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'east' : 'west') : (dy > 0 ? 'south' : 'north');
};

Notices.placeLabel = function (x, y) {
  const t = tileAt(x, y);
  const bio = t ? GD.BIOMES[t.type].name.toLowerCase() : 'wilds';
  return `the ${bio} (${x},${y})`;
};

// ---------------------------------------------------------------- generators
Notices.generators = {
  deliver(town, idx) {
    const dest = Notices.otherTown(idx);
    if (!dest) return null;
    const parcel = R.pick(['sealed letters', 'a crate of dye', 'a wedding gift', 'tax rolls', 'a physician\'s satchel', 'seed grain', 'a signed charter']);
    const reward = Notices.baseReward(0.9);
    return {
      type: 'deliver', title: `Deliver ${parcel}`,
      desc: `Carry ${parcel} from ${town.name} to ${dest.name}. Do not open the seal.`,
      destTownIdx: G.world.towns.indexOf(dest), x: dest.x, y: dest.y,
      parcel, reward, tag: 'Delivery',
    };
  },
  fetch(town, idx) {
    const spot = Notices.spotNear(town, { biomes: ['forest', 'hills', 'swamp', 'jungle', 'grass'], min: 4, max: 11, sameLand: true });
    if (!spot) return null;
    // Prefer an existing cave, mine or ruin nearby when available.
    const ruins = G.world.map.tiles.filter((t) => (t.feature === 'ruins' || t.feature === 'cave' || t.feature === 'mine')
      && Math.abs(t.x - town.x) + Math.abs(t.y - town.y) <= 12
      && Math.abs(t.x - town.x) + Math.abs(t.y - town.y) >= 3);
    const site = ruins.length && R.chance(0.55) ? R.pick(ruins) : spot;
    const goods = R.pick(['stolen ledgers', 'a family heirloom', 'surveyor\'s tools', 'a merchant\'s strongbox', 'rare ore samples', 'a missing contract']);
    return {
      type: 'fetch', title: `Retrieve ${goods}`,
      desc: `${goods[0].toUpperCase() + goods.slice(1)} were left near ${Notices.placeLabel(site.x, site.y)} to the ${Notices.dirOf(town, site)}. Bring them back to ${town.name}.`,
      x: site.x, y: site.y, returnTownIdx: idx, goods, hasItem: false,
      reward: Notices.baseReward(1.1), tag: 'Fetch',
    };
  },
  camp(town) {
    const existing = (G.world.camps || []).filter((cp) => Math.abs(cp.x - town.x) + Math.abs(cp.y - town.y) <= 12);
    if (existing.length) {
      const cp = R.pick(existing);
      return {
        type: 'camp', title: `Destroy ${cp.name}`,
        desc: `The board names ${cp.name} camped in ${Notices.placeLabel(cp.x, cp.y)}. Burn the tents and scatter the band.`,
        x: cp.x, y: cp.y, campId: cp.id,
        reward: Notices.baseReward(1.35), tag: 'Bounty',
      };
    }
    const spot = Notices.spotNear(town, { biomes: ['forest', 'hills', 'grass', 'swamp', 'jungle'], min: 4, max: 10, sameLand: true });
    if (!spot) return null;
    const name = `the ${R.pick(CAMP_NAMES.a)} ${R.pick(CAMP_NAMES.b)}`;
    return {
      type: 'camp', title: `Destroy ${name}`,
      desc: `Scouts report ${name} gathering in ${Notices.placeLabel(spot.x, spot.y)}. Find the camp and destroy it.`,
      x: spot.x, y: spot.y, spawnCamp: { name, str: R.float(1.4, 2.8) },
      reward: Notices.baseReward(1.35), tag: 'Bounty',
    };
  },
  intercept(town, idx) {
    const spot = Notices.spotNear(town, { min: 2, max: 5, biomes: ['grass', 'hills', 'forest', 'desert', 'snow'], sameLand: true });
    if (!spot) return null;
    const name = R.pick(['Ashen Riders', 'Crooked Spears', 'Night Wolves', 'Red Knives', 'Hollow Banner']);
    return {
      type: 'intercept', title: `Intercept the ${name}`,
      desc: `Raiders calling themselves the ${name} ride for ${town.name} from the ${Notices.dirOf(town, spot)}. Meet them on the road before they reach the gates.`,
      x: spot.x, y: spot.y, raidName: name.toLowerCase(), townIdx: idx,
      reward: Notices.baseReward(1.25), tag: 'Intercept',
    };
  },
  caravan(town, idx) {
    const dest = Notices.otherTown(idx, true);
    if (!dest) return null;
    const cargo = R.pick(['spice', 'timber', 'wool', 'salt', 'tools', 'wine']);
    return {
      type: 'caravan', title: `Guard the ${cargo} caravan`,
      desc: `Merchants need blades for the road to ${dest.name}. Guard their ${cargo} wagons the whole way.`,
      destTownIdx: G.world.towns.indexOf(dest), x: dest.x, y: dest.y, cargo,
      reward: Notices.baseReward(1.2), tag: 'Escort',
    };
  },
  vigil(town) {
    const spot = Notices.spotNear(town, { biomes: ['hills', 'forest', 'grass', 'snow', 'desert'], min: 3, max: 8, sameLand: true });
    if (!spot) return null;
    const nights = R.int(2, 4);
    const why = R.pick(['watch for smugglers', 'keep a survey fire burning', 'guard a burial mound', 'hold a disputed ford', 'wait for a rendezvous']);
    return {
      type: 'vigil', title: `Camp vigil · ${nights} nights`,
      desc: `Hold camp at ${Notices.placeLabel(spot.x, spot.y)} for ${nights} nights to ${why}. Make camp on the marked ground each evening.`,
      x: spot.x, y: spot.y, nights, nightsDone: 0, lastNightDay: -1,
      reward: Notices.baseReward(0.85 + nights * 0.15), tag: 'Vigil',
    };
  },
  hunt(town) {
    const spot = Notices.spotNear(town, { biomes: ['forest', 'hills', 'jungle', 'swamp', 'snow'], min: 3, max: 9, sameLand: true });
    if (!spot) return null;
    const prey = R.pick(['wolf pack', 'boar brood', 'man-eating cats', 'scavenger beasts']);
    return {
      type: 'hunt', title: `Hunt the ${prey}`,
      desc: `Livestock vanish near ${Notices.placeLabel(spot.x, spot.y)}. Track and kill the ${prey}.`,
      x: spot.x, y: spot.y, prey, fought: false,
      reward: Notices.baseReward(1.05), tag: 'Hunt',
    };
  },
  missing(town, idx) {
    const spot = Notices.spotNear(town, { min: 4, max: 10, sameLand: true });
    if (!spot) return null;
    const who = R.pick(['a lost child', 'a shepherd', 'a novice scribe', 'a miller\'s spouse', 'a surveyor']);
    return {
      type: 'missing', title: `Find ${who}`,
      desc: `${who[0].toUpperCase() + who.slice(1)} went missing near ${Notices.placeLabel(spot.x, spot.y)}. Bring them safely home to ${town.name}.`,
      x: spot.x, y: spot.y, returnTownIdx: idx, who, found: false,
      reward: Notices.baseReward(1.15), tag: 'Rescue',
    };
  },
  patrol(town) {
    const points = [];
    for (let i = 0; i < 12 && points.length < 3; i++) {
      const s = Notices.spotNear(town, { min: 2, max: 7, sameLand: true });
      if (!s) break;
      if (points.every((p) => Math.abs(p.x - s.x) + Math.abs(p.y - s.y) >= 2)) points.push({ x: s.x, y: s.y, done: false });
    }
    if (points.length < 2) return null;
    return {
      type: 'patrol', title: `Road patrol · ${points.length} posts`,
      desc: `Ride a circuit of ${points.length} watch-posts around ${town.name} and report that the roads are clear.`,
      waypoints: points, x: points[0].x, y: points[0].y,
      reward: Notices.baseReward(0.95), tag: 'Patrol',
    };
  },
  herbs(town, idx) {
    const spot = Notices.spotNear(town, { biomes: ['forest', 'jungle', 'swamp', 'grass', 'hills'], min: 3, max: 9, sameLand: true });
    if (!spot) return null;
    const crop = R.pick(['feverfew', 'woundwort', 'moonleaf', 'bitterroot', 'ashblossom']);
    return {
      type: 'herbs', title: `Gather ${crop}`,
      desc: `The healer needs ${crop} from ${Notices.placeLabel(spot.x, spot.y)}. Gather a full pouch and return to ${town.name}.`,
      x: spot.x, y: spot.y, returnTownIdx: idx, crop, hasItem: false,
      reward: Notices.baseReward(0.8), tag: 'Gather',
    };
  },
};

Notices.pickTypes = function (town) {
  const E = G.world.era.type;
  const hard = E === 'war' || E === 'famine';
  const w = {
    deliver: 1.2,
    fetch: 1.0,
    camp: hard ? 1.6 : 0.9,
    intercept: hard ? 1.8 : 0.7,
    caravan: hard ? 1.3 : 1.0,
    vigil: 0.85,
    hunt: 1.0,
    missing: 0.9,
    patrol: E === 'war' ? 1.2 : 0.7,
    herbs: hard ? 0.4 : 0.9,
  };
  if ((G.world.camps || []).some((cp) => Math.abs(cp.x - town.x) + Math.abs(cp.y - town.y) <= 12)) w.camp *= 1.4;
  return w;
};

Notices.refreshBoard = function (townIdx, force = false) {
  this.ensure();
  const town = G.world.towns[townIdx];
  if (!town || town.fallen) return [];
  const board = G.notices.boards[townIdx];
  if (!force && board && board.year === year() && board.posts?.length) return board.posts.filter((p) => p.state === 'open');
  const posts = [];
  const weights = this.pickTypes(town);
  const used = new Set();
  for (let i = 0; i < this.POSTS; i++) {
    const avail = Object.fromEntries(Object.entries(weights).filter(([k]) => !used.has(k)));
    if (!Object.keys(avail).length) break;
    const type = R.weighted(avail);
    used.add(type);
    const gen = this.generators[type];
    if (!gen) continue;
    const draft = gen.call(this, town, townIdx);
    if (!draft) continue;
    posts.push({
      ...draft,
      id: `n${G.nextId++}`,
      townIdx,
      state: 'open',
      postedYear: year(),
    });
  }
  G.notices.boards[townIdx] = { year: year(), posts };
  return posts;
};

Notices.openPosts = function (townIdx) {
  return this.refreshBoard(townIdx).filter((p) => p.state === 'open');
};

// ---------------------------------------------------------------- accept / progress / complete
Notices.accept = function (post) {
  this.ensure();
  if (!post || post.state !== 'open') return UI.toast('That notice is gone.');
  if (this.active().length >= this.MAX_ACTIVE) return UI.toast('Finish a contract before taking another.');
  // Same physical objective already taken.
  if (post.campId && this.active().some((j) => j.campId === post.campId)) return UI.toast('Someone already rides against that camp.');
  post.state = 'active';
  post.acceptedDay = G.day;
  G.notices.jobs.push(post);
  if (post.type === 'intercept') {
    const n = clamp(2 + Math.floor(partyLevel() / 6), 2, 4);
    const lvl = Math.max(1, Math.round(regionLevel(post.x, post.y, 0.4)));
    const agent = {
      id: 'p' + G.nextId++, kind: 'bandits', noticeRaid: true, noticeId: post.id,
      name: post.raidName || 'raiders', x: post.x, y: post.y, gx: G.world.towns[post.townIdx].x, gy: G.world.towns[post.townIdx].y,
      n, lvl, cool: 0, campId: null,
    };
    (G.world.parties || (G.world.parties = [])).push(agent);
    post.partyId = agent.id;
  }
  if (post.type === 'camp') {
    if (!post.campId && post.spawnCamp && typeof Events !== 'undefined') {
      const t = tileAt(post.x, post.y);
      if (t) {
        const cp = Events.addCamp(t, post.spawnCamp.name, post.spawnCamp.str);
        post.campId = cp.id;
        t.feature = 'camp';
        t.campId = cp.id;
      }
    } else if (post.campId) {
      const t = tileAt(post.x, post.y);
      if (t) { t.feature = 'camp'; t.campId = post.campId; }
    }
  }
  if (post.type === 'caravan') {
    const dest = G.world.towns[post.destTownIdx];
    const ok = Escort.accept({
      town: dest,
      label: `${post.cargo || 'Trade'} caravan`,
      count: 2,
      reward: { gold: 0, prestige: 0, xp: 0, prosperity: 0 },
    });
    if (!ok) {
      post.state = 'open';
      G.notices.jobs = G.notices.jobs.filter((j) => j !== post);
      return false;
    }
    const escort = Escort.active().slice(-1)[0];
    if (escort) {
      escort.noticeId = post.id;
      post.escortId = escort.id;
      // Escort.accept already navigates; still record the contract.
      Log.add(`Notice accepted: ${post.title}. Guard the caravan to ${dest.name}.`, 'good');
      chron(`House ${G.house.name} took a notice-board contract: ${post.title}.`, 'dim', [G.mcId], 'notice');
      saveGame();
      return true;
    }
  }
  UI.closeAll();
  UI.closeDrawer();
  Living.stop();
  this.navigate(post);
  Log.add(`Notice accepted: ${post.title}.`, 'good');
  chron(`House ${G.house.name} took a notice-board contract: ${post.title}.`, 'dim', [G.mcId], 'notice');
  UI.toast(`Contract taken: ${post.title}`);
  saveGame();
  UI.refresh();
  return true;
};

Notices.navigate = function (job) {
  if (!job || job.state !== 'active') return;
  let x = job.x, y = job.y;
  if (job.type === 'fetch' && job.hasItem) {
    const t = G.world.towns[job.returnTownIdx];
    if (t) { x = t.x; y = t.y; }
  }
  if (job.type === 'herbs' && job.hasItem) {
    const t = G.world.towns[job.returnTownIdx];
    if (t) { x = t.x; y = t.y; }
  }
  if (job.type === 'missing' && job.found) {
    const t = G.world.towns[job.returnTownIdx];
    if (t) { x = t.x; y = t.y; }
  }
  if (job.type === 'patrol') {
    const next = (job.waypoints || []).find((w) => !w.done);
    if (next) { x = next.x; y = next.y; }
  }
  if (job.type === 'intercept') {
    const a = (G.world.parties || []).find((p) => p.id === job.partyId && !p.dead);
    if (a) { x = a.x; y = a.y; }
  }
  if (job.type === 'caravan' && job.escortId) {
    const m = Escort.active().find((e) => e.id === job.escortId);
    if (m) return Escort.navigate(m);
  }
  if (x == null || y == null) return UI.toast('No marker for that contract yet.');
  Living.stop();
  LocationPrompt.pending = null;
  Living.pendingResume = { dest: { x, y }, targetId: null, location: null, world: G.world, leader: G.mcId };
};

Notices.complete = function (job, extraMsg) {
  if (!job || job.state !== 'active') return;
  job.state = 'done';
  job.doneDay = G.day;
  const r = job.reward || {};
  G.house.gold += r.gold || 0;
  G.house.prestige += Math.round((r.prestige || 0) * repMult());
  addProsperity(r.prosperity || 0);
  if (r.xp) for (const c of G.party.map(ch).filter((c) => c?.alive)) gainXp(c, r.xp);
  recordChoice(job.type === 'camp' || job.type === 'intercept' || job.type === 'hunt' ? 'martial' : 'charity', 0.5, G.mcId);
  const town = this.townName(job.townIdx);
  const msg = extraMsg || `Contract complete: ${job.title}. ${town} pays ${this.rewardText(r)}.`;
  chron(`House ${G.house.name} finished a notice in ${town}: ${job.title}.`, 'good', G.party.slice(), 'notice');
  Log.add(msg, 'good');
  UI.toast(msg);
  saveGame();
  UI.refresh();
};

Notices.fail = function (job, reason) {
  if (!job || job.state !== 'active') return;
  job.state = 'failed';
  job.failedDay = G.day;
  Log.add(reason || `Contract failed: ${job.title}.`, 'dim');
  saveGame();
  UI.refresh();
};

Notices.near = function (job, maxD = 0.9) {
  if (!job || job.x == null) return false;
  const p = G.ppos || G.pos;
  return Math.hypot(p.x - job.x, p.y - job.y) <= maxD;
};

Notices.objectiveNear = function (maxD = 1.6) {
  for (const job of this.active()) {
    let x = job.x, y = job.y;
    if (job.type === 'patrol') {
      const next = (job.waypoints || []).find((w) => !w.done);
      if (next) { x = next.x; y = next.y; }
    }
    if (job.type === 'intercept') {
      const a = (G.world.parties || []).find((p) => p.id === job.partyId && !p.dead);
      if (a) { x = a.x; y = a.y; }
    }
    if ((job.type === 'fetch' || job.type === 'herbs') && job.hasItem) continue;
    if (job.type === 'missing' && job.found) continue;
    if (x == null) continue;
    const p = G.ppos || G.pos;
    if (Math.hypot(p.x - x, p.y - y) <= maxD) return job;
  }
  return null;
};

// ---------------------------------------------------------------- hooks
Notices.onArrive = function (t) {
  if (!t) return;
  const atTown = t.feature === 'town';
  const townIdx = atTown ? t.townIdx : -1;
  for (const job of this.active().slice()) {
    if (job.type === 'deliver' && atTown && townIdx === job.destTownIdx) {
      this.complete(job, `You deliver ${job.parcel || 'the parcel'} to ${this.townName(townIdx)}. Reward: ${this.rewardText(job.reward)}.`);
      continue;
    }
    if ((job.type === 'fetch' || job.type === 'herbs') && job.hasItem && atTown && townIdx === job.returnTownIdx) {
      this.complete(job, `You turn in ${job.goods || job.crop || 'the goods'} at ${this.townName(townIdx)}. Reward: ${this.rewardText(job.reward)}.`);
      continue;
    }
    if (job.type === 'missing' && job.found && atTown && townIdx === job.returnTownIdx) {
      this.complete(job, `${job.who[0].toUpperCase() + job.who.slice(1)} is home in ${this.townName(townIdx)}. Reward: ${this.rewardText(job.reward)}.`);
      continue;
    }
    if (job.type === 'fetch' && !job.hasItem && this.near(job, 1.1)) {
      job.hasItem = true;
      Log.add(`You recover ${job.goods}. Return them to ${this.townName(job.returnTownIdx)}.`, 'good');
      UI.toast(`Recovered ${job.goods}. Return to ${this.townName(job.returnTownIdx)}.`);
      this.navigate(job);
      saveGame();
      continue;
    }
    if (job.type === 'herbs' && !job.hasItem && this.near(job, 1.1)) {
      advanceDays(2);
      job.hasItem = true;
      G.house.potions = (G.house.potions || 0) + (R.chance(0.35) ? 1 : 0);
      Log.add(`You gather a pouch of ${job.crop}. Return to ${this.townName(job.returnTownIdx)}.`, 'good');
      UI.toast(`Gathered ${job.crop}.`);
      this.navigate(job);
      saveGame();
      continue;
    }
    if (job.type === 'missing' && !job.found && this.near(job, 1.1)) {
      job.found = true;
      const dest = G.world.towns[job.returnTownIdx];
      const ok = Escort.accept({
        town: dest,
        label: job.who,
        count: 1,
        reward: { gold: 0, prestige: 0, xp: 0, prosperity: 0 },
      });
      if (ok) {
        const escort = Escort.active().slice(-1)[0];
        if (escort) { escort.noticeId = job.id; job.escortId = escort.id; }
        Log.add(`You find ${job.who}. Escort them home to ${this.townName(job.returnTownIdx)}.`, 'good');
      } else {
        // Fallback: mark found and ask for return travel without guest if escort slots full.
        Log.add(`You find ${job.who}. Return to ${this.townName(job.returnTownIdx)} to finish the contract.`, 'good');
        this.navigate(job);
      }
      saveGame();
      continue;
    }
    if (job.type === 'patrol') {
      for (const w of job.waypoints || []) {
        if (w.done) continue;
        if (Math.hypot((G.ppos || G.pos).x - w.x, (G.ppos || G.pos).y - w.y) <= 0.95) {
          w.done = true;
          const left = job.waypoints.filter((p) => !p.done).length;
          Log.add(left ? `Patrol post marked. ${left} remain.` : 'Final patrol post checked.', 'good');
          if (!left) this.complete(job, `The roads around ${this.townName(job.townIdx)} are reported clear. Reward: ${this.rewardText(job.reward)}.`);
          else this.navigate(job);
          saveGame();
          break;
        }
      }
    }
    if (job.type === 'hunt' && !job.fought && this.near(job, 1.1)) {
      job.fought = true;
      const lvl = Math.max(1, Math.round(partyLevel()));
      const foes = [
        { type: 'wolf', lvl },
        { type: 'wolf', lvl },
        { type: R.pick(['wolf', 'bandit']), lvl: Math.max(1, lvl - 1) },
      ];
      UI.closeAll();
      Game.battle(foes, {
        kind: 'wild', title: job.title,
        intro: `You find the ${job.prey} at the marked ground.`,
        after: (res) => {
          if (res.outcome === 'victory') this.complete(job, `The ${job.prey} is ended. Reward: ${this.rewardText(job.reward)}.`);
          else { job.fought = false; job.state = 'active'; }
        },
      });
    }
    if (job.type === 'vigil' && this.near(job, 1.2)) {
      // Soft prompt handled in Here sheet / camp; arrival alone does not finish nights.
    }
  }
};

Notices.onCampDestroyed = function (cp) {
  if (!cp) return;
  for (const job of this.active().slice()) {
    if (job.type === 'camp' && job.campId === cp.id) {
      this.complete(job, `${cp.name} is ash. ${this.townName(job.townIdx)} pays the bounty: ${this.rewardText(job.reward)}.`);
    }
  }
};

Notices.onBanditsDefeated = function (agent) {
  if (!agent) return;
  for (const job of this.active().slice()) {
    if (job.type === 'intercept' && (job.partyId === agent.id || agent.noticeId === job.id)) {
      this.complete(job, `The raiders never reach ${this.townName(job.townIdx)}. Reward: ${this.rewardText(job.reward)}.`);
    }
  }
};

Notices.onCampNight = function (tile) {
  if (!tile) return;
  for (const job of this.active().slice()) {
    if (job.type !== 'vigil') continue;
    if (Math.hypot(tile.x - job.x, tile.y - job.y) > 1.2) continue;
    if (job.lastNightDay === G.day) continue;
    job.lastNightDay = G.day;
    job.nightsDone = (job.nightsDone || 0) + 1;
    const left = Math.max(0, job.nights - job.nightsDone);
    Log.add(left ? `Vigil night ${job.nightsDone}/${job.nights} kept.` : 'Final vigil night kept.', 'good');
    if (job.nightsDone >= job.nights) {
      this.complete(job, `The vigil is held. Reward: ${this.rewardText(job.reward)}.`);
    }
    saveGame();
  }
};

Notices.onEscortDelivered = function (mission) {
  if (!mission?.noticeId) return;
  const job = this.job(mission.noticeId);
  if (!job || job.state !== 'active') return;
  if (job.type === 'caravan' || job.type === 'missing') {
    this.complete(job, job.type === 'caravan'
      ? `The ${job.cargo || 'trade'} caravan reaches ${mission.townName}. Reward: ${this.rewardText(job.reward)}.`
      : `${job.who[0].toUpperCase() + job.who.slice(1)} is home. Reward: ${this.rewardText(job.reward)}.`);
  }
};

Notices.tickAgents = function () {
  // If notice raiders reach the posting town, the contract fails.
  for (const job of this.active().slice()) {
    if (job.type !== 'intercept') continue;
    const a = (G.world.parties || []).find((p) => p.id === job.partyId && !p.dead);
    if (!a) {
      // Party vanished without a recorded victory — treat as failed quietly if job still active.
      if (job.state === 'active') this.fail(job, `Word arrives too late: the raiders meant for ${this.townName(job.townIdx)} have slipped away.`);
      continue;
    }
    const town = G.world.towns[job.townIdx];
    if (!town || town.fallen) { this.fail(job, 'The town that posted the intercept has fallen.'); continue; }
    if (Math.hypot(a.x - town.x, a.y - town.y) < 0.85) {
      a.dead = true;
      town.growth = (town.growth || 0) - 0.2;
      addProsperity(-0.8);
      chron(`Raiders struck ${town.name} before House ${G.house.name} could intercept them.`, 'bad', [], 'raid');
      this.fail(job, `The ${a.name} reach ${town.name}. The intercept fails.`);
    }
  }
};

Notices.yearly = function () {
  this.ensure();
  // Drop stale open posts; active contracts keep going.
  for (const key of Object.keys(G.notices.boards)) {
    const b = G.notices.boards[key];
    if (b && b.year !== year()) b.posts = (b.posts || []).filter((p) => p.state === 'active');
  }
  for (const job of this.active().slice()) {
    if (job.postedYear != null && year() - job.postedYear >= 2) {
      this.fail(job, `The notice for "${job.title}" grows too old and is taken down.`);
    }
  }
};

// ---------------------------------------------------------------- UI
Notices.statusLine = function (job) {
  if (job.type === 'vigil') return `${job.nightsDone || 0}/${job.nights} nights kept`;
  if (job.type === 'patrol') {
    const n = (job.waypoints || []).filter((w) => w.done).length;
    return `${n}/${(job.waypoints || []).length} posts`;
  }
  if (job.type === 'fetch') return job.hasItem ? `Return to ${this.townName(job.returnTownIdx)}` : 'Recover the goods';
  if (job.type === 'herbs') return job.hasItem ? `Return to ${this.townName(job.returnTownIdx)}` : `Gather ${job.crop}`;
  if (job.type === 'missing') return job.found ? `Escort home to ${this.townName(job.returnTownIdx)}` : 'Find them';
  if (job.type === 'deliver' || job.type === 'caravan') return `Travel to ${this.townName(job.destTownIdx)}`;
  if (job.type === 'camp') return 'Destroy the camp';
  if (job.type === 'intercept') return 'Defeat the raiders';
  if (job.type === 'hunt') return `Hunt the ${job.prey}`;
  return job.tag || job.type;
};

Notices.card = function (post, { accept = false } = {}) {
  return h('div', { class: 'notice-card' },
    h('div', { class: 'notice-tag' }, post.tag || post.type),
    h('b', {}, post.title),
    h('p', { class: 'small' }, post.desc),
    h('small', { class: 'dim' }, accept ? `Reward: ${this.rewardText(post.reward)}` : this.statusLine(post)),
    accept
      ? act('Accept', () => this.accept(post), { sub: this.rewardText(post.reward), cls: 'hl' })
      : act('Travel to objective', () => { UI.closeAll(); UI.closeDrawer(); this.navigate(post); }));
};

Notices.boardNodes = function (townIdx) {
  const posts = this.openPosts(townIdx);
  if (!posts.length) return [h('p', { class: 'dim small' }, 'No fresh contracts today. Check again next year.')];
  return [
    h('p', { class: 'dim small' }, 'Contracts pinned by merchants, reeves and worried folk. Take up to three at a time.'),
    ...posts.map((p) => this.card(p, { accept: true })),
  ];
};

Notices.panel = function () {
  const jobs = this.active();
  if (!jobs.length) return null;
  return h('section', { class: 'notice-panel escort-panel' },
    h('h4', {}, 'Notice contracts'),
    ...jobs.map((j) => h('div', {},
      h('b', {}, j.title),
      h('small', {}, this.statusLine(j) + ` · ${this.rewardText(j.reward)}`),
      act('Continue contract', () => { UI.closeAll(); UI.closeDrawer(); this.navigate(j); }),
      act('Abandon contract', () => {
        if (j.escortId) {
          const m = Escort.active().find((e) => e.id === j.escortId);
          if (m) {
            for (const c of m.npcs.map(ch).filter(Boolean)) { c.status = 'npc'; c.town = randomTownIdx(); delete c.escortId; }
            m.state = 'cancelled';
          }
        }
        if (j.type === 'intercept' && j.partyId) {
          const a = (G.world.parties || []).find((p) => p.id === j.partyId);
          if (a) a.dead = true;
          G.world.parties = (G.world.parties || []).filter((p) => !p.dead);
        }
        this.fail(j, `You abandon the notice: ${j.title}.`);
        UI.toast('Contract abandoned.');
      }))));
};

Notices.markers = function () {
  const out = [];
  for (const job of this.active()) {
    if (job.type === 'patrol') {
      for (const w of job.waypoints || []) if (!w.done) out.push({ x: w.x, y: w.y, job, kind: 'patrol' });
      continue;
    }
    if (job.type === 'intercept') {
      const a = (G.world.parties || []).find((p) => p.id === job.partyId && !p.dead);
      if (a) out.push({ x: a.x, y: a.y, job, kind: 'raid' });
      continue;
    }
    if ((job.type === 'fetch' || job.type === 'herbs') && job.hasItem) {
      const t = G.world.towns[job.returnTownIdx];
      if (t) out.push({ x: t.x, y: t.y, job, kind: 'return' });
      continue;
    }
    if (job.type === 'missing' && job.found) {
      const t = G.world.towns[job.returnTownIdx];
      if (t) out.push({ x: t.x, y: t.y, job, kind: 'return' });
      continue;
    }
    if (job.x != null) out.push({ x: job.x, y: job.y, job, kind: job.type });
  }
  return out;
};
