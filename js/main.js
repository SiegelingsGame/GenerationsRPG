// Game controller: founding a house, travel, actions, battles, succession.
'use strict';

const Game = {
  busy: false,
};

Game.boot = function () {
  Render.init($('#view'));
  UI.init();
  this.title();
};

Game.title = function () {
  const can = hasSave();
  UI.modal(h('div', { class: 'title' },
    h('h1', {}, 'Generations'),
    h('p', { class: 'tag-line' }, 'A roguelike RPG about a family line. You will die. Your children will carry on.'),
    h('p', { class: 'dim small' }, `Version ${UI.buildVersion()}`),
    can ? act('Continue your House', () => { if (loadGame()) { UI.closeAll(); this.enterWorld(); } else UI.toast('Save could not be loaded.'); }, { cls: 'hl' }) : null,
    h('p', { class: 'dim' }, 'Choose how your lineage begins.'),
    act('Random Lineage', () => { UI.closeAll(); this.randomLineage(); }, { cls: 'hl', sub: 'Recommended · the intended way to play. Opens with the Hollow King chronicle, then QuickStart generates your founder, partner and House.' }),
    act('Prepare Carefully', () => { UI.closeAll(); this.create(); }, { sub: 'Customize your founder, race, class, background and partner step by step.' }),
    act('How to play', () => UI.showHelp()),
  ), { locked: true });
};

// QuickStart uses the same founding and partner rules as custom creation.
// Random Lineage plays the Hollow King opening cutscene first (skipable), then founds the House.
Game.randomLineage = function (opts = {}) {
  const begin = () => this.beginRandomLineage();
  if (opts.skipCutscene || opts.cutscene === false) return begin();
  this.playOpeningCutscene(begin);
};

Game.beginRandomLineage = function () {
  newGame();
  const pick = (table) => R.pick(Object.keys(table));
  const race = pick(GD.RACES);
  this.found({ race, name: genName(race), house: R.pick(GD.HOUSE_NAMES), color: R.pick(GD.HOUSE_COLORS),
    gender: pick(GD.GENDERS), orientation: pick(GD.ORIENTATIONS), pref: pick(GD.PREFERENCES),
    height: pick(GD.HEIGHTS), build: pick(GD.BUILDS), cls: pick(GD.CLASSES), birth: pick(GD.BIRTH) }, true);
};

// ---------------------------------------------------------------- founding
Game.create = function () {
  newGame();
  const sel = { race: 'human', birth: 'lowborn', color: GD.HOUSE_COLORS[0], name: genName('human'), house: R.pick(GD.HOUSE_NAMES),
    gender: 'man', orientation: 'straight', pref: 'none', height: 'average', build: 'average', cls: 'warrior' };
  const pick = (id, label, key, table, extra) => h('label', {}, label, ' ',
    h('select', { id, onchange: (e) => { sel[key] = e.target.value; if (extra) extra(); } },
      Object.entries(table).map(([k, v]) => h('option', { value: k, selected: sel[key] === k }, v.name))));
  let step = 0, nameEdited = false;
  const titles = ['Sex & preferences', 'Race', 'Class', 'Birth & background', 'Name your House', 'Flag & sigil'];
  sel.heraldry = Heraldry.random();
  const opts = { title: 'Found your House', wide: true, locked: true };
  const go = (n) => { step = n; UI.replaceModal(draw(), opts); };
  const draw = () => {
    const sections = [
      () => [
      h('div', { class: 'choices two' }, Object.entries(GD.GENDERS).map(([k, g]) => h('div', { class: 'choice' + (sel.gender === k ? ' on' : ''), onclick: () => { sel.gender = k; UI.replaceModal(draw(), opts); } },
        portrait({ race: sel.race, gender: k, hairStyle: k === 'man' ? 'crop' : 'long', beard: false, hair: '#5a3a22', tunic: '#3d5a80', alive: true, born: G.day - (GD.RACES[sel.race].maturity + 4) * DAYS_PER_YEAR, lifespan: 999, height: sel.height, build: sel.build }, 60),
        h('b', {}, `${g.sym} ${g.name}`)))),
      h('div', { class: 'row idrow' },
        pick('c-orient', 'Drawn to', 'orientation', GD.ORIENTATIONS),
        pick('c-pref', 'Type', 'pref', GD.PREFERENCES),
        pick('c-height', 'Height', 'height', GD.HEIGHTS, () => UI.replaceModal(draw(), opts)),
        pick('c-build', 'Build', 'build', GD.BUILDS, () => UI.replaceModal(draw(), opts))),
      h('p', { class: 'dim small' }, `${GD.ORIENTATIONS[sel.orientation].desc} ${GD.PREFERENCES[sel.pref].desc || ''} Your partner choices follow from this. Only a man and a woman can have children together; anyone can adopt.`),
      ],
      () => [
      h('div', { class: 'choices' }, Object.entries(GD.RACES).map(([k, r]) => h('div', { class: 'choice' + (sel.race === k ? ' on' : ''), onclick: () => { sel.race = k; if (!nameEdited) sel.name = genName(k); UI.replaceModal(draw(), opts); } },
        racePortrait(k), h('b', {}, r.name), h('small', {}, `Comes of age at ${r.maturity} · lives ${r.life[0]}–${r.life[1]}`), h('small', { class: 'dim' }, r.desc)))),
      ],
      () => [
      h('div', { class: 'choices' }, Object.entries(GD.CLASSES).map(([k, cl]) => h('div', { class: 'choice' + (sel.cls === k ? ' on' : ''), onclick: () => { sel.cls = k; UI.replaceModal(draw(), opts); } },
        h('b', {}, `${cl.icon} ${cl.name}`), h('small', { class: 'dim' }, cl.desc), h('small', { class: 'good' }, cl.passive),
        h('small', {}, cl.skills.slice(0, 2).map((id) => GD.ABILITIES[id].name).join(' · ') + ` · ${GD.ABILITIES[cl.skills[2]].name} at level 5`)))),
      ],
      () => [
      h('div', { class: 'choices' }, Object.entries(GD.BIRTH).map(([k, b]) => h('div', { class: 'choice' + (sel.birth === k ? ' on' : ''), onclick: () => { sel.birth = k; UI.replaceModal(draw(), opts); } },
        h('b', {}, b.name), h('small', { class: 'dim' }, b.desc),
        h('small', {}, k === 'highborn' ? 'Start: +10 prestige, +100 gold' : k === 'lowborn' ? 'Start: +1 potion' : k === 'bastard' ? 'Start: −3 prestige' : 'Start: no family, +2 formative')))),
      ],
      () => [
      h('div', { class: 'row' },
        h('label', {}, 'Your name ', h('input', { value: sel.name, maxlength: 20, oninput: (e) => { nameEdited = true; sel.name = e.target.value; } })),
        h('label', {}, 'House ', h('input', { value: sel.house, maxlength: 20, oninput: (e) => { sel.house = e.target.value; } }))),
      ],
      () => [Heraldry.editor(sel.heraldry, flag => { sel.heraldry=flag; sel.color=Heraldry.color(flag.primary); })],
    ];
    return h('div', { class: 'create' },
      h('p', { class: 'dim small', role: 'status' }, `Step ${step + 1} of 8 · ${titles[step]}`),
      h('nav', { class: 'creation-steps', 'aria-label': 'House creation progress' },
        titles.map((title, i) => h('button', { type: 'button', disabled: i > step,
          'aria-current': i === step ? 'step' : null, onclick: () => go(i) }, `${i + 1}. ${title}`))),
      h('h2', {}, titles[step]),
      sections[step](),
      h('div', { class: 'row creation-nav' },
        step ? act('← Back', () => go(step - 1)) : act('Back to title', () => { UI.closeAll(); this.title(); }),
        act(step === 5 ? 'Next: choose your partner →' : `Next: ${titles[step + 1]} →`, () => {
          if (step === 4 && (!sel.name.trim() || !sel.house.trim())) return UI.toast('Name yourself and your House.');
          if (step === 5) {
            if (!sel.name.trim() || !sel.house.trim()) return UI.toast('Name yourself and your House.');
            this.found(sel);
          } else go(step + 1);
        }, { cls: 'hl' })),
    );
  };
  UI.modal(draw(), opts);
};

function racePortrait(race) {
  return portrait({ race, hair: '#5a3a22', tunic: '#3d5a80', evil: false, alive: true, born: G.day - (GD.RACES[race].maturity + 4) * DAYS_PER_YEAR, lifespan: GD.RACES[race].life[1] }, 60);
}

Game.found = function (sel, random = false) {
  UI.closeAll();
  G.house.name = sel.house.trim().slice(0, 20);
  G.house.heraldry = sel.heraldry || Heraldry.random();
  G.house.color = Heraldry.color(G.house.heraldry.primary);
  Heraldry.ensureAll();
  const r = GD.RACES[sel.race];
  const mc = makeChar({
    name: sel.name.trim().slice(0, 20), race: sel.race, birth: sel.birth === 'orphan' ? 'lowborn' : sel.birth,
    born: G.day - (r.maturity + Math.max(1, Math.round((r.primeEnd - r.maturity) * 0.08))) * DAYS_PER_YEAR - 40,
    house: G.house.name, status: 'party', loyalty: 100, corruption: 0, weapon: 0, trait: R.pick(['brave', 'wise', 'hardy', 'charming', 'ambitious', 'loyal']),
    gender: sel.gender, orientation: sel.orientation, pref: sel.pref, height: sel.height, build: sel.build,
    cls: sel.cls,
    condition: null, infertile: R.chance(0.04), orientKnown: true, beard: sel.gender === 'man' ? R.chance(0.4) : sel.race === 'dwarf',
  });
  if (sel.birth === 'orphan') { mc.orphaned = true; mc.formative = 2; mc.lineageKnown = true; mc.secret = 'common'; }
  if (sel.birth === 'highborn') { G.house.prestige += 10; G.house.gold += 100; Equip.seedStarter(mc, 1); }
  else Equip.seedStarter(mc, 1);
  if (sel.birth === 'lowborn') G.house.potions++;
  if (sel.birth === 'bastard') G.house.prestige = 0;
  mc.hp = maxHp(mc);
  G.mcId = mc.id;
  G.founderId = mc.id;
  G.party = [mc.id];
  G.house.heroes = [mc.id];
  G.house.reigns = [{ id: mc.id, from: year(), to: null, gen: 1 }];
  G.house.heirloom = makeHeirloom();
  this.matchmaker(mc, { opening: true, random });
};

// The final page reviews the actual founder and chosen partner before play begins.
// The founding screen: one glance, no scrolling. Two character cards (colour = class), the House's
// starting wealth as tiles, the goal, and big buttons.
GD.CLASS_COLOR = { warrior: '#d0624f', berserker: '#c4432b', sorcerer: '#6f86ff', priest: '#e9d47e', bard: '#d982d6',
  knight: '#9db6d6', ranger: '#62b86c', thief: '#8fa07a', noble: '#dcb04f', warlock: '#a565dd' };
GD.RACE_ICON = { human: '🧑', elf: '🍃', dwarf: '⛏', orc: '🐗', halfling: '🌾' };
GD.BIRTH_LOOK = { highborn: ['👑', '#e0b84c'], lowborn: ['🌾', '#9a8f7c'], bastard: ['⚡', '#c77b52'], orphan: ['🕯', '#8aa0b8'] };
Game.creationSummary = function (random = false, draftName) {
  const mc = ch(G.mcId), partner = spouseOf(mc);
  let houseName = draftName ?? G.house.name;
  const flagEditor = () => UI.modal([Heraldry.editor(G.house.heraldry, flag => { G.house.heraldry = flag; G.house.color = Heraldry.color(flag.primary); }),
    act('Done', () => { UI.closeModal(); UI.closeModal(); this.creationSummary(random, houseName); })], { title: 'House heraldry', wide: true, locked: true });
  const symbol = (kind) => {
    const paths={crown:'M3 7l4 4 5-7 5 7 4-4-2 12H5L3 7ZM5 22h14',bond:'M9 8a6 6 0 1 0 0 8m6-8a6 6 0 1 1 0 8M8 12h8',gold:'M4 6c0-4 16-4 16 0s-16 4-16 0Zm0 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0',fame:'m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-6Z',potion:'M9 2h6M10 2v6l-5 8c-2 4 1 6 7 6s9-2 7-6l-5-8V2M7 14h10',heirloom:'M19 2l3 3-12 12-3-3L19 2ZM4 12l8 8M2 22l6-6',heir:'M12 22V9M12 16l-6-5M12 12l6-5M12 9V2M3 9l3 2M18 7l3-2M10 2h4',doom:'M6 2h12M6 22h12M7 2v5l10 10v5M17 2v5L7 17v5',dice:'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM7 7h.01M17 7h.01M12 12h.01M7 17h.01M17 17h.01',quill:'m4 20 5-10L20 3l1 1-7 11-10 5Zm5-10 5 5M3 22l9-9'};
    const span=h('span',{class:'launch-icon','aria-hidden':'true'}),svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.innerHTML=`<path d="${paths[kind]||paths.crown}"/>`;span.append(svg);return span;
  };
  const loves = (c) => {
    if (c.orientation === 'ace') return '♡ Little desire';
    const g = compatibleGenders(c);
    return '♥ ' + (g.length > 1 ? 'Anyone' : g[0] === 'man' ? 'Men' : 'Women');
  };
  const card = (c, role) => {
    const k = classFor(c), cl = GD.CLASSES[k], col = GD.CLASS_COLOR[k] || '#c9a24a';
    const r = GD.RACES[c.race];
    const bk = c.orphaned ? 'orphan' : birthKey(c), [bIcon, bCol] = GD.BIRTH_LOOK[bk] || ['•', '#999'];
    const vals = STATS.map((s2) => Math.round(stat(c, s2))), top = Math.max(...vals), cap = Math.max(12, top);
    return h('div', { class: 'fd-card', style: `--cc:${col}` },
      h('div', { class: 'fd-role' }, symbol(role==='Founder'?'crown':'bond'),role),
      h('div', { class: 'fd-port' }, portrait(c, 72), h('span', { class: 'fd-gender', title: GD.GENDERS[c.gender].name }, GD.GENDERS[c.gender].sym)),
      h('b', { class: 'fd-name' }, c.name),
      h('div', { class: 'fd-class', title: cl.desc }, h('span', {}, cl.icon), cl.name),
      h('div', { class: 'fd-chips' },
        h('span', { class: 'fd-chip', title: r.desc }, `${GD.RACE_ICON[c.race] || '•'} ${r.name}`),
        h('span', { class: 'fd-chip', style: `color:${bCol};border-color:${bCol}`, title: GD.BIRTH[bk].desc }, `${bIcon} ${GD.BIRTH[bk].name}`)),
      h('div', { class: 'fd-life', title: `Comes of age at ${r.maturity}; lives about ${r.life[0]}–${r.life[1]} years` },
        `⏳ ${ageStr(c)} of ~${Math.round((r.life[0] + r.life[1]) / 2)} yrs`),
      h('details',{class:'fd-details'},h('summary',{},'Attributes & character'),
      h('div', { class: 'fd-stats' }, STATS.map((s2, i) => h('div', { class: 'fd-stat' + (vals[i] === top ? ' top' : '') },
        h('small', {}, STAT_NAMES[s2]), h('i', {}, h('em', { style: `width:${Math.min(100, vals[i] / cap * 100)}%` })), h('b', {}, Math.round(vals[i]))))),
      h('div', { class: 'fd-love', title: `${GD.ORIENTATIONS[c.orientation].name} · ${GD.PREFERENCES[c.pref].name}` },
        loves(c), c.pref !== 'none' ? h('span', {}, ` · ${GD.PREFERENCES[c.pref].name.replace('Drawn to ', '')}`) : null),
      h('div', { class: 'fd-body' }, `${GD.HEIGHTS[c.height].name} · ${GD.BUILDS[c.build].name}`)));
  };
  const tile = (icon, value, label, cls = '') => h('div', { class: 'fd-tile ' + cls }, h('span', { class: 'fd-ti' }, symbol(icon)), h('b', {}, value), h('small', {}, label));
  const nameInput = h('input', { class: 'fd-nameinput', value: houseName, maxlength: 20, 'aria-label': 'House name', oninput: (e) => { houseName = e.target.value; } });
  const start = () => {
    const name = houseName.trim().slice(0, 20);
    if (!name) { nameInput.focus(); return UI.toast('Give your House a name.'); }
    if (name !== G.house.name) {
      // Rename only this founding family, never an unrelated NPC House.
      for (const c of [mc, partner].filter(Boolean)) c.house = name;
      const flag = G.house.heraldry;
      delete G.heraldry[G.house.name];
      G.house.name = name;
      G.heraldry[name] = flag;
    }
    UI.closeAll(); this.enterWorld(true);
  };
  UI.modal(h('div', { class: 'fd' },
    h('div', { class: 'fd-head' },
      h('button', { class: 'fd-flag', onclick: flagEditor, 'aria-label': 'Edit flag and sigil' }, Heraldry.canvas(G.house.heraldry, 96), h('span', { class: 'fd-edit' }, symbol('quill'))),
      h('div', { class: 'fd-title' },
        h('small', {}, random ? 'Random lineage · ready' : 'Your first chapter'),
        h('label', { class: 'fd-name-row' }, h('span', {}, 'House'), nameInput, h('span', { class: 'fd-pen', 'aria-hidden': 'true' }, symbol('quill'))),
        h('small', { class: 'fd-sub' }, `${GD.ESTATE[G.house.tier].name} · ${seasonName()} ${year()} · ${era().name}`))),
    h('div', { class: 'fd-couple' },
      card(mc, 'Founder'),
      partner ? h('div', { class: 'fd-bond', title: 'Married' }, symbol('bond')) : null,
      partner ? card(partner, 'Partner') : h('div', { class: 'fd-card fd-empty' }, h('div', { class: 'fd-role' }, symbol('bond'),'Partner'), h('p', {}, 'Unwed. Seek a match in town.'))),
    h('div', { class: 'fd-tiles' },
      tile('gold', Math.round(G.house.gold), 'gold', 'gold'),
      tile('fame', Math.round(G.house.prestige), 'renown'),
      tile('potion', G.house.potions, 'potions', 'potion'),
      tile('heirloom', `+${G.house.heirloom.power}`, G.house.heirloom.name, 'heirloom')),
    h('div', { class: 'fd-goal' },
      h('div', {}, symbol('heir'),h('span',{},h('b',{},'Continue the bloodline'),h('small',{},'Raise an heir to carry your House forward.'))),
      h('div', { class: 'doom' }, symbol('doom'),h('span',{},h('b',{},`${Math.max(0, doomYearsLeft())} years until the awakening`),h('small',{},`${GD.VILLAIN.name} waits. Build a legacy that can withstand him.`)))),
    h('div', { class: 'fd-actions' },
      random ? h('button', { class: 'fd-btn ghost', onclick: () => { UI.closeAll(); this.beginRandomLineage(); }, 'aria-label':'Reroll family' }, symbol('dice'),h('span',{},'Reroll family')) : null,
      h('button',{class:'fd-btn ghost',onclick:flagEditor,'aria-label':'Edit House banner'},symbol('quill'),h('span',{},'Edit banner')))),
    { title: null, wide: true, locked: true, noGold: true, cls: 'lineage-launch',
      tray:{kind:'launch',title:'Found your House',action:{label:'Begin the line',run:start},back:()=>{UI.closeAll();this.title();}} });
};

// Find a spouse for someone of the House (the head, or one of their kin).
// Candidates follow the person's own orientation unless the House overrides it.
function compatibleGenders(c) {
  const other = c.gender === 'man' ? 'woman' : 'man';
  return { straight: [other], gay: [c.gender], bi: [other, c.gender], ace: [other, c.gender] }[c.orientation || 'straight'];
}
Game.matchmaker = function (who, opts = {}) {
  const mc = ch(G.mcId);
  const self = who.id === G.mcId;
  const opening = !!opts.opening;
  if (!opening && !canTakeSpouse(who)) return UI.toast(`${who.name} already has a living spouse.`);
  const forHeir = !!opts.forHeir;
  const tier = opening ? 0 : maxPartnerTier();
  const genders = forHeir ? [who.gender === 'man' ? 'woman' : 'man'] : compatibleGenders(who);
  const kinMode = !!opts.kin;
  const kinList = Object.values(G.chars).filter((c) => c.alive && c.id !== who.id && isAdult(c) && !c.evil && !spouseOf(c) && c.status !== 'candidate' && kinship(who, c).sev > 0)
    .sort((a, b) => kinship(who, b).sev - kinship(who, a).sev);
  const cands = kinMode ? kinList.slice(0, 9) : [genPartner(tier, who, genders), genPartner(Math.max(0, tier - 1), who, genders), genPartner(tier, who, genders)];
  const discard = (keep) => { if (!kinMode) discardCandidates(cands, keep); };
  const canSwitch = who.orientation !== 'straight';
  const done = (chosen) => {
    discard(chosen ? chosen.id : null);
    UI.closeAll();
    if (chosen) {
      if (!opening && !kinMode) G.house.gold -= chosen.dowry;
      if (kinMode && chosen.status !== 'npc') marry(who, chosen);
      else { chosen.status = 'npc'; joinHouse(chosen, who); }
      if (chosen.birth === 'highborn') G.house.prestige += 5;
      const against = attraction(who, chosen) === 0;
      if (kinship(who, chosen).sev) kinScandal(who, chosen);
      recordChoice('love', against ? -1 : 0.4, mc ? mc.id : who.id);
      if (against && who.orientation !== 'straight' && who.gender !== chosen.gender) recordChoice('accept', -1, mc ? mc.id : who.id);
      if (!kinship(who, chosen).sev) recordChoice('kin', -0.3, mc ? mc.id : who.id);
      if (against) {
        who.forced = true; chosen.forced = true;
        addBond(who, chosen, -15);
        if (!self) {
          addBond(who, mc, -55);
          who.loyalty = clamp(who.loyalty - 30, -100, 100);
          who.forcedBy = mc.id;
          chron(`${who.name} was forced by ${mc.name} to marry ${chosen.name}, against their heart. ${who.name} will not forget it.`, 'bad', [who.id, chosen.id, mc.id], 'forced');
        } else chron(`${who.name} married ${chosen.name} out of duty to the House, not love.`, 'dim', [who.id, chosen.id], 'duty');
      } else if (!self) addBond(who, mc, 8);
      if (!opening) advanceDays(15);
    }
    if (opening) this.creationSummary(!!opts.random);
    else this.after();
  };
  if (opening && opts.random) { done(R.pick(cands)); return; }
  const note = (c) => {
    const k = kinship(who, c);
    const kinNote = k.sev ? h('small', { class: k.sev > eraKinTolerance() ? 'bad' : 'dim' }, `${who.name}'s ${k.rel} · ${k.sev > eraKinTolerance() ? 'taboo in this era: a scandal' : 'accepted in this era'} · shared blood ${Math.round(k.coef * 100)}%`) : null;
    const kids = canConceive(who, c) ? null : (who.gender === c.gender ? 'No children together. Adoption is possible.' : null);
    const love = attraction(who, c) === 0 ? (self ? 'A marriage of duty: no love on your side.' : `Against ${who.name}'s heart: they will resent you.`) : (attraction(who, c) > 1.15 ? `${who.name} is strongly drawn to them.` : null);
    return [kinNote, kids ? h('small', { class: 'bad' }, kids) : null, love ? h('small', { class: attraction(who, c) === 0 ? 'bad' : 'good' }, love) : null];
  };
  const remarrying = self && isWidowed(who);
  const intro = opening
    ? 'Every House begins with a union. Choose who will be the other parent of your line. Their blood will shape your heirs.'
    : remarrying
      ? `Widowed, ${who.name} seeks a new spouse. A matchmaker presents three suitors. Prior children remain of the House; a new spouse may bear or adopt further heirs.`
      : self
        ? `A matchmaker presents three suitors. With ${Math.round(G.house.prestige)} prestige and a ${GD.ESTATE[G.house.tier].name}, you can attract tier ${tier} matches.`
        : `A match for ${who.name} (${GD.GENDERS[who.gender].name}, ${GD.ORIENTATIONS[who.orientation].name}${who.pref !== 'none' ? ', ' + GD.PREFERENCES[who.pref].name.toLowerCase() : ''}).`;
  const body = h('div', {},
    opening ? h('p', { class: 'dim small' }, 'Step 7 of 8 · Choose your partner') : null,
    h('p', { class: 'dim' }, intro),
    h('div', { class: 'choices partners' + (!opening && UI.isMobile && UI.isMobile() ? ' partners-compact' : '') }, cands.map((c) => h('div', { class: 'choice' },
      portrait(c, !opening && UI.isMobile && UI.isMobile() ? 64 : 110),
      h('b', {}, c.name), h('small', {}, UI.charLine(c)),
      !opening && UI.isMobile && UI.isMobile() ? null : h('small', {}, `${bodyText(c)}${c.condition ? ' · ' + GD.CONDITIONS[c.condition].name : ''}`),
      !opening && UI.isMobile && UI.isMobile() ? h('small', {}, `${GD.BIRTH[birthKey(c)].name} · L${c.level}`) : h('small', {}, `${GD.BIRTH[birthKey(c)].name}${c.trait ? ' · ' + GD.TRAITS[c.trait].name : ''} · L${c.level} · Power ${power(c)}`),
      !opening && UI.isMobile && UI.isMobile() ? null : h('small', { class: 'dim' }, STATS.map((k) => `${STAT_NAMES[k]} ${stat(c, k).toFixed(0)}`).join(' · ')),
      !opening && UI.isMobile && UI.isMobile() ? null : h('small', { class: 'dim' }, `${orientationText(c)}`),
      !opening && UI.isMobile && UI.isMobile() ? null : h('small', { class: 'dim' }, `Children would come of age at ~${GD.RACES[c.race].maturity} (if ${GD.RACES[c.race].name})`),
      note(c),
      act(opening ? 'Choose' : kinMode ? 'Marry' : `Marry (${c.dowry}g)`, () => done(c), { cls: 'hl', disabled: !opening && !kinMode && G.house.gold < c.dowry })))),
    kinMode && !cands.length ? h('p', { class: 'dim' }, `${who.name} has no unmarried adult kin.`) : null,
    h('div', { class: 'row' },
      !opening && !kinMode ? act('Seek a match within the family', () => { discard(null); UI.closeAll(); this.matchmaker(who, { ...opts, kin: true, forHeir: false }); }, { sub: 'keep the blood close, if the era allows' }) : null,
      kinMode ? act('Back to outside matches', () => { UI.closeAll(); this.matchmaker(who, { ...opts, kin: false }); }) : null,
      canSwitch && !forHeir && !kinMode ? act(self ? 'Seek a match who can give you an heir' : `Force a match that can give an heir`, () => { discard(null); UI.closeAll(); this.matchmaker(who, { ...opts, forHeir: true }); }, { cls: self ? '' : 'danger', sub: self ? 'a marriage of duty' : `${who.name} will hate you for it` }) : null,
      forHeir ? act('Back to matches of the heart', () => { discard(null); UI.closeAll(); this.matchmaker(who, { ...opts, forHeir: false }); }) : null,
      !opening ? act('Decline for now', () => done(null)) : null),
    kinMode ? h('p', { class: 'dim small' }, 'Close-kin unions concentrate the blood: children are more likely to be born with conditions, infertile, weaker and plainer.') : null,
  );
  UI.modal(body, { title: opening ? 'Choose your Partner' : remarrying ? 'Seek a New Spouse' : self ? 'Arranged Match' : `A Match for ${who.name}`, wide: true, locked: true, cls: opening ? '' : 'arranged-match' });
};
Game.choosePartner = function (opening) { this.matchmaker(ch(G.mcId), { opening }); };
function maxPartnerTier() {
  let t = 0;
  GD.PARTNER_TIER_PRESTIGE.forEach((p, i) => { if (G.house.prestige >= p) t = i; });
  return Math.min(t, GD.ESTATE[G.house.tier].partnerTier + 1);
}
Game.arrangedMatch = function () {
  const mc = ch(G.mcId);
  if (!canTakeSpouse(mc)) return UI.toast(`${mc.name} already has a living spouse.`);
  this.choosePartner(false);
};

Game.enterWorld = function (fresh) {
  // Loading or starting a House returns to the world, never an old transient cave room.
  Crawl.active=false;Crawl.pendingNext=null;
  G.mode = 'world';
  Render.camInit = false;
  Render.zoom = Render.zoomTarget = 1;
  if (!G.ppos) G.ppos = { x: G.pos.x, y: G.pos.y }; // the map draws the party from here
  if (fresh) {
    chron(`${ch(G.mcId).name} founds House ${G.house.name} in the ${era().name}. The ${G.house.heirloom.name} is its first heirloom.`, 'head', [G.mcId], 'head');
    Log.add('The party walks the world on its own. Hold them, or click a road, whenever you want to take the journey yourself.', 'dim');
  }
  // Founding / load chronicle lines should not linger as the next news popup.
  G.newsQueue = [];
  G.expectNews = false;
  Heraldry.ensureAll();
  WorldArt.ensure();
  Equip.loadUi();
  Equip.ensureHouse();
  Guide.init();
  Church.ensure();
  if (typeof ensureTownFolk === 'function') ensureTownFolk();
  Escort.restore();
  if (typeof Notices !== 'undefined') Notices.ensure();
  if(G.world.doom.quest?.type==='beacon')describeBeaconQuest(G.world.doom.quest);
  UI.refresh();
  if (typeof Idle !== 'undefined') Idle.boot();
  saveGame();
  if (G.pendingSuccession || G.pendingDoom || G.pendingVictory || G.pendingWorldEnd) this.after();
  if (fresh) Guide.welcome();
};

// ---------------------------------------------------------------- travel
Game.clickTile = function (t) {
  if (this.busy || UI.modalStack.length || Battle.active) return;
  if (t.x === G.pos.x && t.y === G.pos.y && !Living.moving) return;
  const dist = Math.abs(t.x - G.pos.x) + Math.abs(t.y - G.pos.y);
  if (hasTech('flight') && dist > 3) return this.fly(t);
  Living.go(t); // seamless travel: the world moves only while you do
};

// free movement: walk (or fly) to any point on the landscape
Game.clickPoint = function (wp) {
  if (this.busy || UI.modalStack.length || Battle.active || !Living.ensure()) return;
  const t = tileAt(clamp(Math.round(wp.x), 0, G.world.map.W - 1), clamp(Math.round(wp.y), 0, G.world.map.H - 1));
  const dist = Math.hypot(wp.x - G.ppos.x, wp.y - G.ppos.y);
  if (hasTech('flight') && dist > 4) return this.fly(t);
  Living.goPoint(wp);
};
Game.fly = function (t) {
  this.busy = true;
  Living.stop();
  const dist = Math.abs(t.x - G.pos.x) + Math.abs(t.y - G.pos.y);
  Render.move = { from: { ...G.pos }, to: { x: t.x, y: t.y }, t0: performance.now(), dur: 900, fly: true };
  setTimeout(() => {
    Render.move = null;
    G.pos = { x: t.x, y: t.y };
    G.ppos = { x: t.x, y: t.y };
    advanceDays(Math.max(2, dist * 1.5));
    this.busy = false;
    if (G.pendingSuccession || G.pendingVictory || G.pendingDoom) return this.after();
    this.arrive();
  }, 920);
};

Game.travel = function (path) {
  this.busy = true;
  const step = () => {
    if (!path.length) { this.busy = false; this.arrive(); return; }
    const next = path.shift();
    const from = { ...G.pos };
    Render.move = { from, to: { x: next.x, y: next.y }, t0: performance.now(), dur: 190 };
    setTimeout(() => {
      Render.move = null;
      G.pos = { x: next.x, y: next.y };
      advanceDays(moveDays(next));
      for (const id of G.party) { const c = ch(id); if (c) c.hp = Math.min(maxHp(c), c.hp + maxHp(c) * 0.04); }
      UI.refresh();
      if (G.pendingSuccession || G.pendingVictory || G.pendingDoom) { this.busy = false; return this.after(); }
      const q = G.world.doom.quest;
      if (next.feature || (q && q.x === next.x && q.y === next.y)) { path.length = 0; return step(); }
      if (isWater(next)) return step();
      // ambush by rivals
      const rivals = Object.values(G.chars).filter((c) => c.alive && c.status === 'rival');
      if (rivals.length && R.chance(0.05 * rivals.length)) { this.busy = false; return this.rivalBattle(R.pick(rivals)); }
      if (R.chance(0.26 * Math.sqrt(era().enc) * ({ forest: 1.2, hills: 1.2, mountain: 1.3, jungle: 1.3, swamp: 1.3, desert: 1.1, snow: 1.1 }[next.type] || 1))) {
        this.busy = false;
        return Events.show(Events.roll(next));
      }
      step();
    }, 200);
  };
  step();
};

// The prophecy's marked place (the gold ◆): a herald to slay or a beacon to light.
// Being close to it counts; nobody has to land on the exact spot.
Game.questNear = function (maxD = 1.25) {
  const q = G && G.world && G.world.doom.quest;
  if (!q || q.x == null || !['herald', 'beacon'].includes(q.type)) return null;
  const p = G.ppos || G.pos;
  return Math.hypot(p.x - q.x, p.y - q.y) <= maxD ? q : null;
};
Game.questVerb = function (q) { return q.type === 'herald' ? 'Confront the Herald' : 'Rekindle the beacon'; };
// walk the last few steps to the marker and act there
Game.goQuest = function () {
  const q = this.questNear(2.2);
  if (!q || Battle.active) return;
  UI.closeAll(); UI.closeDrawer();
  Living.stop();
  G.ppos = { x: q.x, y: q.y };
  G.pos = { x: q.x, y: q.y };
  this.arrive();
};
Game.arrive = function () {
  const t = tileAt(G.pos.x, G.pos.y);
  Escort.arrive(t);
  if (typeof Notices !== 'undefined') Notices.onArrive(t);
  const near = this.questNear(0.75);
  const q = near || G.world.doom.quest;
  if (q && ((q.x === t.x && q.y === t.y) || q === near)) {
    if (q.type === 'herald') return this.heraldBattle();
    if (q.type === 'beacon') {
      const threat=beaconThreat(q);
      const enemies=Array.from({length:threat.count},(_,i)=>({type:threat.types[i%threat.types.length],lvl:threat.level+(i===0?1:0)}));
      return this.battle(enemies,{kind:'dungeon',title:`Beacon ${threat.rank}: Guardians of the Ward`,tile:tileAt(q.x,q.y),
        intro:`Beacon ${threat.rank} is defended by level ${threat.level} guardians. This trial does not weaken when a new heir takes command.`,
        after:res=>{if(res.outcome==='victory'&&G.world.doom.quest===q)completeQuest();}});
    }
  }
  if (t.feature === 'town') Log.add(`Arrived at ${G.world.towns[t.townIdx].name}.`, 'dim');
  if (t.feature === 'estate') {
    Log.add('Home at last.', 'dim');
    for (const id of G.party) { const c = ch(id); if (c) c.hp = Math.min(maxHp(c), c.hp + maxHp(c) * 0.3); }
  }
  UI.refresh();
  saveGame();
  LocationPrompt.arrive(t);
};

// ---------------------------------------------------------------- battle
Game.battle = function (enemies, opts) {
  const journey = Living.captureJourney();
  LocationPrompt.pending = null;
  UI.targeting = null;
  Living.stop();
  if (TownView.open) TownView.close();
  if (ChurchView.open) ChurchView.close();
  if (typeof EstateView !== 'undefined' && EstateView.open) EstateView.close();
  // the battle waits for its transition: no one acts, and the menu stays hidden, until the screen is clear
  document.body.classList.add('battle-intro');
  if (typeof Idle !== 'undefined' && Idle.running()) Battle.auto = true;
  Battle.start({
    enemies, kind: opts.kind, title: opts.title,
    intro: opts.intro, hold: true,
    tile: opts.tile || tileAt(G.pos.x, G.pos.y),
    onEnd: (res) => {
      UI.refresh();
      if (typeof FxLayer !== 'undefined') FxLayer.playTransition('pixel-dissolve');
      UI.battleResults(res, () => {
        if (opts.after) opts.after(res);
        this.after();
        if(journey && !Living.moving && (res.outcome==='victory'||res.outcome==='fled') && journey.world===G.world && journey.leader===G.mcId && ch(G.mcId)?.alive) Living.pendingResume=journey;
      });
    },
  });
  UI.battleChanged();
  let begun = false;
  const go = () => { if (!begun) { begun = true; Battle.begin(250); } };
  if (typeof FxLayer !== 'undefined') FxLayer.playTransition(opts.kind === 'dungeon' ? 'slash-wipe' : 'iris', { onDone: go });
  setTimeout(go, 2500); // never hang if a transition is skipped or fails
};

Game.rivalBattle = function (rv) {
  const mc = ch(G.mcId);
  const minions = buildEncounter(tileAt(G.pos.x, G.pos.y), { count: R.int(1, 2) }).map((e) => ({ ...e, type: R.pick(['bandit', 'raider', 'cultist']) }));
  const u = unitFromChar(rv, 'enemy', 0, true);
  const past = bond(rv, mc) > 20 ? ` "You remember me, ${mc.name}? I remember everything."` : '';
  this.battle([u, ...minions], { kind: 'rival', title: `Rival: ${rv.name}`, intro: `${rv.name} ambushes you!${past}` });
};

Game.delve = function (t) {
  this.battle(buildEncounter(t, { hard: true, count: clamp(G.party.length + R.int(0, 1), 2, 4) }), {
    kind: 'dungeon', title: 'The Ruins', tile: t,
    after: (res) => {
      if (res.outcome !== 'victory') return;
      t.cleared = (t.cleared || 0) + 1;
      t.clearedYear = year();
      const loot = Math.round(120 * era().income * (1 + partyLevel() * 0.2));
      G.house.gold += loot;
      G.house.prestige += 6 + (ch(G.mcId).birth === 'highborn' ? 2 : 0);
      G.house.potions += 1;
      addProsperity(5);
      G.party.map(ch).forEach((c) => addFormative(c, 2));
      const q = G.world.doom.quest;
      if (q && q.type === 'seal' && q.x === t.x && q.y === t.y) completeQuest();
      chron(`${ch(G.mcId).name}'s party cleared the ruins. Treasure: ${loot}g and a potion. Prestige +6, Prosperity +5.`, 'good', G.party.slice(), 'deed');
    },
  });
};

Game.heraldBattle = function () {
  const lvl = Math.max(3, Math.ceil(partyLevel()) + 1); // a quest foe is never far beyond the House's strength
  const enemies = [{ type: 'herald', lvl }, { type: 'cultist', lvl: lvl - 1 }, { type: 'wraith', lvl: lvl - 2 }];
  this.battle(enemies, { kind: 'dungeon', title: 'The Herald', intro: `The Herald of ${GD.VILLAIN.name} rises from the earth!`,
    after: (res) => { if (res.outcome === 'victory') completeQuest(); } });
};
// The last battle: at the Black Spire, or wherever the House stands when the thousand years end.
Game.finalBattle = function (forced) {
  const d = G.world.doom;
  const lvl = villainLevel();
  const enemies = [{ type: 'hollow', lvl }, { type: 'herald', lvl: lvl - 4 }, { type: 'herald', lvl: lvl - 5 }];
  const warded = d.wards >= GD.WARDS_NEEDED;
  this.battle(enemies, {
    kind: 'final', title: GD.VILLAIN.name,
    intro: warded ? `The wards blaze. ${GD.VILLAIN.name} is weakened, but not beaten.` : `${GD.VILLAIN.name} rises, strong with the years. Only ${d.wards} wards stand against it.`,
    after: (res) => {
      if (res.outcome === 'victory') {
        G.world.saved = true;
        d.ended = true;
        chron(`${ch(G.mcId) ? ch(G.mcId).name : 'House ' + G.house.name} destroyed ${GD.VILLAIN.name}. The world endures.`, 'head', [G.mcId, ...G.party], 'final');
        G.pendingSaved = true;
      } else if (forced) {
        d.ended = true;
        chron(`${GD.VILLAIN.name} ended the world in the year ${year()}.`, 'bad', [], 'final');
        G.pendingWorldEnd = true;
      }
    },
  });
};

// ---------------------------------------------------------------- estate & town actions
Game.rest = function (days) {
  G.expectNews = true;
  advanceDays(days);
  for (const id of G.party) { const c = ch(id); if (c) c.hp = maxHp(c); }
  Log.add(days >= 360 ? 'A quiet year passes at the estate.' : 'The party rests for a season.', 'dim');
  this.after();
};
Game.train = function () {
  G.expectNews = true;
  advanceDays(90);
  recordChoice('martial', 0.4, G.mcId);
  for (const id of G.party) {
    const c = ch(id);
    if (!c || !c.alive) continue;
    const g = gainXp(c, 25 + c.level * 6 + G.house.up.yard * 15);
    addFormative(c, 0.5);
    Log.add(`${c.name} trains: +${g} XP.`, 'dim');
  }
  this.after();
};
Game.inn = function () {
  G.expectNews = true;
  G.house.gold -= 10;
  advanceDays(7);
  for (const id of G.party) { const c = ch(id); if (c) c.hp = maxHp(c); }
  Log.add('The party rests at the inn.', 'dim');
  this.after();
};
Game.deed = function (town, kind) {
  const mc = ch(G.mcId);
  const hb = mc.birth === 'highborn' ? 1 : 0;
  const amb = mc.trait === 'ambitious' ? 1 : 0;
  const finish = (pros, pres, text) => {
    town.deedYear = year();
    addProsperity(pros);
    const relic = typeof Equip !== 'undefined' ? Equip.affixBonus(mc, 'prestige') : 0;
    G.house.prestige += pres + hb + amb + relic;
    G.party.map(ch).forEach((c) => { addFormative(c, 2); c.loyalty = clamp(c.loyalty + 3, -100, 100); });
    chron(`${text} Prosperity +${pros}, Prestige +${pres + hb + amb + relic}.`, 'good', G.party.slice(), 'deed');
    recordChoice('charity', 1, G.mcId);
    const q = G.world.doom.quest;
    if (q && q.type === 'rally' && !q.progress.includes(town.name)) {
      q.progress.push(town.name);
      if (q.progress.length >= q.count) completeQuest();
      else Log.add(`Rally the Realm: ${q.progress.length}/${q.count} towns.`, 'good');
    }
  };
  if (kind === 'aid') { G.house.gold -= 120; advanceDays(10); finish(4, 3, `House ${G.house.name} feeds the starving of ${town.name}.`); }
  if (kind === 'festival') {
    G.house.gold -= 80; advanceDays(5);
    Object.values(G.chars).filter((c) => c.alive && c.town === G.world.towns.indexOf(town) && c.status === 'npc').forEach((c) => { c.loyalty += 4; c.corruption = Math.max(0, c.corruption - 8); });
    finish(1, 4, `A festival in ${town.name} wins the people's hearts.`);
  }
  if (kind === 'roads') { G.house.gold -= 160; advanceDays(10); finish(5, 1, `New roads and wells are built near ${town.name}.`); }
  if (kind === 'muster') {
    const enemies = [];
    for (let i = 0; i < 4; i++) enemies.push({ type: R.pick(['raider', 'raider', 'knight']), lvl: Math.max(1, Math.round(partyLevel() + 1)) });
    return this.battle(enemies, {
      kind: 'muster', title: `The Muster of ${town.name}`,
      after: (res) => { if (res.outcome === 'victory') finish(6, 7, `House ${G.house.name} held the line at ${town.name}.`); else town.deedYear = year(); },
    });
  }
  this.after();
};

Game.recruit = function (c) {
  if (householdCount() >= GD.ESTATE[G.house.tier].household) return UI.toast('Your household is full. Improve your estate.');
  G.house.gold -= hireCost(c);
  c.loyalty = clamp(c.loyalty + 20, -100, 100);
  c.corruption = Math.max(0, c.corruption - 15);
  Equip.ensureChar(c);
  if (!Equip.worn(c).length) Equip.seedStarter(c, Math.min(3, Math.max(1, c.level - 1)));
  if (G.party.length < 4) { c.status = 'party'; G.party.push(c.id); } else c.status = 'household';
  c.servedHouse = true;
  const parentComp = c.parents.map(ch).find((p) => p && p.alive && (p.status === 'party' || p.status === 'household'));
  if (parentComp) { addBond(c, parentComp, 15); c.loyalty += 10; }
  if (c.lineageKnown && c.secret === 'noble') G.house.prestige += 2;
  recordChoice('open', 0.6, G.mcId);
  chron(`${c.name} joins House ${G.house.name}${c.status === 'household' ? ' (waiting at the estate)' : ''}.`, 'good', [c.id], 'join');
  this.after();
};
Game.court = function (c) {
  const mc = ch(G.mcId);
  if (!canTakeSpouse(mc)) return UI.toast(`${mc.name} already has a living spouse.`);
  if (!canTakeSpouse(c)) return UI.toast(`${c.name} is not free to court.`);
  G.house.gold -= 20;
  advanceDays(10);
  const att = attraction(c, mc);
  c.orientKnown = true;
  let gain;
  if (att === 0) {
    gain = R.int(1, 4);
    addBond(c, mc, gain);
    UI.toast(`${c.name} enjoys your company, but isn't drawn to you that way (${GD.ORIENTATIONS[c.orientation].name}).`);
  } else {
    gain = Math.round((R.int(8, 15) + Math.round(stat(mc, 'wil') / 3) + (G.house.prestige > 30 ? 3 : 0) - (c.birth === 'highborn' && mc.birth !== 'highborn' ? 4 : 0)) * Math.min(1.5, att));
    addBond(c, mc, gain);
    UI.toast(`You spend time with ${c.name}. Bond +${gain} (${Math.round(bond(c, mc))}).${att > 1.15 ? ' They seem taken with you.' : ''}`);
  }
  Log.add(`${mc.name} courts ${c.name}.`, 'dim');
  this.after(true);
};
Game.propose = function (c) {
  const mc = ch(G.mcId);
  if (!canTakeSpouse(mc)) return UI.toast(`${mc.name} already has a living spouse. Remarriage is only possible after they die.`);
  if (!canTakeSpouse(c)) return UI.toast(`${c.name} is not free to marry.`);
  if (c.status === 'npc' && householdCount() >= GD.ESTATE[G.house.tier].household) return UI.toast('Your household is full. Improve your estate.');
  if (attraction(c, mc) === 0) return UI.toast(`${c.name} does not feel that way about you.`);
  const wasWidowed = isWidowed(mc);
  const wasStatus = c.status;
  if (wasStatus !== 'npc') { c.house = G.house.name; marry(mc, c); c.loyalty = Math.max(c.loyalty, 60); }
  else joinHouse(c, mc);
  if (kinship(mc, c).sev) kinScandal(mc, c);
  else recordChoice('kin', -0.3, mc.id);
  recordChoice('love', 1, mc.id);
  if (mc.gender === c.gender) recordChoice('accept', 1, mc.id);
  if (c.birth === 'highborn') G.house.prestige += 5;
  UI.toast(wasWidowed ? `${mc.name} remarries ${c.name}.` : `${mc.name} and ${c.name} are married.`);
  this.after();
};
/** Open remarriage / seek-spouse panel: suggested prospects + arranged match. */
Game.seekNewSpouse = function (opts = {}) {
  const mc = ch(G.mcId);
  if (!mc) return;
  if (!canTakeSpouse(mc)) return UI.toast(`${mc.name} already has a living spouse.`);
  const late = lateSpouseOf(mc);
  const townIdx = opts.townIdx != null ? opts.townIdx : (tileAt(G.pos.x, G.pos.y).feature === 'town' ? tileAt(G.pos.x, G.pos.y).townIdx : null);
  let cands = remarriageProspects(mc, { limit: 5, townIdx: townIdx != null ? townIdx : undefined, townOnly: townIdx != null });
  if (cands.length < 3) {
    const more = remarriageProspects(mc, { limit: 5 }).filter((c) => !cands.includes(c));
    cands = cands.concat(more).slice(0, 5);
  }
  const widowed = !!late;
  const intro = widowed
    ? `${mc.name} is free to remarry since ${late.name} died. Court someone whose heart answers yours, or ask the matchmaker for a new union. Children of the first marriage keep their place in the line.`
    : `${mc.name} seeks a spouse. Court eligible adults in towns, or arrange a match at the estate.`;
  UI.showSeekSpouse({ intro, cands, widowed, late, townIdx });
};
Game.introduceRemarriageProspect = function (c) {
  const mc = ch(G.mcId);
  if (!mc || !c || !canTakeSpouse(mc) || !canTakeSpouse(c)) return null;
  c.orientKnown = true;
  c.status = 'npc';
  if (c.town == null) c.town = randomTownIdx();
  addBond(c, mc, R.int(8, 16));
  chron(`${mc.name}, widowed, met ${c.name} — a possible new match.`, 'dim', [mc.id, c.id], 'remarriage');
  return c;
};
// ---- relationships: mend or deepen bonds with your kin and companions
Game.interact = function (c, kind) {
  const mc = ch(G.mcId);
  let gain = 0, text;
  if (kind === 'time') {
    advanceDays(7);
    gain = R.int(3, 8) + (mc.trait === 'charming' ? 2 : 0) + (!isAdult(c) ? 3 : 0);
    text = !isAdult(c) ? `${mc.name} spends a week with young ${c.name}.` : `${mc.name} and ${c.name} spend time together.`;
    if (spouseOf(mc) === c) {
      // time together counts toward a child for about a year (see birthOdds)
      mc.closeDay = c.closeDay = G.day; mc.closeWith = c.id; c.closeWith = mc.id;
      gain += 2;
      text = `${mc.name} and ${c.name} spend a quiet week together, just the two of them.`;
    }
  } else if (kind === 'gift') {
    G.house.gold -= 30;
    gain = R.int(5, 11);
    text = `${mc.name} gives ${c.name} a gift.`;
  } else if (kind === 'talk') {
    advanceDays(14);
    if (R.chance(clamp(0.45 + stat(mc, 'wil') / 40 + (c.trait === 'loyal' ? 0.15 : 0), 0.2, 0.9))) {
      gain = R.int(12, 20);
      text = `${mc.name} and ${c.name} talk long into the night. Old wounds begin to close.`;
    } else {
      gain = -R.int(3, 8);
      text = `${mc.name} tries to talk with ${c.name}. It ends in shouting.`;
    }
  } else if (kind === 'apology') {
    G.house.prestige = Math.max(0, G.house.prestige - 5);
    c.apologised = true;
    gain = 20;
    c.loyalty = clamp(c.loyalty + 10, -100, 100);
    text = `${mc.name} publicly asks ${c.name}'s forgiveness for the forced marriage.`;
    recordChoice('love', 0.8, mc.id);
  }
  addBond(c, mc, gain);
  // Record on the House chronicle (Story tab + camp reflections), not only the transient log.
  const chronType = kind === 'gift' ? 'gift' : kind === 'apology' ? 'forgive' : 'bond';
  chron(text, gain >= 0 ? 'good' : 'bad', [mc.id, c.id], chronType);
  if (bond(c, mc) > 0 && c.forcedBy) {
    c.forcedBy = null;
    chron(`${c.name} has forgiven ${mc.name}.`, 'good', [c.id, mc.id], 'forgive');
  }
  UI.toast(`${text} Bond ${gain >= 0 ? '+' : ''}${gain} → ${Math.round(bond(c, mc))}.`);
  this.after(true);
};

// ---- adoption: a child becomes a ward of the House, can carry its name and be named heir
Game.adopt = function (k, cost = 0) {
  const mc = ch(G.mcId);
  const sp = spouseOf(mc);
  G.house.gold -= cost;
  const from = [...k.parents, ...(k.adoptedBy || [])].map(ch).find((p) => this.isCourtPerson(p));
  k.house = G.house.name;
  k.status = 'household';
  k.adoptedBy = [mc.id, sp ? sp.id : null].filter(Boolean);
  k.loyalty = 45; k.corruption = 0;
  mc.children.push(k.id);
  if (sp) sp.children.push(k.id);
  const legacy = Math.floor(G.house.generation / 2);
  for (const s2 of STATS) k.bonus[s2] += legacy;
  addBond(k, mc, 25);
  if (sp) addBond(k, sp, 20);
  if (!G.heirId) G.heirId = k.id;
  recordChoice('open', 1, mc.id);
  if (from && from.alive) addBond(from, mc, 10); // a parent honoured that the House takes their child in
  chron(`${mc.name}${sp ? ' and ' + sp.name : ''} took in ${k.name}${from ? `, child of ${from.name},` : k.foundling ? ', a foundling,' : ', an orphan,'} as a ward of House ${G.house.name}.`, 'good', [k.id, mc.id], 'adopt');
  this.after();
};

// ---- wards and squires come from your own people: the children (born or adopted) of your House,
// your party and your court, including those who fell in your service. Orphans are found at churches.
Game.isCourtPerson = function (p) {
  return !!p && (p.house === G.house.name || p.status === 'party' || p.status === 'household' || (!p.alive && (p.diedServing || p.servedHouse)));
};
Game.parentsOf = function (c) { return [...(c.parents || []), ...(c.adoptedBy || [])].map(ch).filter(Boolean); };
// children of your companions and court who are not yet of your House
Game.courtWards = function () {
  return Object.values(G.chars).filter((c) => c.alive && !isAdult(c) && !c.evil && c.status === 'npc' && c.house !== G.house.name
    && this.parentsOf(c).some((p) => this.isCourtPerson(p))).sort((a, b) => a.born - b.born);
};
// Why nobody (or few) can be taken in right now, in plain words, plus who is getting close.
Game.takeInWhy = function (kind) {
  const ward = kind === 'ward';
  const people = Object.values(G.chars).filter((p) => this.isCourtPerson(p));
  const kids = [...new Set(people.flatMap((p) => p.children || []))].map(ch).filter((c) => c && c.alive && c.id !== G.mcId);
  const out = { reasons: [], soon: [] };
  if (!kids.length) {
    const n = people.filter((p) => p.alive).length;
    out.reasons.push(`Nobody in your House, Guard or court has children yet (${n} ${n === 1 ? 'person' : 'people'} counted).`);
    return out;
  }
  if (ward) {
    const own = kids.filter((c) => c.house === G.house.name).length;
    const grown = kids.filter((c) => c.house !== G.house.name && isAdult(c)).length;
    if (own) out.reasons.push(`${own} ${own === 1 ? 'child is' : 'children are'} already of your House.`);
    if (grown) out.reasons.push(`${grown} ${grown === 1 ? 'is' : 'are'} grown up: too old to be a ward (they may suit as a squire).`);
    const taken = kids.filter((c) => !isAdult(c) && c.house !== G.house.name && c.status !== 'npc').length;
    if (taken) out.reasons.push(`${taken} already ${taken === 1 ? 'lives' : 'live'} with your party or estate.`);
  } else {
    const young = kids.filter((c) => !isAdult(c));
    const old = kids.filter((c) => isAdult(c) && stageKey(c) !== 'youth');
    const serving = kids.filter((c) => isAdult(c) && c.squireOf);
    if (young.length) out.reasons.push(`${young.length} ${young.length === 1 ? 'is' : 'are'} still a child. Squires must have come of age.`);
    if (old.length) out.reasons.push(`${old.length} ${old.length === 1 ? 'is' : 'are'} past their youth: too old to start as a squire.`);
    if (serving.length) out.reasons.push(`${serving.length} already ${serving.length === 1 ? 'serves' : 'serve'} as a squire.`);
    out.soon = young.map((c) => ({ c, yrs: Math.max(1, Math.ceil(GD.RACES[c.race].maturity - age(c))) })).sort((a, b) => a.yrs - b.yrs).slice(0, 3);
  }
  return out;
};
GD.SQUIRE_COST = 50;
// young adults whose parents are of your House, party or court, and who serve no one yet
Game.squireCandidates = function () {
  const mc = ch(G.mcId);
  return Object.values(G.chars).filter((c) => c.alive && c.id !== G.mcId && !c.evil && c.status !== 'rival' && !c.squireOf
    && isAdult(c) && stageKey(c) === 'youth' && (!mc || c.id !== mc.spouse)
    && this.parentsOf(c).some((p) => p.id !== c.id && this.isCourtPerson(p)))
    .sort((a, b) => (b.house === G.house.name) - (a.house === G.house.name) || b.level - a.level);
};
Game.takeSquire = function (c) {
  const mc = ch(G.mcId);
  if (G.house.gold < GD.SQUIRE_COST) return UI.toast(`A squire's kit costs ${GD.SQUIRE_COST} gold.`);
  const joining = c.status !== 'party' && c.status !== 'household';
  if (joining && householdCount() >= GD.ESTATE[G.house.tier].household) return UI.toast('Your household is full. Improve your estate first.');
  G.house.gold -= GD.SQUIRE_COST;
  c.squireOf = mc.id;
  // the squire keeps their natural calling and trains in their liege's
  classFor(c);
  const liegeCls = classFor(mc);
  if (canLearnClass(c, liegeCls)) startTraining(c, mc, liegeCls);
  c.loyalty = Math.max(c.loyalty, 60); c.corruption = 0;
  addBond(c, mc, c.house === G.house.name ? 15 : 30);
  Equip.ensureChar(c);
  if (!Equip.worn(c).length) Equip.seedStarter(c, 1);
  c.hp = maxHp(c);
  // Squires travel with their liege as support, without taking a Guard slot.
  G.party = G.party.filter(id => id !== c.id);
  c.status = 'household';
  c.servedHouse = true;
  recordChoice('martial', 0.5, mc.id);
  chron(`${c.name} swears to serve ${mc.name} as squire (travelling at their side).`, 'good', [c.id, mc.id], 'join');
  this.after();
};

Game.research = function (c) {
  const cost = Math.max(10, 40 - G.house.up.library * 10);
  G.house.gold -= cost;
  c.lineageKnown = true;
  recordChoice('martial', -0.4, G.mcId);
  const s = GD.SECRETS[c.secret || 'common'];
  for (const k in s.bonus) c.bonus[k] += s.bonus[k];
  c.corruption += s.corruption;
  Log.add(`You research ${c.name}'s lineage: ${s.name}.`, c.secret === 'tainted' ? 'bad' : 'good');
  UI.toast(`${c.name}: ${s.name}.`);
  this.after(true);
};
Game.legitimise = function (c) {
  G.house.prestige -= 10;
  c.legit = true;
  recordChoice('open', 0.5, G.mcId); recordChoice('accept', 0.6, G.mcId);
  chron(`${c.name} is legitimised and recognised as a true child of House ${G.house.name}.`, 'good', [c.id], 'legit');
  this.after(true);
};
Game.toParty = function (c) { if (G.party.length >= 4) return; c.status = 'party'; G.party.push(c.id); this.after(true); };
Game.toHousehold = function (c) {
  if (c.id === G.mcId) return;
  c.status = 'household'; G.party = G.party.filter((id) => id !== c.id); this.after(true);
};
Game.dismiss = function (c) {
  c.status = 'npc'; c.town = randomTownIdx();
  G.party = G.party.filter((id) => id !== c.id);
  c.loyalty -= 20; c.grudge = true;
  recordChoice('open', -0.8, G.mcId);
  chron(`${c.name} was dismissed and leaves bitter.`, 'bad', [c.id], 'leave');
  this.after();
};
Game.buyGear = function (c, slot, cost) {
  // Legacy market path: upgrade weapon/armor tiers into class kit items.
  Equip.ensureChar(c);
  const kit = Equip.kitFor(c);
  const eqSlot = slot === 'weapon' ? 'hand' : slot === 'armor' ? 'body' : slot;
  const kind = kit[eqSlot];
  if (!kind) return;
  const cur = c.equip[eqSlot];
  const next = (cur ? cur.tier : 0) + 1;
  const item = Equip.makeItem(kind, next, { rollRarity: true, maxRarity: 'rare' });
  G.house.gold -= cost;
  if (cur) Equip.addToStash(cur);
  c.equip[eqSlot] = item;
  Equip.syncLegacy(c);
  this.after(true);
};
Game.buyEquipOffer = function (c, offer) {
  // Road traders still pass a generated offer. Keep the offered piece so rarity survives.
  if (!offer || !offer.item) return;
  const town = Equip.hereTown();
  const cost = offer.cost != null ? offer.cost : Equip.buyPrice(offer.item, town);
  if (G.house.gold < cost) return;
  const mc = ch(G.mcId);
  Equip.ensureChar(c);
  G.house.gold -= cost;
  const item = Equip.migrateItem(offer.item);
  Equip.addToStash(item);
  const wornBefore = c.equip[item.slot];
  const equipped = Equip.canWear(c, item) && Equip.equipItem(c, item, true);
  chron(`${mc.name} bought ${item.name} for ${c.name}.`, 'gear', [c.id, mc.id], 'gift');
  UI.toast(Equip.buyToast(item, equipped ? c : null, equipped ? wornBefore : null), item.rarity);
  this.after(true);
};
Game.buyTownItem = function (itemId, wearerId) {
  const town = Equip.hereTown();
  if (!town) return false;
  Equip.ensureTownMarket(town);
  const stockItem = town.market.stock.find((it) => it && it.id === itemId);
  if (!stockItem) return false;
  const cost = Equip.buyPrice(stockItem, town);
  if (G.house.gold < cost) return false;
  const item = Equip.takeTownItem(town, itemId);
  if (!item) return false;
  G.house.gold -= cost;
  Equip.addToStash(item);
  const wearer = ch(wearerId) || Equip.defaultWearer(item);
  let stashedOld = null;
  let worn = false;
  if (wearer && Equip.canWear(wearer, item)) {
    stashedOld = wearer.equip[item.slot];
    worn = Equip.equipItem(wearer, item, true);
  }
  const mc = ch(G.mcId);
  chron(`${mc.name} bought ${Equip.rarityInfo(item).name} ${item.name} in ${town.name}.`, 'gear', wearer ? [wearer.id, mc.id] : [mc.id], 'gift');
  UI.toast(Equip.buyToast(item, worn ? wearer : null, worn ? stashedOld : null), item.rarity);
  this.lastMarketBuy = { itemId: item.id, wearerId: worn ? wearer.id : null, worn, replaced: !!(worn && stashedOld) };
  UI.marketSel = UI.marketSel || {};
  UI.marketSel.buy = null;
  this.after(true);
  return true;
};
Game.sellStashItem = function (itemId) {
  const town = Equip.hereTown();
  if (!town) return false;
  const item = Equip.findInStash(itemId);
  if (!item) { UI.toast('Merchants buy from the House stash, not from worn gear.'); return false; }
  const price = Equip.sellPrice(item, town);
  Equip.removeFromStash(itemId);
  G.house.gold += price;
  chron(`Sold ${Equip.rarityInfo(item).name} ${item.name} in ${town.name} for ${price}g.`, 'gear', [G.mcId], 'gift');
  UI.toast(`Sold ${item.name} for ${price}g.`);
  this.after(true);
  return true;
};
Game.buyPotion = function () {
  const cost = Equip.potionPrice();
  if (G.house.gold < cost) return;
  G.house.gold -= cost;
  G.house.potions++;
  this.after(true);
};
Game.upgradeEstate = function () {
  const next = GD.ESTATE[G.house.tier + 1];
  G.house.gold -= next.cost;
  G.house.tier++;
  G.house.prestige += next.gain || 0;
  recordChoice('charity', -0.8, G.mcId);
  chron(`House ${G.house.name} raises a ${next.name}! Prestige +${next.gain}.`, 'good', [G.mcId], 'estate');
  this.after(true);
};
Game.buyUpgrade = function (k) {
  const u = GD.UPGRADES[k];
  G.house.gold -= u.cost[G.house.up[k]];
  G.house.up[k]++;
  G.house.prestige += 2;
  Log.add(`Built ${u.name} (level ${G.house.up[k]}).`, 'good');
  this.after(true);
};
Game.hireRetinue = function (cost) { G.house.gold -= cost; G.house.retinue++; Log.add('A new soldier swears to the House.', 'good'); this.after(true); };

// ---------------------------------------------------------------- after every action
Game.after = function (quiet) {
  if (G.pendingSuccession || G.pendingVictory || G.pendingSaved || G.pendingWorldEnd || G.pendingDoom) { if (TownView.open) TownView.close(); if (ChurchView.open) ChurchView.close(); if (typeof EstateView !== 'undefined' && EstateView.open) EstateView.close(); }
  if (G.pendingVictory) {
    G.pendingVictory = false;
    UI.closeAll();
    UI.endScreen({
      title: 'A Golden Age',
      text: `Through ${G.house.generation} generation(s), House ${G.house.name} has healed the land. Prosperity has reached ${Math.round(G.world.prosperity)}, and a Golden Age begins. This is the story of your line so far.`,
      actions:       act('Continue the line', () => { UI.closeModal(); this.after(); }, { cls: 'hl' }),
    });
    if (typeof Idle !== 'undefined') Idle.armContinue();
    return;
  }
  if (G.pendingSaved) {
    G.pendingSaved = false;
    UI.closeAll();
    UI.endScreen({ title: 'The World Endures', text: `${GD.VILLAIN.name} is destroyed in the year ${year()}, after ${G.house.generation} generation(s) of House ${G.house.name} and ${G.world.doom.wards} wards raised against the dark. This is the story of your line.`,
      actions: act('Live on in the saved world', () => { UI.closeModal(); this.after(); }, { cls: 'hl' }) });
    if (typeof Idle !== 'undefined') Idle.armContinue();
    return;
  }
  if (G.pendingWorldEnd) {
    G.pendingWorldEnd = false;
    deleteSave();
    UI.closeAll();
    return UI.endScreen({ title: 'The End of the World', text: `In the year ${year()}, ${GD.VILLAIN.name} unmade the world. House ${G.house.name} stood until the last, through ${G.house.generation} generation(s), with ${G.world.doom.wards} of ${GD.WARDS_NEEDED} wards raised.`,
      actions: act('Begin a new world', () => location.reload(), { cls: 'hl' }) });
  }
  if (G.pendingDoom && !Battle.active) {
    G.pendingDoom = false;
    UI.closeAll();
    if (!G.party.length || !ch(G.mcId) || !ch(G.mcId).alive) { G.pendingWorldEnd = true; G.world.doom.ended = true; return this.after(); }
    UI.modal(h('div', { class: 'title' }, h('h1', {}, 'The Thousand Years Are Over'),
      h('p', {}, `${GD.VILLAIN.name} comes forth from ${GD.VILLAIN.seat} to end the world. House ${G.house.name} must stand now, with ${G.world.doom.wards} of ${GD.WARDS_NEEDED} wards.`),
      act('Face the end', () => { UI.closeModal(); this.finalBattle(true); }, { cls: 'hl' })), { locked: true });
    if (typeof Idle !== 'undefined') Idle.armContinue();
    return;
  }
  TownView.sync();
  ChurchView.sync();
  if (G.pendingSuccession) {
    G.newsQueue = []; // succession timeline covers the same events
    return this.succession();
  }
  const q = G.world.doom && G.world.doom.quest;
  if(q?.type==='beacon')describeBeaconQuest(q);
  if (q && q.type === 'champion' && G.party.map(ch).some((c) => c && c.level >= q.count)) completeQuest();
  if (G.world.doom && !G.world.doom.quest && !G.world.doom.ended) newQuest();
  UI.refresh();
  if (!quiet && !Battle.active && G.newsQueue && G.newsQueue.length) {
    return UI.showNews(() => { if (!quiet) saveGame(); UI.refresh(); this.flushHeirToast(); });
  }
  if (!quiet) saveGame();
  this.flushHeirToast();
};
Game.flushHeirToast = function () {
  if (!G || !G.pendingHeirToast || UI.modalStack.length || Battle.active) return;
  G.pendingHeirToast = false;
  const heir = ch(G.mcId);
  const n = (this.inheritedGear || []).length || G.pendingHeirCount || 0;
  if (heir && n) UI.toast(`${heir.name} leads House ${G.house.name}. ${n} pieces wait in the House stash.`);
  UI.updateChip();
};

// The head of House is dead: no choosing, no regency. The heir is named by
// custom (the designated heir, else the eldest of the blood) and the years turn.
Game.succession = function () {
  const dead = ch(G.mcId);
  UI.closeAll();
  if (!heirCandidates().length) return this.lineEnd(dead);
  const named = heirCandidates().find((x) => x.c.id === G.heirId) || heirCandidates()[0];
  const inherited = Equip.inheritHeadGear(dead, named && named.c);
  this.inheritedGear = inherited;
  const startYear = year();
  const before = {};
  const watch = new Set();
  const note = (c) => { if (c && !before[c.id]) { before[c.id] = snapshot(c); watch.add(c.id); } };
  heirCandidates().slice(0, 2).forEach((x) => note(x.c));
  G.party.map(ch).forEach(note);
  skipPeople().filter((c) => c.house === G.house.name).forEach(note);
  skipPeople().forEach(note);
  let events = [];
  let heir = null;
  let lineEnded = false;
  for (let guard = 0; guard < 8; guard++) {
    const cands = heirCandidates();
    if (!cands.length) { lineEnded = true; break; }
    const next = (cands.find((x) => x.c.id === G.heirId) || cands[0]).c;
    note(next);
    heir = next;
    const res = performTimeskip(heir);
    events = events.concat(res.events);
    if (!res.heirDied) break;
  }
  const people = [...watch].map(ch).filter(Boolean)
    .sort((a, b) => (b.id === heir.id) - (a.id === heir.id) || (b.house === G.house.name) - (a.house === G.house.name) || a.born - b.born)
    .slice(0, 10);
  G.mode = 'world';
  saveGame();
  const inheritEvents = (this.inheritedGear || []).map((it) => ({
    year: startYear, day: G.day, kind: 'gear', type: 'gear',
    text: `${heir.name} inherited ${dead.name}'s ${Equip.rarityInfo(it).name} ${it.name}.`,
    ids: [heir.id, dead.id],
  }));
  UI.timeline({ dead, heir, startYear, endYear: year(), events: inheritEvents.concat(events), before, people: people.map((c) => c.id), lineEnded, inherited: this.inheritedGear || [] }, () => {
    UI.yearsTurnYear = null;
    if (lineEnded) return this.lineEnd(dead);
    Render.camInit = false;
    G.pendingHeirStash = !!(this.inheritedGear && this.inheritedGear.length);
    G.pendingHeirCount = (this.inheritedGear || []).length;
    G.pendingHeirToast = G.pendingHeirStash;
    const next = () => {
      if (!spouseOf(heir) && isAdult(heir)) this.choosePartner(false);
      else this.after();
    };
    this.showHeirHandover(heir, next);
  });
};

Game.showHeirHandover = function (heir, next) {
  const locked = (this.inheritedGear || []).filter((it) => Equip.isRarePlus(it) && heir && !Equip.canWear(heir, it));
  if (!heir || !locked.length) return next();
  const cls = classOf(heir).name;
  const lines = locked.map((it) => `${heir.name} cannot wear ${Equip.rarityInfo(it).name} ${it.name}. It stays in the House stash.`);
  const go = () => { UI.closeModal(); next(); };
  UI.modal([
    h('p', {}, `${heir.name} leads as ${cls}.`),
    ...lines.map((text) => h('p', {}, text)),
    act('Continue', go, { cls: 'hl' }),
  ], { title: 'House stash', locked: true, tray: { kind: 'handover', title: 'House stash', action: { label: 'Continue', run: go } } });
  if (typeof Idle !== 'undefined') Idle.armContinue();
};

Game.lineEnd = function (dead) {
  deleteSave();
  UI.closeAll();
  UI.endScreen({
    title: 'The Line Ends',
    text: `${dead.name} died (${dead.cause}) and no one of the blood remains. House ${G.house.name} lasted ${G.house.generation} generation(s), from ${START_YEAR} to ${year()}. This is its story.`,
    actions: act('Found a new House', () => location.reload(), { cls: 'hl' }),
  });
};

window.addEventListener('load', () => Game.boot());
