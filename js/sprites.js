// Baked pixel sprites for people (see scripts/sprite-bake). Layers are tinted and stacked per look,
// cached, outlined, then drawn in place of the procedural figure. Render.drawFigure falls back to the
// old drawing until a figure's sheets have loaded, or when sprites are switched off.
const Sprites = {
  M: typeof window !== 'undefined' ? window.SPRITE_MANIFEST : null,
  enabled: true,
  imgs: new Map(),     // url -> Image (loaded or loading)
  sheets: new Map(),   // `${url}|${tint}` -> tinted sheet canvas
  frames: new Map(),   // composite key -> outlined frame canvas
  maxFrames: 900,
  // Pixels per game unit: a procedural figure is ~52 units tall at scale 1; so is a baked human.
  unit: 1,
};

Sprites.HAIR = { short: 'hair_short', long: 'hair_long', bun: 'hair_bun', braid: 'hair_long', crop: 'hair_crop', shaved: null };
Sprites.WEAPON = { sword: 'w_sword', axe: 'w_axe', lance: 'w_lance', dagger: 'w_dagger', bow: 'w_bow', staff: 'w_staff', orb: 'w_orb', lute: 'w_lute', banner: 'w_banner' };
// Body styles to baked outfits. Only the free outfits exist so far; armour and robes borrow them.
Sprites.OUTFIT = { armor: 'ranger', leather: 'ranger', robe: 'peasant' };
Sprites.OUTFIT_BY_WEAPON = { bow: 'ranger', dagger: 'ranger', lance: 'ranger', shield: 'ranger', axe: 'ranger' };

Sprites.ready = function () { return !!(this.enabled && this.M && this.M.rigs); };

Sprites.rigFor = function (look) {
  const race = this.M.rigs[`${look.race}_man_adult`] ? look.race : 'human';
  const gender = look.gender === 'woman' ? 'woman' : 'man';
  const old = look.stage === 'elder' || look.stage === 'venerable';
  const id = `${race}_${gender}_${old ? 'old' : 'adult'}`;
  return this.M.rigs[id] ? id : `human_${gender}_adult`;
};

// Hair colour by age, as the procedural figure does it.
Sprites.hairColor = function (look) {
  const st = look.stage || 'prime';
  if (st === 'venerable') return '#e8e8e8';
  if (st === 'elder') return '#a8a8a8';
  return st === 'seasoned' && typeof shade === 'function' ? shade(look.hair || '#3a2418', 0.25) : (look.hair || '#3a2418');
};

// The layers for a look, bottom to top, each [name, tint|null].
Sprites.layersFor = function (look, o, rigId) {
  const have = new Set(this.M.rigs[rigId].layers);
  const L = [];
  const add = (n, t) => { if (n && have.has(n)) L.push([n, t || null]); };
  const skin = look.skin || '#e2b48c', hair = this.hairColor(look);
  const wield = o.weapon || look.weapon || null;
  const outfit = (look.bodyStyle && this.OUTFIT[look.bodyStyle]) || this.OUTFIT_BY_WEAPON[wield] || 'peasant';
  const head = look.headStyle;
  add('skin', skin); add('face'); add('brows', hair);
  add(`${outfit}_skin`, skin); add(outfit);
  const hood = head === 'hood' && have.has(`${outfit}_head`) ? `${outfit}_head` : head === 'hood' ? 'ranger_head' : null;
  if (!hood && head !== 'helm') add(this.HAIR[look.hairStyle || 'short'], hair);
  if (look.beard && look.gender !== 'woman') add('beard', hair);
  if (hood) add(hood);
  const tier = look.headTier || 1;
  if (head === 'helm') add('helm', (typeof HELM_COLORS !== 'undefined' && HELM_COLORS[tier]) || '#b8c0c8');
  if (head === 'crown') add('crown', (typeof CROWN_COLORS !== 'undefined' && CROWN_COLORS[tier]) || '#e0c060');
  if (o.seated) return L; // weapons are set aside at rest
  if (wield === 'shield' || look.hasShield) add('w_shield');
  if (wield === 'shield') add('w_sword');
  else if (wield === 'banner') { add('w_banner'); add('w_flag', (look.house && typeof G !== 'undefined' && G && G.house && G.house.color) || '#a83a3a'); }
  else add(this.WEAPON[wield]);
  return L;
};

// Which animation frame to show, from the drawFigure options.
Sprites.frameFor = function (look, o, x) {
  const A = this.M.anims, now = performance.now();
  const at = (name, k) => { const a = A[name]; return a.start + Math.max(0, Math.min(a.count - 1, Math.floor(k * a.count))); };
  const loop = (name, phase) => { const a = A[name]; return a.start + Math.floor(now / 1000 * a.fps + phase) % a.count; };
  if (o.dead) return A.death.start + A.death.count - 1;
  if (o.seated) return A.sit.start;
  if (o.anim && o.anim.t0 != null) {
    const ms = o.anim.type === 'cast' ? 500 : 380, k = (now - o.anim.t0) / ms;
    if (k >= 0 && k < 1) return at(o.anim.type === 'cast' ? 'cast' : 'attack', k);
  }
  if (o.flash > 0) return at('hit', 1 - o.flash);
  if (o.defending) return A.block.start;
  const phase = Math.abs(Math.round(x * 7.3)) % 11;
  return o.bob ? loop('walk', phase) : loop('idle', phase);
};

Sprites.img = function (url) {
  let im = this.imgs.get(url);
  if (!im) {
    im = new Image(); im.decoding = 'async'; im.src = url;
    im.onload = () => { im.ok = true; };
    im.onerror = () => { im.bad = true; };
    this.imgs.set(url, im);
  }
  return im;
};

// A whole layer sheet, tinted once (grey shading x colour, alpha kept).
Sprites.sheet = function (url, tint) {
  const key = `${url}|${tint || ''}`;
  const hit = this.sheets.get(key);
  if (hit) return hit;
  const im = this.img(url);
  if (!im.ok) return null;
  if (!tint) { this.sheets.set(key, im); return im; }
  const c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
  const x = c.getContext('2d');
  x.drawImage(im, 0, 0);
  x.globalCompositeOperation = 'multiply'; x.fillStyle = tint; x.fillRect(0, 0, c.width, c.height);
  x.globalCompositeOperation = 'destination-in'; x.drawImage(im, 0, 0);
  this.sheets.set(key, c);
  return c;
};

// One composited, outlined frame. Returns null while any of its sheets is still loading.
Sprites.compose = function (rigId, layers, frame) {
  const key = `${rigId}|${frame}|${layers.map(l => l.join(':')).join(',')}`;
  const hit = this.frames.get(key);
  if (hit) { this.frames.delete(key); this.frames.set(key, hit); return hit; }
  const [W, H] = this.M.cell;
  const srcs = [];
  let waiting = false;
  for (const [name, tint] of layers) {
    const url = `assets/sprites/${rigId}/${name}.png`;
    const sh = this.sheet(url, tint);
    if (!sh) { if (!this.img(url).bad) waiting = true; continue; }
    srcs.push(sh);
  }
  if (waiting) return null;
  const body = document.createElement('canvas'); body.width = W + 2; body.height = H + 2;
  const b = body.getContext('2d');
  for (const sh of srcs) b.drawImage(sh, frame * W, 0, W, H, 1, 1, W, H);
  // Outline: a dark silhouette stamped one pixel each way, with the figure on top.
  const out = document.createElement('canvas'); out.width = W + 2; out.height = H + 2;
  const c = out.getContext('2d');
  const sil = document.createElement('canvas'); sil.width = W + 2; sil.height = H + 2;
  const s = sil.getContext('2d');
  s.drawImage(body, 0, 0); s.globalCompositeOperation = 'source-in'; s.fillStyle = '#1a1210'; s.fillRect(0, 0, W + 2, H + 2);
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) c.drawImage(sil, dx, dy);
  c.drawImage(body, 0, 0);
  this.frames.set(key, out);
  if (this.frames.size > this.maxFrames) this.frames.delete(this.frames.keys().next().value);
  return out;
};

// White silhouette of a frame, for hit flashes.
Sprites.flashOf = function (fr) {
  if (fr._flash) return fr._flash;
  const c = document.createElement('canvas'); c.width = fr.width; c.height = fr.height;
  const x = c.getContext('2d'); x.drawImage(fr, 0, 0);
  x.globalCompositeOperation = 'source-in'; x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
  fr._flash = c; return c;
};

// Draws a person. Returns false (draw nothing) if the sprite is not ready, so the caller can fall back.
Sprites.draw = function (ctx, x, y, look, scale, o) {
  if (!this.ready() || !look) return false;
  o = o || {};
  const rigId = this.rigFor(look);
  const layers = this.layersFor(look, o, rigId);
  const frame = this.frameFor(look, o, x);
  const fr = this.compose(rigId, layers, frame);
  if (!fr) return false;
  const st = look.stage || 'prime';
  const k = this.unit * scale * (st === 'child' ? 0.62 : st === 'youth' ? 0.92 : 1) * (look.hScale || 1);
  const kx = k * (look.wScale || 1);
  const [ox, oy] = this.M.origin;
  x += o.dx || 0; y += o.dy || 0;
  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(x, y, 11 * k * (look.wScale || 1), 4 * k, 0, 0, Math.PI * 2); ctx.fill();
  const smooth = ctx.imageSmoothingEnabled;
  ctx.imageSmoothingEnabled = k < 0.75;
  const dx = Math.round(x - (ox + 1) * kx), dy = Math.round(y - (oy + 1) * k);
  const dw = Math.round(fr.width * kx), dh = Math.round(fr.height * k);
  ctx.drawImage(fr, dx, dy, dw, dh);
  if (o.flash > 0) { ctx.save(); ctx.globalAlpha *= Math.min(1, o.flash) * 0.75; ctx.drawImage(this.flashOf(fr), dx, dy, dw, dh); ctx.restore(); }
  // Marks the bake cannot carry: an eyepatch, a scar, a cane, the House banner.
  const an = this.M.rigs[rigId].anchors[frame];
  if (an && !o.dead) {
    const ex = dx + (an[0] + 1) * kx, ey = dy + (an[1] + 1) * k;
    const inj = look.inj || {};
    if (inj.eye) {
      ctx.fillStyle = '#111';
      ctx.beginPath(); ctx.ellipse(ex + 1.2 * k, ey, 1.6 * k, 1.3 * k, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(ex - 3 * k, ey - 1.6 * k, 6 * k, Math.max(1, 0.6 * k));
    }
    if (inj.scar) {
      ctx.strokeStyle = '#a03a2e'; ctx.lineWidth = Math.max(1, 0.8 * k);
      ctx.beginPath(); ctx.moveTo(ex - 2.5 * k, ey - 3 * k); ctx.lineTo(ex - 0.5 * k, ey + 3 * k); ctx.stroke();
    }
  }
  if (look.cane && !o.dead && !o.seated) {
    ctx.strokeStyle = '#6b4a2a'; ctx.lineWidth = Math.max(1, 1.4 * k);
    ctx.beginPath(); ctx.moveTo(x - 9 * kx, y - 26 * k); ctx.lineTo(x - 11 * kx, y); ctx.stroke();
  }
  if (o.banner && typeof Heraldry !== 'undefined' && typeof G !== 'undefined' && G && G.house) {
    ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(x - 14 * kx, y - 2); ctx.lineTo(x - 14 * kx, y - 62 * k); ctx.stroke();
    Heraldry.paint(ctx, G.house.heraldry, x - 14 * kx, y - 62 * k, 26 * k, 18 * k);
  }
  ctx.imageSmoothingEnabled = smooth;
  return true;
};

// Start loading the sheets most screens need, so the first battle does not pop in.
Sprites.warm = function () {
  if (!this.ready()) return;
  for (const id of Object.keys(this.M.rigs)) for (const n of ['skin', 'face', 'brows', 'peasant', 'peasant_skin', 'hair_short']) if (this.M.rigs[id].layers.includes(n) && /_adult$/.test(id)) this.img(`assets/sprites/${id}/${n}.png`);
};
if (typeof window !== 'undefined') window.addEventListener('load', () => Sprites.warm());
