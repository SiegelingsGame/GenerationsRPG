// Equipment slots, class-based kits, house stash, and try-on helpers.
// UI chrome comes from Kasaya's Frames (see assets/ui/).
'use strict';

GD.EQ_SLOTS = {
  head:    { name: 'Head',     empty: 'slot-helm',     order: 0 },
  neck:    { name: 'Neck',     empty: 'slot-neck',     order: 1 },
  body:    { name: 'Body',     empty: 'slot-armour',   order: 2 },
  hand:    { name: 'Hand',     empty: 'shop-weapons',  order: 3 },
  offhand: { name: 'Off-hand', empty: 'slot-bracelet', order: 4 },
  feet:    { name: 'Feet',     empty: 'slot-boot',     order: 5 },
  ring:    { name: 'Ring',     empty: 'slot-ring',     order: 6 },
};

// What each class wears. Martial classes take armour / helms / boots;
// casters and bards take robes / crowns / shoes; rangers take leather / hoods.
GD.CLASS_KIT = {
  warrior:   { head: 'helm',  body: 'armor',   hand: 'blade', offhand: 'shield', feet: 'boots', neck: 'amulet', ring: 'ring' },
  berserker: { head: 'helm',  body: 'armor',   hand: 'axe',   offhand: null,     feet: 'boots', neck: 'amulet', ring: 'ring' },
  sorcerer:  { head: 'crown', body: 'robe',    hand: 'orb',   offhand: null,     feet: 'shoes', neck: 'amulet', ring: 'ring' },
  priest:    { head: 'crown', body: 'robe',    hand: 'staff', offhand: null,     feet: 'shoes', neck: 'amulet', ring: 'ring' },
  bard:      { head: 'crown', body: 'robe',    hand: 'lute',  offhand: null,     feet: 'shoes', neck: 'amulet', ring: 'ring' },
  knight:    { head: 'helm',  body: 'armor',   hand: 'lance', offhand: 'shield', feet: 'boots', neck: 'amulet', ring: 'ring' },
  ranger:    { head: 'hood',  body: 'leather', hand: 'bow',   offhand: null,     feet: 'boots', neck: 'amulet', ring: 'ring' },
  thief:     { head: 'hood',  body: 'leather', hand: 'dagger', offhand: null,    feet: 'boots', neck: 'amulet', ring: 'ring' },
  noble:     { head: 'crown', body: 'armor',   hand: 'banner', offhand: null,    feet: 'boots', neck: 'amulet', ring: 'ring' },
  warlock:   { head: 'crown', body: 'robe',    hand: 'orb',   offhand: null,     feet: 'shoes', neck: 'amulet', ring: 'ring' },
};

// Item kinds: slot, icon glyph, combat bonuses by tier (1–5), and display names.
GD.ITEM_KINDS = {
  helm:    { slot: 'head', icon: 'helm', weapon: null, names: ['Iron Cap', 'Steel Helm', 'Fine Helm', 'Masterwork Helm', 'Mythril Helm'],
             atk: [0, 0, 0, 0, 0], def: [1, 2, 3, 4, 6], mag: [0, 0, 0, 0, 0] },
  crown:   { slot: 'head', icon: 'helm', weapon: null, names: ['Copper Circlet', 'Silver Circlet', 'Gold Crown', 'Arcane Crown', 'Star Crown'],
             atk: [0, 0, 0, 0, 0], def: [0, 1, 1, 2, 3], mag: [1, 2, 3, 5, 7] },
  hood:    { slot: 'head', icon: 'helm', weapon: null, names: ['Cloth Hood', 'Scout Hood', 'Ranger Hood', 'Shadow Hood', 'Wind Hood'],
             atk: [0, 0, 1, 1, 2], def: [0, 1, 2, 3, 4], mag: [0, 0, 0, 0, 0] },
  armor:   { slot: 'body', icon: 'armor', weapon: null, names: ['Iron Armour', 'Steel Armour', 'Fine Armour', 'Masterwork Armour', 'Mythril Armour'],
             atk: [0, 0, 0, 0, 0], def: [1, 3, 5, 8, 12], mag: [0, 0, 0, 0, 0] },
  robe:    { slot: 'body', icon: 'armor', weapon: null, names: ['Cloth Robe', 'Adept Robe', 'Mystic Robe', 'Archmage Robe', 'Starweave Robe'],
             atk: [0, 0, 0, 0, 0], def: [0, 1, 2, 3, 5], mag: [1, 3, 5, 8, 12] },
  leather: { slot: 'body', icon: 'armor', weapon: null, names: ['Hide Jerkin', 'Hardened Leather', 'Studded Leather', 'Masterwork Hide', 'Drakehide'],
             atk: [0, 0, 1, 2, 3], def: [1, 2, 4, 6, 9], mag: [0, 0, 0, 0, 0] },
  blade:   { slot: 'hand', icon: 'sword', weapon: 'shield', names: ['Iron Blade', 'Steel Blade', 'Fine Blade', 'Masterwork Blade', 'Mythril Blade'],
             atk: [2, 4, 7, 11, 16], def: [0, 0, 0, 0, 0], mag: [0, 0, 0, 0, 0] },
  axe:     { slot: 'hand', icon: 'sword', weapon: 'axe', names: ['Iron Axe', 'Steel Axe', 'Fine Axe', 'Masterwork Axe', 'Mythril Axe'],
             atk: [2, 5, 8, 12, 17], def: [0, 0, 0, 0, 0], mag: [0, 0, 0, 0, 0] },
  lance:   { slot: 'hand', icon: 'sword', weapon: 'lance', names: ['Iron Lance', 'Steel Lance', 'Fine Lance', 'Masterwork Lance', 'Mythril Lance'],
             atk: [2, 4, 7, 11, 16], def: [1, 1, 2, 2, 3], mag: [0, 0, 0, 0, 0] },
  bow:     { slot: 'hand', icon: 'bow', weapon: 'bow', names: ['Yew Bow', 'Ash Bow', 'Fine Bow', 'Masterwork Bow', 'Wind Bow'],
             atk: [2, 4, 7, 11, 16], def: [0, 0, 0, 0, 0], mag: [0, 0, 0, 0, 0] },
  dagger:  { slot: 'hand', icon: 'sword', weapon: 'dagger', names: ['Iron Dagger', 'Steel Dagger', 'Fine Dagger', 'Masterwork Dagger', 'Mythril Dagger'],
             atk: [2, 4, 7, 11, 16], def: [0, 0, 0, 0, 0], mag: [0, 0, 0, 0, 0] },
  banner:  { slot: 'hand', icon: 'sword', weapon: 'banner', names: ['House Pennant', 'War Banner', 'Fine Standard', 'Masterwork Banner', 'Heirloom Banner'],
             atk: [1, 2, 3, 5, 7], def: [0, 1, 1, 2, 3], mag: [0, 0, 1, 1, 2] },
  staff:   { slot: 'hand', icon: 'staff', weapon: 'staff', names: ['Oak Staff', 'Ash Staff', 'Runed Staff', 'Archstaff', 'Star Staff'],
             atk: [1, 2, 3, 4, 6], def: [0, 0, 0, 0, 0], mag: [2, 4, 7, 11, 16] },
  orb:     { slot: 'hand', icon: 'staff', weapon: 'orb', names: ['Glass Orb', 'Crystal Orb', 'Arcane Orb', 'Master Orb', 'Void Orb'],
             atk: [0, 1, 2, 3, 4], def: [0, 0, 0, 0, 0], mag: [2, 5, 8, 12, 17] },
  lute:    { slot: 'hand', icon: 'sword', weapon: 'lute', names: ['Pine Lute', 'Maple Lute', 'Fine Lute', 'Masterwork Lute', 'Songwood Lute'],
             atk: [1, 2, 3, 5, 7], def: [0, 0, 0, 0, 0], mag: [1, 3, 5, 8, 11] },
  shield:  { slot: 'offhand', icon: 'armor', weapon: 'shield', names: ['Wooden Shield', 'Iron Shield', 'Steel Shield', 'Masterwork Shield', 'Mythril Shield'],
             atk: [0, 0, 0, 0, 0], def: [1, 2, 4, 6, 9], mag: [0, 0, 0, 0, 0] },
  boots:   { slot: 'feet', icon: 'boots', weapon: null, names: ['Leather Boots', 'Studded Boots', 'Steel Boots', 'Masterwork Boots', 'Mythril Boots'],
             atk: [0, 0, 0, 0, 0], def: [0, 1, 2, 3, 4], mag: [0, 0, 0, 0, 0] },
  shoes:   { slot: 'feet', icon: 'boots', weapon: null, names: ['Cloth Shoes', 'Soft Shoes', 'Embroidered Shoes', 'Silk Shoes', 'Starweave Shoes'],
             atk: [0, 0, 0, 0, 0], def: [0, 0, 1, 1, 2], mag: [0, 1, 1, 2, 3] },
  amulet:  { slot: 'neck', icon: 'necklace', weapon: null, names: ['Copper Amulet', 'Silver Amulet', 'Gold Amulet', 'Runed Amulet', 'Heirloom Amulet'],
             atk: [0, 0, 0, 1, 1], def: [0, 0, 1, 1, 2], mag: [0, 1, 2, 3, 5] },
  ring:    { slot: 'ring', icon: 'ring', weapon: null, names: ['Copper Ring', 'Silver Ring', 'Gold Ring', 'Runed Ring', 'Mythril Ring'],
             atk: [0, 0, 1, 1, 2], def: [0, 0, 0, 1, 1], mag: [0, 1, 1, 2, 3] },
};

GD.ITEM_ICON_ORDER = ['sword', 'bow', 'staff', 'helm', 'armor', 'legs', 'necklace', 'glove', 'ring', 'gem', 'boots'];

const Equip = {
  _seq: 1,
  uiReady: false,
  images: {},
};

Equip.loadUi = function () {
  if (this.uiReady) return;
  const files = [
    'slot-helm', 'slot-armour', 'slot-boot', 'slot-bracelet', 'slot-neck', 'slot-ring', 'slot-legs',
    'slot-brown', 'slot-empty', 'slots-grid', 'inventory-panel', 'item-describe', 'item-icons',
    'shop-weapons', 'shop-armors', 'confirm', 'x', 'select', 'hotbar',
  ];
  for (const key of files) {
    const img = new Image();
    img.src = `assets/ui/${key}.png`;
    this.images[key] = img;
  }
  this.uiReady = true;
};

Equip.img = function (key) { return this.images[key] || null; };

Equip.emptyEquip = function () {
  return { head: null, neck: null, body: null, hand: null, offhand: null, feet: null, ring: null };
};

Equip.rarityInfo = function (itemOrKey) {
  const key = typeof itemOrKey === 'string' ? itemOrKey : (itemOrKey && itemOrKey.rarity) || 'common';
  return GD.RARITY[key] || GD.RARITY.common;
};

Equip.rarityColor = function (item) { return this.rarityInfo(item).color; };

Equip.rarityOrder = function (itemOrKey) {
  const key = typeof itemOrKey === 'string' ? itemOrKey : (itemOrKey && itemOrKey.rarity) || 'common';
  return (GD.RARITY[key] || GD.RARITY.common).order;
};

Equip.isRarePlus = function (item) { return this.rarityOrder(item) >= 2; };

Equip.bestRarity = function (items) {
  let best = 'common';
  for (const it of items || []) {
    if (it && this.rarityOrder(it) > this.rarityOrder(best)) best = it.rarity;
  }
  return best;
};

Equip.fightPiece = function (c) {
  this.ensureChar(c);
  const pieces = this.worn(c).filter((it) => this.isRarePlus(it));
  pieces.sort((a, b) => this.rarityOrder(b) - this.rarityOrder(a) || ((b.affixes || []).length - (a.affixes || []).length));
  return { piece: pieces[0] || null, extra: Math.max(0, pieces.length - 1) };
};

Equip.stallFavor = function (stock) {
  const counts = {};
  for (const it of stock || []) {
    if (!it || !it.kind) continue;
    counts[it.kind] = (counts[it.kind] || 0) + 1;
  }
  const ranked = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  if (!ranked.length || ranked[0][1] < 2) return '';
  if (ranked[1] && ranked[1][1] === ranked[0][1]) return '';
  const kind = GD.ITEM_KINDS[ranked[0][0]];
  const word = kind && kind.slot === 'hand' ? 'blades' : kind && kind.slot === 'body' ? 'armour' : kind && kind.slot === 'head' ? 'helms' : kind && kind.slot === 'feet' ? 'boots' : ranked[0][0] + 's';
  return `This stall favors ${word}`;
};

Equip.migrateItem = function (item) {
  if (!item) return item;
  if (!item.rarity || !GD.RARITY[item.rarity]) item.rarity = 'common';
  if (!Array.isArray(item.affixes)) item.affixes = [];
  if (item.rarity === 'common' || item.rarity === 'uncommon') item.affixes = [];
  return item;
};

Equip.rollRarity = function (opts = {}) {
  if (opts.rarity && GD.RARITY[opts.rarity]) return opts.rarity;
  const era = (G && G.world && G.world.era && G.world.era.type) || 'peace';
  const size = opts.townSize || 2;
  const w = { common: 62, uncommon: 26, rare: 9, epic: 2.4, legendary: 0 };
  if (era === 'golden') { w.rare += 6; w.epic += 2; w.uncommon += 4; w.common -= 10; }
  if (era === 'war') { w.rare += 2; }
  if (era === 'famine') { w.common += 10; w.rare = Math.max(2, w.rare - 4); w.epic = Math.max(0.4, w.epic - 1); }
  if (size >= 4) { w.rare += 3; w.epic += 1.2; }
  if (opts.allowLegendary && size >= 4) w.legendary = era === 'golden' ? 1.2 : 0.45;
  if (opts.maxRarity) {
    const cap = GD.RARITY_ORDER.indexOf(opts.maxRarity);
    for (const k of GD.RARITY_ORDER) if (GD.RARITY_ORDER.indexOf(k) > cap) w[k] = 0;
  }
  return R.weighted(w);
};

Equip.primaryStat = function (item) {
  if ((item.atk || 0) >= (item.def || 0) && (item.atk || 0) >= (item.mag || 0) && item.atk) return 'atk';
  if ((item.mag || 0) > (item.def || 0) && item.mag) return 'mag';
  if (item.def) return 'def';
  if (item.mag) return 'mag';
  return 'atk';
};

Equip.affixPool = function () {
  return [
    { key: 'atk', n: 1, fight: true },
    { key: 'def', n: 1, fight: true },
    { key: 'mag', n: 1, fight: true },
    { key: 'str', n: 1, fight: true },
    { key: 'agi', n: 1, fight: true },
    { key: 'int', n: 1, fight: true },
    { key: 'wil', n: 1, fight: true },
    { key: 'vit', n: 1, fight: true },
    { key: 'undead', n: 8, fight: true },
    { key: 'venom', n: 1, fight: true },
    { key: 'crit', n: 6, fight: true },
    { key: 'focus', n: 1, fight: true },
    { key: 'prestige', n: 1, fight: false },
  ];
};

Equip.affixText = function (aff) {
  if (!aff) return '';
  if (aff.key === 'undead') return `+${aff.n}% vs undead`;
  if (aff.key === 'venom') return 'Venom on hit';
  if (aff.key === 'crit') return `+${aff.n}% crit`;
  if (aff.key === 'focus') return '+1 focus';
  if (aff.key === 'prestige') return '+prestige on deeds';
  if (STATS.includes(aff.key)) return `+${aff.n} ${STAT_NAMES[aff.key]}`;
  return `+${aff.n} ${aff.key}`;
};

Equip.rollAffixes = function (item, rarity) {
  const pool = this.affixPool().slice();
  const take = () => {
    if (!pool.length) return null;
    const i = R.int(0, pool.length - 1);
    return pool.splice(i, 1)[0];
  };
  const fight = () => {
    const opts = pool.filter((a) => a.fight);
    if (!opts.length) return take();
    const pick = R.pick(opts);
    pool.splice(pool.indexOf(pick), 1);
    return { key: pick.key, n: pick.n };
  };
  const out = [];
  if (rarity === 'rare') out.push(fight());
  else if (rarity === 'epic') {
    if (R.chance(0.35)) {
      const strong = fight();
      if (strong.key === 'atk' || strong.key === 'def' || strong.key === 'mag' || STATS.includes(strong.key)) strong.n = 2;
      if (strong.key === 'undead') strong.n = 12;
      if (strong.key === 'crit') strong.n = 10;
      out.push(strong);
      if (R.chance(0.5)) out.push({ key: 'prestige', n: 1 });
    } else {
      out.push(fight());
      out.push(fight());
    }
  } else if (rarity === 'legendary') {
    const a = fight();
    if (a.key === 'atk' || a.key === 'def' || a.key === 'mag') a.n = 2;
    out.push(a);
    out.push(fight());
  }
  return out.filter(Boolean);
};

Equip.legendaryName = function (kind, tier) {
  const names = {
    blade: ['Oathkeeper', 'Widowmaker', 'King\'s Fang'],
    axe: ['Skullsplitter', 'Oakbane'],
    lance: ['Dawn Rider', 'Marchpike'],
    bow: ['Windcutter', 'Ash Vigil'],
    dagger: ['Nightkiss', 'Quiet Mercy'],
    staff: ['Hearthstar', 'Root of Years'],
    orb: ['Second Moon', 'Pale Choir'],
    lute: ['Last Light', 'House Chord'],
    banner: ['Unbroken Standard', 'Marrow Flag'],
    armor: ['Hearthguard Plate', 'Lion Mail'],
    robe: ['Starweave Mantle', 'Vigil Robe'],
    leather: ['Drakewind Coat', 'Stalker Hide'],
    helm: ['Crown of the Ford', 'Watchhelm'],
    crown: ['Circlet of Names', 'Quiet Crown'],
    hood: ['Shade Hood', 'Road Hood'],
    shield: ['Door of the House', 'Bulwark of Ash'],
    boots: ['Long Road', 'Marchers'],
    shoes: ['Soft Vigil', 'Chapel Steps'],
    amulet: ['Founder\'s Knot', 'Bloodstone'],
    ring: ['Oath Ring', 'Heir Signet'],
  };
  const list = names[kind] || ['Named Relic'];
  return `${R.pick(list)}`;
};

Equip.applyAffixStats = function (item) {
  for (const aff of item.affixes || []) {
    if (aff.key === 'atk' || aff.key === 'def' || aff.key === 'mag') item[aff.key] = (item[aff.key] || 0) + (aff.n || 0);
  }
};

Equip.makeItem = function (kind, tier, o = {}) {
  const k = GD.ITEM_KINDS[kind];
  if (!k) return null;
  const t = clamp(tier | 0, 1, 5);
  const id = o.id || (`it${Date.now().toString(36)}_${Equip._seq++}`);
  const rarity = o.rarity && GD.RARITY[o.rarity] ? o.rarity : (o.rollRarity ? this.rollRarity(o) : 'common');
  const item = {
    id, kind, tier: t, slot: k.slot,
    name: o.name || (rarity === 'legendary' ? this.legendaryName(kind, t) : k.names[t - 1]),
    atk: k.atk[t - 1], def: k.def[t - 1], mag: k.mag[t - 1],
    weapon: k.weapon || null,
    icon: k.icon,
    rarity,
    affixes: Array.isArray(o.affixes) ? o.affixes.map((a) => ({ key: a.key, n: a.n })) : [],
  };
  if (rarity === 'uncommon' && !o.affixes) {
    const key = this.primaryStat(item);
    item[key] = (item[key] || 0) + 1;
  }
  if ((rarity === 'rare' || rarity === 'epic' || rarity === 'legendary') && !item.affixes.length) {
    item.affixes = this.rollAffixes(item, rarity);
  }
  this.applyAffixStats(item);
  return item;
};

// Creation-preview portraits are lightweight stubs without parents/base/gear.
Equip.isChar = function (c) { return !!(c && c.base && Array.isArray(c.parents)); };

Equip.kitFor = function (c) {
  if (!this.isChar(c)) return GD.CLASS_KIT[(c && c.cls) || 'warrior'] || GD.CLASS_KIT.warrior;
  return GD.CLASS_KIT[classFor(c)] || GD.CLASS_KIT.warrior;
};

Equip.canWear = function (c, item) {
  if (!item || !this.isChar(c)) return false;
  const kit = this.kitFor(c);
  const allowed = kit[item.slot];
  if (item.slot === 'neck' || item.slot === 'ring') return true;
  if (!allowed) return false;
  return allowed === item.kind;
};

Equip.ensureChar = function (c) {
  if (!this.isChar(c)) return;
  if (!c.equip) c.equip = this.emptyEquip();
  for (const slot of Object.keys(GD.EQ_SLOTS)) if (!(slot in c.equip)) c.equip[slot] = null;
  // Migrate legacy gear.weapon / gear.armor into equipped items once.
  if (!c._eqMigrated) {
    c._eqMigrated = true;
    const kit = this.kitFor(c);
    if (!c.equip.hand && c.gear && c.gear.weapon > 0 && kit.hand) {
      c.equip.hand = this.makeItem(kit.hand, c.gear.weapon);
    }
    if (!c.equip.body && c.gear && c.gear.armor > 0 && kit.body) {
      c.equip.body = this.makeItem(kit.body, c.gear.armor);
    }
    if (!c.equip.offhand && kit.offhand === 'shield' && c.gear && c.gear.armor > 0) {
      c.equip.offhand = this.makeItem('shield', Math.max(1, c.gear.armor - 1));
    }
  }
  for (const slot of Object.keys(GD.EQ_SLOTS)) this.migrateItem(c.equip[slot]);
  this.syncLegacy(c);
};

Equip.ensureHouse = function () {
  if (!G || !G.house) return;
  if (!Array.isArray(G.house.stash)) G.house.stash = [];
  G.house.stash = G.house.stash.filter(Boolean).map((it) => this.migrateItem(it));
  for (const c of Object.values(G.chars || {})) this.ensureChar(c);
  if (G.world && Array.isArray(G.world.towns)) {
    for (const town of G.world.towns) this.ensureTownMarket(town);
  }
};

Equip.syncLegacy = function (c) {
  // Keep gear.weapon / gear.armor in sync so older combat and market code still works.
  c.gear = c.gear || { weapon: 0, armor: 0 };
  c.gear.weapon = c.equip && c.equip.hand ? c.equip.hand.tier : 0;
  c.gear.armor = c.equip && c.equip.body ? c.equip.body.tier : 0;
};

Equip.worn = function (c) {
  this.ensureChar(c);
  if (!c || !c.equip) return [];
  return Object.values(c.equip).filter(Boolean);
};

Equip.bonus = function (c, key) {
  this.ensureChar(c);
  let n = 0;
  for (const it of this.worn(c)) n += it[key] || 0;
  return n;
};

Equip.affixBonus = function (c, key) {
  this.ensureChar(c);
  let n = 0;
  for (const it of this.worn(c)) {
    for (const aff of it.affixes || []) if (aff.key === key) n += aff.n || 0;
  }
  return n;
};

Equip.statBonus = function (c, key) {
  return this.affixBonus(c, key);
};

Equip.defaultWearer = function (item) {
  const head = typeof ch === 'function' ? ch(G.mcId) : null;
  if (head && this.canWear(head, item)) return head;
  return (G.party || []).map(ch).find((c) => c && this.canWear(c, item)) || null;
};

Equip.buyToast = function (item, wearer, old) {
  if (wearer && this.canWear(wearer, item)) {
    const worn = `${wearer.name} wears ${this.rarityInfo(item).name} ${item.name}.`;
    return old ? `${wearer.name} wears ${item.name}. ${old.name} went to the House stash.` : worn;
  }
  return `${item.name} went to the House stash.`;
};

Equip.weaponLook = function (c) {
  this.ensureChar(c);
  if (c.equip.hand && c.equip.hand.weapon) return c.equip.hand.weapon;
  if (c.equip.offhand && c.equip.offhand.weapon === 'shield' && !c.equip.hand) return 'shield';
  return (GD.CLASSES[classFor(c)] || {}).weapon || 'sword';
};

Equip.bodyStyle = function (c) {
  this.ensureChar(c);
  const body = c.equip.body;
  if (!body) return null;
  if (body.kind === 'robe') return 'robe';
  if (body.kind === 'leather') return 'leather';
  return 'armor';
};

Equip.headStyle = function (c) {
  this.ensureChar(c);
  const head = c.equip.head;
  return head ? head.kind : null;
};

Equip.itemDesc = function (item) {
  if (!item) return '';
  this.migrateItem(item);
  const bits = [this.rarityInfo(item).name];
  if (item.atk) bits.push(`+${item.atk} atk`);
  if (item.def) bits.push(`+${item.def} def`);
  if (item.mag) bits.push(`+${item.mag} mag`);
  for (const aff of item.affixes || []) {
    if (aff.key === 'atk' || aff.key === 'def' || aff.key === 'mag') continue;
    bits.push(this.affixText(aff));
  }
  bits.push(`tier ${item.tier}`);
  return bits.join(' · ');
};

Equip.slotLabel = function (c, slot) {
  const kit = this.kitFor(c);
  const kind = kit[slot];
  if (!kind) return GD.EQ_SLOTS[slot].name;
  const names = {
    helm: 'Helm', crown: 'Crown', hood: 'Hood',
    armor: 'Armour', robe: 'Robes', leather: 'Leather',
    blade: 'Blade', axe: 'Axe', lance: 'Lance', bow: 'Bow', dagger: 'Dagger', banner: 'Banner', staff: 'Staff', orb: 'Orb', lute: 'Lute',
    shield: 'Shield', boots: 'Boots', shoes: 'Shoes', amulet: 'Amulet', ring: 'Ring',
  };
  return names[kind] || GD.EQ_SLOTS[slot].name;
};

Equip.findInStash = function (id) {
  this.ensureHouse();
  return G.house.stash.find((it) => it && it.id === id) || null;
};

Equip.removeFromStash = function (id) {
  this.ensureHouse();
  const i = G.house.stash.findIndex((it) => it && it.id === id);
  if (i < 0) return null;
  return G.house.stash.splice(i, 1)[0];
};

Equip.addToStash = function (item) {
  if (!item) return;
  this.ensureHouse();
  G.house.stash.push(item);
};

Equip.unequip = function (c, slot) {
  this.ensureChar(c);
  const it = c.equip[slot];
  if (!it) return null;
  c.equip[slot] = null;
  this.addToStash(it);
  this.syncLegacy(c);
  return it;
};

Equip.equipItem = function (c, item, fromStash = true) {
  this.ensureChar(c);
  if (!item || !this.canWear(c, item)) return false;
  const slot = item.slot;
  if (fromStash) {
    const got = this.removeFromStash(item.id);
    if (!got) return false;
    item = got;
  }
  if (c.equip[slot]) this.addToStash(c.equip[slot]);
  c.equip[slot] = item;
  this.syncLegacy(c);
  return true;
};

Equip.tryOverlay = function (c, tryItem) {
  // Return a shallow equip map with tryItem previewed in its slot.
  this.ensureChar(c);
  const overlay = { ...c.equip };
  if (tryItem && this.canWear(c, tryItem)) overlay[tryItem.slot] = tryItem;
  return overlay;
};

Equip.marketOffers = function (c, maxTier) {
  this.ensureChar(c);
  const kit = this.kitFor(c);
  const offers = [];
  for (const slot of Object.keys(GD.EQ_SLOTS)) {
    const kind = kit[slot];
    if (!kind) continue;
    const worn = c.equip[slot];
    const next = (worn ? worn.tier : 0) + 1;
    if (next > maxTier) continue;
    const item = this.makeItem(kind, next, { rollRarity: true, maxRarity: 'rare' });
    offers.push({ slot, kind, item, cost: this.buyPrice(item) });
  }
  return offers;
};

Equip.seedStarter = function (c, tier) {
  // Give a new recruit / highborn a basic kit matching their class.
  this.ensureChar(c);
  const kit = this.kitFor(c);
  const t = clamp(tier | 0, 0, 5);
  if (t <= 0) return;
  if (kit.hand && !c.equip.hand) c.equip.hand = this.makeItem(kit.hand, t);
  if (kit.body && !c.equip.body) c.equip.body = this.makeItem(kit.body, t);
  if (kit.head && t >= 2 && !c.equip.head) c.equip.head = this.makeItem(kit.head, t - 1);
  if (kit.feet && t >= 2 && !c.equip.feet) c.equip.feet = this.makeItem(kit.feet, Math.max(1, t - 1));
  if (kit.offhand && t >= 1 && !c.equip.offhand) c.equip.offhand = this.makeItem(kit.offhand, Math.max(1, t - 1));
  this.syncLegacy(c);
};

Equip.iconIndex = function (item) {
  if (!item) return -1;
  const icon = item.icon || (GD.ITEM_KINDS[item.kind] || {}).icon;
  return GD.ITEM_ICON_ORDER.indexOf(icon);
};

Equip.drawIcon = function (ctx, item, x, y, size = 28) {
  const img = this.img('item-icons');
  const idx = this.iconIndex(item);
  if (!img || !img.complete || img.naturalWidth <= 0 || idx < 0) {
    ctx.fillStyle = '#c8b58a';
    ctx.font = `${Math.round(size * 0.45)}px serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText((item && item.name || '?').slice(0, 1), x + size / 2, y + size / 2);
    return;
  }
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(img, idx * 32, 0, 32, 32, x, y, size, size);
  ctx.restore();
};

Equip.maxShopTier = function () {
  if (!G || !G.house) return 2;
  return Math.min(GD.GEAR.length, 2 + G.house.up.armory + Math.floor(G.house.tier / 2));
};

Equip.slotCostMult = function (slot) {
  return slot === 'body' ? 1.1 : slot === 'hand' ? 1 : slot === 'offhand' ? 0.7 : slot === 'head' || slot === 'feet' ? 0.55 : 0.4;
};

Equip.baseValue = function (item) {
  if (!item) return 10;
  const base = GD.GEAR[item.tier - 1] ? GD.GEAR[item.tier - 1].cost : 40 * item.tier * item.tier;
  const rarityMult = { common: 1, uncommon: 1.25, rare: 1.7, epic: 2.3, legendary: 3.2 }[item.rarity] || 1;
  return Math.max(8, Math.round(base * this.slotCostMult(item.slot) * rarityMult));
};

Equip.priceMods = function (town) {
  const era = (G.world.era && G.world.era.type) || 'peace';
  let buy = 1;
  if (era === 'famine') buy *= 1.18;
  if (era === 'war') buy *= 1.1;
  if (era === 'golden') buy *= 0.9;
  if (era === 'abundance') buy *= 0.95;
  const prosp = G.world.prosperity || 30;
  buy *= clamp(1.08 - prosp / 500, 0.92, 1.08);
  const rep = typeof reputation === 'function' ? reputation() : 0;
  buy *= clamp(1 - rep * 0.08, 0.9, 1.12);
  if (town && town.size >= 4) buy *= 1.04;
  return { buy: clamp(buy, 0.78, 1.38), sell: 0.42 };
};

Equip.buyPrice = function (item, town) {
  const mods = this.priceMods(town || this.hereTown());
  return Math.max(6, Math.round(this.baseValue(item) * mods.buy));
};

Equip.sellPrice = function (item, town) {
  const mods = this.priceMods(town || this.hereTown());
  const buy = this.buyPrice(item, town);
  return Math.max(2, Math.min(buy - 1, Math.round(this.baseValue(item) * mods.sell * (2 - mods.buy))));
};

Equip.potionPrice = function () {
  const era = (G.world.era && G.world.era.type) || 'peace';
  if (era === 'famine') return 35;
  if (era === 'war') return 28;
  if (era === 'golden') return 22;
  return 25;
};

Equip.priceReason = function (town) {
  const bits = [];
  const era = (G.world.era && G.world.era.type) || 'peace';
  if (era === 'famine') bits.push('Famine prices');
  else if (era === 'war') bits.push('War prices');
  else if (era === 'golden') bits.push('Golden Age plenty');
  else if (era === 'abundance') bits.push('Abundance prices');
  else bits.push('Peace prices');
  const info = typeof reputationInfo === 'function' ? reputationInfo() : { name: 'Unknown' };
  if (info && info.name && info.name !== 'Unknown') bits.push(`${info.name} House`);
  if (town) bits.push(`${GD.TOWN_SIZES[town.size] || 'Town'} smith, tier ${this.maxShopTier()}`);
  return bits.join(' · ');
};

Equip.hereTown = function () {
  if (!G || !G.world) return null;
  if (typeof TownView !== 'undefined' && TownView.open && TownView.town) return TownView.town;
  const t = tileAt(G.pos.x, G.pos.y);
  if (t && t.feature === 'town' && t.townIdx != null) return G.world.towns[t.townIdx];
  const live = (G.world.towns || []).filter((x) => x && !x.fallen);
  if (!live.length) return null;
  return live.slice().sort((a, b) => (Math.abs(a.x - G.pos.x) + Math.abs(a.y - G.pos.y)) - (Math.abs(b.x - G.pos.x) + Math.abs(b.y - G.pos.y)))[0];
};

Equip.guardKinds = function () {
  const kinds = new Set(['amulet', 'ring']);
  const party = (G.party || []).map(ch).filter(Boolean);
  for (const c of party) {
    const kit = this.kitFor(c);
    for (const slot of Object.keys(GD.EQ_SLOTS)) if (kit[slot]) kinds.add(kit[slot]);
  }
  if (kinds.size <= 2) {
    kinds.add('blade'); kinds.add('armor'); kinds.add('helm'); kinds.add('boots');
  }
  return [...kinds];
};

Equip.stockCount = function (town) {
  const size = (town && town.size) || 2;
  const era = (G.world.era && G.world.era.type) || 'peace';
  let n = 3 + Math.max(0, size - 1);
  if (era === 'famine') n = Math.max(3, n - 1);
  if (era === 'golden') n += 1;
  return clamp(n, 3, 8);
};

Equip.rollTownItem = function (town, opts = {}) {
  const kinds = this.guardKinds();
  const era = (G.world.era && G.world.era.type) || 'peace';
  let kind = R.pick(kinds);
  if (era === 'war' && R.chance(0.55)) {
    const weapons = kinds.filter((k) => (GD.ITEM_KINDS[k] || {}).slot === 'hand');
    if (weapons.length) kind = R.pick(weapons);
  }
  const maxTier = this.maxShopTier();
  const minTier = town && town.size >= 4 ? 2 : 1;
  const tier = clamp(R.int(minTier, maxTier), 1, maxTier);
  return this.makeItem(kind, tier, {
    rollRarity: true,
    townSize: town ? town.size : 2,
    allowLegendary: !!opts.allowLegendary,
    maxRarity: opts.maxRarity,
  });
};

Equip.refreshTownMarket = function (town, force) {
  if (!town || town.fallen) return;
  const y = typeof year === 'function' ? year() : 0;
  if (!force && town.market && town.market.year === y && Array.isArray(town.market.stock)) return;
  const keepLegendary = town.market && Array.isArray(town.market.stock)
    ? town.market.stock.filter((it) => it && it.rarity === 'legendary')
    : [];
  const stock = keepLegendary.map((it) => this.migrateItem(it));
  const n = this.stockCount(town);
  let rarePlus = stock.some((it) => GD.RARITY[it.rarity] && GD.RARITY[it.rarity].order >= 2);
  while (stock.length < n) {
    const allowLegendary = town.size >= 4 && !stock.some((it) => it.rarity === 'legendary');
    const item = this.rollTownItem(town, { allowLegendary, maxRarity: town.size >= 3 ? 'legendary' : 'rare' });
    stock.push(item);
    if (GD.RARITY[item.rarity].order >= 2) rarePlus = true;
  }
  if (!rarePlus && town.size >= 3) {
    const featured = this.rollTownItem(town, { maxRarity: town.size >= 4 ? 'epic' : 'rare' });
    featured.rarity = town.size >= 4 && R.chance(0.35) ? 'epic' : 'rare';
    featured.affixes = [];
    const rebuilt = this.makeItem(featured.kind, featured.tier, { rarity: featured.rarity, name: featured.rarity === 'legendary' ? featured.name : undefined });
    stock[stock.length - 1] = rebuilt;
  }
  // one odd piece that the current Guard may not wear, so towns are worth checking
  if (R.chance(0.7)) {
    const oddKinds = Object.keys(GD.ITEM_KINDS).filter((k) => !this.guardKinds().includes(k));
    if (oddKinds.length) {
      const kind = R.pick(oddKinds);
      stock.push(this.makeItem(kind, clamp(R.int(1, this.maxShopTier()), 1, 5), { rollRarity: true, townSize: town.size, maxRarity: 'rare' }));
    }
  }
  town.market = { year: y, stock };
};

Equip.ensureTownMarket = function (town) {
  if (!town || town.fallen) return town && town.market;
  if (!town.market || !Array.isArray(town.market.stock) || town.market.year !== (typeof year === 'function' ? year() : 0)) {
    this.refreshTownMarket(town, true);
  } else {
    town.market.stock = town.market.stock.filter(Boolean).map((it) => this.migrateItem(it));
  }
  return town.market;
};

Equip.refreshAllMarkets = function () {
  if (!G || !G.world || !Array.isArray(G.world.towns)) return;
  for (const town of G.world.towns) this.refreshTownMarket(town, true);
};

Equip.takeTownItem = function (town, id) {
  this.ensureTownMarket(town);
  const i = town.market.stock.findIndex((it) => it && it.id === id);
  if (i < 0) return null;
  return town.market.stock.splice(i, 1)[0];
};

Equip.inheritHeadGear = function (dead, heir) {
  if (!dead) return [];
  this.ensureChar(dead);
  this.ensureHouse();
  const moved = [];
  for (const slot of Object.keys(GD.EQ_SLOTS)) {
    const it = dead.equip && dead.equip[slot];
    if (!it) continue;
    dead.equip[slot] = null;
    this.migrateItem(it);
    this.addToStash(it);
    moved.push(it);
    const who = heir && heir.name ? heir.name : `House ${G.house.name}`;
    const from = dead.name;
    chron(`${who} inherited ${from}'s ${this.rarityInfo(it).name} ${it.name}.`, 'gear', heir ? [heir.id, dead.id] : [dead.id], 'gear');
  }
  this.syncLegacy(dead);
  return moved;
};
