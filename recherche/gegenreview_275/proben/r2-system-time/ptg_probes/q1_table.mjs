// Q1: one action by each path that allows it: minutes, PULSE, growth, narration (action), model calls.
import { SC, U20, foldChat, content, clone, system, planned, typed, facts, rec, ROOT, ENGINE } from './lib.mjs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const items = await import(pathToFileURL(path.join(ROOT, 'src/v4/items.js')).href);
const is275 = ENGINE === 'engine';
const MARKET = SC.s07_kampf.chat, CHAR = SC.s10_charakter.chat, TOWN = SC.s01_stadt.chat;
const RATION = 'obj.t23.trail_ration', SWORD = 'obj.t20.rusted_old_sword', POTION = 'obj.test.healing_potion';
function inject(chat, events) {
    const i = chat.findLastIndex((m) => m.extra?.avereth?.events?.length);
    chat[i].extra.avereth.events.splice(-1, 0, ...events);
    return chat;
}
function potions(chat, hp) {
    const s = foldChat(chat).state;
    const potion = { id: POTION, name: 'healing potion', kind: 'item', stack: true, qty: 3, unit: null, ...items.itemTraits(content, { name: 'healing potion' }, s.clock.minute), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s.turn, how: 'bought' } };
    return inject(chat, [{ t: 'object.created', d: { object: potion } }, ...(hp != null ? [{ t: 'resource.changed', d: { id: 'pc', resource: 'hp', value: hp } }] : [])]);
}
const rows = [];
async function run(name, pathName, base, fn) {
    const chat = clone(base), calls = [];
    let r, err = null;
    try { r = await fn(chat, calls); } catch (e) { err = String(e.message || e); }
    const f = err ? { error: err } : facts(chat, r, calls, base);
    rows.push({ name, path: pathName, ...f });
}
// ---------------------------------------------------------------- states
const market = () => potions(clone(MARKET.slice(0, 25)), 30);         // Alderwatch stall, inside/safe, two people here
const dungeon = () => potions(clone(U20.chat.slice(0, 29)), null);     // catacombs l1_s1 after the fight (HP 52), a free sword on the floor
const char = () => clone(CHAR.slice(0, 83));                            // E mage with offers, outside the catacombs gate
const town = () => clone(TOWN.slice(0, 67));                            // Guild hall, contract ready

// take a ground object (dungeon)
await run('take sword (dungeon)', 'system #take', dungeon(), (c, k) => system(c, `#take ${SWORD}`, k));
await run('take sword (dungeon)', 'free text', dungeon(), (c, k) => planned(c, { type: 'take', object: SWORD }, 'I pick up the old sword.', { calls: k }));
// use a healing potion
for (const [where, base] of [['market', market], ['dungeon', dungeon]]) {
    await run(`healing potion (${where})`, 'system #use', base(), (c, k) => system(c, `#use ${POTION}`, k));
    await run(`healing potion (${where})`, 'typed use (hud_roleplay)', base(), (c, k) => typed(c, { kind: 'use', object: POTION }, { text: 'Benutzen: healing potion', calls: k }));
    await run(`healing potion (${where})`, 'typed use (hud_free)', base(), (c, k) => typed(c, { kind: 'use', object: POTION }, { text: 'I drink it down.', mode: 'hud_free', calls: k, plan: { commands: [{ seq: 1, type: 'use', object: POTION, qty: 1, quote: 'I drink it down.' }], hud_binding: { id: 'sel-1', decision: 'use', seqs: [1] } } }));
    await run(`healing potion (${where})`, 'free text', base(), (c, k) => planned(c, { type: 'use', object: POTION, qty: 1 }, 'I drink a healing potion.', { calls: k }));
}
// eat
await run('eat ration (market)', 'system #use', market(), (c, k) => system(c, `#use ${RATION}`, k));
await run('eat ration (market)', 'typed use (hud_roleplay)', market(), (c, k) => typed(c, { kind: 'use', object: RATION }, { calls: k }));
await run('eat ration (market)', 'free text', market(), (c, k) => planned(c, { type: 'use', object: RATION, qty: 1 }, 'I eat the trail ration.', { calls: k }));
// equip / unequip
{
    const s = foldChat(market()).state, worn = s.entities.pc.sheet.equipment.weapon, ref = typeof worn === 'string' ? worn : worn.object || worn.id;
    await run('unequip weapon (market)', 'system #unequip', market(), (c, k) => system(c, '#unequip weapon', k));
    await run('unequip weapon (market)', 'free text', market(), (c, k) => planned(c, { type: 'unequip', object: `item.${ref}` }, 'I take my weapon off.', { calls: k }));
    const off = market(); await system(off, '#unequip weapon');
    await run('equip weapon (market)', 'system #equip', off, (c, k) => system(c, `#equip item.${ref}`, k));
    await run('equip weapon (market)', 'free text', off, (c, k) => planned(c, { type: 'equip', object: `item.${ref}` }, 'I take my staff in hand again.', { calls: k }));
}
// drop
await run('drop ration (market)', 'system #drop', market(), (c, k) => system(c, `#drop ${RATION}`, k));
await run('drop ration (market)', 'free text', market(), (c, k) => planned(c, { type: 'drop', object: RATION }, 'I put the trail ration down.', { calls: k }));
// rest
for (const [where, base] of [['market', market], ['dungeon', dungeon], ['catacombs gate', char]]) {
    await run(`rest 60 (${where})`, 'system #rest 60', base(), (c, k) => system(c, '#rest 60', k));
    await run(`rest 60 (${where})`, 'free text', base(), (c, k) => planned(c, { type: 'activity', kind: 'rest', minutes: 60, until: null }, 'I rest for an hour.', { calls: k }));
    if (is275) await run(`rest until dawn (${where})`, 'system #rest until dawn', base(), (c, k) => system(c, '#rest until dawn', k));
    await run(`rest until dawn (${where})`, 'free text', base(), (c, k) => planned(c, { type: 'activity', kind: 'rest', minutes: null, until: 'dawn' }, 'I rest until dawn.', { calls: k }));
}
// train / study (s10 at 83)
const TRAIN = { type: 'activity', kind: 'train', what: null, minutes: 60, until: null, learn: 'mage.flame_lance', learn_rank: null, teacher: null, tags: null, aspects: null, material: null };
if (is275) await run('train skill 60', 'typed train (hud_roleplay)', char(), (c, k) => typed(c, { kind: 'train', learn: 'mage.flame_lance', minutes: 60 }, { calls: k }));
if (is275) await run('train skill 60', 'typed train (hud_free)', char(), (c, k) => typed(c, { kind: 'train', learn: 'mage.flame_lance', minutes: 60 }, { text: 'I practise Flame Lance for an hour.', mode: 'hud_free', calls: k, plan: { commands: [{ seq: 1, ...TRAIN, quote: 'I practise Flame Lance for an hour.' }], hud_binding: { id: 'sel-1', decision: 'use', seqs: [1] } } }));
await run('train skill 60', 'free text', char(), (c, k) => planned(c, TRAIN, 'I practise Flame Lance for an hour.', { calls: k }));
if (is275) await run('train stat until evening', 'typed train (hud_roleplay)', char(), (c, k) => typed(c, { kind: 'train', learn: 'STR', until: 'evening' }, { calls: k }));
await run('train stat until evening', 'free text', char(), (c, k) => planned(c, { ...TRAIN, learn: 'STR', minutes: null, until: 'evening' }, 'I train my strength until evening.', { calls: k }));
// board / turn-in (s01 at 67)
{
    const s = foldChat(town()).state, q = Object.values(s.quests).find((x) => x.kind === 'guild_contract' && x.status === 'active');
    if (is275) await run('read board (hall)', 'typed board.read', town(), (c, k) => typed(c, { kind: 'board.read' }, { calls: k }));
    await run('read board (hall)', 'free text', town(), (c, k) => planned(c, { type: 'board.read', rank: null }, 'I look over the contract board.', { calls: k }));
    if (is275) await run('turn in (hall)', 'typed quest.turn_in', town(), (c, k) => typed(c, { kind: 'quest.turn_in', quest: q.id }, { calls: k }));
    await run('turn in (hall)', 'free text', town(), (c, k) => planned(c, { type: 'quest.turn_in', quest: q.id }, 'I turn the contract in at the desk.', { calls: k }));
}
// #assign
await run('assign points', 'system #assign', char(), (c, k) => system(c, '#assign INT 1', k));
for (const r of rows) {
    console.log(`${r.name.padEnd(30)} | ${r.path.padEnd(26)} | ${String(r.action).padEnd(8)} | min ${String(r.minutes).padStart(4)} | ${String(r.clock).padEnd(22)} | turn ${String(r.turn).padEnd(9)} | PULSE ${String(r.pulse).padEnd(58)} | calls [${(r.calls || []).join(',')}] | growth [${(r.growth || []).join(',')}] | ${(r.resolutions || []).join(';')}${r.error ? ' | ERR ' + r.error : ''}`);
}
