#!/usr/bin/env node
// Bakes CC0 3D characters into pixel-art layer sheets for the game.
//
//   SPRITE_PACKS=/path/to/packs node scripts/sprite-bake/bake.cjs [--rigs=human_man_adult,...] [--layers=skin,face] [--preview=out.png] [--dry]
//
// Writes assets/sprites/<rig>/<layer>.png and assets/sprites/manifest.json. See README.md for the packs.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const CFG = require('./config.cjs');

const ROOT = path.resolve(__dirname, '../..');
const HERE = __dirname;
const PACKS = path.resolve(process.env.SPRITE_PACKS || path.join(ROOT, '..', 'sprite-packs'));
const OUT = path.join(ROOT, 'assets', 'sprites');
const args = Object.fromEntries(process.argv.slice(2).map(a => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? true]; }));

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.gltf': 'model/gltf+json', '.glb': 'model/gltf-binary', '.bin': 'application/octet-stream', '.fbx': 'application/octet-stream' };
function serve() {
  const mounts = [['/three/', path.join(HERE, 'node_modules', 'three')], ['/packs/', PACKS], ['/game/', ROOT], ['/', HERE]];
  const srv = http.createServer((req, res) => {
    const url = decodeURIComponent(req.url.split('?')[0]);
    const [pre, dir] = mounts.find(([p]) => url.startsWith(p));
    const file = path.join(dir, url.slice(pre.length));
    if (!file.startsWith(dir)) { res.writeHead(403); return res.end(); }
    fs.readFile(file, (err, buf) => {
      if (err) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { 'content-type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream' });
      res.end(buf);
    });
  });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r(srv)));
}

// RegExps cannot cross into the page; send their source.
const plain = (v) => v instanceof RegExp ? v.source : Array.isArray(v) ? v.map(plain) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, plain(x)])) : v;

function rigList() {
  const out = [];
  for (const race of Object.keys(CFG.RACES)) for (const gender of Object.keys(CFG.BODIES)) for (const posture of Object.keys(CFG.POSTURES)) out.push({ id: `${race}_${gender}_${posture}`, race, gender, posture });
  const want = args.rigs ? String(args.rigs).split(',') : null;
  return want ? out.filter(r => want.includes(r.id)) : out;
}

function specFor(r) {
  const R = CFG.RACES[r.race];
  const only = args.layers ? String(args.layers).split(',') : null;
  const layers = CFG.LAYERS
    .filter(L => !L.only || L.only === r.gender)
    .filter(L => !only || only.includes(L.name) || ['skin', 'face'].includes(L.name))
    .map(L => ({ ...L, from: L.from && typeof L.from === 'object' ? L.from[r.gender] : L.from }))
    .filter(L => !L.from || L.from === 'body' || fs.existsSync(path.join(PACKS, L.from)));
  return plain({
    body: CFG.BODIES[r.gender], layers, cell: CFG.CELL, grips: CFG.GRIPS,
    anims: CFG.ANIMS, animFiles: CFG.ANIM_FILES,
    size: R.size, girth: R.girth, bones: R.bones, extras: R.extras || [], stoop: CFG.POSTURES[r.posture].stoop,
  });
}

(async () => {
  if (!fs.existsSync(PACKS)) { console.error(`Packs folder not found: ${PACKS}\nSet SPRITE_PACKS (see scripts/sprite-bake/README.md).`); process.exit(1); }
  const srv = await serve();
  const base = `http://127.0.0.1:${srv.address().port}`;
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const page = await browser.newPage();
  page.on('pageerror', e => console.error('[page]', e.message));
  page.on('console', m => { if (m.text().startsWith('DEBUG')) console.log(m.text()); if (m.type() === 'error' && !/Couldn't load texture|404/.test(m.text())) console.error('[page]', m.text()); });
  await page.goto(`${base}/bake.html`);
  await page.waitForFunction(() => window.ready);

  // The manifest ships as a script so the game also works opened from file:// (no fetch there).
  const manifestPath = path.join(OUT, 'manifest.js');
  const PREFIX = 'window.SPRITE_MANIFEST = ';
  const manifest = fs.existsSync(manifestPath) && !args.fresh ? JSON.parse(fs.readFileSync(manifestPath, 'utf8').slice(PREFIX.length).replace(/;\s*$/, '')) : { rigs: {} };
  if (args.fresh && !args.dry && !args.rigs) for (const d of fs.existsSync(OUT) ? fs.readdirSync(OUT) : []) if (fs.statSync(path.join(OUT, d)).isDirectory()) fs.rmSync(path.join(OUT, d), { recursive: true });
  const previews = [];
  for (const r of rigList()) {
    const t0 = Date.now();
    const res = await page.evaluate((s) => window.bakeRig(s), specFor(r));
    const dir = path.join(OUT, r.id);
    if (!args.dry) {
      fs.mkdirSync(dir, { recursive: true });
      for (const f of fs.readdirSync(dir)) if (f.endsWith('.png')) fs.unlinkSync(path.join(dir, f));
      for (const [name, url] of Object.entries(res.sheets)) fs.writeFileSync(path.join(dir, `${name}.png`), Buffer.from(url.split(',')[1], 'base64'));
      manifest.rigs[r.id] = { layers: Object.keys(res.sheets), anchors: res.anchors };
    }
    previews.push({ id: r.id, sheets: res.sheets });
    console.log(`${r.id}: ${Object.keys(res.sheets).length} layers in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
  }
  if (!args.dry) {
    let start = 0;
    const anims = {};
    for (const [k, a] of Object.entries(CFG.ANIMS)) { anims[k] = { start, count: a.frames, fps: a.fps, loop: a.loop }; start += a.frames; }
    const tints = {}; for (const L of CFG.LAYERS) if (L.tint) tints[L.name] = L.tint;
    Object.assign(manifest, { version: 1, cell: [CFG.CELL.w, CFG.CELL.h], origin: CFG.CELL.origin, ppm: CFG.CELL.ppm, frames: start, anims, tints, anchorFields: ['eyeX', 'eyeY', 'handX', 'handY', 'headX', 'headY'] });
    fs.writeFileSync(manifestPath, PREFIX + JSON.stringify(manifest) + ';\n');
    if (fs.existsSync(path.join(OUT, 'manifest.json'))) fs.unlinkSync(path.join(OUT, 'manifest.json'));
  }
  if (args.preview) await preview(page, previews, String(args.preview));
  await browser.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });

// Contact sheet: every rig as a sample outfit, all frames, at 2x.
async function preview(page, rigs, out) {
  const combos = (args.combo ? String(args.combo) : 'skin:#e2b48c,face,brows:#3a2418,ranger_skin:#e2b48c,ranger,ranger_head,w_sword').split(';');
  await page.setContent('<body style="margin:0;background:#5a6a48"></body>');
  await page.evaluate(async ({ rigs, combos, cell, frames }) => {
    const load = (u) => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = u; });
    const [W, H] = cell;
    for (const rig of rigs) for (const combo of combos) {
      const c = document.createElement('canvas'); c.width = W * frames; c.height = H;
      c.style.cssText = `display:block;width:${W * frames * 2}px;image-rendering:pixelated;margin:2px`;
      const x = c.getContext('2d');
      for (const part of combo.split(',')) {
        const [name, tint] = part.split(':');
        if (!rig.sheets[name]) continue;
        const img = await load(rig.sheets[name]);
        const t = document.createElement('canvas'); t.width = img.width; t.height = img.height;
        const tx = t.getContext('2d'); tx.drawImage(img, 0, 0);
        if (tint) { tx.globalCompositeOperation = 'multiply'; tx.fillStyle = tint; tx.fillRect(0, 0, t.width, t.height); tx.globalCompositeOperation = 'destination-in'; tx.drawImage(img, 0, 0); }
        x.drawImage(t, 0, 0);
      }
      const label = document.createElement('div'); label.textContent = rig.id + '  ' + combo; label.style.cssText = 'font:11px monospace;color:#fff;margin-left:4px';
      document.body.append(label, c);
    }
  }, { rigs, combos, cell: [CFG.CELL.w, CFG.CELL.h], frames: Object.values(CFG.ANIMS).reduce((s, a) => s + a.frames, 0) });
  await page.screenshot({ path: out, fullPage: true });
  console.log('preview', out);
}
