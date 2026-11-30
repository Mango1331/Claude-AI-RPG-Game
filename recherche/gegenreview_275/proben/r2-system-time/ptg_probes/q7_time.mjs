// Q7: time integrity over a mixed sequence (free text, typed, system, rest): the clock never goes back, the time.advanced
// events sum up to the clock, no path books the time of one action twice.
import { SC, U20, foldChat, content, clone, prepareGenerationAsync, actionPrefix, byPurpose, system, planned, typed, reply, rec, evs, outcomeOf, ROOT, ENGINE, clockStr } from './lib.mjs';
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
const forced = async (force, fn) => { content.rules.pulse.force = force; try { return await fn(); } finally { content.rules.pulse.force = null; } };
/** After every message: clock monotonic and equal to the start plus the sum of all time.advanced events. */
function audit(chat, from, log) {
    let ok = true, prev = foldChat(chat, from).state.clock.minute, sum = 0;
    const start = prev;
    for (let n = from + 1; n <= chat.length; n++) {
        const s = foldChat(chat, n), m = chat[n - 1];
        const t = (rec(m)?.events || []).filter((e) => e.t === 'time.advanced');
        const mins = t.reduce((a, e) => a + e.d.minutes, 0);
        sum += mins;
        const now = s.state.clock.minute;
        const good = now >= prev && now === start + sum && !s.failures?.length && !(s.errors || []).length;
        if (!good) ok = false;
        if (log) console.log(`   #${String(n - 1).padStart(3)} ${m.is_user ? 'U' : m.is_system ? 'S' : 'R'} "${String(m.mes).replace(/\n/g, ' ').slice(0, 44).padEnd(44)}" +${String(mins).padStart(4)} [${t.map((e) => `${e.d.minutes} ${e.d.why}`).join(', ')}] -> ${clockStr(now)}${good ? '' : '   <<<<< INTEGRITY'}${(s.errors || []).length ? ' errors ' + JSON.stringify(s.errors).slice(0, 120) : ''}`);
        prev = now;
    }
    return { ok, start, end: prev, sum };
}
console.log('ENGINE', ENGINE);
const HALL = 'loc.alderwatch.guild_hall', STALL = 'loc.alderwatch.provisioners_stall_on_the_north_row_of_the_market', GATE = 'loc.old_crown_catacombs';
async function sequence(restBy) {
    const chat = potions(clone(SC.s07_kampf.chat.slice(0, 25)), 30), from = chat.length;
    // 1 free text: back to the Guild hall; the reply arrives and tells 20 minutes
    await planned(chat, { type: 'go', to: HALL }, 'I walk back to the Guild hall.');
    await reply(chat, 'Alaric walked back through the market and reached the Guild hall.', { scene: HALL, expected: { 1: { arrived: true, at: HALL, with: ['npc.ossen'] } }, deltas: [{ seq: 1, type: 'arrive', at: HALL, with: ['npc.ossen'], forced_by: null, evidence: 'reached the Guild hall' }, { seq: 2, type: 'time', minutes: 20 }], memory: null });
    // 2 system: eat
    await system(chat, '#use obj.t23.trail_ration');
    // 3 typed: a potion; the reply tells 10 minutes
    await typed(chat, { kind: 'use', object: POTION }, { text: 'Benutzen: healing potion' });
    await reply(chat, 'Alaric drinks and waits ten minutes for the warmth to settle.', { scene: 'here', expected: { 1: { done: true } }, deltas: [{ seq: 1, type: 'time', minutes: 10 }], memory: null });
    // 4 a rest of 60 minutes, window closed
    await forced({ open: false }, () => restBy === 'system' ? system(chat, '#rest 60') : planned(chat, { type: 'activity', kind: 'rest', minutes: 60, until: null }, 'I rest for an hour.'));
    if (restBy !== 'system') await reply(chat, 'Alaric rests for an hour on a bench in the hall.', { scene: 'here', expected: { 1: { done: true, minutes: 60 } }, deltas: [{ seq: 1, type: 'time', minutes: 60 }], memory: null });
    // 5 typed: training for an hour; the reply tells the same hour again (and 30 minutes more)
    await typed(chat, { kind: 'train', learn: 'STR', minutes: 60 }, { text: 'Lernen: Stärke (1 Stunde)' });
    await reply(chat, 'For an hour Alaric drills with a borrowed practice blade, then spends half an hour cooling down.', { scene: 'here', expected: { 1: { done: true, minutes: 60 } }, deltas: [{ seq: 1, type: 'time', minutes: 60 }, { seq: 2, type: 'time', minutes: 30 }], memory: null });
    // 6 #go to the catacombs gate; the reply arrives after 60 minutes
    await system(chat, `#go ${GATE}`);
    await reply(chat, 'Alaric left the town by the west road and reached the chapel ruin above the Old Crown Catacombs.', { scene: GATE, expected: { 1: { arrived: true, at: GATE, with: ['npc.ossen'] } }, deltas: [{ seq: 1, type: 'arrive', at: GATE, with: ['npc.ossen'], forced_by: null, evidence: 'reached the chapel ruin above the Old Crown Catacombs' }, { seq: 2, type: 'time', minutes: 60 }], memory: null });
    // 7 rest until dawn out here; the window opens with something strange and cuts it short; the reply tells the whole night
    await forced({ open: true, kind: 'strange' }, () => restBy === 'system' ? system(chat, '#rest until dawn') : planned(chat, { type: 'activity', kind: 'rest', minutes: null, until: 'dawn' }, 'I rest until dawn.'));
    const cut = outcomeOf(chat)?.auth?.pulse?.interrupt;
    await reply(chat, 'Alaric beds down by the wall. A pale light wakes him deep in the night. He lies awake until dawn greys the sky.', { scene: 'here', expected: { 1: { done: true, minutes: 900 } }, deltas: [{ seq: 1, type: 'time', minutes: 900 }], memory: null });
    // 8 system: drop and take back
    await system(chat, `#drop ${POTION} 1`);
    const laid = Object.values(foldChat(chat).state.objects).find((o) => o.laid_by_pc && o.holder?.loc);
    if (laid) await system(chat, `#take ${laid.id}`);
    // 9 rest until morning right after (the same pause block?) window as drawn
    await (restBy === 'system' ? system(chat, '#rest until morning') : planned(chat, { type: 'activity', kind: 'rest', minutes: null, until: 'morning' }, 'I rest until morning.'));
    return { chat, from, cut };
}
const A = await sequence('system'), B = await sequence('planned');
console.log('--- sequence with the rests as #rest (system):');
const ra = audit(A.chat, A.from, true);
console.log(`   cut of the night rest: ${JSON.stringify(A.cut && { after_min: A.cut.after_min, of_min: A.cut.of_min, at_end: A.cut.at_end, cause: A.cut.cause })}`);
console.log(`   => ok ${ra.ok}; ${clockStr(ra.start)} + ${ra.sum} min = ${clockStr(ra.end)}`);
console.log('--- the same with the rests as planned free text:');
const rb = audit(B.chat, B.from, true);
console.log(`   => ok ${rb.ok}; ${clockStr(rb.start)} + ${rb.sum} min = ${clockStr(rb.end)}`);
// reload: the saved chat folds to the same clock
const again = foldChat(JSON.parse(JSON.stringify(A.chat))).state.clock.minute;
console.log(`reload of the system sequence: clock ${again === ra.end ? 'equal' : 'DIFFERENT'}`);
