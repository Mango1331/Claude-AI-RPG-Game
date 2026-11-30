// Forschung J · Prototyp J05 – Domain als gebuchter, faltbarer Kampfzustand mit Gesetz aus einer geschlossenen Liste.
// Frage: Lässt sich eine Domain so speichern und auflösen, dass (1) Replay, Reload und Swipe denselben Zustand ergeben,
// (2) ihr Gesetz nur freigegebene Regelstellen berührt und nie Engineautorität, Spielerhoheit oder Weltbestand,
// (3) andere Figuren handlungsfähig bleiben und (4) Gegenmittel deterministisch wirken (Verlassen, Kollaps, Unterhalt,
// Zusammenstoß)? Reines Modell ohne Produktimport: es beschreibt Architektur, keine Werte und keine Freigabe.
// Aufruf: node j05_domain_zustand.mjs <ausgabeordner>
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const [out] = process.argv.slice(2);
if (!out) { console.error('Aufruf: node j05_domain_zustand.mjs <ausgabe>'); process.exit(2); }

const RANKS = ['F', 'E', 'D', 'C', 'B', 'A', 'S'];
// Geschlossene Liste der Regelstellen, die ein Domaingesetz verändern darf (Hypothese J, Werte nur Beispiele).
const HOOKS = {
  band_step_cost: { desc: 'ein Bandschritt im Feld kostet die Hauptaktion statt der Nebenaktion', params: {} },
  detection: { desc: 'Verbergen im Feld ist für Beobachter um eine Stufe schwerer (Wahrnehmung des Inhabers)', params: { steps: [1, 1] } },
  element_state: { desc: 'Wesen im Feld erhalten am Zugbeginn einen Elementzustand (z. B. unterkühlt)', params: { state: ['unterkuehlt', 'nass', 'geerdet'] } },
  aspect_feature: { desc: 'eigene Techniken des Domainaspekts erhalten ein zusätzliches Budgetmerkmal (z. B. Reichweite)', params: { feature: ['reach', 'cover', 'crowd'] } },
  flee_cost: { desc: 'Flucht aus dem Feld verlangt eine Probe (Körper gegen Wille des Inhabers)', params: {} },
  // Bewusst NICHT in der Liste: eine Reaktion ohne eigene Aktion (Zusatzaktion) – braucht eine eigene Nutzerentscheidung
  // zur Aktionsökonomie (KAMPF-15, GPT-Gegenreview der Monsteranalyse 28.10.).
};
// Ausdrücklich verbotene Ziele eines Gesetzes (Engineautorität und Spielerhoheit, Kanon §1–§3, §5):
const FORBIDDEN = ['time', 'ownership', 'consent', 'quest_state', 'xp', 'loot', 'death', 'player_choice', 'npc_attitude', 'knowledge', 'action_count', 'immunity_all', 'damage_multiplier_unbounded'];

function lawErrors(law) {
  const e = [];
  if (!law || typeof law !== 'object') return ['law: object'];
  if (FORBIDDEN.includes(law.hook)) e.push(`hook ${law.hook} is reserved to the engine / the player`);
  else if (!HOOKS[law.hook]) e.push(`hook ${law.hook} is not in the closed list`);
  else for (const [k, v] of Object.entries(law.params || {})) {
    const rule = HOOKS[law.hook].params[k];
    if (!rule) e.push(`param ${k} unknown`);
    else if (typeof rule[0] === 'number' ? !(v >= rule[0] && v <= rule[1]) : !rule.includes(v)) e.push(`param ${k}: ${v} out of bounds`);
  }
  return e;
}

// Faltung: Zustand allein aus Ereignissen (keine zweite Zustandsbank)
function apply(s, ev) {
  const d = ev.d;
  switch (ev.t) {
    case 'domain.prepared': s.prepared[d.owner] = { round: d.round, law: d.law, center: d.center }; break;
    case 'domain.raised': delete s.prepared[d.owner]; s.domains[d.owner] = { owner: d.owner, law: d.law, center: d.center, since: d.round, upkeep: d.upkeep }; break;
    case 'domain.upkept': s.res[d.owner] -= d.cost; break;
    case 'domain.dropped': delete s.domains[d.owner]; s.log.push(`${d.owner}: ${d.reason}`); break;
    case 'domain.contested': s.contested = d.bands; break;
    case 'hp.changed': s.hp[d.id] = d.hp; break;
    default: throw Error(`unknown event ${ev.t}`);
  }
  return s;
}
const fold = (events, base) => events.reduce((s, e) => apply(s, e), structuredClone(base));

// Engine-Entscheidungen (reine Funktionen über dem gefalteten Zustand)
function raise(s, who, round) {
  const p = s.prepared[who];
  if (RANKS.indexOf(s.rank[who]) < RANKS.indexOf('B')) return { refuse: 'Domain erst ab B (Lore core.19/E-R1: B-Leitbild)' };
  if (s.domains[who]) return { refuse: 'nur eine persönliche Domain gleichzeitig' };
  if (!p || p.round !== round - 1) return { refuse: 'Domain braucht eine sichtbare Vorbereitung im eigenen vorigen Zug (Ankündigung)' };
  const errors = lawErrors(p.law);
  if (errors.length) return { refuse: errors.join('; ') };
  return { events: [{ t: 'domain.raised', d: { owner: who, law: p.law, center: p.center, round, upkeep: { resource: 'mp', cost: 6 } } }] };
}
function roundStart(s, round) {
  const ev = [];
  for (const d of Object.values(s.domains)) {
    if (s.hp[d.owner] <= 0) { ev.push({ t: 'domain.dropped', d: { owner: d.owner, reason: 'incapacitated' } }); continue; }
    if (s.res[d.owner] < d.upkeep.cost) { ev.push({ t: 'domain.dropped', d: { owner: d.owner, reason: 'upkeep' } }); continue; }
    ev.push({ t: 'domain.upkept', d: { owner: d.owner, round, cost: d.upkeep.cost } });
  }
  // Zusammenstoß: überlappen zwei feindliche Felder im selben Band, gilt dort keines der beiden Gesetze
  const ds = Object.values(s.domains);
  const bands = [];
  for (let i = 0; i < ds.length; i++) for (let j = i + 1; j < ds.length; j++) if (s.side[ds[i].owner] !== s.side[ds[j].owner] && ds[i].center === ds[j].center) bands.push(ds[i].center);
  if (bands.length) ev.push({ t: 'domain.contested', d: { bands } });
  return ev;
}
/** Welche Gesetze gelten für `actor` in `band`? Nur Felder fremder Seite, nie im umkämpften Band. */
function lawsFor(s, actor, band) {
  if ((s.contested || []).includes(band)) return [];
  return Object.values(s.domains).filter((d) => d.center === band && s.side[d.owner] !== s.side[actor]).map((d) => d.law.hook);
}
/** Handlungsfähigkeit: welche Aktionsarten bleiben einem Wesen im Feld (Gesetz ändert Kosten, nimmt keine Art weg). */
function actionsLeft(s, actor, band) {
  const laws = lawsFor(s, actor, band);
  return { attack: true, skill: true, item: true, flee: true, step: laws.includes('band_step_cost') ? 'Hauptaktion' : 'Nebenaktion', laws };
}

const base = { prepared: {}, domains: {}, contested: [], log: [], hp: { vael: 300, alaric: 120, brenna: 90, wyrm: 400 }, res: { vael: 20, wyrm: 40 },
  rank: { vael: 'B', alaric: 'D', brenna: 'E', wyrm: 'B' }, side: { vael: 'foe', wyrm: 'foe2', alaric: 'pc', brenna: 'pc' } };
const results = [];
const check = (name, fn) => { try { fn(); results.push({ name, ok: true }); } catch (err) { results.push({ name, ok: false, why: err.message }); } };

const frost = { hook: 'band_step_cost', params: {} };
let log = [{ t: 'domain.prepared', d: { owner: 'vael', round: 1, law: frost, center: 'ENGAGED' } }];
check('Rangschwelle: ein D-Rang kann keine Domain errichten', () => {
  const s = fold([{ t: 'domain.prepared', d: { owner: 'alaric', round: 1, law: frost, center: 'ENGAGED' } }], base);
  assert.match(raise(s, 'alaric', 2).refuse, /ab B/);
});
check('Ankündigung: ohne Vorbereitung im vorigen Zug keine Domain', () => {
  assert.match(raise(fold([], base), 'vael', 2).refuse, /Vorbereitung/);
});
check('Geschlossene Liste: verbotene Regelstelle wird abgelehnt', () => {
  for (const hook of ['xp', 'consent', 'death', 'immunity_all', 'action_count']) {
    const s = fold([{ t: 'domain.prepared', d: { owner: 'vael', round: 1, law: { hook }, center: 'ENGAGED' } }], base);
    assert.match(raise(s, 'vael', 2).refuse, /reserved|closed list/);
  }
});
check('Errichten nach Ankündigung bucht genau ein Ereignis', () => {
  const r = raise(fold(log, base), 'vael', 2);
  assert.equal(r.events.length, 1); log = log.concat(r.events);
});
check('Nur eine Domain je Inhaber', () => { assert.match(raise(fold(log, base), 'vael', 3).refuse, /nur eine/); });
check('Handlungsfähigkeit: niedrigere Ränge behalten alle Aktionsarten, nur der Bandschritt wird teurer', () => {
  const a = actionsLeft(fold(log, base), 'brenna', 'ENGAGED');
  assert.deepEqual([a.attack, a.skill, a.item, a.flee, a.step], [true, true, true, true, 'Hauptaktion']);
  const outside = actionsLeft(fold(log, base), 'brenna', 'SHORT');
  assert.equal(outside.step, 'Nebenaktion');
});
check('Unterhalt: Ressource wird je Runde gebucht, bei Mangel kollabiert die Domain', () => {
  let l = log;
  for (let round = 3; round <= 6; round++) l = l.concat(roundStart(fold(l, base), round));
  const s = fold(l, base);
  assert.equal(s.domains.vael, undefined); assert.ok(s.log.includes('vael: upkeep'));
});
check('Kollaps bei Kampfunfähigkeit des Inhabers', () => {
  const l = log.concat([{ t: 'hp.changed', d: { id: 'vael', hp: 0 } }]);
  const s = fold(l.concat(roundStart(fold(l, base), 3)), base);
  assert.equal(s.domains.vael, undefined); assert.ok(s.log.includes('vael: incapacitated'));
});
check('Zusammenstoß: im gemeinsamen Band gilt keines der beiden Gesetze', () => {
  let l = log.concat([{ t: 'domain.prepared', d: { owner: 'wyrm', round: 2, law: { hook: 'detection', params: { steps: 1 } }, center: 'ENGAGED' } }]);
  l = l.concat(raise(fold(l, base), 'wyrm', 3).events);
  l = l.concat(roundStart(fold(l, base), 4));
  assert.deepEqual(lawsFor(fold(l, base), 'brenna', 'ENGAGED'), []);
});
check('Replay/Reload: gleiche Ereignisse ergeben denselben Zustand (JSON-identisch)', () => {
  const a = JSON.stringify(fold(log, base)), b = JSON.stringify(fold(JSON.parse(JSON.stringify(log)), base));
  assert.equal(a, b);
});
check('Swipe/Revision: wird der Zug mit der Errichtung ersetzt, bleibt keine Domain zurück, die Vorbereitung schon', () => {
  const swiped = fold(log.slice(0, 1), base);
  assert.equal(swiped.domains.vael, undefined);
  assert.ok(swiped.prepared.vael);
  assert.equal(JSON.stringify(swiped), JSON.stringify(fold(log.slice(0, 1), base)));
});
check('Reaktion ohne eigene Aktion ist keine freigegebene Regelstelle', () => {
  assert.match(lawErrors({ hook: 'reaction_free' })[0], /closed list/);
});
check('Gesetzesparameter außerhalb der Grenzen werden abgelehnt', () => {
  assert.ok(lawErrors({ hook: 'detection', params: { steps: 3 } }).length > 0);
  assert.ok(lawErrors({ hook: 'element_state', params: { state: 'versteinert' } }).length > 0);
});

const ok = results.filter((r) => r.ok).length;
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'j05_domain_zustand.json'), JSON.stringify({ meta: { prototype: 'J05', node: process.version, note: 'reines Architekturmodell, keine Produktfunktion, keine Werte' }, hooks: HOOKS, forbidden: FORBIDDEN, results }, null, 1));
const md = ['# J05 · Domain als gefalteter Zustand (Ausgabe)', '', `${ok}/${results.length} Prüfungen grün.`, '', '| Prüfung | Ergebnis |', '|---|---|',
  ...results.map((r) => `| ${r.name} | ${r.ok ? 'grün' : `ROT: ${r.why}`} |`), '',
  '**Geschlossene Regelstellen (Beispiele):** ' + Object.entries(HOOKS).map(([k, v]) => `\`${k}\` – ${v.desc}`).join('; ') + '.', '',
  '**Für Gesetze gesperrt:** ' + FORBIDDEN.map((f) => `\`${f}\``).join(', ') + '.'];
fs.writeFileSync(path.join(out, 'j05_domain_zustand.md'), md.join('\n') + '\n');
console.log('J05', `${ok}/${results.length}`);
if (ok !== results.length) process.exit(1);
