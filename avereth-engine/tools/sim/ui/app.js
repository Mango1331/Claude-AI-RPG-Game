const $ = id => document.getElementById(id);
const paths = {
  fight: 'M3 3l4 1 12 13-2 2L4 7zM14 19l5-5m-2 3 4 4M14 8l3-4 4-1-1 4-4 4M3 21l6-6m-4-1 5 5',
  travel: 'M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2zM9 3v15m6-12v15',
  adventure: 'M12 2a10 10 0 1 0 .01 0M16 8l-2.5 5.5L8 16l2.5-5.5z',
  econ: 'M3 7a6 3 0 1 0 12 0 6 3 0 1 0-12 0v5c0 3 6 4 8 3M3 12v5q1 3 7 3M17 11a5 5 0 1 0 .01 0M15 16h4',
  progression: 'M3 18l6-7 4 4 8-10m-7 0h7v7',
  core: 'M12 3a4 4 0 1 0 .01 0M4 21v-2a8 6 0 0 1 16 0v2Z',
  book: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  plus: 'M5 12h14M12 5v14', close:'M6 6l12 12M6 18 18 6',
  folder: 'M2 19V5h7l3 3h9v3M2 20l3-9h17l-3 9Z',
  save: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  reset: 'M3 5v6h6M3 11a9 9 0 1 1 2 7',
  plan: 'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h6m4 0h8M7 4v4m10 2v4m-8 2v4',
  patch:'M9 3h6m-5 0v7L4 20q0 1 2 1h12q2 0 2-1l-6-10V3M8 14h8',
  play:'M6 3l14 9-14 9Z', stop:'M5 5h14v14H5Z',
  shield:'M12 2 3 6v5q0 7 9 11 9-4 9-11V6Z M12 2v19',
  link:'M9 14l6-6M7 10l-3 3a5 5 0 0 0 7 7l3-3M10 7l3-3a5 5 0 0 1 7 7l-3 3',
  time:'M12 2a10 10 0 1 0 .01 0M12 7v5l4 2',
};
function el(tag, cls, ...children) {
  const x = document.createElement(tag);
  if (cls) x.className = cls;
  x.append(...children.filter(c => c != null));
  return x;
}
const row = (...xs) => el('div', 'row', ...xs);
const grid = (...xs) => el('div', 'grid', ...xs);
const note = text => el('div', 'note', text);
function icon(id) {
  const x = el('i');
  x.innerHTML = `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[id]}"/></svg>`;
  return x;
}
function error(text) {
  $('error').hidden = !text;
  $('error').replaceChildren(text || '', btn('Schließen', 'close', () => error(), 'icon'));
}
function btn(label, glyph, action, cls = '') {
  const x = el('button', cls, glyph && icon(glyph), cls === 'icon' ? null : label);
  x.type = 'button';
  x.title = label;
  x.onclick = async () => {
    error();
    try { await action(); } catch (e) { error(e.message); }
  };
  return x;
}
const card = (name, glyph, ...children) => el('section', 'card', el('h2', '', icon(glyph), name), ...children);
const details = (label, ...children) => el('details', '', el('summary', '', label), ...children);
function field(name, control) {
  control.setAttribute('aria-label', name);
  return el('label', 'field', name, control);
}
const labels = {
  aoe:'Fläche', single:'Einzelziel', balanced:'Ausgewogen', offensive:'Offensiv', defensive:'Defensiv',
  favored:'Klassenstärken', starter:'Startausrüstung', none:'Keine', own:'Eigener Pfad', defense:'Verteidigung',
  play:'Spielpfad', core:'Kern', product:'Original', morale:'Moral', surrender:'Aufgabe', pc:'Spieler', foe:'Gegner',
  ENGAGED:'Nahkampf', SHORT:'Kurz', MEDIUM:'Mittel', LONG:'Weit', auto:'Automatisch', attack:'Angriff',
  profile:'Nach Profil', ward:'Schutz', fast:'Schnell', sheltered:'Geschützt', foot:'Zu Fuß', horse:'Pferd',
  coach:'Kutsche', deer:'Hirsch', beast:'Bestie', magic:'Magie', reload:'Neu laden', end:'Beenden',
  plain:'Standard', master:'Meistermarkt', lab:'Labor', wait:'Warten', quota:'Nach Quote', fixed:'Fest',
  custom:'Individuell', sample:'Stichprobe', all:'Vollständig', accept:'Annehmen', decline:'Ablehnen',
  strategy:'Nach Strategie', normal:'Normal', elite:'Elite', boss:'Boss', rare:'Selten',
};
const pretty = k => labels[k] ?? String(k).replaceAll('_', ' ').replace(/^./, c => c.toUpperCase());
const entries = obj => Array.isArray(obj) ? obj.map(k => [k, pretty(k)]) : Object.entries(obj);
function select(name, opts, value, change) {
  const x = el('select');
  for (const [k, label] of entries(opts)) x.add(new Option(label, k));
  if (![...x.options].some(o => o.value === String(value))) x.add(new Option(String(value), value));
  x.value = value;
  x.onchange = () => change(x.value);
  return field(name, x);
}
function input(name, value, change, min, max, placeholder = '', step = 1) {
  const x = el('input');
  if (min != null) {
    Object.assign(x, { type: 'number', min, step, required: value != null && !placeholder });
    if (max != null) x.max = max;
  }
  x.placeholder = placeholder;
  x.value = value ?? '';
  x.oninput = () => {
    change(x.type === 'number' ? (x.value ? x.valueAsNumber : undefined) : x.value);
    count();
  };
  return field(name, x);
}
function check(name, value, change) {
  const x = el('input');
  x.type = 'checkbox';
  x.checked = value;
  x.onchange = () => change(x.checked);
  return el('label', 'check', x, name);
}
async function api(url, config) {
  const response = await fetch('/' + url, config === undefined ? {} :
    { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(config) });
  const result = await response.json();
  if (!response.ok) throw Error(result.error);
  return result;
}

const modules = [
  ['Kampf', 'fight', 'Stelle eine Begegnung zusammen und vergleiche Kampftaktiken.', {
    'tactics.fight':'Einzelkampf', 'tactics.chain':'Kampfserie', 'tactics.crosscheck':'Pfadvergleich' }],
  ['Reise', 'travel', 'Plane einen Weg mit regionalen Begegnungen und Reisebedingungen.', { 'travel.journey':'Reise' }],
  ['Abenteuer', 'adventure', 'Begleite einen Charakter durch Aufträge, Reisen und Entwicklung.', { 'adventure.run':'Abenteuer' }],
  ['Wirtschaft', 'econ', 'Vergleiche Kaufstrategien, Märkte und den Verlauf einer Karriere.', { 'econ.career':'Karriere', 'econ.fast':'Schnellmodell' }],
  ['Progression', 'progression', 'Erprobe Klassenentwicklung und Entscheidungen im Kampf.', { 'progression.build':'Entwicklung', 'progression.ward':'Schutz oder Angriff' }],
  ['Charakter', 'core', 'Prüfe abgeleitete Werte und Erholung in einem ruhigen Szenario.', { 'core.character':'Charakterwerte', 'core.rest':'Rast' }],
];
const data = await api('catalog').catch(e => {
  error('Das Labor ist nicht erreichbar. Bitte das Startfenster prüfen und die Seite neu laden.');
  throw e;
});
const moduleOf = id => modules.find(m => Object.hasOwn(m[3], id));
let cfg, d, task, original, status = {}, picker, sourceName;
const has = k => data.keys[task].includes(k);
const overridden = k => Object.hasOwn(cfg.grid || {}, k) || (cfg.cases?.length && cfg.cases.every(c => Object.hasOwn(c, k)));
const can = k => has(k) && !overridden(k);
function equipment() {
  const g = d.gear;
  const slots = ['weapon','armor','offhand'];
  const controls = [];
  for (const [i,k] of slots.entries()) {
    const title = ['Waffe','Rüstung','Nebenhand'][i];
    const base = k + 'Base', effect = k + 'Effect';
    const options = data.gear.filter(x => x.slot === k);
    controls.push(select(title, ['starter','none', ...data.quality], g[k] || 'starter', v => refresh(() => {
      g[k] = v;
      if (['starter','none'].includes(v)) { delete g[base]; delete g[effect]; }
    })));
    if (!g[k] || ['starter','none'].includes(g[k])) continue;
    controls.push(select('Gegenstand', { '':'Klassenstandard', ...Object.fromEntries(options.map(x => [x.name,pretty(x.name)])) },
      g[base] || '', v => refresh(() => { g[base] = v || undefined; delete g[effect]; })));
    const effects = options.find(x => x.name === g[base])?.effects;
    if (effects?.length) controls.push(select('Effekt · ' + title, { '':'Kein Effekt', ...Object.fromEntries(effects.map(id => [id,data.effects[id]])) },
      g[effect] || '', v => g[effect] = v || undefined));
  }
  return grid(...controls,select('Rang', task === 'progression.build' ? ['F','E','auto'] : ['F','E'], g.rank || 'F', v => g.rank = v));
}
function fresh(id) {
  const keys = data.keys[id];
  const defaults = {};
  const long = keys.includes('strategy');
  for (const [k, v] of Object.entries({
    cls: 'mage', level: long ? 1 : 5, kit:'single', foe:'wolf', count:2, opening:'pc', band:'MEDIUM',
    from:'loc.glassmere', to:'loc.asterhall', home:'loc.glassmere', strategy:'sofortkaeufer',
    max_contracts:3, max_jobs:3, max_inputs:50, stop_level:15, category:'opening', trace:'none',
    kinds:['hunt','catch','drive'],
  })) if (keys.includes(k)) defaults[k] = v;
  if (id === 'progression.ward') Object.assign(defaults, { level:4, stats:{INT:1,WIL:1,AGI:1}, band:'ENGAGED', opening:'foe' });
  load({ task:id, reps:3, workers:1, seed_base:42, defaults }, 'Neuer Versuch');
}
function load(config, name) {
  original = structuredClone(config);
  sourceName = name;
  cfg = structuredClone(config);
  task = cfg.task;
  d = cfg.defaults ??= {};
  picker = null;
  error();
  render();
  window.scrollTo(0, 0);
}
function refresh(action) {
  const open = [...document.querySelectorAll('details[open]')].map(x => x.firstChild.textContent);
  action();
  render();
  for (const x of document.querySelectorAll('details')) x.open = open.includes(x.firstChild.textContent);
}
const set = (k, v) => { if (v == null) delete d[k]; else d[k] = v; };
const choose = (k, name, options, def, effect) => can(k) ?
  select(name, options, d[k] ?? def, v => refresh(() => { set(k, v); effect?.(v); })) : null;
function number(k, name, def, min = 1, max, hint, step) {
  if (!can(k)) return;
  const control = input(name, d[k] ?? def, v => set(k, v), min, max, hint, step);
  if (k === 'level' && has('evolution')) {
    const eligible = d.level >= 15;
    control.firstElementChild.onchange = () => {
      if (eligible !== (d.level >= 15)) refresh(() => { if (!d.level || d.level < 15) delete d.evolution; });
    };
  }
  return control;
}
const custom = (k, name, options, def, init) => can(k) ?
  select(name, [...options, 'custom'], typeof d[k] === 'object' ? 'custom' : d[k] ?? def,
    v => refresh(() => set(k, v === 'custom' ? init() : k === 'evolution' && v === 'none' ? null : v))) : null;
const strategyMode = () => has('strategy') && task !== 'econ.fast';
function profile() {
  if (task.startsWith('core.') || task === 'econ.fast' || overridden('profile')) return;
  const auto = strategyMode();
  return select('Spielerprofil', auto ? ['strategy', ...data.profiles] : data.profiles, d.profile ?? (auto ? 'strategy' : 'natürlich'),
    v => set('profile', v === 'strategy' ? null : v));
}
function attributes(host) {
  const obj = host.stats;
  if (!obj || typeof obj !== 'object') return;
  return el('div', 'wide', note('Gewichte für freie Punkte. Leere Felder erhalten keine Punkte.'),
    el('div', 'six', ...data.stats.map(k => input(k, obj[k], v => v == null ? delete obj[k] : obj[k] = v, 0.01, null, '–', 'any'))));
}
function character() {
  const ward = task === 'progression.ward';
  const skills = can('kit') && !overridden('cls') && Array.isArray(d.kit);
  const pool = data.pools[d.cls] || [];
  const defKit = task.startsWith('progression.') ? 'single' : 'aoe';
  const builds = can('build') && typeof d.build === 'object' && d.build;
  const stats = can('stats') && !has('build');
  return card('Charakter', 'shield',
    grid(ward ? note([data.classes[d.cls || 'mage'], ...data.kits.single.mage.map(k => data.skills[k])].join(' · ')) : choose('cls', 'Klasse', data.classes, 'mage', () => { if (Array.isArray(d.kit)) delete d.kit; if (!picker?.text) picker = null; }),
      number('level', 'Startlevel', task === 'progression.ward' ? 4 : 1, 1, 29),
      profile(), !ward && can('kit') && (overridden('cls') ? choose('kit', 'Startfähigkeiten', Object.keys(data.kits), defKit) :
        custom('kit', 'Startfähigkeiten', Object.keys(data.kits), defKit, () => [...data.kits[defKit][d.cls]])),
      ...(skills ? d.kit.map((id,i) => select('Fähigkeit ' + (i+1), Object.fromEntries(pool.map(k => [k,data.skills[k]])), id, v => d.kit[i] = v)) : []),
      stats ? custom('stats', 'Attribute', data.styles, 'balanced', () => Object.fromEntries(data.stats.map(k => [k,1]))) : null,
      custom('build', 'Entwicklung', Object.keys(data.builds), 'balanced', () => ({ ...data.builds.balanced, stats:d.stats || 'balanced' })),
      can('gear') ? custom('gear', 'Ausrüstung', ['starter', ...data.quality, 'mixed'], 'starter', () => ({ weapon:'fine', armor:'fine' })) : null,
      stats ? attributes(d) : null,
      ...(builds ? [
        select('Attribute', [...data.styles, 'custom'], typeof builds.stats === 'object' ? 'custom' : builds.stats || 'balanced',
          v => refresh(() => builds.stats = v === 'custom' ? Object.fromEntries(data.stats.map(k => [k,1])) : v)),
        select('Klassenpfad', ['own','defense'], builds.direction || 'own', v => builds.direction = v),
        ...(strategyMode() ? ['passives','skills'].map(k => select(k === 'skills' ? 'Neue Fähigkeiten' : 'Passive Effekte',['accept','decline'], builds[k] || 'accept', v => builds[k] = v)) : []),
        attributes(builds),
      ] : [])),
    can('gear') && typeof d.gear === 'object' ? equipment() : null);
}
function opposition() {
  const groups = can('foes') && d.foes;
  const type = d.npc ? 'npc' : 'foe';
  const byCase = cfg.cases?.some(c => c.foes || c.npc || c.foe) && cfg.cases.every(c => c.foes || c.npc || c.foe);
  return card('Gegner', 'fight', groups ? nested(d, 'foes') : null, grid(
    ...(!groups && !byCase ? [
      can('npc') ? select('Gegnerart', {foe:'Monster', npc:'Person'}, type, v => refresh(() => {
        delete d[type]; delete d.type;
        d[v] = v === 'npc' ? 'bandit' : 'wolf';
      })) : null,
      choose(type, type === 'npc' ? 'Vorlage' : 'Monster', type === 'npc' ? data.npcs : data.monsters, 'wolf'),
    ] : []),
    !groups && !overridden('foes') ? number('count', 'Gruppengröße', task === 'progression.ward' ? 3 : 1, 1, 100) : null,
    !groups && !overridden('foes') ? number('gap', 'Level relativ zum Spieler', 0, -28, 99) : null,
    choose('band','Startdistanz',data.bands, task === 'progression.ward' ? 'ENGAGED' : 'MEDIUM'),
    choose('opening','Erster Zug',['pc','foe'],task === 'progression.ward' ? 'foe' : 'pc'),
    choose('first','Erste Aktion',['ward','attack'],'ward'), choose('then','Danach',['profile','attack'],'profile'),
    number('chain','Kämpfe in Folge',3), choose('rest','Rast',['profile','none'],'profile')));
}
function travel() {
  return card('Route', 'travel', grid(
    choose('from','Startort',data.places,'loc.glassmere'), choose('to','Zielort',data.places,'loc.asterhall'),
    choose('prefer','Wegwahl',['fast','sheltered'],'fast'),
    choose('mode','Fortbewegung',data.modes,'foot', () => { delete d.animals; delete d.base_kph; }),
    number('deadline','Frist in Minuten',null,1,null,'Ohne Frist'),
    number('obstacle_minutes','Hindernis in Min.',30,0)),
    note('PULSE II wählt die Gegner unterwegs. Reittiere, Kutschen und das AGI-Tempo sind Laborannahmen.'));
}
function career() {
  const strategy = Object.fromEntries(Object.entries(data.strategies).map(([k,v]) => [k,v.label.split(':')[0]]));
  const kinds = d.kinds || ['hunt'];
  return card(task === 'adventure.run' ? 'Gilde & Ziele' : 'Handel & Ziele', 'econ',
    grid(choose('home','Heimatort',data.places,'loc.glassmere'), choose('strategy','Kaufstrategie',strategy,'sofortkaeufer'),
      choose('market','Markt',['plain','master'],'plain'),choose('variant_market','Marktmodell',data.markets,'V0_ist'),
      choose('death_policy','Bei Tod',['reload','end'],'reload'), number('max_contracts','Max. Aufträge',20),
      number('max_jobs','Max. Aufträge',20), number('max_inputs','Max. Eingaben',600), number('stop_level','Ziellevel',29,1,29)),
    can('kinds') ? row(...Object.entries({ hunt:'Jagd', catch:'Fang', drive:'Vertreibung' }).map(([k, label]) =>
      check(label, kinds.includes(k), yes => refresh(() => {
        d.kinds = yes ? [...kinds,k] : kinds.filter(x => x !== k);
        if (!yes) delete d[{hunt:'encounter',catch:'catch_tries',drive:'drive_tries'}[k]];
      })))) : null,
    task === 'econ.fast' ? note('Statistisches Modell mit abstrakten Reisen und Kämpfen. Hier gelten die eigenen Marktvarianten.') : null);
}
function expert() {
  const adv = task === 'adventure.run';
  const foot = !d.mode || d.mode === 'foot';
  const companions = Array.isArray(d.companions) ? d.companions : [];
  const controls = grid(
    !d.foes && !d.npc && !cfg.cases?.some(c => c.npc || c.foes) ? choose('type','Gegnerstärke',['normal','elite','boss'],'normal') : null,
    choose('behaviour','Gegnerverhalten',data.behaviours,'product'),
    choose('danger_behaviour','Gegner auf Reisen',data.behaviours,'product'),
    choose('trace','Kampfprotokoll',['none','sample','all'],adv ? 'none' : 'sample'),
    choose('path','Ausführung',['play','core'],'play'),
    number('prof','Fertigkeitspunkte',null,0,null,'Standard'),
    can('evolution') && d.level >= 15 ? custom('evolution','Klassenaufstieg',['none'],'none', () => ({direction:'own',quality:'normal'})) : null,
    d.evolution && typeof d.evolution === 'object' ? nested(d,'evolution') : null,
    number('stop_turn_ins','Erledigte Aufträge',null,1,null,'Kein Limit'),number('max_days','Max. Tage',null,1,null,'Kein Limit'),
    number('max_minutes','Max. Minuten',null,1,null,'Kein Limit'),
    number('idle_days','Wartetage',1), number('retries','Wiederholte Anläufe',1,0),
    number('max_fights','Kämpfe je Jagd',8),number('max_reloads','Max. Neuladungen',20,0),
    choose('fallback','Ohne Angebot',['lab','wait'],'lab'),
    (d.kinds || ['hunt']).includes('hunt') && can('encounter') ?
      select('Jagdgruppe',['quota','fixed'],d.encounter?.fixed ? 'fixed':'quota',
        v => refresh(() => d.encounter = v === 'fixed' ? {fixed:1} : 'quota')) : null,
    d.encounter?.fixed ? input('Anzahl',d.encounter.fixed,v => d.encounter.fixed = v,1,6) : null,
    d.kinds?.includes('catch') ? number('catch_tries','Fangversuche',3) : null,
    d.kinds?.includes('drive') ? number('drive_tries','Vertreibungsversuche',3) : null,
    can('agi') ? check('Tempo nach AGI', d.agi, v => refresh(() => { d.agi = v; if (foot && !v) delete d.base_kph; })) : null,
    !foot || d.agi ? number('base_kph','Grundtempo in km/h',null,0.01,null,'Standard','any') : null,
    can('animals') && !foot ? input('Tierlevel', d.animals?.[0]?.level, v => set('animals', v ? [{level:v}] : null),1,29,'Standard') : null,
    ...['follow_up','profile_overrides','strategy_overrides','danger'].filter(k => d[k]).map(k => nested(d,k)));
  const extra = [];
  if (can('potions')) extra.push(el('div','three', ...['hp','mp','sta'].map(k => {
    const base = strategyMode() ? {hp:1} : {};
    return input(k.toUpperCase() + '-Tränke', (d.potions || base)[k] ?? 0, v => (d.potions ??= base)[k] = v,0,100);
  })));
  if (can('companions')) {
    if (strategyMode()) extra.push(select('Gefährten', ['strategy','custom'], d.companions == null ? 'strategy' : 'custom',
      v => refresh(() => set('companions', v === 'strategy' ? null : []))));
    if (!strategyMode() || d.companions != null) {
      if (typeof d.companions === 'number') extra.push(number('companions', 'Anzahl Gefährten',0,0,6));
      else {
        for (const [i,c] of companions.entries()) extra.push(row(
          select('Gefährte ' + (i+1),data.classes,c.cls,v => c.cls = v),
          input('Level',c.level,v => c.level = v,1,29,'Wie Spieler'),
          select('Ausrüstung',['template',...data.quality],c.gear || 'template',v => c.gear = v),
          btn('Entfernen','close',() => refresh(() => companions.splice(i,1)),'icon')));
        if (companions.length < 6) extra.push(btn('Gefährten hinzufügen','plus',() => refresh(() => (d.companions ??= []).push({cls:Object.keys(data.classes)[0]}))));
      }
    }
  }
  if (controls.children.length || extra.length) return el('section','card fold',details('Experteneinstellungen',controls,...extra));
}

function scenario() {
  if (task === 'tactics.crosscheck') return card('Pfadvergleich','fight',grid(profile(),
    choose('category','Kategorie',Object.keys(data.categories),'opening',() => delete d.case),
    !overridden('category') ? choose('case','Situation', ['*',...(data.categories[d.category] || [])],'*') : null));
  if (has('foe')) return opposition();
  if (has('to')) return travel();
  if (has('strategy')) return career();
  if (task === 'core.rest') return card('Erholung','time',grid(number('hours','Stunden',4,0,null,'','any'),
    ...['hp','mp','sta'].map(k => input(k.toUpperCase() + ' zu Beginn (0–1)',d.start ? d.start[k] ?? 1 : 0.3,
      v => (d.start ??= {hp:0.3,mp:0.3,sta:0.3})[k] = v,0,1,'',0.01))));
  return note('Die Engine erzeugt den Charakter und ermittelt seine abgeleiteten Werte ohne Kampf.');
}

// Structured editor for the existing grid × cases format, including nested example setups.
function nested(obj, key, title = key) {
  const v = obj[key];
  const change = value => obj[key] = value;
  if (v && typeof v === 'object') return details(String(title), grid(...Object.keys(v).map(k => nested(v,k))));
  if (typeof v === 'boolean') return check(title,v,change);
  const choices = {cls:data.classes, foe:data.monsters, anchor:data.monsters, npc:data.npcs, profile:data.profiles,
    from:data.places,to:data.places,home:data.places,category:Object.keys(data.categories), strategy:Object.keys(data.strategies),
    build:Object.keys(data.builds), band:data.bands, market:['plain','master'], death_policy:['reload','end'], opening:['pc','foe'],
    behaviour:data.behaviours, path:['play','core'], kit:Object.keys(data.kits), direction:['own','defense'], quality:['normal','rare'],
    stats:data.styles, first:['ward','attack'], then:['profile','attack'], rest:['profile','none'] }[title];
  return choices ? select(title,choices,v,change) : input(title,v,change,typeof v === 'number' ? -100000 : null,null,'','any');
}
function matrix() {
  const axes = Object.entries(cfg.grid || {});
  const cases = cfg.cases || [];
  if (!axes.length && !cases.length) return;
  const list = [];
  for (const [k, values] of axes) {
    list.push(el('h3','',pretty(k)),grid(...values.map((v,i) => row(nested(values,i,k),
      values.length > 1 ? btn('Wert entfernen','close',() => refresh(() => values.splice(i,1)),'icon') : null))),
      btn('Wert ergänzen','plus',() => refresh(() => values.push(structuredClone(values.at(-1))))));
  }
  for (const [i,cs] of cases.entries()) list.push(details('Fall ' + (i+1) + ' · ' + (cs.id || cs.label || cs.foe || cs.to || ''),
    grid(...Object.keys(cs).map(k => nested(cs,k))),
    cases.length > 1 ? btn('Fall entfernen','close',() => refresh(() => cases.splice(i,1))) : null));
  const keys = [...new Set([...axes.map(([k]) => k), ...cases.flatMap(Object.keys)])].filter(k => k !== 'id');
  list.push(el('h3','','Gleiche Seeds trotz unterschiedlicher Werte'),row(...keys.map(k =>
    check(k, cfg.pair_ignore?.includes(k), yes => cfg.pair_ignore = yes ? [...(cfg.pair_ignore || []),k] : cfg.pair_ignore.filter(x => x !== k)))));
  if (cfg.reference) list.push(nested(cfg,'reference','Referenz'));
  if (cfg._note) list.push(note(cfg._note));
  return el('section','card fold',details('Vergleichsreihen · ' + axes.length + ' Achsen, ' + cases.length + ' Fälle',
    note('Die Werte der Achsen werden kombiniert. Ein Fall überschreibt gleichnamige Achsen und Grundeinstellungen.'),...list));
}
function balance() {
  if (task === 'econ.fast') return;
  const targets = Object.entries(data.targets).filter(([,t]) => {
    if (['Gilde','Preise'].includes(t.group)) return strategyMode();
    if (['PULSE','Reise'].includes(t.group)) return strategyMode() || has('to');
    if (t.group === 'Erholung') return strategyMode() || has('to') || has('hours') || has('rest');
    if (task.startsWith('core.')) return ['Regeln','Ausrüstung','Erholung'].includes(t.group);
    return true;
  });
  const groupOf = p => data.targets[p];
  const initial = targets.find(([,t]) => t.field.endsWith('-Kosten') && t.title.startsWith(data.skills[data.kits.single[d.cls]?.[0]] + ' ·')) || targets[0];
  const rest = task === 'core.rest' && targets.find(([,a]) => a.group === 'Erholung');
  picker ??= { target: (rest || initial)[0], op:'set', text:'' };
  const t = groupOf(picker.target);
  const group = targets.filter(([,a]) => a.group === t.group);
  const titles = [...new Set(group.map(([,a]) => a.title))].sort((a,b) => a.localeCompare(b));
  const options = group.filter(([,a]) => a.title === t.title);
  const fields = Object.fromEntries(options.map(([p,a]) => [p,pretty(a.field)]));
  const change = list => refresh(() => {
    picker.target = (list.find(([,a]) => a.field.endsWith('-Kosten') || a.field === 'hp') || list[0])[0];
    picker.text = ''; picker.op = 'set'; picker.choice = null;
  });
  const vs = cfg.variants?.length ? cfg.variants : [null];
  const product = vs.includes(null) || vs.includes('product');
  const reference = typeof t.original === 'object' ? 'je Art' : String(t.original);
  const list = [];
  for (const [i,v] of vs.entries()) {
    if (!v || v === 'product') continue;
    const items = (v.patches || []).map(p => {
      const a = groupOf(p.target);
      const op = ['set','mul','add'].find(k => k in p);
      return row(el('span','patchname',a.title + ' · ' + pretty(a.field)),
        el('span','operator',{ set:'=', mul:'×', add:'+' }[op]),
        a.choices ? select('Wert',a.choices,p[op],x => p[op] = x) : input('Wert', p[op], x => p[op] = x, -1e9,1e9,'','any'));
    });
    list.push(el('div','variant',input('Kennung',v.id,x => v.id = x),el('div','patches',...items),
      btn('Variante entfernen','close',() => refresh(() => vs.splice(i,1)),'icon')));
  }
  function add() {
    const values = t.choices ? [picker.choice || t.choices.find(x => x !== t.original)] : picker.text.trim().split(/[,;\s]+/).map(Number);
    if (!t.choices && (!picker.text.trim() || !values.every(Number.isFinite))) throw Error('Bitte Zahlen mit Komma trennen. Für Dezimalwerte einen Punkt verwenden.');
    if (values.length + vs.length > 64) throw Error('Maximal 64 Varianten einschließlich Original.');
    refresh(() => {
      cfg.variants = vs;
      for (const value of values) {
        let n = 1;
        while (vs.some(v => v?.id === 'V' + n)) n++;
        vs.push({ id:'V' + n, patches:[{target:picker.target,[picker.op]:value}] });
      }
      picker.text = '';
    });
  }
  const originalInfo = el('div','original','Original ',el('strong','', reference));
  originalInfo.title = JSON.stringify(t.original);
  const panel = card('Balancevergleich','patch',
    el('div','pick',select('Bereich',[...new Set(targets.map(([,a]) => a.group))],t.group,v => change(targets.filter(([,a]) => a.group === v))),
      select('Eintrag',titles,t.title,v => change(group.filter(([,a]) => a.title === v))),
      select('Spielwert',fields,picker.target,v => change([[v,groupOf(v)]]))),
    row(originalInfo, t.choices ? select('Neuer Wert',t.choices,picker.choice || t.choices.find(x => x !== t.original),v => picker.choice = v)
      : select('Änderung',{set:'Setzen',mul:'Faktor',add:'Addieren'},picker.op,v => picker.op = v),
      t.choices ? null : input('Werte je Variante', picker.text,v => picker.text = v,null,null,'z. B. 8, 12, 20'),
      btn('Hinzufügen','plus',add,'gold')),
    row(el('span','linked',icon('link'), product ? 'Original als Referenz · gleiche Seeds für alle Varianten' : 'Gleiche Seeds für alle Varianten'),
      !product ? btn('Original ergänzen','plus',() => refresh(() => vs.unshift(null))) : null),...list);
  panel.querySelector('.pick').lastChild.title = picker.target;
  return panel;
}
function count() {
  const cases = Object.values(cfg.grid || {}).reduce((n,a) => n*a.length,cfg.cases?.length || 1);
  const variants = cfg.variants?.length || 1;
  const includesProduct = !cfg.variants?.length || cfg.variants.some(v => !v || v === 'product');
  const reps = cfg.reps ?? 1;
  $('total').replaceChildren(el('div','line','Fälle',el('b','',String(cases))),
    el('div','line',includesProduct ? 'Varianten inkl. Referenz' : 'Varianten ohne Original',el('b','',String(variants))),
    el('div','line sum','Durchläufe',el('strong','', (cases*variants*reps).toLocaleString('de-DE'))));
}
function settings() {
  $('settings').replaceChildren(el('h2','',icon('plan'),'Versuchsplan'),
    input('Wiederholungen je Fall',cfg.reps ?? 1,v => cfg.reps = v,1,100000),
    grid(input('Start-Seed',cfg.seed_base ?? 0,v => cfg.seed_base = v,-Number.MAX_SAFE_INTEGER),
      select('Worker',['auto', ...Array.from({length:64},(_,i) => String(i+1))],cfg.workers || 1,
        v => cfg.workers = v === 'auto' ? v : Number(v))));
  count();
  progress();
}
function progress() {
  const active = ['running','stopping'].includes(status.state);
  for (const x of document.querySelectorAll('#part :is(button,input,select), #settings :is(input,select), aside button, #files button')) x.disabled = active;
  const button = active ? btn('Abbrechen','stop',async () => { status = await api('stop',{id:status.id}); progress(); },'abort') :
    btn('Simulation starten','play',async () => {
      if (!$('plan').reportValidity()) return;
      if (picker?.text.trim()) throw Error('Bitte die eingetragenen Werte zuerst hinzufügen oder leeren.');
      button.disabled = true;
      try { status = await api('start',cfg); progress(); } finally { button.disabled = false; }
    },'start');
  $('launch').replaceChildren(button, btn('Zurücksetzen','reset',() => load(original,sourceName),'plain'));
  $('launch').lastChild.disabled = active;
  if (!status.id) return;
  const title = { running:'Läuft', stopping:'Wird gestoppt', finished:'Abgeschlossen', stopped:'Abgebrochen', error:'Unvollständig' };
  const bar = el('progress');
  bar.max = status.total;
  bar.value = status.done;
  const elapsed = Math.floor(((status.ended || Date.now()) - status.started) / 1000);
  const duration = Math.floor(elapsed/60) + ':' + String(elapsed%60).padStart(2,'0');
  $('recent').replaceChildren(card(title[status.state],'time',note(moduleOf(status.task)[3][status.task] + ' · ' + new Date(status.started).toLocaleTimeString('de-DE')),
    el('div','line',status.done + ' / ' + status.total + ' Läufe',el('span','',duration + ' min')),bar,
    status.error ? el('p','warn',status.error) : null,
    status.state === 'stopped' ? note('Unvollständig. Fertige Durchläufe bleiben erhalten.') : null,
    btn('Ergebnisordner öffnen','folder',() => api('open',{id:status.id})),note('sim-out/' + status.id)));
}
function render() {
  const m = moduleOf(task);
  $('name').textContent = sourceName;
  $('crumb').textContent = 'Simulation Lab';
  $('nav').replaceChildren(...modules.map(x => btn(x[0],x[1],() => fresh(Object.keys(x[3])[0]),x === m ? 'active' : '')));
  $('hero').replaceChildren(el('h1','',m[0]),el('p','',m[2]),
    Object.keys(m[3]).length > 1 ? el('div','tabs', ...Object.entries(m[3]).map(([id,label]) =>
      btn(label,null,() => fresh(id),task === id ? 'selected' : ''))) : '');
  $('part').replaceChildren(...[matrix(),task === 'tactics.crosscheck' ? scenario() : grid(character(),scenario()),expert(),balance()].filter(Boolean));
  settings();
}
function templates() {
  const box = $('templates');
  box.replaceChildren(row(el('h2','',icon('book'),'Vorlagen'),btn('Schließen','close',() => box.close(),'icon')));
  for (const m of modules) {
    box.append(el('h3','',m[0]));
    for (const [name,config] of Object.entries(data.templates)) {
      if (moduleOf(config.task) !== m) continue;
      const button = btn(name.replace('.json','').replaceAll('_',' '),null,() => { box.close(); load(config,name); });
      button.append(note(m[3][config.task] + ' · ' + (config.reps ?? 1) + ' Wdh.'));
      button.title = config._note || name;
      box.append(button);
    }
  }
  box.showModal();
}
$('upload').onchange = async e => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  try {
    const raw = JSON.parse(await file.text());
    const config = raw.config || raw;
    await api('validate',config);
    load(config,file.name);
  } catch (e) { error('Laden fehlgeschlagen. ' + e.message); }
};
$('files').append(btn('Neu','plus',() => fresh(task)),btn('Laden','folder',() => $('upload').click()),
  btn('Speichern','save',async () => {
    if (!$('plan').reportValidity()) return;
    if (picker?.text.trim()) throw Error('Bitte die Werte vor dem Speichern hinzufügen.');
    await api('validate',cfg);
    const a = el('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(cfg,null,2)],{type:'application/json'}));
    a.download = task + '.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href),1000);
  }));
$('library').append(btn('Vorlagen','book',templates));
$('version').textContent = 'Engine ' + data.version;
$('plan').onsubmit = e => e.preventDefault();
fresh('tactics.fight');
async function poll() {
  try {
    const s = await api('status');
    if (s.id && (s.id !== status.id || s.state !== status.state || status.state === 'running')) {
      status = s;
      progress();
    }
    $('local').textContent = 'Lokal verbunden';
  } catch {
    $('local').textContent = 'Verbindung verloren';
  }
  setTimeout(poll, 750);
}
poll();
