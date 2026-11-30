// §3.1 (3) / §3.2: known reasons close an option with their text: creatures he left in a room on the way, a known bar;
// a hidden bar closes nothing (the handler decides when it is sent). User20 world at M48.
import { content, upTo, foldChat, rec, hashGo, outcomeOf, S4, S3, S2, S1, CATA, HALL } from './lib.mjs';
import { travelOptions, travelById } from '../engine/src/v4/travel_options.js';
const list = (s) => travelOptions(s, content).options.map((o) => `${o.disabled ? 'X' : ' '} ${o.label}${o.disabled ? ' | Gesperrt: ' + o.disabled : ''}`).join('\n      ');
const s = foldChat(upTo(48)).state;
// creatures he left in part 2
{
    const d = structuredClone(s);
    const any = Object.values(d.entities).find((e) => e.kind === 'creature');
    d.entities['mon.left'] = { ...(any || {}), id: 'mon.left', kind: 'creature', name: 'grave rat', species: 'grave rat', status: 'alive', threat: true, left: { at: S2, minute: d.clock.minute, turn: d.turn } };
    console.log('creatures left in part 2:\n      ' + list(d));
    console.log('   #go hall:', travelById(d, content, HALL) ? 'accepted' : 'refused', '| #go part 3 (adjacent, not through the room):', travelById(d, content, S3) ? 'accepted' : 'refused');
}
// a hidden bar on the way part 2 -> part 1, then the same bar known
for (const hidden of [true, false]) {
    const chat = upTo(48), s0 = foldChat(chat).state;
    const link = Object.values(s0.links).find((l) => [l.a, l.b].includes(S1) && [l.a, l.b].includes(S2));
    rec(chat[48]).events.push({ t: 'feature.set', d: { feature: { id: 'feat.8', at: S2, name: 'fallen portcullis', kind: 'obstacle', hidden, status: 'active', trigger: null, stat: 'STR', difficulty: 'hard', harm: null, on: null, since: { turn: 21, minute: 800 }, found: hidden ? null : { turn: 21, minute: 800, how: 'seen' }, history: [], by: 'test' } } }, { t: 'link.set', d: { link: { ...link, feature: 'feat.8' } } });
    const b = foldChat(chat).state;
    console.log(`${hidden ? 'HIDDEN' : 'known'} bar between part 2 and part 1:\n      ` + list(b));
    const opt = travelById(b, content, HALL);
    console.log('   #go hall:', opt ? 'accepted by the target source' : 'refused by the target source');
    if (opt) { await hashGo(chat, HALL); const o = outcomeOf(chat, 49); console.log('   handler:', (o?.actions || []).join(' ').slice(0, 260), '| gos', JSON.stringify(o?.auth?.gos?.map((g) => g.to) || [])); }
}
