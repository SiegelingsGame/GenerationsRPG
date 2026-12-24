// The House walks on its own. The party chooses roads, fights, and ages while you watch,
// and any click, menu, or Hold still takes the journey back.
'use strict';

const Idle = {
  waitUntil: 0,
  marching: false,
  _auto: 0,
  _newsAt: 0,
  lastDest: null,
  force: false,
};

Idle.state = function () {
  if (!G) return { hold: true, seenAt: 0 };
  if (!G.idle) G.idle = { hold: false, seenAt: 0 };
  return G.idle;
};

// Browser tests keep the party still unless a test asks the House to wander.
Idle.testing = function () {
  return !this.force && typeof navigator !== 'undefined' && navigator.webdriver;
};

Idle.holding = function () { return !!this.state().hold; };

Idle.running = function () {
  return !!(G && G.mcId && G.mode === 'world' && !this.holding() && !this.testing());
};

Idle.slow = function () { return this.marching && this.running(); };

Idle.blocked = function () {
  if (!G || G.mode !== 'world' || !G.mcId) return true;
  if (Battle.active || Game.busy || UI.modalStack.length) return true;
  if (document.body.classList.contains('drawer-open')) return true;
  if (TownView.open || ChurchView.open || Campfire.open) return true;
  if (typeof EstateView !== 'undefined' && EstateView.open) return true;
  if (typeof Crawl !== 'undefined' && Crawl.active) return true;
  if (G.pendingSuccession || G.pendingVictory || G.pendingSaved || G.pendingWorldEnd || G.pendingDoom) return true;
  if (!ch(G.mcId) || !ch(G.mcId).alive || G.world.doom?.ended) return true;
  return false;
};

Idle.boot = function () {
  const st = this.state();
  if (this.testing()) st.hold = true;
  this.marching = false;
  this.waitUntil = performance.now() + 1400;
  this.catchUp();
  this.syncControls();
};

Idle.catchUp = function () {
  const st = this.state();
  const now = Date.now();
  const seen = st.seenAt || 0;
  st.seenAt = now;
  if (!seen || st.hold || this.testing() || !G.mcId) return;
  const away = now - seen;
  if (away < 60000) return;
  const minutes = Math.min(24, away / 60000);
  const days = Math.max(1, Math.round(minutes * 10));
  const beforeYear = year();
  const goldBefore = G.house.gold;
  advanceDays(days);
  for (const id of G.party) {
    const c = ch(id);
    if (!c || !c.alive) continue;
    gainXp(c, 4 + days * 0.35);
    c.hp = Math.min(maxHp(c), c.hp + maxHp(c) * Math.min(1, days / 40));
  }
  this.stepAway(days);
  const gained = Math.round(G.house.gold - goldBefore);
  const years = year() - beforeYear;
  const note = `While you were away, ${days} days passed on the road.`
    + (years > 0 ? ` ${years} year${years === 1 ? '' : 's'} turned.` : '')
    + (gained ? ` The estate gathered ${gained}g.` : '');
  Log.add(note, 'dim');
  UI.toast(note);
};

// A short absence leaves the party farther along a nearby road, without staging a fight.
Idle.stepAway = function (days) {
  if (!LS.ensure() || !Living.ensure()) return;
  const reach = Math.min(8, 1.2 + days / 18);
  const tiles = G.world.map.tiles.filter((t) => isLand(t) && Math.hypot(t.x - G.ppos.x, t.y - G.ppos.y) > 1.5 && Math.hypot(t.x - G.ppos.x, t.y - G.ppos.y) < reach);
  const dest = tiles.length ? R.pick(tiles) : null;
  if (!dest) return;
  const path = LS.path(G.ppos, dest);
  if (!path || !path.length) return;
  const end = path[path.length - 1];
  G.ppos = { x: end.x, y: end.y };
  G.pos = { x: Math.round(end.x), y: Math.round(end.y) };
};

Idle.hold = function (on, msg) {
  this.state().hold = !!on;
  this.marching = false;
  if (on) {
    if (Living.moving) Living.cancel(msg || 'The party holds. Tap Wander when you want them to set out.');
    else if (msg) UI.toast(msg);
  } else {
    this.waitUntil = performance.now() + 400;
    UI.toast('The party will walk the world on their own.');
  }
  this.syncControls();
  UI.refresh();
  saveGame();
};

Idle.toggle = function () { this.hold(!this.holding()); };

Idle.notePlayerTrip = function () {
  this.marching = false;
  if (this.state().hold) this.state().hold = false;
  this.syncControls();
};

Idle.arrived = function () {
  this.marching = false;
  this._acted = false;
  this.waitUntil = performance.now() + 2200;
};

Idle.tick = function (ts) {
  if (!G || G.mode !== 'world' || !G.mcId) return;
  if (this.testing() && this.holding()) return;
  if (this.blocked()) return;
  this.flushNews(ts);
  if (this.blocked() || Living.moving || Living.pendingResume || Living.suspended) return;
  if (ts < this.waitUntil) return;
  if (!this.running()) return;
  this.maybeRest();
  if (this.blocked() || Living.moving) return;
  this.maybeDelve();
  if (this.blocked() || Living.moving || Battle.active) return;
  this.setOut();
};

Idle.flushNews = function (ts) {
  if (!G.newsQueue || !G.newsQueue.length) return;
  if (ts - this._newsAt < 800) return;
  this._newsAt = ts;
  Game.after();
  this.armContinue();
};

Idle.maybeRest = function () {
  const t = tileAt(G.pos.x, G.pos.y);
  if (!t || t.feature !== 'estate') return;
  const hurt = G.party.map(ch).some((c) => c && c.alive && c.hp < maxHp(c) * 0.55);
  if (!hurt || this._acted) return;
  this._acted = true;
  Game.rest(90);
  this.waitUntil = performance.now() + 800;
};

Idle.maybeDelve = function () {
  if (this._acted) return;
  const t = tileAt(Math.round(G.ppos.x), Math.round(G.ppos.y));
  if (!t || t.feature !== 'ruins' || t.cleared) return;
  this._acted = true;
  const party = G.party.map(ch).filter((c) => c && c.alive);
  const hp = party.reduce((s, c) => s + c.hp / Math.max(1, maxHp(c)), 0) / Math.max(1, party.length);
  if (hp < 0.62 || partyLevel() + 1 < regionLevel(t.x, t.y)) return;
  if (!R.chance(0.55)) return;
  Game.delve(t);
};

Idle.hurt = function () {
  return G.party.map(ch).some((c) => c && c.alive && c.hp < maxHp(c) * 0.42);
};

Idle.willingToFight = function () {
  const party = G.party.map(ch).filter((c) => c && c.alive);
  if (!party.length) return false;
  const hp = party.reduce((s, c) => s + c.hp / Math.max(1, maxHp(c)), 0) / party.length;
  return hp > 0.58;
};

Idle.placeName = function (pt) {
  const t = tileAt(Math.round(pt.x), Math.round(pt.y));
  if (t && t.feature) return LocationPrompt.name(t);
  return t ? (GD.BIOMES[t.type]?.name || 'the road') : 'the road';
};

Idle.pick = function () {
  if (!LS.ensure()) return null;
  const from = G.ppos;
  const estate = G.world.estate;
  if (this.hurt() && Math.hypot(from.x - estate.x, from.y - estate.y) > 1.4) return { x: estate.x, y: estate.y };
  const escort = typeof Escort !== 'undefined' && Escort.active()[0];
  if (escort && LS.path(from, { x: escort.x, y: escort.y })) return { x: escort.x, y: escort.y };

  const jobs = (G.notices && G.notices.jobs || []).filter((j) => j && j.x != null && !j.done);
  if (jobs.length && R.chance(0.4)) {
    const job = R.pick(jobs);
    if (LS.path(from, { x: job.x, y: job.y })) return { x: job.x, y: job.y };
  }

  const q = G.world.doom && G.world.doom.quest;
  if (q && q.x != null && ['herald', 'beacon'].includes(q.type) && partyLevel() >= 3 && R.chance(0.28)) {
    if (LS.path(from, { x: q.x, y: q.y })) return { x: q.x, y: q.y };
  }

  const spots = [];
  for (const t of G.world.map.tiles) {
    if (!isLand(t)) continue;
    const d = Math.hypot(t.x - from.x, t.y - from.y);
    if (d < 3.2 || d > 16) continue;
    if (this.lastDest && Math.hypot(t.x - this.lastDest.x, t.y - this.lastDest.y) < 1.2) continue;
    const landmark = t.feature === 'town' || t.feature === 'estate' || t.feature === 'ruins' || t.feature === 'church' || t.feature === 'shrine';
    if (!landmark && !R.chance(0.015)) continue;
    if (t.feature === 'town' && G.world.towns[t.townIdx]?.fallen) continue;
    spots.push(t);
  }
  R.shuffle(spots);
  for (const t of spots.slice(0, 18)) {
    if (LS.path(from, { x: t.x, y: t.y })) return { x: t.x, y: t.y };
  }
  const near = LS.nearestPassable(from.x + R.float(-6, 6), from.y + R.float(-6, 6), 10);
  return near ? LS.cellCenter(near.i, near.j) : null;
};

Idle.setOut = function () {
  const dest = this.pick();
  if (!dest) { this.waitUntil = performance.now() + 1600; return; }
  this.lastDest = { x: dest.x, y: dest.y };
  this.marching = true;
  Living.goPoint(dest, null, { idle: true });
  if (!Living.moving) {
    this.marching = false;
    this.waitUntil = performance.now() + 1200;
    return;
  }
  const name = this.placeName(dest);
  Log.add(`The party sets out for ${name}.`, 'dim');
};

Idle.chooseButton = function (buttons) {
  const enabled = buttons.filter((b) => b && !b.disabled && b.offsetParent !== null);
  const label = (b) => (b.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
  const find = (re) => enabled.find((b) => re.test(label(b)));
  const lead = find(/^(continue|lead as|continue the line|live on|face the end|skip)/);
  if (lead) return lead;
  if (enabled.some((b) => /begin a new|found a new|start over/.test(label(b)))) return null;
  const potion = find(/^potion/);
  if (potion && G.house.potions < 2 && G.house.gold >= 18) return potion;
  const fight = find(/^fight|work the mine/);
  if (fight && this.willingToFight()) return fight;
  return find(/ride on|go on your way|leave|wish them well|flee|mark it|pass through|try to flee/)
    || enabled.find((b) => !b.classList.contains('danger') && !b.classList.contains('close'))
    || null;
};

Idle.arm = function (pick) {
  if (!this.running()) return;
  clearTimeout(this._auto);
  const depth = UI.modalStack.length;
  this._auto = setTimeout(() => {
    if (!this.running() || UI.modalStack.length !== depth || !depth) return;
    const top = UI.modalStack[depth - 1];
    if (!top || !top.el.isConnected) return;
    if (top.el.querySelector('.choice, .partner, .create')) return;
    const buttons = [...top.el.querySelectorAll('button')];
    const choice = pick ? pick(buttons) : this.chooseButton(buttons);
    if (choice) choice.click();
  }, 5200);
};

Idle.armEvent = function () { this.arm(); };
Idle.armContinue = function () { this.arm(); };

Idle.syncControls = function () {
  if (typeof Render !== 'undefined' && Render.updateTravelCtl) Render.updateTravelCtl();
};

window.addEventListener('pagehide', () => {
  if (!G || !G.idle) return;
  G.idle.seenAt = Date.now();
  try { saveGame(); } catch (e) { /* storage may be unavailable */ }
});
