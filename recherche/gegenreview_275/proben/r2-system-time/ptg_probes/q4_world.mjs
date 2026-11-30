// Q4: the reply of a typed turn is read as any reply. (1) the extractor request of a typed turn against the planned turn
// of the same command; (2) the same extractor answer booked the same; (3) narration that contradicts the typed selection.
import { SC, U20, foldChat, content, clone, prepareGenerationAsync, processReplyAny, runExtraction, runtime, actionPrefix, byPurpose, system, planned, typed, reply, rec, evs, outcomeOf, ROOT, ENGINE, clockStr } from './lib.mjs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const items = await import(pathToFileURL(path.join(ROOT, 'src/v4/items.js')).href);
const POTION = 'obj.test.healing_potion';
function inject(chat, events) { const i = chat.findLastIndex((m) => m.extra?.avereth?.events?.length); chat[i].extra.avereth.events.splice(-1, 0, ...events); return chat; }
function potions(chat, hp) {
    const s = foldChat(chat).state;
    const potion = { id: POTION, name: 'healing potion', kind: 'item', stack: true, qty: 3, unit: null, ...items.itemTraits(content, { name: 'healing potion' }, s.clock.minute), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s.turn, how: 'bought' } };
    return inject(chat, [{ t: 'object.created', d: { object: potion } }, { t: 'resource.changed', d: { id: 'pc', resource: 'hp', value: hp } }]);
}
const strip = (x) => JSON.parse(JSON.stringify(x, (k, v) => (['quote', 'input', 'input_hash', 'ms'].includes(k) ? undefined : v)));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const replyEvents = (c) => strip(evs(c, -1));
const rej = (c) => (rec(c.at(-1))?.rejected || []).map((x) => `${x.type}:${x.rule}`);
console.log('ENGINE', ENGINE);
const market = () => potions(clone(SC.s07_kampf.chat.slice(0, 25)), 30);
const TEXT = 'I drink a healing potion.';
/** the same player text in both paths, so only the path differs */
async function pair(base, selection, command, text = TEXT) {
    const a = base(), b = base();
    await typed(a, selection, { text });
    await planned(b, command, text);
    return [a, b];
}
// ---------------------------------------------------------------- (1) the extractor's request
{
    const [a, b] = await pair(market, { kind: 'use', object: POTION }, { type: 'use', object: POTION, qty: 1 });
    const prose = 'Alaric pulls the cork and drinks; warmth spreads through his chest.';
    for (const c of [a, b]) { c.push({ mes: prose, is_user: false, is_system: false, extra: {} }); processReplyAny(c, c.length - 1, content, {}); }
    const ra = runtime.extractionRequest(a, a.length - 1, content), rb = runtime.extractionRequest(b, b.length - 1, content);
    console.log(`(1) use potion: extractor request typed vs planned: messages equal ${same(ra.messages, rb.messages)}; expectedKeys ${JSON.stringify(ra.expectedKeys)} / ${JSON.stringify(rb.expectedKeys)}; actions equal ${ra.actions === rb.actions}; sceneRequired ${ra.sceneRequired}/${rb.sceneRequired}`);
    if (!same(ra.messages, rb.messages)) for (let i = 0; i < ra.messages.length; i++) if (ra.messages[i].content !== rb.messages[i].content) {
        const x = ra.messages[i].content.split('\n'), y = rb.messages[i].content.split('\n');
        x.forEach((l, j) => { if (l !== y[j]) console.log(`      typed  : ${l.slice(0, 200)}\n      planned: ${String(y[j]).slice(0, 200)}`); });
    }
}
// ---------------------------------------------------------------- (2)/(3) the same answer booked the same; contradictions refused
const HALL = 'loc.alderwatch.guild_hall';
const CASES = [
    ['use potion; the reply walks him to the Guild hall (no GO chosen)', market, { kind: 'use', object: POTION }, { type: 'use', object: POTION, qty: 1 }, TEXT,
        'Alaric drinks, then strolls back across the market and into the Guild hall.', { scene: HALL, expected: { 1: { done: true } }, deltas: [{ seq: 1, type: 'arrive', at: HALL, with: null, forced_by: null, evidence: 'strolls back across the market and into the Guild hall' }, { seq: 2, type: 'time', minutes: 15 }], memory: null }],
    ['use potion; the reply hands him coin and an object, and heals him more', market, { kind: 'use', object: POTION }, { type: 'use', object: POTION, qty: 1 }, TEXT,
        'Alaric drinks. The stallholder presses three silver into his palm and a fresh loaf, and the potion closes every wound.', { scene: 'here', expected: { 1: { done: true } }, deltas: [{ seq: 1, type: 'coin', who: 'pc', delta: 30, evidence: 'presses three silver into his palm' }, { seq: 2, type: 'resource', who: 'pc', resource: 'hp', value: 80, evidence: 'closes every wound' }, { seq: 3, type: 'time', minutes: 5 }], memory: null }],
    ['use potion; the reply tells an hour passing', market, { kind: 'use', object: POTION }, { type: 'use', object: POTION, qty: 1 }, TEXT,
        'Alaric drinks and sits for an hour watching the market.', { scene: 'here', expected: { 1: { done: true } }, deltas: [{ seq: 1, type: 'time', minutes: 60 }, { seq: 2, type: 'time', minutes: 200 }], memory: null }],
];
for (const [label, base, sel, cmd, text, prose, answer] of CASES) {
    const [a, b] = await pair(base, sel, cmd, text);
    const before = foldChat(a).state;
    await reply(a, prose, answer); await reply(b, prose, answer);
    const sa = foldChat(a).state, sb = foldChat(b).state;
    console.log(`- ${label}\n    typed: at ${sa.scene.at === before.scene.at ? 'unchanged' : sa.scene.at}, minutes ${sa.clock.minute - before.clock.minute}, coin ${sa.entities.pc.sheet.coin_cp - before.entities.pc.sheet.coin_cp}, HP ${sa.entities.pc.sheet.hp}, rejected [${rej(a)}], extraction ${rec(a.at(-1))?.extraction?.status}\n    planned: rejected [${rej(b)}]; reply events equal ${same(replyEvents(a), replyEvents(b))}; states equal (place, clock, coin, hp) ${same([sa.scene.at, sa.clock.minute, sa.entities.pc.sheet.coin_cp, sa.entities.pc.sheet.hp], [sb.scene.at, sb.clock.minute, sb.entities.pc.sheet.coin_cp, sb.entities.pc.sheet.hp])}`);
}
// a typed GO to one place, the reply arrives elsewhere
{
    const base = () => clone(SC.s01_stadt.chat.slice(0, 83));       // Ashbridge Guild hall
    const sel = { kind: 'go', move: 'go', to: 'loc.ashbridge.the_copper_kettle', label: 'The Copper Kettle' }, cmd = { type: 'go', to: 'loc.ashbridge.the_copper_kettle' }, text = 'I walk over to the Copper Kettle.';
    for (const [label, prose, answer] of [
        ['typed GO to the Copper Kettle; the reply arrives at the verge outside town', 'He changes his mind on the step and walks out through the gate to the roadside verge.', { scene: 'loc.ashbridge.verge', expected: { 1: { arrived: false, at: null, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: 'loc.ashbridge.verge', with: null, forced_by: null, evidence: 'walks out through the gate to the roadside verge' }, { seq: 2, type: 'time', minutes: 20 }], memory: null }],
        ['typed GO to the Copper Kettle; the reply arrives there', 'He crosses the square and steps into the Copper Kettle.', { scene: 'loc.ashbridge.the_copper_kettle', expected: { 1: { arrived: true, at: 'loc.ashbridge.the_copper_kettle', with: null } }, deltas: [{ seq: 1, type: 'arrive', at: 'loc.ashbridge.the_copper_kettle', with: null, forced_by: null, evidence: 'steps into the Copper Kettle' }, { seq: 2, type: 'time', minutes: 10 }], memory: null }],
    ]) {
        const [a, b] = await pair(base, sel, cmd, text);
        const before = foldChat(a).state;
        await reply(a, prose, answer); await reply(b, prose, answer);
        const sa = foldChat(a).state;
        console.log(`- ${label}\n    typed: at ${sa.scene.at}, minutes ${sa.clock.minute - before.clock.minute}, rejected [${rej(a)}]\n    planned: rejected [${rej(b)}]; reply events equal ${same(replyEvents(a), replyEvents(b))}`);
    }
}
// the roleplay text of a typed turn names a movement of its own ("I follow you." / "carry me to ..."): is it authority?
{
    const base = () => potions(clone(SC.s07_kampf.chat.slice(0, 25)), 30);  // Ossen (party) and the stallholder are here
    for (const [text, prose, answer] of [
        ['I follow you.', 'Ossen nods and leads the way; Alaric walked with him back to the Guild hall and stood by the board.', { scene: HALL, expected: { 1: { done: true } }, deltas: [{ seq: 1, type: 'arrive', at: HALL, with: ['npc.ossen'], forced_by: null, evidence: 'Alaric walked with him back to the Guild hall' }], memory: null }],
        ['I drink it and then walk to the Guild hall.', 'Alaric drinks and walked back to the Guild hall, where he stood by the board.', { scene: HALL, expected: { 1: { done: true } }, deltas: [{ seq: 1, type: 'arrive', at: HALL, with: null, forced_by: null, evidence: 'walked back to the Guild hall' }], memory: null }],
    ]) {
        const a = base(), before = foldChat(a).state;
        await typed(a, { kind: 'use', object: POTION }, { text });
        await reply(a, prose, answer);
        const sa = foldChat(a).state;
        console.log(`- typed use (hud_roleplay) with the text "${text}"; the reply moves him to the Guild hall\n    -> at ${sa.scene.at === before.scene.at ? 'unchanged (' + sa.scene.at + ')' : sa.scene.at}, rejected [${rej(a)}], events [${evs(a, -1).map((e) => e.t).join(',')}]`);
    }
}
