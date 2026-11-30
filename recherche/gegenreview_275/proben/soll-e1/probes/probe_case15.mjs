// Case 15 (party follows or waits): a waiting member stays where she waits; the travel choice asks nobody and changes
// no mode. Archived state s09_party (two followers in Alderwatch); "#party wait" is the engine's own system command.
import { content, SC, foldChat, rec, typed, reply, outcomeOf, scripted, prepareGenerationAsync } from './lib.mjs';
import { travelOptions } from '../engine/src/v4/travel_options.js';
const base = structuredClone(SC.s09_party.chat);
const modes = (c) => JSON.stringify(Object.values(foldChat(c).state.party?.members || {}).map((m) => [m.who, m.mode, m.at || null]));
console.log('before:', modes(base), 'at', foldChat(base).state.scene.at);
const chat = structuredClone(base); const calls = [];
chat.push({ mes: '#party wait Sera', is_user: true, is_system: false, extra: {} });
const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([], calls) });
const s1 = foldChat(chat).state, t1 = travelOptions(s1, content);
console.log(`"#party wait Sera": action=${r?.action} ${JSON.stringify(r?.panels || '').slice(0, 160)} calls=${JSON.stringify(calls)} modes ${modes(chat)}`);
console.log(`panel party line data: follow=${t1.party.follow.map((f) => f.label)} wait=${t1.party.wait.map((f) => `${f.label}@${f.at}`)}`);
const o = t1.options.find((x) => x.label === 'Crownheart');
console.log(`option ${o.label}: party=${JSON.stringify(o.party)}`);
const b = structuredClone(chat); const cb = []; await typed(b, { id: 'sel', kind: 'go', move: 'go', to: o.to, label: o.label }, { calls: cb });
console.log(`typed: go.with=${JSON.stringify(outcomeOf(b, b.length - 1)?.auth?.gos?.map((g) => g.with || null))} calls=${JSON.stringify(cb)} modes after the choice ${modes(b)} err=${rec(b.at(-1)).action_error || ''}`);
await reply(b, 'He and Dann walk the road to Crownheart and come in by its gate.', { scene: 'here', expected: { 1: { arrived: true, at: o.to, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: o.to, with: null, forced_by: null }], memory: null });
const z = foldChat(b).state;
console.log(`Z: at ${z.scene.at}; present ${JSON.stringify(z.scene.present)}; modes ${modes(b)}`);
