// Case 8 (re-derivation of the row classified "teilweise"): detour and return to the way: "Zurück zum Weg" only outside
// a Dungeon; approaching stays.
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { foldChat, content, SC, FX, typed, reply, planned, outcomeOf, rec, ENGINE } from './lib.mjs';
const TO = await import(pathToFileURL(path.join(ENGINE, 'src/v4/travel_options.js')).href);
const under = (s) => TO.travelOptions(s, content).options.filter((o) => o.group === 'underway').map((o) => o.label);
let found = null;
for (const [k, v] of [['user20', { chat: FX.chat }], ...Object.entries(SC)]) {
    for (let n = 1; n < v.chat.length && !found; n++) {
        if (v.chat[n].is_user) continue;
        const s = foldChat(v.chat.slice(0, n + 1)).state;
        if (s.scene?.approaching && !s.encounter && !s.pending_combat?.length) found = [k, n, v.chat];
    }
}
const [k, n, src] = found;
const chat = structuredClone(src.slice(0, n + 1));
let s = foldChat(chat).state;
console.log(`start ${k}#${n}: at=${s.scene.at} (${s.places[s.scene.at]?.name}) approaching=${s.scene.approaching} approaching_at=${s.scene.approaching_at} intents=${JSON.stringify(Object.values(s.intents || {}).filter((i) => i.status === 'active').map((i) => [i.goal, i.place]))}`);
console.log('  Unterwegs:', JSON.stringify(under(s)));
// the detour: a planned step to a new place nearby (below the place he stands at)
await planned(chat, 'I step off the road to the old shrine by the wayside.', { commands: [{ seq: 1, type: 'go', to: { new: 'old wayside shrine' }, quote: 'I step off the road to the old shrine by the wayside' }] });
const o1 = outcomeOf(chat, chat.length - 1);
console.log('detour GO:', JSON.stringify(o1?.resolutions), rec(chat.at(-1))?.action_error || '');
await reply(chat, 'A few steps off the road he stands at the old wayside shrine.', { scene: 'here', expected: { 1: { arrived: true, at: { new: { name: 'old wayside shrine', kind: 'site', parent: s.scene.at } }, with: null } },
    deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'old wayside shrine', kind: 'site', parent: s.scene.at } }, with: null, forced_by: null }], memory: null });
s = foldChat(chat).state;
console.log(`after the detour: at=${s.scene.at} (${s.places[s.scene.at]?.name}, parent ${s.places[s.scene.at]?.parent}) approaching=${s.scene.approaching} approaching_at=${s.scene.approaching_at}`);
console.log('  Unterwegs:', JSON.stringify(under(s)));
const back = TO.travelOptions(s, content).options.find((o) => /^Zurück zum Weg/.test(o.label));
if (back) {
    await typed(chat, { id: 'sel-b', kind: 'go', move: 'go', to: back.to, label: back.label });
    await reply(chat, 'He walks back to the road.', { scene: 'here', expected: { 1: { arrived: true, at: back.to, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: back.to, with: null, forced_by: null }], memory: null });
    s = foldChat(chat).state;
    console.log(`after "Zurück zum Weg": at=${s.scene.at} approaching=${s.scene.approaching || '-'} approaching_at=${s.scene.approaching_at || '-'}`);
    console.log('  Unterwegs:', JSON.stringify(under(s)), '| the journey goal elsewhere in the panel:', JSON.stringify(TO.travelOptions(s, content).options.filter((o) => /Catacombs|Warrens|Grotto/.test(o.label)).map((o) => `${o.group}:${o.label}`)));
} else console.log('no "Zurück zum Weg" offered');
