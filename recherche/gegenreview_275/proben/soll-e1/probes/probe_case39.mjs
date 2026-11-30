// Case 39: the candidates of the combined way out: at most four shown, only from the four sources, never a refuted
// report, closed without a known way to the gate. Options are a pure function of the state (User20 M48).
import { content, upTo, foldChat, S4, S3, S2, S1, CATA, HALL, TOWN } from './lib.mjs';
import { travelOptions, travelById, OUT_SHOWN } from '../engine/src/v4/travel_options.js';
const s = foldChat(upTo(48)).state;
const out = (x) => travelOptions(x, content).options.filter((o) => o.group === 'out').map((o) => `${o.disabled ? 'X ' : ''}${o.to.split('.').slice(-2).join('.')}${o.more ? '(Mehr)' : ''}${o.disabled ? ' [' + o.disabled + ']' : ''}`).join(' | ');
console.log('as archived (ready contract, set out from Alderwatch):', out(s));
// source 2: goals; a refuted report among them
{
    const x = structuredClone(s);
    const rep = Object.values(x.places).find((p) => p.known === 'reported');
    x.intents['intent.a'] = { id: 'intent.a', goal: `reach ${rep.name}`, place: rep.id, status: 'active' };
    x.intents['intent.b'] = { id: 'intent.b', goal: 'reach Crownheart', place: 'loc.crownheart', status: 'paused' };
    x.intents['intent.c'] = { id: 'intent.c', goal: 'done one', place: 'loc.alderwatch.verge', status: 'done' };
    console.log('+ an active goal at a reported place, a paused goal, a finished goal:', out(x));
    x.places[rep.id].known = 'false';
    console.log('  the reported place refuted:', out(x), '| #go refuted:', travelById(x, content, rep.id) ? 'accepted' : 'refused');
}
// source 1: scene.approaching (set by hand: it never occurs inside a Dungeon in archived play)
{ const x = structuredClone(s); x.scene.approaching = 'loc.crownheart'; console.log('+ scene.approaching = Crownheart (synthetic):', out(x)); }
// a room as a goal: never a far destination
{ const x = structuredClone(s); x.intents['intent.r'] = { id: 'intent.r', goal: 'reach part 1', place: S1, status: 'active' }; console.log('+ a goal that is a room of this Dungeon:', out(x)); }
// no known way to the gate: the link part 2 – part 1 unknown (hidden)
{ const x = structuredClone(s); const l = Object.values(x.links).find((l) => [l.a, l.b].includes(S1) && [l.a, l.b].includes(S2)); l.hidden = true; console.log('the way part 2 – part 1 not known:', out(x)); }
// more than four
{ const x = structuredClone(s); for (let i = 0; i < 6; i++) { const id = `loc.test_goal_${i}`; x.places[id] = { id, name: `Goal ${i}`, kind: 'site', parent: TOWN, known: 'visited' }; x.intents[`intent.t${i}`] = { id: `intent.t${i}`, goal: `reach Goal ${i}`, place: id, status: 'active' }; }
  const o = travelOptions(x, content).options.filter((o) => o.group === 'out'); console.log(`eight candidates: shown ${o.filter((y) => !y.more).length} (OUT_SHOWN ${OUT_SHOWN}), under "Mehr" ${o.filter((y) => y.more).length}`); }
