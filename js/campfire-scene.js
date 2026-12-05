// Campfire scene, drawn as lit pixel art.
// The scene is rendered at low resolution and scaled up with hard pixels. Every lit surface
// (ground, stones, logs, seated companions, your hands) has an albedo and a normal, and is lit
// per pixel by the fire (a warm flickering point light) and the moon (a cool key from the
// upper left). Light levels are snapped to a few ramp steps with an ordered dither, which keeps
// the look of hand-shaded pixel art while the light still moves.
// The heavy work (normals, light falloff, shadows) is baked once per layout; a frame only scales
// the fire term by the flicker, snaps it, and composites the flames, sparks and hands.
// Presentation only: Campfire (js/events.js) owns the state and calls CampScene.draw(this).
const CampScene = (() => {
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16 - 0.5);
  const FIRE = [1.0, 0.56, 0.22];
  const MOON = [0.34, 0.42, 0.62];
  const AMB = [0.05, 0.055, 0.09];
  const STEPS = 6;

  const rgb = (hex) => { const n = parseInt(hex.slice(1), 16); return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  // stable hash noise, so the ground does not crawl when the layout is rebuilt
  const hash = (x, y) => { let h = (x * 374761393 + y * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const vnoise = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
  const fbm = (x, y) => vnoise(x, y) * 0.55 + vnoise(x * 2.1, y * 2.1) * 0.3 + vnoise(x * 4.3, y * 4.3) * 0.15;
  // a narrow dither band at each step, solid colour between
  const snap = (v, bx) => { const s = v * STEPS + bx * 0.55; return (s <= 0 ? 0 : Math.round(s)) / STEPS; };

  // what the land around the fire is made of, per biome
  const LAND = {
    grass:    { tuft: 1, dirt: '#5b4632', sil: 'trees' },
    forest:   { tuft: 1, dirt: '#4f3b2a', sil: 'pines' },
    jungle:   { tuft: 1.2, dirt: '#4a3a26', sil: 'canopy' },
    swamp:    { tuft: 0.8, dirt: '#3f3a2a', sil: 'canopy', pools: true },
    desert:   { tuft: 0, dirt: '#9c7f4e', sil: 'dunes' },
    sand:     { tuft: 0.2, dirt: '#a08656', sil: 'dunes' },
    snow:     { tuft: 0, dirt: '#5e5650', sil: 'pines', snow: true },
    hills:    { tuft: 0.7, dirt: '#5a4a34', sil: 'hills' },
    mountain: { tuft: 0.2, dirt: '#4e4741', sil: 'peaks', rocky: true },
  };

  let L = null; // the baked layout

  function bake(cf, w, H) {
    const P = Math.max(2, Math.round(Math.min(w / 340, H / 200)));
    const W0 = Math.ceil(w / P), H0 = Math.ceil(H / P), N = W0 * H0;
    const s0 = Math.min(H0 / 240, W0 / 200); // scene scale: tall phone screens must not blow the fire up past their width
    const fx = Math.round(W0 / 2), fy = Math.round(H0 * 0.66);
    const hz = Math.round(H0 * 0.5);
    const type = cf.tile.type;
    const land = LAND[type] || LAND.grass;
    const bio = GD.BIOMES[type] || GD.BIOMES.grass;
    const top = rgb(bio.top), side = rgb(bio.side), dirt = rgb(land.dirt);
    // per pixel: albedo, baked fire light, baked moon light, glow, and whether it is lit at all
    const al = new Float32Array(N * 3), F = new Float32Array(N), M = new Float32Array(N), Gl = new Float32Array(N), lit = new Uint8Array(N);
    const fireZ = 20 * s0; // flame centre above the ground plane
    const stretch = 3.2;   // ground is seen at a low angle: screen rows are farther apart in depth

    // --- sky: dark banded gradient, moon, a faint warm haze above the fire
    const skyTop = rgb('#04050d'), skyLow = rgb('#1a2140');
    const mx = Math.round(W0 * 0.82), my = Math.round(H0 * 0.12), mr = Math.max(4, Math.round(7 * s0));
    for (let y = 0; y < hz + 40 * s0; y++) for (let x = 0; x < W0; x++) {
      const i = y * W0 + x;
      const t = clamp(y / hz, 0, 1);
      const b = Math.floor(t * 7 + BAYER[(y & 3) * 4 + (x & 3)] * 0.9) / 7;
      const c = mix(skyTop, skyLow, clamp(b, 0, 1));
      al[i * 3] = c[0]; al[i * 3 + 1] = c[1]; al[i * 3 + 2] = c[2];
      // moon: a lit crescent, the dark side just visible against the sky
      const dx = x - mx, dy = y - my, d = Math.hypot(dx, dy);
      if (d <= mr) {
        const inner = Math.hypot(dx - mr * 0.45, dy + mr * 0.25) > mr * 0.92;
        const l = inner ? 0.86 - (d / mr) * 0.16 - (hash(x, y * 3) < 0.12 ? 0.1 : 0) : 0.12;
        al[i * 3] = l * 0.96; al[i * 3 + 1] = l * 0.95; al[i * 3 + 2] = l * 0.86;
      } else if (d <= mr + 2) { const k = 0.06 * (1 - (d - mr) / 2); al[i * 3] += k; al[i * 3 + 1] += k; al[i * 3 + 2] += k * 1.2; }
    }
    // --- horizon silhouette, rim-lit by the moon along its upper-left edges
    const sil = new Int16Array(W0);
    for (let x = 0; x < W0; x++) {
      let yy = hz;
      const X = x / s0;
      switch (land.sil) {
        case 'pines': { const k = Math.floor(X / 9), o = X - k * 9, hgt = 16 + hash(k, 3) * 26; yy -= Math.max(4, hgt - Math.abs(o - 4.5) * (hgt / 5)); break; }
        case 'trees': yy -= 6 + fbm(X / 7, 1) * 18 + (hash(Math.floor(X / 40), 2) < 0.35 ? 10 : 0); break;
        case 'canopy': yy -= 14 + fbm(X / 5, 4) * 22; break;
        case 'dunes': yy -= 5 + Math.sin(X / 38) * 4 + fbm(X / 30, 7) * 8; break;
        case 'hills': yy -= 8 + Math.abs(Math.sin(X / 52)) * 26 + fbm(X / 9, 2) * 6; break;
        case 'peaks': yy -= 10 + Math.abs(Math.sin(X / 47 + 1)) * 60 * (0.6 + fbm(X / 60, 5) * 0.6) + fbm(X / 4, 9) * 3; break;
        default: yy -= 8;
      }
      sil[x] = Math.round(hz - (hz - yy) * s0);
    }
    const silCol = land.snow ? rgb('#0e1420') : rgb('#070a0e');
    for (let x = 0; x < W0; x++) for (let y = sil[x]; y < hz + 1; y++) {
      const i = y * W0 + x;
      let c = silCol;
      const edge = y - sil[x];
      const rising = x > 0 && sil[x - 1] > sil[x];
      if (edge === 0 || (edge === 1 && rising)) c = mix(silCol, MOON, land.snow || land.sil === 'peaks' ? 0.45 : 0.22);
      if (land.sil === 'peaks' && edge < 3 * s0 && sil[x] < hz - 48 * s0) c = mix(c, rgb('#7a86a0'), 0.22); // snowcaps on the high peaks
      al[i * 3] = c[0]; al[i * 3 + 1] = c[1]; al[i * 3 + 2] = c[2];
    }
    // --- ground: a height field textured in perspective, lit by fire and moon
    const hgt = new Float32Array(N), tone = new Float32Array(N), tuftAt = new Uint8Array(N);
    for (let y = hz + 1; y < H0; y++) {
      const depth = (y - hz) / (H0 - hz); // 0 at the horizon, 1 at the bottom
      const zoom = 0.08 + depth;          // nearer rows show bigger features
      for (let x = 0; x < W0; x++) {
        const wx = (x - fx) / zoom / s0 / 34, wz = 1 / zoom * 1.1;
        hgt[y * W0 + x] = fbm(wx, wz) * 1.1;
        // albedo patches in three snapped tones, like a hand-picked ramp
        tone[y * W0 + x] = Math.round(fbm(wx * 0.6 + 9, wz * 0.7) * 3.4 - 0.7) / 2;
        if (land.rocky && fbm(wx * 2.2, wz * 1.6) > 0.63) { hgt[y * W0 + x] += 1.2; tone[y * W0 + x] = -1; }
      }
    }
    // tufts and pebbles: a sparse grid of small shapes, bigger toward the viewer
    for (let y = hz + 2; y < H0; y++) {
      const depth = (y - hz) / (H0 - hz);
      const big = 1 + Math.round(depth * 2 * s0);
      for (let x = 1; x < W0 - 1; x++) {
        const g = hash(x, y * 13);
        if (land.tuft && g < 0.022 * land.tuft) {
          for (let b = -big; b <= big; b++) {
            const tall = big + 1 - Math.abs(b) + (hash(x + b, y) < 0.5 ? 1 : 0);
            for (let k = 0; k < tall; k++) { const j = (y - k) * W0 + x + b; if (y - k > hz && x + b >= 0 && x + b < W0) { hgt[j] += 0.9 + k * 0.5; tuftAt[j] = 1; } }
          }
        } else if (g > 0.996) {
          for (let b = 0; b < big + 1; b++) { const j = y * W0 + x + b; if (x + b < W0) { hgt[j] += 1.4; tuftAt[j] = 2; } }
        }
      }
    }
    // figures cast shadows away from the fire; their feet are where they sit
    const seats = cf.layout().map((s) => ({ c: s.c, x: s.x / P, y: s.y / P, sc: s.sc / P }));
    const ux = new Float32Array(seats.length), uy = new Float32Array(seats.length), ul = new Float32Array(seats.length);
    seats.forEach((s, k) => { const dx = s.x - fx, dy = (s.y - fy) * stretch, l = Math.hypot(dx, dy) || 1; ux[k] = dx / l; uy[k] = dy / l; ul[k] = l; });
    for (let y = hz + 1; y < H0; y++) for (let x = 0; x < W0; x++) {
      const i = y * W0 + x;
      const dxw = x - fx, dzw = (y - fy) * stretch;
      const r = Math.hypot(dxw, dzw);
      const hl = (hgt[i - 1] || 0) - (hgt[i + 1] || 0), hu = (hgt[i - W0] || 0) - (hgt[i + W0] || 0);
      let nx = hl * 0.7, nz = hu * 0.7, ny = 1; // ny is up
      const nl = Math.hypot(nx, ny, nz); nx /= nl; ny /= nl; nz /= nl;
      // trampled earth around the fire, grass beyond, colour varied by low noise
      const trod = clamp(1.25 - r / (46 * s0), 0, 1);
      const v = tone[i];
      let c = mix(side, top, clamp(0.35 + v * 0.45, 0, 1));
      if (tuftAt[i] === 1) c = mix(c, top, 0.25);
      if (tuftAt[i] === 2) c = rgb(land.snow ? '#7a7c82' : '#6a625a');
      if (land.pools && fbm(x / 22 + 3, y / 7) > 0.68 && trod === 0) c = mix(c, rgb('#1d2a2a'), 0.8);
      // trampled earth ring, its edge broken up so it is not a perfect ellipse
      const t2 = clamp(trod * 1.6 - 0.35 + (fbm(x / 5, y / 3) - 0.5) * 0.9, 0, 1);
      c = mix(c, dirt, Math.round(t2 * 3) / 3);
      if (trod > 0.55 && hash(x * 3, y) < 0.04) c = rgb('#2a2018'); // ash and char
      al[i * 3] = c[0]; al[i * 3 + 1] = c[1]; al[i * 3 + 2] = c[2];
      // fire: lambert toward a point above the fire, inverse-square-ish falloff
      const lx = -dxw, lz = -dzw, ly = fireZ, ll = Math.hypot(lx, ly, lz);
      let f = Math.max(0, (nx * lx + ny * ly + nz * lz) / ll) * (1 / (1 + (ll / (70 * s0)) ** 2)) * 2.3;
      for (let k = 0; k < seats.length; k++) {
        const along = (dxw * ux[k] + dzw * uy[k]) - ul[k];
        if (along < -2 || along > 70 * s0 * (0.4 + seats[k].sc / s0 * 0.2)) continue;
        const lat = Math.abs(dxw * uy[k] - dzw * ux[k]); // distance from the line fire → seat
        const half = 7 * seats[k].sc * (1 + along / ul[k] * 0.8);
        if (lat < half) f *= 0.25 + 0.75 * clamp((lat / half) ** 4 + along / (90 * s0), 0, 1);
      }
      F[i] = f;
      M[i] = Math.max(0, nx * -0.5 + ny * 0.45 + nz * -0.6) * 0.38 + 0.03;
      lit[i] = 1;
    }
    // --- stones ringing the fire: back ones sit behind the flames, front ones are drawn over them
    const front = { al: new Float32Array(N * 3), F: new Float32Array(N), M: new Float32Array(N), a: new Uint8Array(N), ember: new Float32Array(N) };
    const ringRx = 15 * s0, ringRy = 4.6 * s0, cy = fy + 3 * s0;
    const stones = [];
    for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 + 0.2; stones.push({ x: fx + Math.cos(a) * ringRx, y: cy + Math.sin(a) * ringRy, rx: (3.2 + hash(k, 1)) * s0, ry: (2.3 + hash(k, 2) * 0.8) * s0, back: Math.sin(a) < 0 }); }
    const stoneCol = land.snow ? rgb('#6a6c72') : rgb('#5e5852');
    const putStone = (st, tgtAl, tgtF, tgtM, mark) => {
      for (let y = Math.floor(st.y - st.ry - 1); y <= st.y + st.ry + 1; y++) for (let x = Math.floor(st.x - st.rx - 1); x <= st.x + st.rx + 1; x++) {
        const u = (x + 0.5 - st.x) / st.rx, v = (y + 0.5 - st.y) / st.ry, d = u * u + v * v;
        if (d > 1 || x < 0 || y < 0 || x >= W0 || y >= H0) continue;
        const i = y * W0 + x;
        const nz = Math.sqrt(1 - d), n = [u, -v, nz]; // x right, y up, z toward the viewer
        const lx = fx - (x + 0.5), ly = (y - (fy - 8 * s0)), lz = st.back ? 7 * s0 : -7 * s0, ll = Math.hypot(lx, ly, lz);
        const f = Math.max(0, (n[0] * lx + n[1] * ly + n[2] * lz) / ll) * 1.7 * (1 / (1 + (ll / (40 * s0)) ** 2)) + Math.max(0, n[1]) * 0.25;
        const speck = hash(x * 5, y * 7) < 0.2 ? 0.85 : 1;
        tgtAl[i * 3] = stoneCol[0] * speck; tgtAl[i * 3 + 1] = stoneCol[1] * speck; tgtAl[i * 3 + 2] = stoneCol[2] * speck;
        tgtF[i] = f; tgtM[i] = Math.max(0, -n[0] * 0.5 + n[1] * 0.7 + n[2] * 0.3) * 0.5;
        if (mark) mark[i] = 1; else lit[i] = 1;
      }
    };
    for (const st of stones) if (st.back) putStone(st, al, F, M, null);
    for (const st of stones) if (!st.back) putStone(st, front.al, front.F, front.M, front.a);
    // --- crossed logs, bark lit from the flames above, embers glowing in their cracks
    const bark = rgb('#4a3424'), char = rgb('#1e1612');
    for (const ang of [0.32, -0.32]) {
      const ca = Math.cos(ang), sa = Math.sin(ang), len = 17 * s0, rad = 2.6 * s0;
      for (let y = Math.floor(cy - 10 * s0); y < cy + 10 * s0; y++) for (let x = Math.floor(fx - len - 3); x < fx + len + 3; x++) {
        const dx = x + 0.5 - fx, dy = y + 0.5 - (cy - 1.5 * s0);
        const along = dx * ca + dy * sa, across = -dx * sa + dy * ca;
        if (Math.abs(along) > len || Math.abs(across) > rad) continue;
        const i = y * W0 + x;
        const t = across / rad; // -1 top edge, +1 bottom edge
        const burnt = clamp(1 - Math.abs(along) / len * 1.4, 0, 1);
        const c = mix(bark, char, clamp(burnt * 1.2 + (hash(Math.round(along * 2), 3) < 0.3 ? 0.2 : 0), 0, 1));
        front.al[i * 3] = c[0]; front.al[i * 3 + 1] = c[1]; front.al[i * 3 + 2] = c[2];
        front.F[i] = clamp(0.35 - t * 0.9, 0.05, 1.3) * (0.6 + burnt * 0.8);
        front.M[i] = Math.max(0, -t) * 0.25;
        front.ember[i] = burnt > 0.35 && hash(Math.round(along * 1.5), Math.round(t * 3)) < 0.35 ? burnt : 0;
        front.a[i] = 1;
      }
    }
    // --- companions, drawn once at low resolution, then given cylinder normals and lit
    const fc = document.createElement('canvas'); fc.width = W0; fc.height = H0;
    const fctx = fc.getContext('2d');
    const saved = Render.ctx; Render.ctx = fctx;
    try { for (const s of seats) Render.drawFigure(s.x, s.y, figLook(s.c), s.sc, { seated: true }); } finally { Render.ctx = saved; }
    const fd = fctx.getImageData(0, 0, W0, H0).data;
    const solid = (x, y) => x >= 0 && y >= 0 && x < W0 && y < H0 && fd[(y * W0 + x) * 4 + 3] >= 150;
    for (let y = 0; y < H0; y++) for (let x = 0; x < W0; x++) {
      if (!solid(x, y)) continue;
      const i = y * W0 + x;
      let s = seats[0];
      for (const t of seats) if (Math.abs(t.x - x) + Math.abs(t.y - y) * 0.3 < Math.abs(s.x - x) + Math.abs(s.y - y) * 0.3) s = t;
      const halfW = 11 * s.sc;
      const nx = clamp((x + 0.5 - s.x) / halfW, -0.95, 0.95);
      const top = clamp((s.y - 52 * s.sc - y) / (14 * s.sc), 0, 0.7); // the head rounds over
      const n = [nx, top, Math.sqrt(Math.max(0.05, 1 - nx * nx - top * top))];
      const lx = fx - (x + 0.5), ly = (y - (fy - 10 * s0)), lz = (fy - s.y) * stretch, ll = Math.hypot(lx, ly, lz);
      let f = Math.max(0, (n[0] * lx + n[1] * ly + n[2] * lz) / ll) * (1 / (1 + (ll / (85 * s0)) ** 2)) * 1.7 + 0.12;
      if (!solid(x, y + 1) || (lx < 0 ? !solid(x - 1, y) : !solid(x + 1, y))) f *= 1.25; // edges toward the fire catch it
      let m = 0.12;
      if (!solid(x - 1, y) || !solid(x, y - 1) || !solid(x - 1, y - 1)) m = 0.75; // moonlit rim, upper left
      const p = i * 4;
      al[i * 3] = (fd[p] / 255) ** 1.15; al[i * 3 + 1] = (fd[p + 1] / 255) ** 1.15; al[i * 3 + 2] = (fd[p + 2] / 255) ** 1.15;
      F[i] = f; M[i] = m; lit[i] = 1;
    }
    // --- warm haze around the flames, in the air above everything
    for (let y = 0; y < H0; y++) for (let x = 0; x < W0; x++) {
      const dx = (x - fx) / (60 * s0), dy = (y - (fy - 12 * s0)) / (40 * s0);
      Gl[y * W0 + x] = Math.exp(-(dx * dx + dy * dy)) * 0.32;
    }
    // --- your hands, held out to the fire: shaped at low resolution, lit from the flames ahead
    const hands = bakeHands(cf, W0, H0, P, fx, fy, s0);
    // --- stars, only where there is open sky
    const stars = [];
    for (let k = 0; k < 140; k++) {
      const x = Math.floor(hash(k, 11) * W0), y = Math.floor(hash(k, 12) * hz * 0.95);
      if (y < sil[x] - 1 && Math.hypot(x - mx, y - my) > mr + 3) stars.push({ i: y * W0 + x, b: 0.35 + hash(k, 13) * 0.65, ph: hash(k, 14) * 6.28, big: hash(k, 15) < 0.08 });
    }
    const lc = document.createElement('canvas'); lc.width = W0; lc.height = H0;
    const lctx = lc.getContext('2d');
    return { key: '', P, W0, H0, N, s0, fx, fy, cy, al, F, M, Gl, lit, front, hands, stars, lc, lctx, img: lctx.createImageData(W0, H0), heat: null, seats };
  }

  // Your hands, seen from behind as you hold them up to the fire. Each is built from capsules
  // (four fingers of different lengths and spread, a thumb, a palm) rasterised straight to
  // pixels, so the finger gaps stay crisp. The fire is beyond them: they are backlit, with a hot
  // rim along fingertips and upper edges and a red glow through the fingers.
  const HAND = {
    // [base x, length, radius, tilt]; hand-local units, palm width ~0.9, wrist at y = 0, y up
    fingers: [[-0.34, 0.40, 0.095, -0.16], [-0.12, 0.53, 0.105, -0.05], [0.10, 0.57, 0.11, 0.04], [0.31, 0.50, 0.10, 0.13]],
    thumb: [0.36, 0.22, 0.40, 0.105, 1.0],
  };
  const segDist = (px, py, ax, ay, bx, by) => {
    const dx = bx - ax, dy = by - ay, t = clamp(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy), 0, 1);
    return Math.hypot(px - ax - dx * t, py - ay - dy * t);
  };
  // which part of the hand a point is on: 0 none, 1 palm, 2-5 fingers, 6 thumb
  function handPart(x, y) {
    for (let k = 0; k < 4; k++) {
      const [bx, len, r, tilt] = HAND.fingers[k];
      if (segDist(x, y, bx, 0.58, bx + Math.sin(tilt) * len, 0.58 + Math.cos(tilt) * len) < r) return 2 + k;
    }
    const [tx, ty, len, r, ang] = HAND.thumb;
    if (segDist(x, y, tx, ty, tx + Math.sin(ang) * len, ty + Math.cos(ang) * len) < r) return 6;
    const half = 0.3 + 0.16 * clamp(y / 0.35, 0, 1); // the palm widens from the wrist to the knuckles
    if (y >= -0.02 && y <= 0.64 && Math.abs(x + 0.01) < half - (y > 0.54 ? (y - 0.54) * 1.2 : 0)) return 1;
    return 0;
  }

  function bakeHands(cf, W0, H0, P, fx, fy, s0) {
    const mc = ch(G.mcId);
    if (!mc) return null;
    const skin = rgb(GD.RACES[mc.race].skin), sleeve = rgb(mc.tunic || '#6a4a3a');
    const lost = (mc.injuries || []).includes('lostArm');
    const u = Math.max(0.7, Math.min(H0 * 0.15 / 18, W0 * 0.2 / 22));
    const GH = H0 * 2; // taller than the view: the hands are shifted at draw time to clear the text panel
    const grid = new Uint8Array(W0 * GH);
    const wristY = Math.round(H0 * 0.9);
    const place = (side) => {
      const cx = Math.round(W0 / 2 + side * Math.min(W0 * 0.2, 62 * u));
      const S = Math.round(15 * u); // pixels per hand unit
      for (let Y = wristY - Math.ceil(1.2 * S); Y <= wristY; Y++) for (let X = cx - S; X <= cx + S; X++) {
        if (X < 0 || X >= W0 || Y < 0) continue;
        // sample the pixel centre; the right hand is mirrored so both thumbs point inward
        const part = handPart(-side * (X + 0.5 - cx) / S, (wristY - Y - 0.5) / S);
        if (part) grid[Y * W0 + X] = part;
      }
      for (let X = cx - Math.round(0.3 * S); X <= cx + Math.round(0.3 * S); X++) if (X >= 0 && X < W0) grid[(wristY + 1) * W0 + X] = 8; // cuff
      // forearm in its sleeve, leaning out toward the bottom corner of the view
      for (let Y = wristY + 2; Y < GH; Y++) {
        const k = (Y - wristY) * 0.75;
        const l = cx - 5 * u + side * k, r = cx + 5 * u + side * k + 1;
        for (let X = Math.max(0, Math.round(l)); X < Math.min(W0, Math.round(r)); X++) grid[Y * W0 + X] = 7;
      }
    };
    place(-1);
    if (!lost) place(1);
    const solid = (x, y) => x >= 0 && x < W0 && y >= 0 && y < GH && grid[y * W0 + x] > 0;
    const px = [];
    for (let y = Math.round(H0 * 0.55); y < GH; y++) for (let x = 0; x < W0; x++) {
      const v = grid[y * W0 + x]; if (!v) continue;
      const toward = x < fx ? 1 : -1;
      let al = v >= 7 ? sleeve : skin;
      if (v === 8) al = mix(sleeve, [0, 0, 0], 0.35);
      // a dark seam where one finger meets the next, or a finger crosses the palm
      const other = (q) => q && q !== v && q < 7 && !(v === 1 && q !== 6);
      const seam = v > 1 && v < 7 && (other(grid[y * W0 + x - 1]) || other(grid[y * W0 + x + 1]) || other(grid[(y + 1) * W0 + x]));
      if (seam) al = mix(skin, [0.2, 0.06, 0.04], 0.6);
      let f = 0.3 * clamp(1 - (y - wristY + 18 * u) / (H0 * 0.3), 0.15, 1);
      if (!solid(x, y - 1)) f += 1.1;
      else if (u > 1 && !solid(x, y - 2)) f += 0.45;
      if (!solid(x + toward, y)) f += 0.4;
      if (v >= 2 && v <= 6 && !seam) al = mix(al, [0.95, 0.35, 0.25], !solid(x - 1, y) || !solid(x + 1, y) ? 0.35 : 0.12); // light through the fingers
      const m = !solid(x - 1, y) && !solid(x, y - 1) ? 0.45 : !solid(x - 1, y) ? 0.2 : 0.03;
      px.push({ x, y, al, f, m, edge: false });
    }
    return { px, wristY, u: Math.max(1, Math.round(u)) };
  }

  // a small doom-fire heat field for the flames, centred on the logs
  function stepFire(L, flick) {
    const fs = Math.max(1, Math.round(L.s0 * 1.4));
    const fw = Math.max(10, Math.round(24 * L.s0 / fs)), fh = Math.max(14, Math.round(44 * L.s0 / fs));
    if (!L.heat || L.heat.w !== fw) L.heat = { w: fw, h: fh, fs, v: new Float32Array(fw * fh) };
    const { v } = L.heat;
    for (let x = 0; x < fw; x++) {
      const e = Math.abs(x - fw / 2) / (fw / 2);
      v[(fh - 1) * fw + x] = e > 0.86 ? 0 : (0.75 + Math.random() * 0.35) * (1 - e * e * 0.6) * flick;
    }
    for (let y = 0; y < fh - 1; y++) for (let x = 0; x < fw; x++) {
      const sx = clamp(x + ((Math.random() * 3) | 0) - 1, 0, fw - 1);
      const below = v[(y + 1) * fw + sx];
      v[y * fw + x] = Math.max(0, below - (0.012 + Math.random() * 0.042) * (34 / fh) - Math.abs(x - fw / 2) / fw * 0.03);
    }
    return L.heat;
  }
  const FLAME = [[0, 0, 0, 0], [0.55, 0.1, 0.05, 0.9], [0.86, 0.23, 0.07, 1], [0.98, 0.48, 0.1, 1], [1, 0.72, 0.2, 1], [1, 0.9, 0.5, 1], [1, 0.98, 0.84, 1]];

  function draw(cf) {
    const cv = cf.cv;
    const dpr = window.devicePixelRatio || 1;
    const w = cv.clientWidth, H = cv.clientHeight;
    if (!w || !H) return;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(H * dpr); }
    cf.updateCamera();
    const key = `${w}x${H}|${cf.tile.type}|${cf.companions().map((c) => c.id).join(',')}|${G.mcId}`;
    if (!L || L.key !== key) { L = bake(cf, w, H); L.key = key; }
    const t = cf.t / 1000;
    const flick = 0.86 + Math.sin(t * 9) * 0.05 + Math.sin(t * 23 + 1) * 0.04 + Math.random() * 0.05;
    const { W0, H0, N, al, F, M, Gl, lit, front } = L;
    const out = L.img.data;
    for (let i = 0; i < N; i++) {
      const x = i % W0, y = (i / W0) | 0;
      const bx = BAYER[(y & 3) * 4 + (x & 3)];
      let r, g, b;
      const fl = front.a[i];
      const A = fl ? front.al : al, j = i * 3;
      if (lit[i] || fl) {
        const f = snap((fl ? front.F[i] : F[i]) * flick, bx), m = snap(fl ? front.M[i] : M[i], bx);
        r = A[j] * (AMB[0] + m * MOON[0] + f * FIRE[0]);
        g = A[j + 1] * (AMB[1] + m * MOON[1] + f * FIRE[1]);
        b = A[j + 2] * (AMB[2] + m * MOON[2] + f * FIRE[2]);
        if (fl && front.ember[i]) { const e = snap(front.ember[i] * (0.55 + 0.45 * Math.sin(t * 3 + x * 0.7)), bx); r += e * 0.95; g += e * 0.32; b += e * 0.06; }
      } else { r = A[j]; g = A[j + 1]; b = A[j + 2]; }
      const gl = Gl[i] * flick * (lit[i] || fl ? 0.9 : 0.45);
      r += gl * 0.55; g += gl * 0.24; b += gl * 0.06;
      const p = i * 4;
      out[p] = r * 255; out[p + 1] = g * 255; out[p + 2] = b * 255; out[p + 3] = 255;
    }
    // stars twinkle
    for (const s of L.stars) {
      const v = s.b * (0.55 + Math.sin(t * 1.6 + s.ph) * 0.45);
      const p = s.i * 4;
      out[p] = Math.max(out[p], 255 * v); out[p + 1] = Math.max(out[p + 1], 250 * v); out[p + 2] = Math.max(out[p + 2], 225 * v);
      if (s.big && v > 0.6) for (const o of [-1, 1, -W0, W0]) { const q = (s.i + o) * 4; if (q >= 0) { out[q] = Math.max(out[q], 120 * v); out[q + 1] = Math.max(out[q + 1], 120 * v); out[q + 2] = Math.max(out[q + 2], 110 * v); } }
    }
    // flames: between the back stones and the logs; the logs and front stones are redrawn over
    // their base so the fire sits inside the ring
    const heat = stepFire(L, flick);
    const fs = heat.fs, ox = L.fx - ((heat.w * fs) >> 1), oy = Math.round(L.cy - 1 * L.s0) - heat.h * fs;
    for (let y = 0; y < heat.h; y++) for (let x = 0; x < heat.w; x++) {
      const v = heat.v[y * heat.w + x];
      const bx = BAYER[(y & 3) * 4 + (x & 3)];
      const k = clamp(Math.round(v * 6 + bx * 0.8), 0, 6);
      if (!k) continue;
      const c = FLAME[k];
      for (let a = 0; a < fs; a++) for (let b = 0; b < fs; b++) {
        const X = ox + x * fs + b, Y = oy + y * fs + a;
        if (X < 0 || Y < 0 || X >= W0 || Y >= H0) continue;
        const i = Y * W0 + X;
        if (front.a[i] && Y > oy + heat.h * fs - 4 * L.s0) continue; // the logs hide the flame roots
        const p = i * 4;
        out[p] = out[p] * (1 - c[3]) + c[0] * 255 * c[3]; out[p + 1] = out[p + 1] * (1 - c[3]) + c[1] * 255 * c[3]; out[p + 2] = out[p + 2] * (1 - c[3]) + c[2] * 255 * c[3];
      }
    }
    // sparks drift up from the flames
    if (Math.random() < 0.45) cf.sparks.push({ x: L.fx + (Math.random() - 0.5) * 10 * L.s0, y: oy + heat.h * fs * 0.4, vx: (Math.random() - 0.5) * 0.25, vy: -(0.35 + Math.random() * 0.45) * L.s0, life: 1 });
    cf.sparks = cf.sparks.filter((s) => (s.life -= 0.011) > 0);
    for (const s of cf.sparks) {
      s.x += s.vx + Math.sin(t * 3 + s.y * 0.2) * 0.15; s.y += s.vy;
      const X = Math.round(s.x), Y = Math.round(s.y);
      if (X < 0 || Y < 0 || X >= W0 || Y >= H0) continue;
      const p = (Y * W0 + X) * 4;
      out[p] = 255; out[p + 1] = 120 + s.life * 120; out[p + 2] = 40 + s.life * 40;
    }
    // hands, bobbing by whole pixels
    if (L.hands) {
      // the wrists sit just above the text panel, wherever its height puts it
      const ui = cf.el && cf.el.querySelector('.camp-ui');
      const uiTop = ui && getComputedStyle(ui).visibility !== 'hidden' ? (ui.getBoundingClientRect().top - cv.getBoundingClientRect().top - (cf.cameraOffset||0)) / (L.P*(cf.cameraScale||1)) : H0;
      const dy = Math.round(Math.min(H0 * 0.9, uiTop + 4 * L.hands.u) - L.hands.wristY);
      const bob = Math.round(Math.sin(t * 1.3) * 1.2);
      for (const q of L.hands.px) {
        const Y = q.y + bob + dy;
        if (Y < 0 || Y >= H0) continue;
        const bx = BAYER[(Y & 3) * 4 + (q.x & 3)];
        const f = snap(q.f * flick, bx), m = snap(q.m, bx);
        let r = q.al[0] * (AMB[0] + m * MOON[0] + f * FIRE[0]), g = q.al[1] * (AMB[1] + m * MOON[1] + f * FIRE[1]), b = q.al[2] * (AMB[2] + m * MOON[2] + f * FIRE[2]);
        if (q.edge) { r *= 0.8; g *= 0.75; b *= 0.75; }
        const p = (Y * W0 + q.x) * 4;
        out[p] = r * 255; out[p + 1] = g * 255; out[p + 2] = b * 255;
      }
    }
    L.lctx.putImageData(L.img, 0, 0);
    const c = cv.getContext('2d');
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.imageSmoothingEnabled = false; // Godot: a SubViewport at low resolution with nearest filtering
    c.fillStyle='#05060f';c.fillRect(0,0,w,H);
    c.drawImage(L.lc, 0, cf.cameraOffset||0, W0 * L.P, H0 * L.P*(cf.cameraScale||1));
    // labels stay crisp at screen resolution
    const fx = w / 2, fy = H * 0.66;
    for (const s of cf.screenLayout()) {
      if (cf.hover === s.c) { c.fillStyle = '#f2ead8'; c.font = '13px Georgia, serif'; c.textAlign = 'center'; c.fillText(s.c.name, s.x, s.y - 66 * s.scY); }
    }
    if (!cf.companions().length) { c.fillStyle = 'rgba(242,234,216,0.5)'; c.font = 'italic 15px Georgia, serif'; c.textAlign = 'center'; c.fillText('You sit alone by the fire.', fx, fy - 70); }
  }

  return { draw, reset() { L = null; }, get baked() { return L; } };
})();
