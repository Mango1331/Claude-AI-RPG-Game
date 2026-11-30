// Probe 1 (GPR5 / F2): what each system action books and leaves untouched; reload, delete, revision.
import { content, SC, U20, rec, foldChat, actionPrefix, system, planned, events, types, outcome, out } from './lib.mjs';
import { itemTraits } from '../engine/src/v4/items.js';
import { pendingExtraction } from '../engine/src/v4/runtime.js';

const MARKET = SC.s07_kampf.chat;
const SWORD = 'obj.t20.rusted_old_sword', RATION = 'obj.t23.trail_ration';
function withPotions(hp = 30) {
    const chat = structuredClone(MARKET.slice(0, 25)), s = foldChat(chat).state;
    const potion = { id: 'obj.test.healing_potion', name: 'healing potion', kind: 'item', stack: true, qty: 2, unit: null, ...itemTraits(content, { name: 'healing potion' }, s.clock.minute), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s.turn, how: 'bought' } };
    chat.at(-1).extra.avereth.events.splice(-1, 0, { t: 'object.created', d: { object: potion } }, { t: 'resource.changed', d: { id: 'pc', resource: 'hp', value: hp } });
    return chat;
}
const pick = (s) => ({ minute: s.clock.minute, turn: s.turn, rngN: s.rng.n, pulse: JSON.stringify(s.pulse ?? null), quests: JSON.stringify(s.quests), growth: JSON.stringify(s.growth ?? null),
    others: JSON.stringify(Object.fromEntries(Object.entries(s.entities).filter(([id]) => id !== 'pc'))), relations: JSON.stringify(s.relations ?? null), facts: Object.keys(s.facts || {}).length,
    memories: (s.memories || []).length, threads: JSON.stringify(s.threads ?? null), present: JSON.stringify(s.scene.present), awareness: JSON.stringify(s.scene.awareness ?? null), decisions: JSON.stringify(s.decisions ?? null) });
const cases = [
    ['#take (free sword, U20@25)', () => structuredClone(U20.slice(0, 25)), `#take ${SWORD}`],
    ['#drop (ration, market@25)', () => structuredClone(MARKET.slice(0, 25)), `#drop ${RATION}`],
    ['#use food (ration)', () => structuredClone(MARKET.slice(0, 25)), `#use ${RATION}`],
    ['#use potion (HP 30)', () => withPotions(30), '#use obj.test.healing_potion'],
    ['#use potion (HP 70, capped)', () => withPotions(70), '#use obj.test.healing_potion'],
    ['#unequip weapon', () => structuredClone(MARKET.slice(0, 25)), '#unequip weapon'],
];
for (const [name, make, text] of cases) {
    const chat = make(), s0 = foldChat(chat).state, p0 = pick(s0), stamp0 = actionPrefix(chat);
    const { r, calls } = await system(chat, text);
    const s1 = foldChat(chat).state, p1 = pick(s1);
    const changed = Object.keys(p0).filter((k) => p0[k] !== p1[k]);
    const record = rec(chat.at(-1));
    out(`\n== ${name}`, '');
    out('  action/calls', [r.action, calls]);
    out('  panel', (r.panels || []).join(' | ').slice(0, 230));
    out('  event types', types(chat));
    out('  changed aspects (of minute,turn,rngN,pulse,quests,growth,others,relations,facts,memories,threads,present,awareness,decisions)', changed);
    out('  turn before/after', [s0.turn, s1.turn]);
    out('  record keys', Object.keys(record));
    out('  pendingExtraction', (() => { try { return pendingExtraction(chat) ?? null; } catch (e) { return 'err ' + e.message; } })());
    // reload: serialise, parse, fold again
    const again = foldChat(JSON.parse(JSON.stringify(chat))).state;
    out('  reload equal', JSON.stringify(again) === JSON.stringify(s1));
    // revision stamp changes (a stale draft is refused)
    out('  revision stamp changed', actionPrefix(chat) !== stamp0);
    // delete the system message: the state is the one before
    const del = chat.slice(0, -1);
    out('  delete restores', JSON.stringify(foldChat(del).state) === JSON.stringify(s0));
    out('  fold errors/failures', [foldChat(chat).errors?.length ?? 0, foldChat(chat).failures?.length ?? 0]);
}
