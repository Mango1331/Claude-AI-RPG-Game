// Forschung E · Experiment H: sensitivity to player decisions (focus target, start band, kit, stat style, rest
// threshold) for a solo developed F character (L5) on the three F floors, current content (M0) and model M1.
import fs from 'node:fs'; import path from 'node:path';
import { lib } from './sim276lib.mjs';
const [root, out, nArg] = process.argv.slice(2); const N = Number(nArg || 60);
const L = await lib(root);
const M1 = { slots: (sl) => { const m = sl.filter((x) => x.role === 'minion'); const rest = sl.filter((x) => x.role !== 'minion'); return [...m, ...m.map((x) => ({ ...x, id: x.id + '_b' })), ...rest]; } };
const DG = [['loc.glimmerdeep_grotto', 1], ['loc.mossback_warrens', 1], ['loc.old_crown_catacombs', 1]];
const rows = [];
const base = (cls) => ({ cls, level: 5, kit: 'aoe', prof: 2, learned: true, learnedProf: 2, gear: 'fine', potions: 2 });
const variants = [
  ['Referenz (AoE-Kit, ausgewogen, schwächstes Ziel, Rast <70 % HP / <50 % Ressource)', {}, {}],
  ['Fokus: stärkster Angreifer zuerst', {}, { target: 'strongest' }],
  ['Kit: Einzelziel statt Fläche', { kit: 'single' }, {}],
  ['Werte: offensiv', { style: 'offensive' }, {}],
  ['Werte: defensiv', { style: 'defensive' }, {}],
  ['Start: ENGAGED', { band: 'ENGAGED' }, {}],
  ['Start: LONG', { band: 'LONG' }, {}],
  ['Rast erst <40 % HP / <25 % Ressource', {}, { restHp: 0.4, restRes: 0.25 }],
  ['Rast schon <90 % HP / <70 % Ressource', {}, { restHp: 0.9, restRes: 0.7 }],
  ['Trank schon <60 % HP', {}, { potionAt: 0.6 }],
];
for (const [mname, mod] of [['M0_ist', {}], ['M1_verteilt', M1]]) for (const cls of ['warrior', 'mage', 'rogue']) for (const [vname, b, p] of variants) {
  let clear = 0, rests = 0, h = 0, pots = 0, deaths = 0, n = 0;
  for (const [d, fl] of DG) {
    const r = L.many({ ...base(cls), ...b }, (k) => L.floorPlan(d, fl, `H|${d}|c${k}`, mod), N, { rest: 'needed', restHp: 0.7, restRes: 0.5, maxRestH: 8, ...p });
    clear += r.clear; rests += r.rests || 0; h += r.restH || 0; pots += r.potions || 0; deaths += r.death; n++;
  }
  rows.push({ model: mname, cls, variant: vname, clear: Math.round(clear / n), death: Math.round(deaths / n), rests: +(rests / n).toFixed(2), restH: +(h / n).toFixed(1), potions: +(pots / n).toFixed(2) });
}
fs.writeFileSync(path.join(out, 'sensitivity_results.json'), JSON.stringify(rows, null, 1));
for (const r of rows) console.log(r.model, r.cls.padEnd(7), r.variant.padEnd(80), r.clear, r.death, r.rests, r.restH, r.potions);
