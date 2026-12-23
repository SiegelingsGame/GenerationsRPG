// Phone-first screens. Every menu shares one shape: a coloured header, panes that fit the screen,
// big tabs along the bottom, and ‹ page › arrows instead of scrolling for long lists.
'use strict';

// ---------------------------------------------------------------- the kit
// tabs: [{ k, icon, label, badge, body }]. `key` remembers the open tab between visits; a screen
// re-opened with the same key replaces the one on top instead of stacking.
UI.screen = function ({ key, title, icon, sub, accent, tabs, tab, extra, onclose, onback, tray, onTab }) {
  tabs = tabs.filter(Boolean);
  const top = this.modalStack[this.modalStack.length - 1];
  const keepBack = onback || (top && key && top.scrKey === key ? top.onback : null);
  if (top && key && top.scrKey === key) { top.el.remove(); this.modalStack.pop(); }
  const memo = key ? (this.scrTabs || (this.scrTabs = {})) : {};
  const ts = this.tabSet(tabs, tab || memo[key], { cls: 'scr-tabs', onChange: (k) => { if (key) memo[key] = k; if (onTab) onTab(k); } });
  const body = h('div', { class: 'scr', style: accent ? `--acc:${accent}` : '' },
    h('div', { class: 'scr-head' },
      icon ? h('span', { class: 'scr-icon', 'aria-hidden': 'true' }, icon) : null,
      h('div', { class: 'scr-title' }, h('b', {}, title), sub ? h('small', {}, sub) : null),
      extra || null),
    ts.panes,
    tabs.length > 1 ? ts.nav : null);
  const wrap = this.modal(body, { cls: 'scr-wrap', wide: true, noGold: true, onclose, onback: keepBack, tray: typeof tray === 'function' ? tray() : tray });
  this.modalStack[this.modalStack.length - 1].scrKey = key;
  this.updateChip();
  return { wrap, set: ts.set };
};
// how many rows of a given height fit on this screen (for pages that never scroll)
UI.fitRows = function (rowH, reserve = 330, min = 3) {
  const H = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--appH')) || window.innerHeight;
  return Math.max(min, Math.floor((Math.min(H, window.innerHeight + 200) - reserve) / rowH));
};
// a list shown a page at a time
UI.pager = function (items, per, render, opts = {}) {
  if (!items.length) return opts.empty || h('p', { class: 'dim scr-empty' }, 'Nothing here yet.');
  const pages = Math.max(1, Math.ceil(items.length / per));
  let pg = clamp(opts.page || 0, 0, pages - 1);
  const grid = h('div', { class: 'pg-grid ' + (opts.cls || '') });
  const label = h('span', { class: 'pg-label' });
  const prev = h('button', { class: 'pg-btn', 'aria-label': 'Previous page', onclick: () => go(pg - 1) }, '‹');
  const next = h('button', { class: 'pg-btn', 'aria-label': 'Next page', onclick: () => go(pg + 1) }, '›');
  const go = (n) => {
    pg = clamp(n, 0, pages - 1);
    grid.replaceChildren(...items.slice(pg * per, pg * per + per).map(render));
    label.textContent = `${pg + 1} / ${pages}`;
    prev.disabled = pg === 0; next.disabled = pg === pages - 1;
    if (opts.onPage) opts.onPage(pg);
  };
  go(pg);
  return h('div', { class: 'pg' }, grid, pages > 1 ? h('div', { class: 'pg-nav' }, prev, label, next) : null);
};
UI.chip = (text, cls = '', title) => h('span', { class: 'chip ' + cls, title }, text);
UI.meter = (label, v, max, color, right) => h('div', { class: 'meter' },
  h('small', {}, label),
  h('i', {}, h('em', { style: `width:${clamp(v / Math.max(1, max) * 100, 0, 100)}%;${color ? 'background:' + color : ''}` })),
  h('b', {}, right ?? Math.round(v)));
UI.goldTag = function () { return this.goldPill(); };
UI.classColor = (c) => (GD.CLASS_COLOR && GD.CLASS_COLOR[classFor(c)]) || '#c9a24a';

// ---------------------------------------------------------------- character sheet: a visual About tab
UI.aboutVisual = function (c) {
  const r = GD.RACES[c.race], col = this.classColor(c);
  const mc = ch(G.mcId), kin = mc && c.id !== mc.id ? kinship(mc, c) : null;
  const life = Math.round((r.life[0] + r.life[1]) / 2);
  // life stages as a coloured bar, with a pin where they are now
  const stops = [['child', 0, r.maturity], ['youth', r.maturity, r.maturity + (r.primeEnd - r.maturity) * 0.3], ['prime', null, r.primeEnd], ['seasoned', r.primeEnd, r.elder], ['elder', r.elder, life]];
  stops[2][1] = stops[1][2];
  const pct = (a) => clamp(a / life * 100, 0, 100);
  const lifeBar = h('div', { class: 'lifeline' },
    stops.map(([k, a, b]) => h('span', { class: 'll-seg st-' + k, style: `left:${pct(a)}%;width:${pct(b) - pct(a)}%`, title: GD.STAGES[k].name })),
    h('span', { class: 'll-pin', style: `left:${pct(age(c))}%` }));
  const vals = STATS.map((k) => stat(c, k)), top = Math.max(...vals.map((v) => Math.round(v))), cap = Math.max(12, top);
  const warn = [
    c.inbred > 0.05 ? `Close-kin blood ${Math.round(c.inbred * 100)}%` : null,
    c.condition ? `${GD.CONDITIONS[c.condition].name}` : null,
    c.infertileKnown ? 'Cannot have children' : null,
    c.forcedBy ? 'Forced marriage · resentful' : null,
  ].filter(Boolean);
  const looks = Math.round((c.looks ?? 5) / 2);
  const marks = (c.injuries || []).filter((k) => GD.INJURIES[k]);
  return h('div', { class: 'cs-about av', style: `--cc:${col}` },
    h('div', { class: 'av-chips' },
      this.chip(`${GD.GENDERS[c.gender || 'man'].sym} ${GD.GENDERS[c.gender || 'man'].name}`),
      this.chip(`📏 ${GD.HEIGHTS[c.height].name}`), this.chip(`🧍 ${GD.BUILDS[c.build].name}`),
      this.chip('★'.repeat(looks) + '☆'.repeat(5 - looks), 'looks', 'Looks'),
      this.chip(`♥ ${orientationText(c)}`, 'love'),
      kin && kin.rel ? this.chip(`⚜ ${mc.name}'s ${kin.rel}`, 'kin') : null,
      c.adoptedBy && c.adoptedBy.length ? this.chip('❦ Adopted', 'good') : null),
    warn.length ? h('div', { class: 'av-chips' }, warn.map((w) => this.chip('⚠ ' + w, 'bad'))) : null,
    marks.length ? h('div', { class: 'cs-marks' },
      h('p', {}, h('b', {}, 'Lasting marks')),
      h('div', { class: 'av-chips' }, marks.map((k) => {
        const d = GD.INJURIES[k];
        const mods = this.injuryMods(k);
        return this.chip(d.name, d.good ? 'good' : 'bad', mods || d.name);
      })),
      ...marks.map((k) => {
        const d = GD.INJURIES[k];
        const mods = this.injuryMods(k);
        return h('p', { class: d.good ? 'good' : 'bad' }, `${d.name}${mods ? ' · ' + mods : ''}`);
      })) : null,
    h('div', { class: 'av-life' },
      h('div', { class: 'av-life-top' }, h('b', {}, c.alive ? `${ageStr(c)} years old` : `Died ${year(c.died)}`),
        h('small', {}, c.alive ? `${GD.STAGES[stageKey(c)].name} · lives ~${life} · elder in ${Math.max(0, Math.round(r.elder - age(c)))}` : c.cause)),
      lifeBar),
    h('div', { class: 'av-stats' }, STATS.map((k, i) => h('div', { class: 'av-stat' + (Math.round(vals[i]) === top ? ' top' : '') },
      h('small', {}, STAT_NAMES[k]),
      h('i', {}, h('em', { style: `width:${clamp(vals[i] / cap * 100, 0, 100)}%` })),
      h('b', {}, vals[i].toFixed(1)),
      ageMod(c, k) !== 1 ? h('small', { class: 'av-mod ' + (ageMod(c, k) < 1 ? 'down' : 'up') }, `×${ageMod(c, k).toFixed(2)}`) : h('small', { class: 'av-mod' }, '')))),
    c.alive ? h('div', { class: 'av-chips' },
      this.chip(`🌱 Formative ${Math.round(c.formative)}/${formativeCap(c)}`, '', 'Formative points protect them in old age'),
      this.chip(`✦ XP ×${xpMod(c).toFixed(2)}`, xpMod(c) > 1.2 ? 'good' : ''),
      this.chip(`Born ${year(c.born)}`)) : null);
};
(function () {
  const base = UI.charBody;
  UI.charBody = function (c) {
    const el = base.call(this, c);
    const about = el.querySelector('.cs-about');
    if (about) about.replaceWith(this.aboutVisual(c));
    return el;
  };
}());

// ---------------------------------------------------------------- the world
GD.TECH_ICON = { boats: '⛵', roads: '🛣', carts: '🐎', steam: '🚢', rail: '🚂', flight: '🎈' };
GD.TOWN_ICON = ['💀', '🛖', '🏘', '🏰', '🏙', '👑'];
GD.TOWN_COLOR = ['#7a6f6a', '#9a8f7c', '#c9b27a', '#e0b84c', '#f0c86a', '#ffd86b'];
UI.showWorld = function (tab) {
  const d = G.world.doom;
  const left = Math.max(0, doomYearsLeft());
  const span = GD.DOOM_YEARS, now = year() - START_YEAR;
  const q = d.quest;
  const vl = villainLevel(), pl = partyLevel();
  const prophecy = h('div', { class: 'w-proph' },
    h('div', { class: 'w-doom' },
      h('span', { class: 'w-skull', 'aria-hidden': 'true' }, '☠'),
      h('div', {}, h('b', {}, `${left} years`), h('small', {}, `until ${GD.VILLAIN.name} wakes · year ${d.year}`))),
    h('div', { class: 'doomline' },
      h('div', { class: 'dl-fill', style: `width:${clamp(now / span * 100, 0, 100)}%` }),
      d.done.map((w) => h('span', { class: 'dl-ward', style: `left:${(w.year - START_YEAR) / span * 100}%`, title: `${w.title} (${w.year})` })),
      h('span', { class: 'dl-now', style: `left:${clamp(now / span * 100, 0, 100)}%` })),
    h('div', { class: 'w-wards' },
      h('small', {}, `Wards ${d.wards}/${GD.WARDS_NEEDED}`),
      h('div', {}, Array.from({ length: GD.WARDS_NEEDED }, (_, i) => h('span', { class: 'w-ward' + (i < d.wards ? ' on' : ''), title: d.done[i] ? `${d.done[i].title} (${d.done[i].year})` : 'Not yet raised' }, '🛡')))),
    h('div', { class: 'w-versus' },
      this.meter(`☠ ${GD.VILLAIN.name}`, vl, Math.max(vl, pl), '#d0624f', `L${vl}`),
      this.meter('⚔ Your party', pl, Math.max(vl, pl), '#62b86c', `L${pl.toFixed(1)}`),
      h('small', { class: 'dim' }, 'It grows every year. Each ward takes 3 levels from it.')),
    h('div', { class: 'w-task' + (q ? '' : ' none') },
      h('small', {}, '◆ Current task'),
      q ? [h('b', {}, q.title), h('p', {}, q.desc),
        q.type === 'rally' ? h('small', {}, `${q.progress.length}/${q.count} towns: ${q.progress.join(', ') || 'none yet'}`) : null,
        q.x != null ? h('button', { class: 'w-go', onclick: () => { this.closeAll(); Living.go(tileAt(q.x, q.y)); this.toast(`Setting out for the ${q.title.toLowerCase()}.`); } }, '🧭 Travel there') : null]
        : h('p', { class: 'dim' }, 'No task yet. Raise your House and the prophecy will call on it.')));

  const cu = G.house.culture, eraVals = G.world.era.values || {};
  const kinTol = eraKinTolerance();
  const culture = h('div', { class: 'w-culture' },
    h('div', { class: 'av-chips' },
      cu.formed ? this.chip(`⚑ The ${cu.name} · since ${cu.since}`, 'gold') : this.chip(`🌱 Forming · ${houseMembersEver()}/${GD.CULTURE_MEMBERS} members`),
      this.chip(`Reputation: ${reputationInfo().name}`, '', 'How this era sees the House'),
      this.chip(`⚭ Kin unions: ${kinTol < 1 ? 'distant only' : kinTol < 1.5 ? 'to second cousins' : kinTol < 2 ? 'to cousins once removed' : kinTol < 3 ? 'to first cousins' : kinTol < 4 ? 'to aunts & uncles' : 'even siblings'}`)),
    h('div', { class: 'legend' }, h('span', { class: 'ax-house' }), ' Your House ', h('span', { class: 'ax-era' }), ` ${GD.ERAS[G.world.era.type].name}`),
    Object.entries(GD.CULTURE_AXES).map(([k, ax]) => {
      const pos = (v) => `${(v + 1) * 50}%`;
      return h('div', { class: 'axis' },
        h('div', { class: 'axis-label' }, h('small', {}, ax.neg), h('b', {}, ax.label), h('small', {}, ax.pos)),
        h('div', { class: 'axis-bar' }, h('span', { class: 'ax-era', style: `left:${pos(eraVals[k] || 0)}` }),
          cu.formed ? h('span', { class: 'ax-house', style: `left:${pos(cultureValue(k))}` }) : null));
    }),
    h('div', { class: 'w-shapers' }, h('small', {}, 'Shaped most by'),
      topInfluencers().slice(0, 3).map((x) => h('button', { class: 'w-shaper', onclick: () => this.showChar(x.c) }, portrait(x.c, 30), h('b', {}, x.c.name), h('small', {}, `${Math.round(x.w)} yrs`)))),
    h('details', { class: 'w-info' }, h('summary', {}, 'ⓘ How culture works'),
      h('p', {}, 'Every choice the House makes (who marries whom, love or duty, fighting or study, charity or ambition, welcoming outsiders) shapes its culture. The longer someone lives, the more their choices count. Culture changes how each era sees the House.')));

  const techs = G.world.tech || [];
  const known = techs.filter((t) => t.got).length;
  const tech = h('div', { class: 'w-tech' },
    h('div', { class: 'av-chips' }, this.chip(`⚙ ${known}/${techs.length} invented`, known ? 'gold' : ''), this.chip('Every world invents in its own order', 'dim')),
    h('div', { class: 'w-tech-grid' }, techs.map((t) => {
      const d2 = GD.TECH.find((x) => x.key === t.key);
      return t.got
        ? h('div', { class: 'w-tech-tile on' }, h('span', { class: 'w-tech-icon' }, GD.TECH_ICON[t.key] || '⚙'), h('b', {}, d2.name), h('small', {}, d2.desc), h('em', {}, `since ${t.year}`))
        : h('div', { class: 'w-tech-tile' }, h('span', { class: 'w-tech-icon' }, '🔒'), h('b', {}, '???'), h('small', {}, 'Not yet invented'));
    })));

  const p0 = G.ppos || G.pos;
  const towns = G.world.towns.map((t, i) => ({ t, i, d: Math.hypot(t.x - p0.x, t.y - p0.y) }))
    .sort((a, b) => (a.t.fallen - b.t.fallen) || b.t.size - a.t.size || a.d - b.d);
  const townCard = ({ t, d: dist }) => {
    const sz = t.fallen ? 0 : t.size, island = tileAt(t.x, t.y).land !== G.world.mainland;
    return h('button', { class: 'w-town' + (t.fallen ? ' fallen' : ''), style: `--tc:${GD.TOWN_COLOR[sz]}`, disabled: t.fallen,
      onclick: () => { this.closeAll(); Living.go(tileAt(t.x, t.y)); this.toast(`Setting out for ${t.name}.`); } },
      h('span', { class: 'w-town-icon' }, GD.TOWN_ICON[sz]),
      h('b', {}, t.name),
      h('small', {}, `${t.fallen ? 'Fallen' : GD.TOWN_SIZES[t.size]} · ${t.founded}`),
      h('span', { class: 'w-town-tags' },
        this.chip(island ? '🏝 Island' : '⛰ Mainland', island ? 'blue' : 'green'),
        this.chip(dist < 6 ? 'Near' : dist < 16 ? 'Ride' : 'Far', dist < 6 ? 'good' : '')));
  };
  const townPane = h('div', { class: 'w-towns' },
    h('small', { class: 'dim' }, 'Tap a town to travel there.'),
    this.pager(towns, this.fitRows(80, 360, 2) * 2, townCard, { cls: 'two' }));

  this.screen({ key: 'world', title: 'The World', icon: '🌍', sub: `${GD.ERAS[G.world.era.type].name} · ${seasonName()} ${year()}`, accent: '#6f9ad6', tab,
    tabs: [
      { k: 'prophecy', icon: '☠', label: 'Prophecy', body: prophecy },
      { k: 'culture', icon: '⚖', label: 'Culture', body: culture },
      { k: 'tech', icon: '⚙', label: 'Inventions', badge: known || null, body: tech },
      { k: 'towns', icon: '⌂', label: 'Towns', body: townPane },
    ] });
};

// ---------------------------------------------------------------- household (desktop) — phones use the House screen
UI.showHousehold = function () {
  if (this.isMobile() && this.mob) { this.closeAll(); this.openDrawer(); this.goHouseTab && this.goHouseTab('court'); return; }
  const all = Object.values(G.chars).filter((c) => c.alive && (c.status === 'party' || c.status === 'household'));
  const blood = all.filter((c) => c.house === G.house.name), comp = all.filter((c) => c.house !== G.house.name);
  const cand = heirCandidates();
  const card = (c) => h('button', { class: 'hh-card', style: `--cc:${this.classColor(c)}`, onclick: () => this.showChar(c) },
    portrait(c, 48), h('b', {}, c.name), h('small', {}, isAdult(c) ? classNames(c) : `${ageStr(c)} yrs · of age in ${Math.ceil(GD.RACES[c.race].maturity - age(c))}`),
    h('span', { class: 'av-chips' }, c.id === G.heirId ? this.chip('★ Heir', 'gold') : null, G.party.includes(c.id) ? this.chip('⚔ Guard') : null));
  this.screen({ key: 'household', title: 'Household & Heir', icon: '👪', accent: '#e0b84c',
    tabs: [
      { k: 'family', icon: '⚜', label: 'Family', badge: blood.length, body: this.pager(blood, 6, card, { cls: 'three' }) },
      { k: 'court', icon: '⚑', label: 'Companions', badge: comp.length || null, body: this.pager(comp, 6, card, { cls: 'three', empty: h('p', { class: 'dim scr-empty' }, 'No companions yet. Recruit them in town taverns.') }) },
      { k: 'line', icon: '★', label: 'Succession', body: cand.length
        ? h('ol', { class: 'hh-line' }, cand.slice(0, 6).map((x, i) => h('li', { class: i ? '' : 'first' }, h('span', { class: 'hh-rank' }, i + 1), portrait(x.c, 36), h('b', {}, x.c.name), h('small', {}, `${x.why} · ${ageStr(x.c)}`))))
        : h('p', { class: 'bad scr-empty' }, 'No one can inherit. Marry, have children, or take in a ward.') },
    ] });
};

// ---------------------------------------------------------------- family tree
UI.showTree = function () {
  Guide.mark('tree');
  this.screen({ key: 'tree', title: `The Line of House ${G.house.name}`, icon: '🌳', accent: '#62b86c',
    sub: `${G.house.generation} generation${G.house.generation === 1 ? '' : 's'}`,
    tabs: [{ k: 'tree', label: 'Tree', body: h('div', { class: 'tree-pane' },
      h('div', { class: 'av-chips' }, this.chip('♛ Head', 'gold'), this.chip('♔ Past heads'), this.chip('★ Heir', 'good'), this.chip('† Faded: dead', 'dim'), this.chip('Tap anyone', 'dim')),
      h('div', { class: 'tree-scroll' }, this.treeEl())) }] });
};

// ---------------------------------------------------------------- chronicle
UI.showChronicle = function (filter = 'all', who = '') {
  const kinds = { all: null, family: ['birth', 'death', 'marriage', 'head'], scars: ['injury', 'skill', 'gear'], eras: ['era', 'head', 'year'] };
  const rows = (G.ledger || []).filter((e) => (!who || (e.ids || []).includes(who)) && (!kinds[filter] || kinds[filter].includes(e.kind))).slice().reverse();
  const people = Object.values(G.chars).filter((c) => (c.house === G.house.name || c.servedHouse) && (G.ledger || []).some((e) => (e.ids || []).includes(c.id))).sort((a, b) => a.born - b.born);
  const chipBtn = (k, label) => h('button', { class: 'chip btn' + (filter === k ? ' on' : ''), onclick: () => this.showChronicle(k, who) }, label);
  const sel = h('select', { class: 'chron-who', onchange: (e) => this.showChronicle(filter, e.target.value) },
    h('option', { value: '' }, '👥 Everyone'), people.map((c) => h('option', { value: c.id, selected: c.id === who }, `${c.name}${c.alive ? '' : ' †'}`)));
  this.screen({ key: 'chronicle', title: `Chronicle`, icon: '📜', sub: `House ${G.house.name} · ${(G.ledger || []).length} entries`, accent: '#c9a24a',
    tabs: [{ k: 'log', label: 'Log', body: h('div', { class: 'chron-pane' },
      h('div', { class: 'av-chips' }, chipBtn('all', 'All'), chipBtn('family', '⚭ Family'), chipBtn('scars', '✚ Scars & skills'), chipBtn('eras', '◈ Eras'), sel),
      this.pager(rows, this.fitRows(46, 300), (e) => this.ledgerRow(e), { cls: 'ledger', empty: h('p', { class: 'dim scr-empty' }, 'Nothing recorded yet.') })) }] });
};

// ---------------------------------------------------------------- inventory and equipment (one screen)
UI.showEquipment = function (c) { return this.showInventory(c, null, 'worn'); };
UI.showInventory = function (c, tryId, tab, opts = {}) {
  Equip.loadUi(); Equip.ensureHouse(); Equip.ensureChar(c);
  if (!tab && G.pendingHeirStash && (G.house.stash || []).length) { tab = 'stash'; G.pendingHeirStash = false; G.pendingHeirCount = 0; }
  const tItem = tryId ? Equip.findInStash(tryId) : null;
  const ok = tItem && Equip.canWear(c, tItem);
  const overlay = ok ? Equip.tryOverlay(c, tItem) : null;
  const worn = ok ? Object.values(overlay).filter(Boolean) : Equip.worn(c);
  const sum = (k) => worn.reduce((s, it) => s + (it[k] || 0), 0);
  const now = (k) => Equip.bonus(c, k);
  const delta = (k) => { const v = sum(k) - now(k); return ok && v ? ` (${v > 0 ? '+' : ''}${v})` : ''; };
  const slots = Object.keys(GD.EQ_SLOTS).filter((s) => Equip.kitFor(c)[s] || s === 'neck' || s === 'ring').sort((a, b) => GD.EQ_SLOTS[a].order - GD.EQ_SLOTS[b].order);
  const reopen = (id, t) => this.showInventory(c, id, t);
  const party = G.party.map(ch).filter(Boolean);
  const icon = (it, n = 36) => { const cv = document.createElement('canvas'); cv.width = n; cv.height = n; Equip.drawIcon(cv.getContext('2d'), it, 2, 2, n - 4); return cv; };
  const lookItems = ok ? Object.values(overlay).filter(Boolean) : Equip.worn(c);
  const dollRarity = Equip.bestRarity(lookItems);
  const dollRare = Equip.isRarePlus(dollRarity);
  const wornPane = h('div', { class: 'inv2-worn' },
    h('div', { class: 'inv2-doll' + (ok ? ' trying' : '') + (dollRare ? ' rar-' + dollRarity : '') + (dollRarity === 'legendary' ? ' legendary' : '') }, this.equipPortrait(c, ok ? tItem : null, 120), dollRare ? h('i', { class: 'rar-pip rar-' + dollRarity, 'aria-hidden': 'true' }) : null),
    h('div', { class: 'inv2-side' },
      h('div', { class: 'inv2-bonus' },
        this.chip(`⚔ +${sum('atk')}${delta('atk')}`, 'atk'), this.chip(`🛡 +${sum('def')}${delta('def')}`, 'def'), this.chip(`✦ +${sum('mag')}${delta('mag')}`, 'mag')),
      ok ? h('div', { class: 'inv2-try' }, h('small', {}, 'Trying on'), h('b', { class: 'rar-' + (tItem.rarity || 'common') }, tItem.name),
        h('div', { class: 'row' },
          h('button', { class: 'fd-btn go small', onclick: () => { Equip.equipItem(c, tItem, true); saveGame(); UI.refresh(); this.toast(`${c.name} equips ${tItem.name}.`); reopen(null, 'worn'); } }, '✔ Wear'),
          h('button', { class: 'fd-btn ghost small', onclick: () => reopen(null, 'worn') }, '✕')))
        : h('small', { class: 'dim' }, 'Tap a worn piece to take it off. Pick from the Stash to try things on.')),
    h('div', { class: 'eq-slots compact' }, slots.map((slot) => this.slotButton(c, slot, { overlay, tryItem: ok ? tItem : null,
      onclick: () => { if (c.equip[slot]) { Equip.unequip(c, slot); saveGame(); UI.refresh(); reopen(tryId, 'worn'); } } }))));
  const stash = G.house.stash.slice().sort((a, b) => Equip.canWear(c, b) - Equip.canWear(c, a));
  const cell = (it) => {
    const fits = Equip.canWear(c, it);
    return h('button', { class: 'inv2-cell rar-' + (it.rarity || 'common') + (fits ? '' : ' locked') + (tryId === it.id ? ' on' : ''), onclick: () => fits ? reopen(it.id, 'worn') : this.toast(`${classOf(c).name}s can't use that.`) },
      icon(it), h('b', { class: 'rar-' + (it.rarity || 'common') }, it.name), h('small', {}, fits ? Equip.itemDesc(it) : '🔒 other class'));
  };
  const stashPane = h('div', { class: 'inv2-stash' },
    h('div', { class: 'av-chips' }, this.chip(`🎒 ${stash.length} in the House stash`), this.chip(`${stash.filter((it) => Equip.canWear(c, it)).length} fit ${c.name}`, 'good')),
    this.pager(stash, this.fitRows(78, 330, 2) * (window.innerWidth < 420 ? 1 : 2), cell, { cls: window.innerWidth < 420 ? 'one' : 'two', empty: h('p', { class: 'dim scr-empty' }, 'The stash is empty. Buy gear at a town market.') }));
  const switcher = h('div', { class: 'inv2-party' }, party.map((p) => h('button', { class: 'inv2-who' + (p.id === c.id ? ' on' : ''), title: p.name, onclick: () => this.showInventory(p, null, tab) }, portrait(p, 30))));
  this.screen({ key: 'inventory', title: c.name, icon: classOf(c).icon, sub: `${classNames(c)} · Gear`, accent: this.classColor(c), tab, extra: switcher, onback: opts.onback,
    tabs: [
      { k: 'worn', icon: '🧥', label: 'Wearing', body: wornPane },
      { k: 'stash', icon: '🎒', label: 'Stash', badge: stash.length || null, body: stashPane },
    ] });
};

// ---------------------------------------------------------------- estate
UI.fillEstateSheet = function (host, tab) {
  const hs = G.house, cur = GD.ESTATE[hs.tier], next = GD.ESTATE[hs.tier + 1];
  const income = Math.round(cur.income * era().income + hs.up.livestock * 40);
  const again = (t) => this.showEstate(t);
  const seat = h('div', { class: 'es-seat' },
    h('div', { class: 'av-chips' },
      this.chip(`🏠 ${cur.name}`, 'gold'), this.chip(`💰 +${income}/yr`, 'good'),
      this.chip(`👪 ${householdCount()}/${cur.household}`), this.chip(`⚔ Retinue ${hs.retinue}/${cur.retinue}`)),
    next ? h('div', { class: 'es-next' },
      h('small', {}, 'Next seat'), h('b', {}, `🏰 ${next.name}`),
      h('button', { class: 'fd-btn go', disabled: hs.gold < next.cost || hs.prestige < next.prestige, onclick: () => { Game.upgradeEstate(); again('seat'); } }, `🔨 Build for ${next.cost}g`),
      this.meter('💰 Gold', hs.gold, next.cost, '#e0b84c', `${Math.round(hs.gold)}/${next.cost}`),
      this.meter('✦ Fame', hs.prestige, next.prestige, '#a565dd', `${Math.round(hs.prestige)}/${next.prestige}`),
      h('small', { class: 'dim' }, `Income ${next.income}/yr · household ${next.household} · retinue ${next.retinue}`))
      : h('p', { class: 'good' }, 'Your seat is a mighty castle.'));
  const ups = h('div', { class: 'es-grid' }, Object.entries(GD.UPGRADES).map(([k, u]) => {
    const lvl = hs.up[k], cost = u.cost[lvl];
    return h('div', { class: 'es-up' + (lvl >= 3 ? ' max' : '') },
      h('b', {}, u.name), h('span', { class: 'pips' }, '●'.repeat(lvl) + '○'.repeat(3 - lvl)), h('small', {}, u.desc),
      lvl < 3 ? h('button', { class: 'es-buy', disabled: hs.gold < cost, onclick: () => { Game.buyUpgrade(k); again('build'); } }, `Build · ${cost}g`) : h('em', {}, 'Complete'));
  }));
  const rCap = cur.retinue, rCost = 120 + hs.retinue * 80;
  const guard = h('div', { class: 'es-guard' },
    h('div', { class: 'es-next' },
      h('b', {}, `⚔ Retinue ${hs.retinue}/${rCap}`),
      h('div', { class: 'w-wards' }, h('div', {}, Array.from({ length: Math.max(rCap, 1) }, (_, i) => h('span', { class: 'w-ward' + (i < hs.retinue ? ' on' : '') }, '🪖')))),
      h('small', { class: 'dim' }, 'Sworn soldiers strike an enemy at the start of every combat round.'),
      h('button', { class: 'fd-btn go', disabled: hs.gold < rCost || hs.retinue >= rCap, onclick: () => { Game.hireRetinue(rCost); again('guard'); } }, hs.retinue >= rCap ? 'Barracks full' : `Hire · ${rCost}g`)),
    hs.heirloom ? h('div', { class: 'es-next heirloom' },
      h('small', {}, 'Heirloom'), h('b', {}, `🗡 ${hs.heirloom.name}`),
      this.chip(`+${hs.heirloom.power} attack`, 'gold'), this.chip(`carried by ${hs.heirloom.gens} generation${hs.heirloom.gens === 1 ? '' : 's'}`),
      h('small', { class: 'dim' }, 'It grows stronger every time it passes on.')) : null);
  const panes = { seat, build: ups, guard };
  const tabs = [['seat', 'Seat'], ['build', 'Upgrades'], ['guard', 'Retinue']];
  const current = panes[tab] ? tab : 'seat';
  if (typeof EstateView !== 'undefined') EstateView.tab = current;
  host.replaceChildren(
    h('div', { class: 'estate-tabs' }, tabs.map(([k, label]) => h('button', { class: 'estate-tab' + (k === current ? ' on' : ''), onclick: () => this.showEstate(k) }, label))),
    panes[current],
    h('button', { class: 'camp-btn scene-house-action', onclick: () => UI.openSignatureHouse() }, 'House'),
    h('button', { class: 'camp-btn leave', onclick: () => EstateView.close() }, 'Leave Estate'));
};
UI.showEstate = function (tab) {
  Guide.mark('estate');
  this.closeModalQuiet();
  if (typeof EstateView !== 'undefined' && !EstateView.open) EstateView.start();
  if (typeof EstateView !== 'undefined' && EstateView.open) {
    EstateView.tab = tab || EstateView.tab || 'seat';
    EstateView.greet();
    EstateView.renderButtons(EstateView.tab);
    UI.revealSceneTray(EstateView);
    UI.updateChip();
    return;
  }
};

// ---------------------------------------------------------------- market
UI.openMarketTryOn = function () {
  this.closeModal();
  const last = Game.lastMarketBuy;
  let who = ch(G.mcId);
  let land = 'worn';
  if (last) {
    if (last.worn && !last.replaced) { who = ch(last.wearerId) || who; land = 'worn'; }
    else land = 'stash';
  }
  this.showInventory(who, null, land, { onback: () => this.showMarket('buy') });
};
UI.marketTray = function (town) {
  const tab = (this.scrTabs && this.scrTabs.market) || 'potions';
  if (tab === 'potions') return {};
  this.marketSel = this.marketSel || {};
  if (tab === 'buy') {
    const item = town && town.market && town.market.stock.find((it) => it && it.id === this.marketSel.buy);
    if (!item) return { action: { label: 'Try on', run: () => this.openMarketTryOn() } };
    const cost = Equip.buyPrice(item, town);
    return { action: { label: `Buy · ${cost}g`, disabled: G.house.gold < cost, run: () => { Game.buyTownItem(item.id, this.marketSel.wearer); this.showMarket('buy'); } } };
  }
  const item = (G.house.stash || []).find((it) => it && it.id === this.marketSel.sell);
  if (!item) return { action: { label: 'Sell', disabled: true, run: () => {} } };
  const price = Equip.sellPrice(item, town);
  return { action: { label: `Sell · ${price}g`, run: () => { Game.sellStashItem(item.id); this.marketSel.sell = null; this.showMarket('sell'); } } };
};
UI.showMarket = function (tab) {
  Equip.loadUi(); Equip.ensureHouse();
  const town = Equip.hereTown();
  if (town) Equip.ensureTownMarket(town);
  this.marketSel = this.marketSel || {};
  const potionCost = Equip.potionPrice();
  const party = G.party.map(ch).filter(Boolean);
  const icon = (it) => { const cv = document.createElement('canvas'); cv.width = 36; cv.height = 36; Equip.drawIcon(cv.getContext('2d'), it, 2, 2, 32); return cv; };
  const wearerFor = (it) => {
    if (this.marketSel.buy === it.id && this.marketSel.wearer) {
      const chosen = ch(this.marketSel.wearer);
      if (chosen && Equip.canWear(chosen, it)) return chosen;
    }
    return Equip.defaultWearer(it);
  };
  const reason = h('p', { class: 'mk-reason' }, Equip.priceReason(town));
  const potions = h('div', { class: 'mk-potions' },
    h('div', { class: 'es-art' }, WorldArt.room('market', WorldArt.seedHere())),
    reason,
    h('div', { class: 'es-next' }, h('b', {}, '🧪 Healing potion'), h('small', { class: 'dim' }, 'Restores about half a fighter\'s health in battle.'),
      this.chip(`You have ${G.house.potions}`, 'blue'),
      h('button', { class: 'fd-btn go', disabled: G.house.gold < potionCost, onclick: () => { Game.buyPotion(); this.showMarket('potions'); } }, `Buy · ${potionCost}g`)),
    h('small', { class: 'dim' }, `Smiths sell gear up to tier ${Equip.maxShopTier()}. An armory and a bigger estate bring better smiths.`));
  const stock = town && town.market ? town.market.stock.slice().sort((a, b) => Equip.rarityOrder(b) - Equip.rarityOrder(a)) : [];
  const chipsFit = window.innerWidth >= 390;
  const favor = Equip.stallFavor(stock);
  const stallReason = `${town ? town.name + ' stall · ' : ''}${Equip.priceReason(town)}${favor ? ' · ' + favor : ''}`;
  const stallBanner = () => h('div', { class: 'es-art mk-banner' }, WorldArt.room('market', WorldArt.seedHere()));
  const openTab = tab || (this.scrTabs && this.scrTabs.market) || 'potions';
  const buyPane = h('div', { class: 'mk-smith' },
    openTab === 'buy' ? stallBanner() : null,
    h('p', { class: 'mk-reason' }, stallReason),
    this.pager(stock, 4, (item) => {
      const cost = Equip.buyPrice(item, town);
      const wearer = wearerFor(item);
      const selected = this.marketSel.buy === item.id;
      const eligible = party.filter((c) => Equip.canWear(c, item));
      const rareName = Equip.isRarePlus(item) ? `${Equip.rarityInfo(item).name} ${item.name}` : item.name;
      return h('div', { class: 'mk-offer rar-' + (item.rarity || 'common') + (selected ? ' on' : ''), onclick: () => { this.marketSel.buy = item.id; this.marketSel.wearer = wearer ? wearer.id : null; this.showMarket('buy'); } },
        icon(item),
        h('div', {}, h('b', { class: 'rar-' + (item.rarity || 'common') }, rareName), selected ? h('small', { class: 'mk-picked' }, 'Selected') : null, h('small', {}, `${wearer ? wearer.name + ' wears this' : 'Goes to stash'} · ${Equip.itemDesc(item)}`),
          selected && chipsFit && eligible.length > 1 ? h('div', { class: 'mk-wearers' }, eligible.map((c) => h('button', { class: 'inv2-who' + (wearer && wearer.id === c.id ? ' on' : ''), title: c.name, onclick: (e) => { e.stopPropagation(); this.marketSel.buy = item.id; this.marketSel.wearer = c.id; this.showMarket('buy'); } }, portrait(c, 28)))) : null),
        h('button', { class: 'es-buy', disabled: G.house.gold < cost, onclick: (e) => { e.stopPropagation(); Game.buyTownItem(item.id, wearer && wearer.id); this.showMarket('buy'); } }, `${cost}g`));
    }, { cls: 'one', empty: h('p', { class: 'dim scr-empty' }, 'The stalls are empty until the next season.') }),
    h('button', { class: 'fd-btn ghost wide', onclick: () => this.openMarketTryOn() }, '🧥 Try on & equip'));
  const sellables = (G.house.stash || []).filter(Boolean);
  const sellPane = h('div', { class: 'mk-smith' },
    openTab === 'sell' ? stallBanner() : null,
    h('p', { class: 'mk-reason' }, 'Merchants buy stash pieces only. Worn gear and the House heirloom stay with you.'),
    this.pager(sellables, 4, (item) => {
      const price = Equip.sellPrice(item, town);
      const selected = this.marketSel.sell === item.id;
      const rareName = Equip.isRarePlus(item) ? `${Equip.rarityInfo(item).name} ${item.name}` : item.name;
      return h('div', { class: 'mk-offer rar-' + (item.rarity || 'common') + (selected ? ' on' : ''), onclick: () => { this.marketSel.sell = item.id; this.showMarket('sell'); } },
        icon(item),
        h('div', {}, h('b', { class: 'rar-' + (item.rarity || 'common') }, rareName), selected ? h('small', { class: 'mk-picked' }, 'Selected') : null, h('small', {}, Equip.itemDesc(item))),
        h('button', { class: 'es-buy', onclick: (e) => { e.stopPropagation(); Game.sellStashItem(item.id); this.marketSel.sell = null; this.showMarket('sell'); } }, `Sell · ${price}g`));
    }, { cls: 'one', empty: h('p', { class: 'dim scr-empty' }, 'The House stash is empty.') }));
  if (tab) { this.scrTabs = this.scrTabs || {}; this.scrTabs.market = tab; }
  this.screen({ key: 'market', title: town ? `${town.name} Market` : 'Market', icon: '⚖', sub: 'Buy, sell, and potions', accent: '#62b86c', tab: openTab, extra: this.goldPill(),
    tray: () => this.marketTray(town),
    onTab: (k) => { this.scrTabs.market = k; const entry = this.modalStack[this.modalStack.length - 1]; if (entry) entry.tray = this.marketTray(town); this.updateChip(); },
    tabs: [
      { k: 'potions', icon: '🧪', label: 'Potions', body: potions },
      { k: 'buy', icon: '⚖', label: 'Buy', badge: stock.length || null, body: buyPane },
      { k: 'sell', icon: '💰', label: 'Sell', badge: sellables.length || null, body: sellPane },
    ] });
  this.fitMarketBanner();
};
UI.fitMarketBanner = function () {
  const pane = document.querySelector('.scr-wrap .mk-smith');
  if (!pane) return;
  const banner = pane.querySelector('.mk-banner');
  const reason = pane.querySelector('.mk-reason');
  const offers = [...pane.querySelectorAll('.mk-offer')];
  const body = pane.closest('.modal-body') || pane;
  const fits = () => {
    if (!offers.length) return true;
    const tryOn = pane.querySelector('.fd-btn.wide');
    const limit = (tryOn || body).getBoundingClientRect().top;
    const need = Math.min(4, offers.length);
    const rowsOk = offers.length >= need && offers[need - 1].getBoundingClientRect().bottom <= limit - 2;
    const affixOk = offers.every((row) => {
      const small = [...row.querySelectorAll('small')].find((s) => /tier/.test(s.textContent || ''));
      return !small || small.scrollWidth <= small.clientWidth + 1;
    });
    const priceOk = offers.every((row) => row.querySelector('.es-buy') && row.querySelector('.es-buy').getClientRects().length);
    return rowsOk && affixOk && priceOk;
  };
  if (reason && /This stall favors/.test(reason.textContent) && (reason.scrollWidth > reason.clientWidth + 1 || reason.getBoundingClientRect().height > 22)) {
    reason.textContent = reason.textContent.replace(/ · This stall favors [^·]+$/, '');
  }
  if (banner && !fits()) banner.remove();
};

// ---------------------------------------------------------------- menu
UI.showMenu = function () {
  const tile = (icon, label, sub, fn, cls = '') => h('button', { class: 'dm-tile ' + cls, onclick: fn }, h('span', { class: 'dm-icon' }, icon), h('b', {}, label), h('small', {}, sub));
  const close = (fn) => () => { this.closeModal(); fn(); };
  this.screen({ key: 'menu', title: 'Save & Help', icon: '⚙', sub: this.diagnostics(), accent: '#9db6d6',
    tabs: [{ k: 'menu', label: 'Menu', body: h('div', { class: 'dm-grid' },
      tile('💾', 'Save game', 'saved after most actions anyway', () => { this.toast(saveGame() ? 'Game saved.' : 'Could not save (storage unavailable).'); }),
      tile('🏳', 'Flag & sigil', 'your House heraldry', close(() => this.modal([Heraldry.editor(G.house.heraldry, (flag) => { G.house.heraldry = flag; G.house.color = Heraldry.color(flag.primary); saveGame(); UI.refresh(); })], { title: 'House heraldry', wide: true }))),
      tile('🎒', 'Gear', 'try on and equip', close(() => this.showInventory(ch(G.mcId)))),
      tile('🧭', 'Starter guide', 'goals for your first generation', close(() => Guide.show())),
      tile('❓', 'How to play', 'the rules of the House', close(() => this.showHelp())),
      tile('🎨', 'Art credits', 'who made the pictures', close(() => this.showArtCredits())),
      tile('⚠', 'Start over', 'erase this House', close(() => this.modal([h('p', {}, 'Start a new House? Your current save will be erased.'),
        act('Erase and start over', () => { deleteSave(); location.reload(); }, { cls: 'danger' }),
        act('Keep playing', () => this.closeModal())], { title: 'Start Over' })), 'danger')) }] });
};
