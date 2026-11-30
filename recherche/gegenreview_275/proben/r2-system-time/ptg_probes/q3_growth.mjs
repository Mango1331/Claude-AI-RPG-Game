// Q3: learning and growth by path. (1) typed study/train = planned (minutes, LP, PULSE, completion with Forge);
// (2) splitting a session; (3) the native path runs no growth processing: what is deferred, is anything lost?
import { SC, U20, foldChat, content, clone, prepareGenerationAsync, actionPrefix, byPurpose, system, rec, evs, outcomeOf, ROOT, ENGINE, clockStr } from './lib.mjs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const items = await import(pathToFileURL(path.join(ROOT, 'src/v4/items.js')).href);
const npcgen = await import(pathToFileURL(path.join(ROOT, 'src/npcgen.js')).href);
const cont = await import(pathToFileURL(path.join(ROOT, 'src/content.js')).href);
const growth = await import(pathToFileURL(path.join(ROOT, 'src/v4/growth.js')).href);
const CHAR = SC.s10_charakter.chat;
const IGNORE = ['turn.begun', 'cmd.interpreted', 'cmd.resolved', 'outcome.recorded', 'intent.set'];
const strip = (x) => JSON.parse(JSON.stringify(x, (k, v) => (k === 'quote' || k === 'input' || k === 'input_hash' ? undefined : v)));
const booked = (chat) => strip((rec(chat.at(-1))?.events || []).filter((e) => !IGNORE.includes(e.t)));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const LLM = (calls, plan) => byPurpose({ ...(plan ? { plan: JSON.stringify(plan) } : {}), forge: '{}', forge_repair: '{}' }, calls);
async function typedT(chat, selection, text = 'Aktion', calls = []) {
    chat.push({ mes: text, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in', revision: 1, base_revision: actionPrefix(chat), encounter: null, mode: 'hud_roleplay', selection: { id: 'sel', ...selection }, text, label: text } } });
    return prepareGenerationAsync(chat, content, { type: 'normal', llm: LLM(calls) });
}
async function plannedT(chat, command, quote, calls = []) {
    chat.push({ mes: quote, is_user: true, is_system: false, extra: {} });
    return prepareGenerationAsync(chat, content, { type: 'normal', llm: LLM(calls, { commands: [{ seq: 1, ...command, quote }] }) });
}
function withPrimer() {
    const chat = clone(CHAR.slice(0, 83)), s = foldChat(chat).state, r = rec(chat.findLast((m) => m.extra?.avereth?.events?.length));
    const name = 'Primer of the Bolt', teaches = { source: 'manual', fn: 'bolt', tags: ['Arcane'], aspects: null };
    r.events.splice(-1, 0, { t: 'object.created', d: { object: { id: 'obj.primer', name, kind: 'document', stack: false, qty: 1, unit: null, ...items.itemTraits(content, { name, kind: 'document', teaches }, 0), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: 1, how: 'loot' } } } });
    return chat;
}
const STUDY = (minutes, until = null) => ({ type: 'activity', kind: 'study', what: null, minutes, until, learn: null, learn_rank: null, teacher: null, tags: null, aspects: null, material: 'obj.primer' });
const goalOf = (chat) => Object.values(foldChat(chat).state.growth?.goals || {}).find((g) => g.source?.kind === 'material');

console.log('=== (1) studying the primer to the end: typed (hud_roleplay) against planned free text, turn by turn');
{
    const a = withPrimer(), b = withPrimer();
    let turns = 0, allEqual = true, done = false;
    const log = [];
    while (!done && turns < 14) {
        turns++;
        const ca = [], cb = [];
        const ra = await typedT(a, { kind: 'study', material: 'obj.primer', minutes: 1440 }, 'Lernen: Primer of the Bolt (1 Tag)', ca);
        const rb = await plannedT(b, STUDY(1440), 'I study the primer for a full day.', cb);
        const eq = same(booked(a), booked(b));
        allEqual &&= eq;
        const g = goalOf(a), o = outcomeOf(a);
        const types = evs(a, -1).map((e) => e.t).filter((t) => /growth|skill\.|pulse|time/.test(t));
        log.push(`  turn ${turns}: ${ra.action}/${rb.action} err ${rec(a.at(-1))?.action_error || '-'} | min ${evs(a, -1, 'time.advanced').reduce((n, e) => n + e.d.minutes, 0)} | LP ${g ? `${g.lp}/${g.need} ${g.status}` : 'goal closed'} | PULSE ${o?.auth?.pulse?.rolled ? 'rolled' : 'no draw: ' + o?.auth?.pulse?.reason} | events [${types.join(',')}] | calls typed [${ca}] planned [${cb}] | equal ${eq}${o?.learned ? ' | LEARNED ' + JSON.stringify(o.learned.map((l) => l.name || l.skill)) : ''}`);
        done = evs(a, -1).some((e) => e.t === 'growth.closed') || !!rec(a.at(-1))?.action_error;
        // the narrator's reply is not needed for the next turn's fold here (no extraction pending without a reply)
    }
    console.log(log.join('\n'));
    console.log(`  => ${turns} turns, every turn's booked events equal: ${allEqual}; skills now ${Object.keys(foldChat(a).state.entities.pc.sheet.skills).join(', ')}`);
}
console.log('\n=== (2) splitting: 4 × 60 min against 1 × 240 min (typed study, typed stat training)');
for (const [label, sel] of [['study primer', { kind: 'study', material: 'obj.primer' }], ['train STR', { kind: 'train', learn: 'STR' }], ['practise Flame Lance', { kind: 'train', learn: 'mage.flame_lance' }]]) {
    const one = withPrimer(), four = withPrimer();
    await typedT(one, { ...sel, minutes: 240 }, 'x240');
    for (let i = 0; i < 4; i++) await typedT(four, { ...sel, minutes: 60 }, `x60 ${i}`);
    const sum = (c) => { const s = foldChat(c).state, g = Object.values(s.growth?.goals || {}); return JSON.stringify({ clock: clockStr(s.clock.minute), goals: g.map((x) => [x.target?.fn || x.target?.name || x.id, x.lp, x.need, x.status]), pp: Object.fromEntries(Object.entries(s.entities.pc.sheet.skills).map(([k, v]) => [k, `${v.prof}/${v.pp ?? 0}`])) }); };
    console.log(`- ${label}: 1×240 ${sum(one)}\n${' '.repeat(label.length + 4)}4×60  ${sum(four)}  equal ${sum(one) === sum(four)}`);
}
console.log('\n=== (3) no growth processing on the native path: the E class offer that is due (s07_kampf@27, level 15 reached)');
{
    const base = () => clone(SC.s07_kampf.chat.slice(0, 27));
    const s0 = foldChat(base()).state;
    const offers = (c) => (foldChat(c).state.decisions || []).filter((d) => ['class', 'skill', 'passive'].includes(d.kind)).map((d) => `${d.kind}:${(d.options || []).map((o) => o.id).join('/') || d.id}`);
    console.log(`  before: level ${s0.entities.pc.sheet.level}, free points ${s0.entities.pc.sheet.free_points}, open offers [${offers(base())}]`);
    for (const cmd of ['#rest 60', '#unequip weapon', '#assign INT 1']) {
        const c = base(), calls = [];
        c.push({ mes: cmd, is_user: true, is_system: false, extra: {} });
        const r = await prepareGenerationAsync(c, content, { type: 'normal', llm: LLM(calls) });
        console.log(`  ${cmd.padEnd(16)} -> ${r.action}, calls [${calls}], offers after [${offers(c)}], growth events [${evs(c, -1).map((e) => e.t).filter((t) => /growth|decision|career/.test(t))}]`);
        const calls2 = [];
        const r2 = await typedT(c, { kind: 'board.read' }, 'Gildenbrett lesen', calls2);
        console.log(`      then a typed turn (board.read) -> ${r2.action}, calls [${calls2}], offers after [${offers(c)}]`);
    }
    const d = base(), calls = [];
    const r = await typedT(d, { kind: 'board.read' }, 'Gildenbrett lesen', calls);
    console.log(`  typed turn at once -> ${r.action}, calls [${calls}], offers after [${offers(d)}]`);
    const e = base(), calls3 = [];
    const r3 = await plannedT(e, { type: 'activity', kind: 'rest', minutes: 60, until: null }, 'I rest for an hour.', calls3);
    console.log(`  planned rest 60 (free text) -> ${r3.action}, calls [${calls3}], offers after [${offers(e)}]`);
}
