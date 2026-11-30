// Case 10/11 (changed expectation): the "Eintreten" card shows the gate's terms from gateState; "nur Gilde"/"voll" are
// closed with their reason; a sealed way down is closed with its reason. Options are a pure function of the state.
import { content, FX, SC, upTo, foldChat, hashGo, outcomeOf, rec, S4, CATA } from './lib.mjs';
import { travelOptions, travelById } from '../engine/src/v4/travel_options.js';
import { livingOf, gateState } from '../engine/src/v4/living.js';
const base = structuredClone(foldChat(upTo(48)).state); base.scene.at = CATA;
const x0 = livingOf(base, CATA);
console.log('dungeon record keys:', Object.keys(x0).join(','), '| gate:', JSON.stringify(x0.gate), '| capacity', x0.capacity, '| pass', JSON.stringify(x0.pass || null), '| membership', JSON.stringify(base.guild?.membership || null));
const enter = (s) => { const o = travelOptions(s, content).options.find((o) => o.enter); return `label="${o.label}" sub="${o.sub}" disabled=${JSON.stringify(o.disabled || null)} | #go ${travelById(s, content, CATA) ? 'accepted' : 'refused'} | gateState=${JSON.stringify(gateState(s, content, CATA, { group: 1 }))}`.slice(0, 520); };
console.log('as archived     :', enter(base));
{ const s = structuredClone(base); livingOf(s, CATA).gate.fee_cp = 25; delete livingOf(s, CATA).pass; for (const q of Object.values(s.quests)) if (q.clear?.dungeon === CATA) q.status = 'completed'; console.log('fee due         :', enter(s)); }
{ const s = structuredClone(base); livingOf(s, CATA).gate.fee_cp = 25; livingOf(s, CATA).pass = { turn: 1, cp: 25 }; console.log('pass paid       :', enter(s)); }
{ const s = structuredClone(base); livingOf(s, CATA).gate.fee_cp = 25; delete livingOf(s, CATA).pass; console.log('fee, contract   :', enter(s)); }
{ const s = structuredClone(base); livingOf(s, CATA).gate.requires = 'guild'; s.guild = { ...(s.guild || {}), membership: null }; console.log('guild only      :', enter(s)); }
{ const s = structuredClone(base); livingOf(s, CATA).capacity = 0; console.log('full            :', enter(s)); }
// sealed way down at the end of level 1 (User20 M48 stands at the end of level 1)
{
    const s = structuredClone(foldChat(upTo(48)).state);
    const x = livingOf(s, CATA);
    console.log('floors:', JSON.stringify(Object.fromEntries(Object.entries(x.floors).map(([k, f]) => [k, { sealed: f.sealed }]))), 'run.floors:', JSON.stringify(Object.fromEntries(Object.entries(x.run.floors).map(([k, f]) => [k, { cleared: f.cleared }]))));
    const down = (st) => travelOptions(st, content).options.filter((o) => typeof o.to === 'object').map((o) => `${o.label}${o.disabled ? ' | Gesperrt: ' + o.disabled : ''}`).join(' ; ');
    console.log('down as archived:', down(s));
    const sealed = structuredClone(s); const xs = livingOf(sealed, CATA); xs.floors[1].sealed = true; xs.run.floors[1] = { ...(xs.run.floors[1] || {}), cleared: false };
    console.log('down, level 1 sealed and not cleared:', down(sealed));
}
