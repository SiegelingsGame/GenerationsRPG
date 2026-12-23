// Entering a town: a first-person street view. Tap buildings to use them, tap people to talk,
// recruit, court or ask for news, and buy rumors that reveal the world.
'use strict';

const TownView = { open: false };

// ---------------------------------------------------------------- open / close
TownView.start = function (tile) {
  Living.pauseForEncounter();
  if (this.open) return;
  const town = G.world.towns[tile.townIdx];
  if (!town) return;
  this.open = true;
  this.tile = tile; this.town = town; this.idx = tile.townIdx;
  this.selected = null; this.hover = null;
  this.seed = (town.x * 92821 + town.y * 68917) % 100000;
  this.cv = h('canvas', { class: 'town-canvas' });
  this.say = h('div', { class: 'camp-say' });
  this.btns = h('div', { class: 'camp-btns' });
  this.el = h('div', { class: 'townview' }, this.cv, UI.goldPill(), UI.sceneHouseBtn(), h('div', { class: 'camp-ui town-ui' }, this.say, this.btns));
  document.body.append(this.el);
  this.cv.addEventListener('click', (e) => this.click(e));
  this.cv.addEventListener('mousemove', (e) => { this.hover = this.hit(e); this.cv.style.cursor = this.hover ? 'pointer' : 'default'; });
  if (typeof ensureTownFolk === 'function') ensureTownFolk();
  this.placePeople();
  this.greet();
  this.renderButtons();
  const loop = (ts) => { if (!this.open) return; this.t = ts; try { this.draw(); } catch (err) { console.error(err); } requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
};
TownView.close = function () {
  if (!this.open) return;
  this.open = false;
  if (this.el) this.el.remove();
  this.el = null;
  UI.closeDrawer();
  UI.refresh();
};
// called after any game action while the town view is open
TownView.sync = function () {
  if (!this.open) return;
  UI.syncGold();
  const here = tileAt(G.pos.x, G.pos.y);
  if (Battle.active || G.pendingSuccession || here !== this.tile || this.town.fallen) return this.close();
  this.placePeople();
  if (this.selected && (!this.selected.alive || this.selected.status !== 'npc' || this.selected.town !== this.idx)) this.selected = null;
  this.renderButtons();
};

// ---------------------------------------------------------------- people in the street
TownView.lane = function () {
  const kind = (this.idx || 0) % 3;
  if (kind === 1) {
    return {
      kind,
      named: { L: [['market', 1.9, 5.1], ['hall', 7.8, 11.6]], R: [['tavern', 2.5, 5.3], ['inn', 7.8, 11.0]] },
      spots: [[0.86, 2.15], [-0.55, 3.35], [0.7, 4.85], [-0.92, 6.45], [0.48, 5.7], [-0.35, 7.9], [0.95, 8.55], [-0.7, 9.35], [0.2, 10.2]],
      well: { x: 1.15, z: 10.1 },
      lamps: [-1.55, 2.05],
      lampZ: 7.6,
      crates: { x: -1.35, z: 2.55 },
      cart: { x: 1.35, z: 3.15 },
      trade: [
        { kind: 'stall', x: -1.35, z: 2.55, cloth: '#3d5a40' },
        { kind: 'stall', x: 1.25, z: 4.15, cloth: '#8c2f2a' },
        { kind: 'goods', x: -1.05, z: 3.75 },
        { kind: 'sign', x: 1.2, z: 2.35 },
        { kind: 'smoke', x: -1.1, z: 5.45 },
        { kind: 'stall', x: 1.15, z: 6.85, cloth: '#6a3a28' },
        { kind: 'goods', x: -1.2, z: 7.55 },
        { kind: 'sign', x: 1.05, z: 5.85 },
        { kind: 'stall', x: -1.15, z: 9.05, cloth: '#4a3a58' },
        { kind: 'goods', x: 1.1, z: 9.55 },
        { kind: 'sign', x: -1.2, z: 8.35 },
      ],
    };
  }
  if (kind === 2) {
    return {
      kind,
      named: { L: [['inn', 2.0, 5.0], ['tavern', 7.6, 10.8]], R: [['hall', 2.4, 6.2], ['market', 6.6, 9.8]] },
      spots: [[-0.35, 1.85], [0.55, 2.65], [-0.95, 4.15], [0.85, 3.55], [-0.45, 5.85], [0.75, 6.75], [-0.8, 8.15], [0.4, 8.95], [-0.15, 9.85]],
      well: { x: -0.85, z: 8.6 },
      lamps: [-2.35, 1.7],
      lampZ: 6.9,
      crates: { x: 0.15, z: 2.05 },
      cart: { x: -1.25, z: 2.85 },
      trade: [
        { kind: 'stall', x: 1.25, z: 2.75, cloth: '#6a3a28' },
        { kind: 'stall', x: -1.2, z: 4.55, cloth: '#8c2f2a' },
        { kind: 'goods', x: 0.95, z: 3.85 },
        { kind: 'sign', x: -1.15, z: 2.45 },
        { kind: 'smoke', x: 1.05, z: 5.65 },
        { kind: 'stall', x: -1.05, z: 6.95, cloth: '#3d5a40' },
        { kind: 'goods', x: 1.15, z: 7.45 },
        { kind: 'sign', x: 1.2, z: 6.25 },
        { kind: 'stall', x: 1.05, z: 9.15, cloth: '#4a3a58' },
        { kind: 'goods', x: -1.1, z: 9.45 },
        { kind: 'sign', x: -1.2, z: 8.25 },
      ],
    };
  }
  return {
    kind: 0,
    named: { L: [['tavern', 2.2, 4.8], ['inn', 8.4, 11.6]], R: [['market', 2.4, 5.4], ['hall', 7.2, 11.2]] },
    spots: [[-0.72, 2.25], [0.78, 3.45], [-0.88, 5.15], [0.7, 7.55], [-0.5, 6.35], [0.92, 4.55], [-0.95, 8.7], [0.55, 9.4], [-0.2, 10.05]],
    well: { x: 0.15, z: 9.4 },
    lamps: [-2.2, 2.2],
    lampZ: 8.2,
    crates: { x: -1.15, z: 8.5 },
    cart: { x: 1.15, z: 8.8 },
    trade: [
      { kind: 'stall', x: -1.15, z: 3.05, cloth: '#8c2f2a' },
      { kind: 'stall', x: 1.2, z: 3.65, cloth: '#3d5a40' },
      { kind: 'goods', x: -0.95, z: 4.35 },
      { kind: 'sign', x: 1.15, z: 2.65 },
      { kind: 'smoke', x: 1.05, z: 5.15 },
      { kind: 'stall', x: -1.05, z: 6.35, cloth: '#6a3a28' },
      { kind: 'goods', x: 1.05, z: 7.15 },
      { kind: 'sign', x: -1.15, z: 5.35 },
      { kind: 'stall', x: 1.1, z: 8.85, cloth: '#4a3a58' },
      { kind: 'goods', x: -1.05, z: 9.35 },
      { kind: 'sign', x: 1.15, z: 8.15 },
    ],
  };
};
TownView.placePeople = function () {
  if (typeof ensureTownFolk === 'function') ensureTownFolk();
  const folk = Object.values(G.chars).filter((c) => c.alive && c.status === 'npc' && c.town === this.idx && !c.evil && isAdult(c))
    .sort((a, b) => b.level - a.level).slice(0, 7);
  const kids = Object.values(G.chars).filter((c) => c.alive && c.status === 'npc' && c.town === this.idx && !isAdult(c)).slice(0, 2);
  const spots = this.lane().spots;
  this.people = [...folk, ...kids].map((c, i) => ({ c, x: spots[i % spots.length][0], z: spots[i % spots.length][1], face: R.chance(0.5) ? 1 : -1 }));
};

// ---------------------------------------------------------------- the street in perspective
TownView.focal = function () {
  const kind = (this.idx || 0) % 3;
  if (kind === 1) return Math.min(this.H * 1.04, this.W * 0.9);
  if (kind === 2) return Math.min(this.H * 0.82, this.W * 0.62);
  return Math.min(this.H * 0.95, this.W * 0.75);
};
TownView.proj = function (x, y, z) {
  const f = this.focal();
  return { x: this.W / 2 + (x * f) / z, y: this.hz + ((1.6 - y) * f) / z };
};
TownView.buildings = function () {
  // left and right rows of houses; the named ones are near the start of the street
  const size = this.town.size;
  const named = this.lane().named;
  const out = [];
  const rng = (k) => ((this.seed * (k + 7) * 9301 + 49297) % 233280) / 233280;
  for (const side of ['L', 'R']) {
    let z = 1.4, k = side === 'L' ? 0 : 50;
    while (z < 9 + size * 4) {
      const nm = named[side].find((n) => Math.abs(n[1] - z) < 0.4);
      const len = nm ? nm[2] - nm[1] : 1.6 + rng(k) * 1.8;
      const hgt = (nm && nm[0] === 'hall' ? 5.2 : 2.6 + rng(k + 1) * (size >= 3 ? 2.6 : 1.4));
      out.push({ side, z0: nm ? nm[1] : z, z1: (nm ? nm[1] : z) + len, hgt, kind: nm ? nm[0] : null, col: ['#6d5a48', '#7a6552', '#5c4c40', '#74604c', '#685646', '#5a4a3e'][Math.floor(rng(k + 2) * 6)], roof: ['#5a241c', '#3a2a4a', '#4a221c', '#2c3844', '#3e2e1c'][Math.floor(rng(k + 3) * 5)] });
      z = (nm ? nm[2] : z + len) + 0.15;
      if (nm) named[side] = named[side].filter((n) => n !== nm);
      const next = named[side][0];
      if (next && z > next[1] - 0.4) z = next[1];
      k += 4;
    }
  }
  return out;
};
TownView.draw = function () {
  const cv = this.cv;
  const dpr = window.devicePixelRatio || 1;
  const W = this.W = cv.clientWidth, H = this.H = cv.clientHeight;
  if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
  const c = cv.getContext('2d');
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  const laneKind = (this.idx || 0) % 3;
  this.hz = H * (laneKind === 1 ? 0.29 : laneKind === 2 ? 0.43 : 0.36);
  const E = G.world.era.type;
  const t = this.t / 1000;
  // sky with the era's light, and a night that belongs to this street
  const sky = c.createLinearGradient(0, 0, 0, this.hz);
  if (E === 'war') { sky.addColorStop(0, eraTint('#2a181c')); sky.addColorStop(1, eraTint('#4a2c28')); }
  else if (E === 'famine') { sky.addColorStop(0, eraTint('#2a2826')); sky.addColorStop(1, eraTint('#4a463c')); }
  else if (laneKind === 1) { sky.addColorStop(0, eraTint('#070b18')); sky.addColorStop(1, eraTint('#1c2840')); }
  else if (laneKind === 2) { sky.addColorStop(0, eraTint('#1a1014')); sky.addColorStop(1, eraTint('#4a2c22')); }
  else { sky.addColorStop(0, eraTint('#141824')); sky.addColorStop(1, eraTint('#3a342c')); }
  c.fillStyle = sky; c.fillRect(0, 0, W, this.hz + 2);
  if (E !== 'war' && E !== 'famine' && laneKind === 1) {
    c.fillStyle = 'rgba(226,232,240,0.92)';
    c.beginPath(); c.arc(W * 0.78, this.hz * 0.28, Math.max(10, W * 0.035), 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(7,11,24,0.55)';
    c.beginPath(); c.arc(W * 0.80, this.hz * 0.25, Math.max(8, W * 0.028), 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(180,200,230,0.55)';
    for (let i = 0; i < 18; i++) c.fillRect(((i * 47) % 97) / 97 * W, ((i * 19) % 53) / 53 * this.hz * 0.7, 1.4, 1.4);
  } else if (E !== 'war' && E !== 'famine' && laneKind === 2) {
    c.fillStyle = 'rgba(255,168,92,0.16)';
    c.beginPath(); c.ellipse(W * 0.22, this.hz * 0.72, W * 0.28, this.hz * 0.22, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(210,160,120,0.12)';
    for (let i = 0; i < 3; i++) { const cx = ((i * 0.37 + t * 0.004) % 1.2 - 0.1) * W; c.beginPath(); c.ellipse(cx, this.hz * (0.18 + i * 0.1), 80, 16, 0, 0, Math.PI * 2); c.fill(); }
  } else {
    c.fillStyle = 'rgba(180,170,150,0.1)';
    for (let i = 0; i < 4; i++) { const cx = ((i * 0.31 + t * 0.008) % 1.2 - 0.1) * W; c.beginPath(); c.ellipse(cx, this.hz * (0.2 + i * 0.12), 60, 14, 0, 0, Math.PI * 2); c.fill(); }
  }
  // distant keep for cities
  if (this.town.size >= 4) {
    const p = this.proj(0, 0, 40);
    c.fillStyle = eraTint('#8c867d');
    c.fillRect(p.x - 40, p.y - 120, 80, 120); c.fillRect(p.x - 60, p.y - 70, 20, 70); c.fillRect(p.x + 40, p.y - 70, 20, 70);
    c.fillStyle = G.house.color; c.fillRect(p.x - 2, p.y - 150, 3, 30);
  }
  // street
  const g = c.createLinearGradient(0, this.hz, 0, H);
  if (laneKind === 1) { g.addColorStop(0, eraTint('#2c3440')); g.addColorStop(1, eraTint('#161a22')); }
  else if (laneKind === 2) { g.addColorStop(0, eraTint('#3e3228')); g.addColorStop(1, eraTint('#241c16')); }
  else { g.addColorStop(0, eraTint('#3a342e')); g.addColorStop(1, eraTint('#221e1a')); }
  c.fillStyle = g; c.fillRect(0, this.hz, W, H - this.hz);
  const plaza = c.createLinearGradient(0, this.hz, 0, this.hz + (H - this.hz) * 0.38);
  plaza.addColorStop(0, 'rgba(92,78,62,0.28)'); plaza.addColorStop(1, 'rgba(92,78,62,0)');
  c.fillStyle = plaza; c.fillRect(0, this.hz, W, (H - this.hz) * 0.38);
  c.strokeStyle = 'rgba(0,0,0,0.12)'; c.lineWidth = 1;
  for (let z = 1.2; z < 40; z *= 1.18) { const a = this.proj(-6, 0, z), b = this.proj(6, 0, z); c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); }
  for (let x = -3; x <= 3; x += 0.75) { const a = this.proj(x, 0, 1.1), b = this.proj(x, 0, 40); c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); }
  // houses and people, far to near
  this.hot = [];
  const trade = this.tradeProps();
  const items = [...this.buildings().map((b) => ({ b, z: b.z0 })), ...trade.map((tr) => ({ tr, z: tr.z })), ...this.people.map((p) => ({ p, z: p.z }))].sort((a, b) => b.z - a.z);
  for (const it of items) {
    if (it.b) this.drawBuilding(c, it.b);
    else if (it.tr) this.drawTrade(c, it.tr);
    else this.drawPerson(c, it.p);
  }
  // the end of the street: a well and goods in the square
  if (G.world.era.type === 'peace' || G.world.era.type === 'golden') {
    const lane = this.lane();
    const well = this.proj(lane.well.x, 0, lane.well.z);
    const ws = this.focal() / 7.6 / 40;
    c.fillStyle = '#4a4038'; c.beginPath(); c.ellipse(well.x, well.y, 22 * ws, 8 * ws, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#2a2420'; c.beginPath(); c.ellipse(well.x, well.y - 2 * ws, 14 * ws, 5 * ws, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#6a5a48'; c.lineWidth = Math.max(1.4, 2.4 * ws);
    c.beginPath(); c.moveTo(well.x - 12 * ws, well.y - 2 * ws); c.lineTo(well.x - 12 * ws, well.y - 26 * ws); c.lineTo(well.x + 12 * ws, well.y - 26 * ws); c.lineTo(well.x + 12 * ws, well.y - 2 * ws); c.stroke();
    c.fillStyle = '#3a2a1c'; c.fillRect(well.x - 3 * ws, well.y - 34 * ws, 6 * ws, 10 * ws);
    for (const lx of lane.lamps) {
      const lamp = this.proj(lx, 0, lane.lampZ);
      const ls = this.focal() / 6.4 / 40;
      c.strokeStyle = '#2a2018'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(lamp.x, lamp.y); c.lineTo(lamp.x, lamp.y - 34 * ls); c.stroke();
      c.fillStyle = 'rgba(255,206,120,0.9)'; c.beginPath(); c.arc(lamp.x, lamp.y - 38 * ls, 5 * ls, 0, Math.PI * 2); c.fill();
    }
    const crate = this.proj(lane.crates.x, 0, lane.crates.z);
    const cs = this.focal() / 7.2 / 40;
    c.fillStyle = '#6b4a2a'; c.fillRect(crate.x - 12 * cs, crate.y - 14 * cs, 24 * cs, 14 * cs);
    c.fillStyle = '#8a6238'; c.fillRect(crate.x - 12 * cs, crate.y - 16 * cs, 24 * cs, 3 * cs);
    c.fillStyle = '#a33b1f'; c.beginPath(); c.arc(crate.x - 4 * cs, crate.y - 18 * cs, 3.4 * cs, 0, Math.PI * 2); c.fill();
    const cart = this.proj(lane.cart.x, 0, lane.cart.z);
    c.fillStyle = '#5a3a24'; c.fillRect(cart.x - 16 * cs, cart.y - 12 * cs, 32 * cs, 10 * cs);
    c.fillStyle = '#2a2018'; c.beginPath(); c.arc(cart.x - 9 * cs, cart.y, 4 * cs, 0, Math.PI * 2); c.arc(cart.x + 9 * cs, cart.y, 4 * cs, 0, Math.PI * 2); c.fill();
  }
  // labels for the named places on top
  for (const hs of this.hot) {
    if (!hs.label) continue;
    c.font = `600 ${Math.max(12, Math.min(16, W / 50))}px Georgia, serif`;
    const tw = c.measureText(hs.label).width + 14;
    hs.lx = clamp(hs.lx, tw / 2 + 8, W - tw / 2 - 8);
    hs.ly = clamp(hs.ly, 28, this.hz + 48);
    const on = this.hover && this.hover.kind === hs.kind;
    c.fillStyle = on ? 'rgba(90,66,16,0.95)' : 'rgba(20,16,12,0.8)';
    c.fillRect(hs.lx - tw / 2, hs.ly - 16, tw, 22);
    c.strokeStyle = '#e6c06a'; c.lineWidth = 1; c.strokeRect(hs.lx - tw / 2 + 0.5, hs.ly - 15.5, tw - 1, 21);
    c.fillStyle = '#f2ead8'; c.textAlign = 'center'; c.fillText(hs.label, hs.lx, hs.ly);
  }
  // era mood
  if (E === 'war') { c.fillStyle = 'rgba(120,20,10,0.08)'; c.fillRect(0, 0, W, H); }
  if (E === 'famine') { c.fillStyle = 'rgba(60,50,30,0.12)'; c.fillRect(0, 0, W, H); }
};
TownView.drawBuilding = function (c, b) {
  const sx = b.side === 'L' ? -3 : 3;
  const out = b.side === 'L' ? -1 : 1;
  const P = (x, y, z) => this.proj(x, y, z);
  const q = (pts, fill) => { c.fillStyle = fill; c.beginPath(); c.moveTo(pts[0].x, pts[0].y); for (const p of pts.slice(1)) c.lineTo(p.x, p.y); c.closePath(); c.fill(); };
  const zMid = (b.z0 + b.z1) / 2;
  const mat = Math.abs(Math.round(b.z0 * 11 + (b.side === 'L' ? 2 : 5))) % 3;
  const wall = mat === 0 ? '#8a7460' : mat === 1 ? '#6d5644' : '#6a6560';
  const timber = '#3a2818';
  const a0 = P(sx, 0, b.z0), a1 = P(sx, 0, b.z1), t1 = P(sx, b.hgt, b.z1), t0 = P(sx, b.hgt, b.z0);
  const f0 = P(sx + out * 3.15, 0, b.z0), f1 = P(sx + out * 3.15, b.hgt, b.z0);
  const eave0 = P(sx - out * 0.22, b.hgt + 0.08, b.z0), eave1 = P(sx - out * 0.22, b.hgt + 0.08, b.z1);
  const ridge0 = P(sx + out * 1.55, b.hgt + 1.55, b.z0), ridge1 = P(sx + out * 1.55, b.hgt + 1.55, b.z1);
  q([a0, f0, f1, t0], shade(eraTint(wall), -0.22));
  q([t0, f1, ridge0], shade(eraTint(b.roof), -0.16));
  const sideWin = P(sx + out * 1.55, b.hgt * 0.55, b.z0);
  const sw = Math.max(4, this.focal() / b.z0 * 0.18);
  c.fillStyle = 'rgba(18,14,16,0.85)'; c.fillRect(sideWin.x - sw / 2, sideWin.y - sw * 0.7, sw, sw * 1.15);
  c.fillStyle = 'rgba(255,206,120,0.55)'; c.fillRect(sideWin.x - sw / 2 + 1, sideWin.y - sw * 0.7 + 1, sw - 2, sw * 1.15 - 2);
  q([a0, a1, t1, t0], eraTint(wall));
  if (mat === 2) {
    c.strokeStyle = 'rgba(40,36,34,0.35)'; c.lineWidth = 1;
    for (let y = 0.55; y < b.hgt - 0.2; y += 0.38) {
      const m0 = P(sx, y, b.z0), m1 = P(sx, y, b.z1);
      c.beginPath(); c.moveTo(m0.x, m0.y); c.lineTo(m1.x, m1.y); c.stroke();
    }
  }
  q([P(sx, 0, b.z0), P(sx, 0, b.z1), P(sx, 0.52, b.z1), P(sx, 0.52, b.z0)], shade(eraTint('#4e4842'), -0.04));
  c.strokeStyle = 'rgba(28,22,18,0.45)'; c.lineWidth = 1;
  for (let z = b.z0 + 0.35; z < b.z1 - 0.1; z += 0.42) {
    const a = P(sx, 0.04, z), d = P(sx, 0.5, z);
    c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(d.x, d.y); c.stroke();
  }
  c.strokeStyle = timber; c.lineWidth = Math.max(1.4, (this.H * 0.006) / zMid * 3.2);
  for (const y of [0.52, b.hgt * 0.5, b.hgt * 0.94]) {
    const m0 = P(sx, y, b.z0), m1 = P(sx, y, b.z1);
    c.beginPath(); c.moveTo(m0.x, m0.y); c.lineTo(m1.x, m1.y); c.stroke();
  }
  const posts = Math.max(2, Math.round((b.z1 - b.z0) / 0.95));
  for (let i = 0; i <= posts; i++) {
    const z = b.z0 + (b.z1 - b.z0) * (i / posts);
    const a = P(sx, 0.5, z), d = P(sx, b.hgt, z);
    c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(d.x, d.y); c.stroke();
    if (i < posts) {
      const z2 = b.z0 + (b.z1 - b.z0) * ((i + 1) / posts);
      const brace0 = P(sx, 0.58, z), brace1 = P(sx, b.hgt * 0.48, z2);
      c.beginPath(); c.moveTo(brace0.x, brace0.y); c.lineTo(brace1.x, brace1.y); c.stroke();
    }
  }
  q([t0, t1, eave1, eave0], shade(eraTint('#2a2018'), 0.05));
  q([eave0, eave1, ridge1, ridge0], eraTint(b.roof));
  c.strokeStyle = 'rgba(20,12,10,0.35)'; c.lineWidth = 1;
  for (let k = 1; k <= 4; k++) {
    const y = b.hgt + 0.18 + k * 0.28;
    const r0 = P(sx + out * (0.1 + k * 0.28), y, b.z0), r1 = P(sx + out * (0.1 + k * 0.28), y, b.z1);
    c.beginPath(); c.moveTo(r0.x, r0.y); c.lineTo(r1.x, r1.y); c.stroke();
  }
  const chimZ = b.z0 + (b.z1 - b.z0) * 0.28;
  const chim = P(sx + out * 0.35, b.hgt + 0.85, chimZ);
  const cw = Math.max(4, this.focal() / chimZ * 0.16);
  c.fillStyle = shade(eraTint('#4a4038'), -0.08);
  c.fillRect(chim.x - cw / 2, chim.y - cw * 2.1, cw, cw * 2.2);
  c.fillStyle = '#2a2420'; c.fillRect(chim.x - cw / 2 - 1, chim.y - cw * 2.2, cw + 2, 3);
  c.fillStyle = 'rgba(190,190,190,0.22)';
  c.beginPath(); c.ellipse(chim.x + cw * 0.4, chim.y - cw * 2.8, cw * 0.7, cw * 0.45, 0, 0, Math.PI * 2); c.fill();
  const bays = Math.max(1, Math.round((b.z1 - b.z0) / 1.15));
  const windowAt = (za, zb, y0, y1, lit) => {
    q([P(sx, y0 - 0.04, za - 0.04), P(sx, y0 - 0.04, zb + 0.04), P(sx, y1 + 0.04, zb + 0.04), P(sx, y1 + 0.04, za - 0.04)], '#2a2018');
    q([P(sx, y0, za), P(sx, y0, zb), P(sx, y1, zb), P(sx, y1, za)], lit ? 'rgba(255,206,118,0.9)' : 'rgba(28,32,42,0.82)');
    c.strokeStyle = 'rgba(210,176,104,0.55)'; c.lineWidth = 1;
    const w0 = P(sx, y0, za), w1 = P(sx, y1, zb);
    const x = Math.min(w0.x, w1.x), y = Math.min(w0.y, w1.y), ww = Math.abs(w1.x - w0.x), hh = Math.abs(w1.y - w0.y);
    c.strokeRect(x, y, ww, hh);
    c.beginPath(); c.moveTo(x + ww / 2, y); c.lineTo(x + ww / 2, y + hh); c.moveTo(x, y + hh / 2); c.lineTo(x + ww, y + hh / 2); c.stroke();
    q([P(sx, y0 - 0.1, za - 0.06), P(sx, y0 - 0.1, zb + 0.06), P(sx, y0, zb + 0.06), P(sx, y0, za - 0.06)], shade(eraTint('#5a4a3a'), -0.05));
    if (!lit) {
      q([P(sx, y0, za - 0.08), P(sx, y0, za), P(sx, y1, za), P(sx, y1, za - 0.08)], '#4a3424');
      q([P(sx, y0, zb), P(sx, y0, zb + 0.08), P(sx, y1, zb + 0.08), P(sx, y1, zb)], '#4a3424');
    }
  };
  for (let i = 0; i < bays; i++) {
    const za = b.z0 + (i + 0.22) * (b.z1 - b.z0) / bays;
    const zb = za + 0.42 * (b.z1 - b.z0) / bays;
    const litUp = ((i + Math.round(b.z0 * 3) + (b.side === 'L' ? 1 : 0)) % 3) !== 0;
    windowAt(za, zb, b.hgt * 0.58, b.hgt * 0.86, litUp);
    if (b.hgt > 3.1) windowAt(za, zb, b.hgt * 0.22, Math.min(b.hgt * 0.46, 1.85), i % 2 === 0);
  }
  const dz = zMid;
  q([P(sx, 0.02, dz - 0.38), P(sx, 0.02, dz + 0.38), P(sx, 2.05, dz + 0.38), P(sx, 2.05, dz - 0.38)], '#2a1c14');
  q([P(sx, 0.04, dz - 0.3), P(sx, 0.04, dz + 0.3), P(sx, 1.92, dz + 0.3), P(sx, 1.92, dz - 0.3)], '#5a3824');
  q([P(sx - out * 0.02, 0, dz - 0.42), P(sx - out * 0.02, 0, dz + 0.42), P(sx - out * 0.02, 0.12, dz + 0.42), P(sx - out * 0.02, 0.12, dz - 0.42)], '#6a5a48');
  const lamp = P(sx - out * 0.35, 2.15, b.z0 + 0.45);
  const ls = Math.max(2.2, this.focal() / (b.z0 + 0.45) * 0.08);
  c.fillStyle = 'rgba(255,196,96,0.28)'; c.beginPath(); c.arc(lamp.x, lamp.y, ls * 3.2, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#f0c56a'; c.beginPath(); c.ellipse(lamp.x, lamp.y, ls, ls * 1.3, 0, 0, Math.PI * 2); c.fill();
  if (!b.kind) return;
  const names = { tavern: 'Tavern', inn: 'Inn', market: 'Market', hall: 'Notice Board' };
  const sign = P(sx - out * 0.95, 2.7, b.z0 + 0.6);
  if (b.kind === 'market') {
    for (let i = 0; i < 3; i++) {
      const z0 = b.z0 + 0.2 + i * 1, z1 = z0 + 0.8;
      q([P(sx, 2.15, z0), P(sx, 2.15, z1), P(sx - out * 1.45, 1.72, z1), P(sx - out * 1.45, 1.72, z0)], ['#b03a2e', '#e6c06a', '#3d5a80'][i]);
      q([P(sx - out * 0.2, 0.92, z0), P(sx - out * 0.2, 0.92, z1), P(sx - out * 1.35, 0.92, z1), P(sx - out * 1.35, 0.92, z0)], '#6b4a2a');
    }
  }
  if (b.kind === 'hall') {
    c.fillStyle = G.house.color;
    for (let i = 0; i < 2; i++) { const p0 = P(sx, b.hgt * 0.9, b.z0 + 1 + i * 2), p1 = P(sx, b.hgt * 0.45, b.z0 + 1.4 + i * 2); c.fillRect(p0.x - 3, p0.y, Math.max(6, (p1.x - p0.x) || 6), p1.y - p0.y); }
    q([P(sx - out * 0.05, 1.1, b.z0 + 0.5), P(sx - out * 0.05, 1.1, b.z0 + 1.3), P(sx - out * 0.05, 2.0, b.z0 + 1.3), P(sx - out * 0.05, 2.0, b.z0 + 0.5)], '#d8c8a0');
  }
  if (b.kind === 'tavern' || b.kind === 'inn') {
    c.strokeStyle = '#3a2a1a'; c.lineWidth = 2;
    const top = P(sx, 2.95, b.z0 + 0.6);
    c.beginPath(); c.moveTo(top.x, top.y); c.lineTo(sign.x, top.y); c.stroke();
    c.fillStyle = b.kind === 'tavern' ? '#7a4a2a' : '#4a5a3a';
    const swid = Math.max(12, this.focal() / (b.z0 + 0.6) * 0.55);
    c.fillRect(sign.x - swid / 2, top.y + 2, swid, swid * 0.72);
    c.strokeStyle = '#e6c06a'; c.lineWidth = 1; c.strokeRect(sign.x - swid / 2, top.y + 2, swid, swid * 0.72);
  }
  const mid = P(sx, b.hgt * 0.5, zMid);
  const lab = P(sx - out * 0.6, Math.min(b.hgt + 0.6, 4.2), b.z0 + 0.8);
  this.hot.push({ kind: b.kind, label: names[b.kind], lx: lab.x, ly: lab.y, poly: [a0, a1, t1, t0, f1, f0], mid });
};
TownView.tradeProps = function () {
  const E = G.world.era.type;
  if (E === 'war') return [{ kind: 'banner', x: -2.1, z: 3.4 }, { kind: 'smoke', x: 2.2, z: 4.2 }];
  if (E === 'famine') return [{ kind: 'thin-stall', x: -2.0, z: 3.6 }];
  return this.lane().trade;
};
TownView.drawTrade = function (c, tr) {
  const p = this.proj(tr.x, 0, tr.z);
  const s = this.focal() / Math.min(Math.max(tr.z, 2.2), 6.2) / 38;
  if (tr.kind === 'stall' || tr.kind === 'thin-stall') {
    const w = 52 * s, hgt = (tr.kind === 'thin-stall' ? 22 : 30) * s;
    c.fillStyle = '#3a2a1c'; c.fillRect(p.x - w / 2, p.y - hgt, w, hgt);
    c.fillStyle = tr.cloth || '#6a4a2a';
    c.beginPath(); c.moveTo(p.x - w / 2 - 4, p.y - hgt); c.lineTo(p.x + w / 2 + 4, p.y - hgt); c.lineTo(p.x + w / 2, p.y - hgt - 10 * s); c.lineTo(p.x - w / 2, p.y - hgt - 10 * s); c.closePath(); c.fill();
    c.fillStyle = '#c4a46a'; c.fillRect(p.x - w / 2 + 3, p.y - 8 * s, w - 6, 5 * s);
  } else if (tr.kind === 'goods') {
    c.fillStyle = '#6b4a2a'; c.fillRect(p.x - 10 * s, p.y - 10 * s, 20 * s, 10 * s);
    c.fillStyle = '#a33b1f'; c.beginPath(); c.arc(p.x - 4 * s, p.y - 12 * s, 3.2 * s, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#d8c8a0'; c.beginPath(); c.arc(p.x + 4 * s, p.y - 12 * s, 3 * s, 0, Math.PI * 2); c.fill();
  } else if (tr.kind === 'sign') {
    c.strokeStyle = '#2a2018'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x, p.y - 28 * s); c.stroke();
    c.fillStyle = '#7a4a2a'; c.fillRect(p.x - 12 * s, p.y - 30 * s, 24 * s, 12 * s);
  } else if (tr.kind === 'smoke') {
    const k = ((this.t || 0) / 1400) % 1;
    c.fillStyle = `rgba(200,200,200,${0.28 * (1 - k)})`;
    c.beginPath(); c.arc(p.x + k * 8, p.y - 36 * s - k * 18, 5 + k * 6, 0, Math.PI * 2); c.fill();
  } else if (tr.kind === 'banner') {
    c.fillStyle = '#6a1e24'; c.fillRect(p.x - 4 * s, p.y - 30 * s, 10 * s, 22 * s);
  }
};
TownView.drawPerson = function (c, p) {
  const s = this.proj(p.x, 0, p.z);
  const sc = this.focal() / Math.min(p.z, 6.1) / 36;
  const look = figLook(p.c);
  const woman = look.gender === 'woman';
  const child = look.stage === 'child';
  const craft = (this.idx || 0) % 3;
  const hScale = (child ? 0.74 : 1) * (look.hScale || 1) * (craft === 1 ? 1.08 : craft === 2 ? 0.94 : 1);
  const wd = (look.wScale || 1) * (woman ? 0.92 : 1) * (craft === 1 ? 0.88 : craft === 2 ? 1.14 : 1);
  const seed = (p.c.id || 1) * 17 + Math.round(p.z * 10);
  const face = p.face < 0 ? -1 : 1;
  const skin = look.skin || '#e2b48c';
  const tunic = look.evil ? '#2a1420' : (look.tunic || '#6a4a32');
  const hair = (look.stage === 'elder' || look.stage === 'venerable') ? '#c8c8c8' : (look.hair || '#3a2418');
  c.save();
  c.translate(s.x, s.y);
  c.scale(face * sc * wd, sc * hScale);
  c.fillStyle = 'rgba(0,0,0,0.42)';
  c.beginPath(); c.ellipse(0.4, 1.2, 12.5, 3.8, 0, 0, Math.PI * 2); c.fill();
  const stride = (seed % 2) ? 1.8 : -1.5;
  const leg = (x0, x1, lean) => {
    c.fillStyle = '#241c18';
    c.beginPath(); c.moveTo(x0, -1.2); c.lineTo(x0 + 0.4, -15.6); c.lineTo(x1, -15.6); c.lineTo(x1 + lean, -1.2); c.closePath(); c.fill();
    c.fillStyle = '#1a1410';
    c.beginPath(); c.moveTo(x0 - 0.6, -2.4); c.lineTo(x1 + lean + 0.8, -2.4); c.lineTo(x1 + lean + 1.2, -0.2); c.lineTo(x0 - 1.1, -0.2); c.closePath(); c.fill();
  };
  leg(-5.4, -1.5, -0.3);
  leg(1.2, 4.6, stride);
  c.fillStyle = shade(tunic, -0.28);
  c.beginPath();
  c.moveTo(-8.8, -15.4); c.quadraticCurveTo(-10.2, -24, -7.6, -34.8); c.lineTo(8.2, -34.8); c.quadraticCurveTo(10.4, -24, 9.2, -15.4);
  c.closePath(); c.fill();
  c.fillStyle = tunic;
  c.beginPath();
  c.moveTo(-7.6, -15.6); c.quadraticCurveTo(-8.6, -24.2, -6.4, -34.2); c.lineTo(6.8, -34.2); c.quadraticCurveTo(8.8, -24.2, 8.0, -15.6);
  c.closePath(); c.fill();
  c.fillStyle = shade(tunic, 0.18);
  c.beginPath(); c.moveTo(-1.4, -33.4); c.lineTo(1.6, -33.4); c.lineTo(1.1, -16.4); c.lineTo(-1.0, -16.4); c.closePath(); c.fill();
  c.fillStyle = look.house ? G.house.color : '#4a3424';
  c.fillRect(-8.2, -22.6, 16.6, 2.4);
  if (look.armor) {
    c.fillStyle = look.bodyStyle === 'robe' ? '#6a5a9a' : look.bodyStyle === 'leather' ? '#7a5538' : '#8d949c';
    c.beginPath(); c.moveTo(-6.0, -18.2); c.lineTo(6.2, -18.2); c.lineTo(5.4, -32.6); c.lineTo(-5.2, -32.6); c.closePath(); c.fill();
  }
  const cloak = (craft === 1
    ? ['#243044', '#1c2838', '#2a3a48', '#1a2430']
    : craft === 2
      ? ['#4a3024', '#3a281c', '#523828', '#2e241c']
      : ['#3c2c2a', '#2a3340', '#3a3228', '#2c2830'])[Math.abs(seed) % 4];
  c.fillStyle = cloak;
  c.beginPath();
  c.moveTo(-6.4, -33.8); c.quadraticCurveTo(-12.6, -26, -11.2, -16.2); c.lineTo(-7.6, -15.8); c.quadraticCurveTo(-8.8, -25, -5.2, -32.6);
  c.closePath(); c.fill();
  const arm = (side) => {
    c.fillStyle = shade(tunic, -0.2);
    c.beginPath();
    c.moveTo(side * 6.4, -33.4);
    c.quadraticCurveTo(side * 12.4, -27.5, side * 11.2, -19.6);
    c.lineTo(side * 8.6, -19.2);
    c.quadraticCurveTo(side * 9.2, -27, side * 5.4, -32.2);
    c.closePath(); c.fill();
    c.fillStyle = skin;
    c.beginPath(); c.ellipse(side * 11.0, -18.2, 1.7, 2.3, side * 0.25, 0, Math.PI * 2); c.fill();
  };
  arm(-1); arm(1);
  if (seed % 3 === 0) {
    c.fillStyle = '#6b4a2a'; c.fillRect(9.4, -17.6, 5.6, 4.4);
    c.fillStyle = '#8a6238'; c.fillRect(9.4, -18.6, 5.6, 1.2);
  } else if (seed % 3 === 1) {
    c.strokeStyle = '#2a2018'; c.lineWidth = 1.15;
    c.beginPath(); c.moveTo(11.4, -18.6); c.lineTo(11.4, -26.8); c.stroke();
    c.fillStyle = 'rgba(255,214,130,0.28)'; c.beginPath(); c.arc(11.4, -28.2, 5.4, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#f0c56a'; c.beginPath(); c.arc(11.4, -28.2, 2.2, 0, Math.PI * 2); c.fill();
  }
  c.fillStyle = shade(skin, -0.08);
  c.fillRect(-1.5, -37.4, 3.0, 3.8);
  c.fillStyle = skin;
  c.beginPath();
  c.moveTo(-4.3, -40.8);
  c.quadraticCurveTo(-4.8, -46.2, 0.1, -47.4);
  c.quadraticCurveTo(5.0, -46.2, 4.5, -40.8);
  c.quadraticCurveTo(4.1, -36.8, 0.1, -36.0);
  c.quadraticCurveTo(-4.0, -36.8, -4.3, -40.8);
  c.fill();
  c.fillStyle = shade(skin, -0.12);
  c.beginPath(); c.ellipse(-4.2, -41.2, 0.9, 1.4, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(4.3, -41.2, 0.9, 1.4, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#2a1c16';
  c.beginPath(); c.ellipse(-1.45, -41.8, 0.72, 0.92, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(1.7, -41.8, 0.72, 0.92, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.55)';
  c.fillRect(-1.65, -42.15, 0.38, 0.34);
  c.fillRect(1.5, -42.15, 0.38, 0.34);
  c.strokeStyle = 'rgba(90,50,40,0.55)'; c.lineWidth = 0.65;
  c.beginPath(); c.moveTo(0.1, -41.2); c.lineTo(0.42, -39.5); c.stroke();
  c.strokeStyle = 'rgba(120,70,60,0.7)'; c.lineWidth = 0.75;
  c.beginPath(); c.moveTo(-1.15, -38.2); c.quadraticCurveTo(0.15, -37.5, 1.4, -38.2); c.stroke();
  c.fillStyle = hair;
  c.beginPath();
  c.moveTo(-4.6, -42.8);
  c.quadraticCurveTo(-5.0, -48.4, 0.1, -49.0);
  c.quadraticCurveTo(5.2, -48.4, 4.7, -43.0);
  c.quadraticCurveTo(2.7, -45.6, 0.1, -46.0);
  c.quadraticCurveTo(-2.6, -45.6, -4.6, -42.8);
  c.fill();
  if ((look.hairStyle || 'short') === 'long' || woman) {
    c.beginPath(); c.moveTo(-4.9, -43.4); c.quadraticCurveTo(-6.2, -38.2, -4.6, -33.8); c.lineTo(-3.2, -34.4); c.quadraticCurveTo(-4.4, -38.6, -3.7, -43.2); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(4.8, -43.4); c.quadraticCurveTo(6.1, -38.2, 4.5, -34.0); c.lineTo(3.1, -34.4); c.quadraticCurveTo(4.3, -38.6, 3.7, -43.2); c.closePath(); c.fill();
  }
  if (look.beard) {
    c.fillStyle = hair;
    c.beginPath(); c.moveTo(-3.1, -38.0); c.quadraticCurveTo(0.1, -34.2, 3.2, -38.0); c.lineTo(2.1, -36.5); c.quadraticCurveTo(0.1, -34.8, -2.0, -36.5); c.closePath(); c.fill();
  }
  if (craft === 2 || seed % 4 === 2) {
    c.fillStyle = craft === 2 ? '#2a221c' : '#3a2a22';
    c.beginPath(); c.ellipse(0.1, -47.2, craft === 2 ? 7.2 : 6.4, craft === 2 ? 2.4 : 1.8, 0, Math.PI, 0); c.fill();
    c.fillRect(-3.8, craft === 2 ? -52.2 : -50.4, 7.8, craft === 2 ? 4.6 : 3.3);
    c.fillStyle = '#2a1e18'; c.fillRect(-3.8, -47.6, 7.8, 0.7);
    if (craft === 2) {
      c.fillStyle = '#241c18';
      c.beginPath(); c.moveTo(-6.4, -44.2); c.quadraticCurveTo(-7.2, -50.5, 0.1, -52.4); c.quadraticCurveTo(7.4, -50.5, 6.6, -44.2); c.lineTo(4.8, -43.2); c.quadraticCurveTo(0.1, -46.4, -4.6, -43.2); c.closePath(); c.fill();
    }
  } else if (craft === 1) {
    c.fillStyle = hair;
    c.beginPath(); c.moveTo(-5.2, -43.6); c.quadraticCurveTo(-6.8, -36.4, -5.0, -30.6); c.lineTo(-3.2, -31.4); c.quadraticCurveTo(-4.6, -37.2, -3.8, -43.4); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(5.1, -43.6); c.quadraticCurveTo(6.7, -36.4, 4.9, -30.8); c.lineTo(3.1, -31.4); c.quadraticCurveTo(4.5, -37.2, 3.7, -43.4); c.closePath(); c.fill();
  } else if (look.race === 'elf') {
    c.fillStyle = skin;
    c.beginPath(); c.moveTo(-4.2, -41.8); c.lineTo(-8.2, -45.6); c.lineTo(-3.6, -42.6); c.fill();
    c.beginPath(); c.moveTo(4.3, -41.8); c.lineTo(8.3, -45.6); c.lineTo(3.7, -42.6); c.fill();
  }
  c.restore();
  const top = s.y - 54 * sc * hScale;
  const sel = this.selected === p.c, hov = this.hover && this.hover.person === p.c;
  if (sel || hov) {
    c.strokeStyle = sel ? '#e6c06a' : 'rgba(230,192,106,0.6)'; c.lineWidth = 2;
    c.beginPath(); c.ellipse(s.x, s.y, 16 * sc, 5 * sc, 0, 0, Math.PI * 2); c.stroke();
    c.font = '13px Georgia, serif'; c.textAlign = 'center';
    const lab = `${p.c.name} · ${GD.RACES[p.c.race].name} · L${p.c.level}`;
    const tw = c.measureText(lab).width + 10;
    c.fillStyle = 'rgba(20,16,12,0.85)'; c.fillRect(s.x - tw / 2, top - 22, tw, 18);
    c.fillStyle = '#f2ead8'; c.fillText(lab, s.x, top - 9);
  }
  this.hot.push({ person: p.c, x0: s.x - 16 * sc, x1: s.x + 18 * sc, y0: top, y1: s.y + 4, z: p.z });
};

// ---------------------------------------------------------------- tapping
function inPoly(pt, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i], b = poly[j];
    if (((a.y > pt.y) !== (b.y > pt.y)) && (pt.x < (b.x - a.x) * (pt.y - a.y) / (b.y - a.y) + a.x)) inside = !inside;
  }
  return inside;
}
TownView.hit = function (e) {
  if (!this.hot) return null;
  const r = this.cv.getBoundingClientRect();
  const pt = { x: e.clientX - r.left, y: e.clientY - r.top };
  // people first (nearest first), then buildings and labels
  const people = this.hot.filter((x) => x.person && pt.x >= x.x0 && pt.x <= x.x1 && pt.y >= x.y0 && pt.y <= x.y1).sort((a, b) => a.z - b.z);
  if (people.length) return people[0];
  for (const hs of this.hot) {
    if (!hs.kind) continue;
    if (Math.abs(pt.x - hs.lx) < 60 && Math.abs(pt.y - hs.ly + 5) < 16) return hs;
    if (inPoly(pt, hs.poly)) return hs;
  }
  return null;
};
TownView.click = function (e) {
  const hs = this.hit(e);
  if (!hs) return;
  if (hs.person) return this.select(hs.person);
  this.use(hs.kind);
};
TownView.use = function (kind) {
  if (kind === 'tavern') UI.showTavern(this.idx);
  if (kind === 'market') UI.showMarket();
  if (kind === 'inn') { if (G.house.gold >= 10) Game.inn(); else UI.toast('The inn costs 10g.'); }
  if (kind === 'hall') this.noticeBoard();
};
TownView.noticeBoard = function () {
  const { deeds, deedDone } = UI.townDeeds(this.tile);
  const q = G.world.doom.quest;
  const active = typeof Notices !== 'undefined' ? Notices.active() : [];
  UI.modal([
    h('p', { class: 'dim' }, `Notices are pinned three deep: deliveries, bounties, escorts and calls for able hands.${deedDone ? ' Your House has already done its deed here this year.' : ''}`),
    h('h4', {}, 'Contracts'),
    ...(typeof Notices !== 'undefined' ? Notices.boardNodes(this.idx) : [h('p', { class: 'dim' }, 'No contracts.')]),
    active.length ? h('h4', {}, 'Your contracts') : null,
    ...active.map((j) => Notices.card(j)),
    h('h4', {}, 'Deeds for the Realm'), ...deeds,
    q ? h('div', { class: 'quest' }, h('b', {}, q.title), h('p', { class: 'small' }, q.desc)) : null,
  ].filter(Boolean), { title: `${this.town.name}: Notice Board`, wide: true });
};

// ---------------------------------------------------------------- talking to people
TownView.streetMood = function () {
  const E = G.world.era.type;
  if (E === 'war') return 'Soldiers crowd the streets and shutters are half-closed.';
  if (E === 'famine') return 'The market stalls are thin and the faces thinner.';
  if (E === 'golden') return 'Music drifts from every window.';
  const people = (this.people || []).length;
  const trade = this.tradeProps().some((tr) => tr.kind === 'stall' || tr.kind === 'goods' || tr.kind === 'sign');
  if (people >= 3 && trade) return 'The street hums with trade and gossip.';
  if (trade && people) return 'A few people stand among the stalls, and the lane is still thin.';
  if (trade) return 'Stalls and goods stand along the lane, and the street is quiet.';
  if (people) return 'A few people stand in the street, and the lane shows little trade.';
  return 'The street is thin and quiet.';
};
TownView.greet = function () {
  const rep = reputationInfo();
  const mood = this.streetMood();
  const known = G.house.culture && G.house.culture.formed ? ` People here hold House ${G.house.name} as ${rep.name.toLowerCase()}.` : '';
  this.setSay(`You walk into ${this.town.name}, a ${GD.TOWN_SIZES[this.town.size].toLowerCase()}. ${mood}${known} Tap a building or a person.`);
};
TownView.setSay = function (text, who) {
  this.say.replaceChildren(...[who ? portrait(who, 44) : null, h('div', {}, who ? h('b', {}, `${who.name}`, h('small', { class: 'dim' }, ` · ${UI.charLine(who)}`)) : null, h('p', {}, text))].filter(Boolean));
};
TownView.select = function (c) {
  this.selected = c;
  this.setSay(this.line(c), c);
  this.renderButtons();
};
TownView.renderButtons = function () {
  const c = this.selected;
  const mc = ch(G.mcId);
  const b = (label, fn, opts = {}) => h('button', { class: 'camp-btn' + (opts.cls ? ' ' + opts.cls : ''), disabled: opts.disabled, title: opts.title, onclick: fn }, label);
  if (c) {
    const cost = hireCost(c), req = recruitPrestigeReq(c);
    const canRomance = isAdult(c) && mc && canTakeSpouse(mc) && canTakeSpouse(c);
    const kids = !isAdult(c);
    this.btns.replaceChildren(...[
      !kids ? b(`Recruit (${cost}g)`, () => { Game.recruit(c); this.selected = null; this.setSay(`${c.name} joins you.`, c); this.sync(); }, { disabled: G.house.gold < cost || G.house.prestige < req, title: req ? `needs ${req} prestige` : '' }) : null,
      canRomance ? b('Court (20g)', () => { Game.court(c); this.setSay(attraction(c, mc) === 0 ? `${c.name} smiles politely. There is nothing more there.` : bond(c, mc) >= 70 ? `${c.name} lingers close. They would say yes, if you asked.` : `${c.name} enjoys your company.`, c); this.sync(); }, { disabled: G.house.gold < 20 }) : null,
      canRomance && bond(c, mc) >= 70 ? b(isWidowed(mc) ? 'Propose Remarriage' : 'Propose', () => { Game.propose(c); this.selected = null; this.sync(); }, { cls: 'leave' }) : null,
      b('Ask for news', () => this.askNews(c)),
      !c.lineageKnown ? b(`Research lineage (${Math.max(10, 40 - G.house.up.library * 10)}g)`, () => { Game.research(c); this.setSay(`${c.name}'s past: ${GD.SECRETS[c.secret || 'common'].name.toLowerCase()}.`, c); this.sync(); }, { disabled: G.house.gold < Math.max(10, 40 - G.house.up.library * 10) }) : null,
      b('Details', () => UI.showChar(c)),
      b('Back', () => { this.selected = null; this.greet(); this.renderButtons(); }),
    ].filter(Boolean));
    return;
  }
  // replaceChildren() renders a null argument as the text "null", so optional buttons are filtered out first
  this.btns.replaceChildren(...[
    b('Tavern', () => this.use('tavern')),
    b('Market', () => this.use('market')),
    b('Inn (10g)', () => this.use('inn'), { disabled: G.house.gold < 10 }),
    b('Notice Board', () => this.use('hall')),
    b('Buy rumors (15g)', () => this.buyRumors(), { disabled: G.house.gold < 15, title: 'stand a round of drinks' }),
    mc && canTakeSpouse(mc) ? b(isWidowed(mc) ? 'Seek a new spouse' : 'Seek match', () => { Game.seekNewSpouse({ townIdx: this.idx }); }, { title: 'compatible adults in town' }) : null,
    b('Leave town', () => this.close(), { cls: 'leave' }),
  ].filter(Boolean));
};
// what a townsperson says depends on who they are and how they see the House
TownView.line = function (c) {
  const mc = ch(G.mcId);
  const rep = reputation();
  const lines = [];
  const parentComp = c.parents.map(ch).find((p) => p && (p.status === 'party' || p.status === 'household' || p.servedHouse || p.house === G.house.name));
  if (parentComp) lines.push(`${parentComp.name} is my ${parentComp.gender === 'woman' ? 'mother' : 'father'}. ${parentComp.alive ? 'They still talk about riding with your House.' : 'They died in your House\'s service, you know.'}`);
  if (c.grudge) lines.push(`I remember House ${G.house.name}. I remember all of it.`);
  if (c.corruption > 70) lines.push('What do you want? Make it quick.', 'Highborn folk always want something.');
  if (bond(c, mc) > 30) lines.push(`${mc.name}! It is good to see you again.`);
  if (rep > 0.4) lines.push(`An honor. Everyone knows the name ${G.house.name}.`);
  if (rep < -0.4) lines.push(`So you are of House ${G.house.name}. I have heard things.`, 'Your kind is not much loved here.');
  if (G.house.scandal > 0.2) lines.push('Is it true, what they say about your family? About who marries whom?');
  if (c.birth === 'bastard' && !c.legit) lines.push('My father never gave me his name. I made my own.');
  if (birthKey(c) === 'orphan') lines.push('I never knew my parents. The road raised me.');
  if (c.birth === 'highborn') lines.push(`My family is old, older than yours perhaps. No offense meant.`);
  if (c.trait === 'brave') lines.push('If there is fighting to be done, I am your blade.');
  if (c.trait === 'ambitious') lines.push('A small town for a person with big plans.');
  if (c.trait === 'wise') lines.push(`${doomYearsLeft()} years, the seers say. I believe them.`);
  if (c.condition === 'lame') lines.push('Do not let the cane fool you.');
  if (!isAdult(c)) lines.push('Are you a real knight? Can I see your sword?', 'Mama says not to talk to strangers.');
  if (G.world.era.type === 'war') lines.push('They took my brother for the muster. Have you seen the front?');
  if (G.world.era.type === 'famine') lines.push('Bread costs a week\'s wage now. A week!');
  if (this.town.size >= 4) lines.push(`${this.town.name} grows every year. Too fast, if you ask me.`);
  if (this.town.size <= 1) lines.push('Half the houses here stand empty now.');
  if (attraction(c, mc) > 1.2 && canTakeSpouse(c) && canTakeSpouse(mc) && isAdult(c)) {
    lines.push(isWidowed(mc) ? `I heard you were alone again, ${mc.name}. If you ever want company…` : `I hoped I would see you today, ${mc.name}.`);
  }
  if (!lines.length) lines.push('Good day to you.', 'Fine weather, or near enough.', `Welcome to ${this.town.name}.`);
  return R.pick(lines);
};
TownView.askNews = function (c) {
  const mc = ch(G.mcId);
  c.orientKnown = true;
  if (c.newsYear === year()) return this.setSay('I have told you all I know this year.', c);
  if (bond(c, mc) < -10 || c.corruption > 80) return this.setSay('Why would I tell you anything?', c);
  c.newsYear = year();
  addBond(c, mc, 2);
  const r = this.rumor(true);
  this.setSay(r, c);
};
TownView.buyRumors = function () {
  G.house.gold -= 15;
  advanceDays(2);
  const a = this.rumor(true), b = this.rumor(true);
  this.setSay(`You stand a round in the common room. ${a}${b !== a ? ' ' + b : ''}`);
  UI.refresh();
};

// ---------------------------------------------------------------- intel: rumors that change what you know
TownView.rumor = function (apply) {
  const opts = [];
  const here = this.town;
  const dist = (o) => Math.abs(o.x - here.x) + Math.abs(o.y - here.y);
  const dir = (o) => { const dx = o.x - here.x, dy = o.y - here.y; return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'east' : 'west') : (dy > 0 ? 'south' : 'north'); };
  // hidden or growing bandit camps
  for (const cp of campsList()) {
    if (dist(cp) > 14) continue;
    opts.push({ w: cp.str < 2 ? 3 : 1.5, text: cp.str < 2 ? `Traders whisper of ${cp.name} gathering in the ${GD.BIOMES[tileAt(cp.x, cp.y).type].name.toLowerCase()} to the ${dir(cp)}. It is marked on your map now.` : `${cp.name[0].toUpperCase() + cp.name.slice(1)} to the ${dir(cp)} are about ${Math.round(cp.str * 4)} strong, and growing.`,
      fx: () => { const t = tileAt(cp.x, cp.y); if (t && !t.feature) { t.feature = 'camp'; t.campId = cp.id; } } });
  }
  // caves and mines nearby
  opts.push({ w: 1.5, text: 'A shepherd swears there is a cave in the hills nearby, full of old bones and older gold. You mark it.', fx: () => Events.revealNearby(tileAt(here.x, here.y)) });
  // the prophecy
  const q = G.world.doom.quest;
  if (q && q.x != null) opts.push({ w: 2, text: `About the ${q.title.toLowerCase()}: folk say ${q.place} lies to the ${dir(q)}, ${dist(q) < 8 ? 'not far' : 'many days away'}.` });
  if (typeof Notices !== 'undefined') {
    const open = Notices.openPosts(this.idx);
    if (open.length) opts.push({ w: 1.4, text: `The notice board has work posted — ${open[0].title.toLowerCase()}, among other contracts.` });
    const job = Notices.active()[0];
    if (job && job.x != null) opts.push({ w: 1.6, text: `About your contract "${job.title}": the mark lies to the ${dir(job)}, ${dist(job) < 8 ? 'not far' : 'several days out'}.` });
  }
  opts.push({ w: 0.8, text: `The old songs say ${GD.VILLAIN.name} wakes in ${G.world.doom.year}. ${G.world.doom.wards ? `${G.world.doom.wards} wards stand against it, and people take heart.` : 'No one has raised a single ward.'}` });
  // rivals
  for (const rv of Object.values(G.chars).filter((x) => x.alive && x.status === 'rival')) {
    opts.push({ w: 2, text: `${rv.name}, who hates your House, was seen on the roads. They say ${rv.name} is level ${rv.level} now, and hiring blades.` });
  }
  // hidden lineages
  const secret = Object.values(G.chars).find((x) => x.alive && x.status === 'npc' && x.town === this.idx && !x.lineageKnown && x.secret && x.secret !== 'common');
  if (secret) opts.push({ w: 2, text: `They say ${secret.name} is not what they seem: ${GD.SECRETS[secret.secret].name.toLowerCase()}.`, fx: () => { secret.lineageKnown = true; const s = GD.SECRETS[secret.secret]; for (const k in s.bonus) secret.bonus[k] += s.bonus[k]; secret.corruption += s.corruption; } });
  // who has an eye on the head of House (including remarriage prospects when widowed)
  const mc = ch(G.mcId);
  if (mc && canTakeSpouse(mc)) {
    const admirer = Object.values(G.chars).find((x) => x.alive && x.status === 'npc' && x.town === this.idx && isAdult(x) && canTakeSpouse(x) && attraction(x, mc) > 1);
    if (admirer) {
      const tip = isWidowed(mc)
        ? `People say ${admirer.name} would make a fine match for a widowed head of House — they've been asking after you.`
        : `Between you and me, ${admirer.name} has been asking about you.`;
      opts.push({ w: isWidowed(mc) ? 3 : 2, text: tip, fx: () => { admirer.orientKnown = true; addBond(admirer, mc, isWidowed(mc) ? 8 : 5); } });
    }
  }
  // technology to come
  const next = (G.world.tech || []).find((x) => !x.got && x.year && x.year - year() < 40);
  if (next) { const d = GD.TECH.find((x) => x.key === next.key); opts.push({ w: 1.5, text: `Craftsfolk talk of something new: ${d.name.toLowerCase()}. Within a generation, they say.` }); }
  // the towns themselves
  const towns = liveTowns().filter((x) => x !== here);
  if (towns.length) {
    const tt = R.pick(towns);
    opts.push({ w: 1, text: `${tt.name} ${tt.growth > 0.3 ? 'is booming; there is work there for anyone' : tt.growth < -0.3 ? 'is in a bad way; people are leaving' : 'carries on as ever'}.` });
  }
  opts.push({ w: 0.6, text: `The people of this era value ${Object.entries(G.world.era.values || {}).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1])).slice(0, 2).map(([k, v]) => (v > 0 ? GD.CULTURE_AXES[k].pos : GD.CULTURE_AXES[k].neg).toLowerCase()).join(' and ')}.` });
  const pick = R.weighted(Object.fromEntries(opts.map((o, i) => [i, o.w])));
  const o = opts[pick];
  if (apply && o.fx) o.fx();
  Log.add(`Rumor in ${here.name}: ${o.text}`, 'dim');
  return o.text;
};
