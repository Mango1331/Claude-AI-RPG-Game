// Build .107 protection patch (technical audit of .106): a forced relocation and a known person's arrival need a
// narrated, actual event of the reply; a rejected name expansion never blocks a present person's own record; the
// persistence block belongs to its chat; three confirmed price misreadings; a NOT EXECUTED notice names its cause.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { readFile } from 'node:fs/promises';
import { loadProductContent } from '../helpers.js';
import { applyWorldLegacy as applyWorld } from './finance_legacy.js'; // Build .142: pre-delta-1.13 scripted answers
import { amountErrors } from '../../src/v4/interpret.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { rec } from '../../src/host.js';
import { campaign } from './patch8_lib.js';
import { applyWorld as applyLines } from '../../src/v4/world.js';
import { parseExtraction, worldVocab } from '../../src/v4/extract.js';

const content = await loadProductContent();
const fixtures = JSON.parse(fs.readFileSync(new URL('./fixtures/batch2_trade_people.json', import.meta.url)));
// Blackwater Landing, no GO authorised this turn; Corr (npc.corr) present; the Ashbridge gate guard elsewhere
const base = () => structuredClone(fixtures['005_121'].state);
const world = (deltas, prose, state = base()) => applyWorld(state, content, { scene: 'here', expected: {}, deltas }, { prose, msg: 500 });
const moved = (r) => r.events.filter((e) => e.t === 'scene.moved').map((e) => e.d.at);
const entered = (r) => r.events.filter((e) => e.t === 'scene.entered').map((e) => e.d.id);
const rules = (r) => r.rejected.map((x) => `${x.seq}:${x.rule}`);
const GAP = 'loc.the_gap_in_the_rocks';
const GUARD = 'npc.npcgate_guard';
const arrive = (forced_by) => ({ seq: 1, type: 'arrive', at: GAP, with: null, forced_by });
// Arch-P3/4 (§13.7): an answer written in the line contract itself (no adapter), read and applied as src/v4/runtime.js does
const J = (...xs) => xs.map((x) => JSON.stringify(x)).join('\n');
function lineWorld(text, prose, state = base()) {
    const ids = { places: Object.keys(state.places), quests: Object.keys(state.quests), objects: Object.keys(state.objects) };
    const p = parseExtraction(text, worldVocab(content.deltaVocab, state), ids, state.last?.outcome?.expected_keys || {}, { state });
    return applyLines(state, content, p.value, { prose, msg: 500, invalid: p.rejected });
}
const refused = (r) => r.rejected.map((x) => `${x.type}:${x.rule}`);

// ------------------------------------------------------------------------------------------------ 1. forced_by
test('protect107: a forced_by label the reply never narrates moves nobody', () => {
    const r = world([arrive('Corr marched him to the gap')], 'Corr set the pen down and priced the tooth.');
    assert.deepEqual(moved(r), []);
    // Arch-P3/4 (§13.7, §13.8): refused no_go → nothing to refuse (arrive and forced_by are gone from the contract; the old line converts to nothing)
    assert.deepEqual(rules(r), []);
});

for (const [name, prose, quote] of [
    ['a threat in dialogue', '"Move, or I\'ll drag you to the gap myself," the boatman growled.', 'drag you to the gap myself'],
    ['a negated move', 'The current did not carry him downstream; he clung to the post until it passed.', 'The current did not carry him downstream'],
    ['a planned move', 'The smugglers would haul him to the gap in the rocks at nightfall.', 'The smugglers would haul him to the gap in the rocks'],
    ['a memory', 'He remembered how the flood had swept him to the gap in the rocks years ago.', 'how the flood had swept him to the gap in the rocks'],
]) test(`protect107: forced_by quoting ${name} is no relocation`, () => {
    const r = world([arrive(quote)], prose);
    assert.deepEqual(moved(r), [], name);
    // Arch-P3/4 (§13.7, §13.8): refused no_go → nothing to refuse (arrive and forced_by are gone from the contract; the old line converts to nothing)
    assert.deepEqual(rules(r), []);
});

for (const [name, prose, quote] of [
    ['a flood', 'A wall of brown water tore him from the landing and swept him downstream to the gap in the rocks.', 'swept him downstream to the gap in the rocks'],
    ['an abduction', 'Two men seized him from behind and dragged him through the reeds to the gap in the rocks.', 'Two men seized him from behind and dragged him'],
]) test(`protect107: a narrated involuntary relocation (${name}) still moves him`, () => {
    const r = world([arrive(quote)], prose);
    // Arch-P3/4 (§13.4.3, §13.8): moved him to the gap → moves nobody: forced_by relocation is gone, and a change to another
    // area without a step of his own is never booked – also when the line contract reports the gap with alaric_here
    assert.deepEqual(moved(r), [], name);
    assert.deepEqual(rules(r), []);
    const told = lineWorld(J({ type: 'place', ref: GAP, name: 'the gap in the rocks', known: 'here', alaric_here: true }), prose);
    assert.deepEqual(moved(told), [], name);
    assert.equal(told.state.scene.at, base().scene.at, name);
});

test('protect107: a leading clause of its own does not taint the narrated relocation; a paraphrase is no quote', () => {
    const prose = 'Before he could react, two men seized him and dragged him through the reeds to the gap in the rocks.';
    // Arch-P3/4 (§13.4.3, §13.8): the quote moved him, the paraphrase was refused no_go → neither moves him and nothing is
    // refused (forced_by relocation gone; no step of his own to another area)
    assert.deepEqual(moved(world([arrive('two men seized him and dragged him through the reeds')], prose)), []);
    const paraphrase = world([arrive('he was abducted to the gap by two men')], prose);
    assert.deepEqual(moved(paraphrase), [], 'the relocation stands on the reply\'s own words only');
    assert.deepEqual(rules(paraphrase), []);
});

// ------------------------------------------------------------------------------------------------ 2. known people
const enter = (evidence, seq = 1) => ({ seq, type: 'enter', who: GUARD, evidence });

test('protect107: an explicit enter admits a known person without a prose receipt', () => {
    const r = world([enter(null)], 'Corr set the pen down and priced the tooth.');
    assert.deepEqual(entered(r), [GUARD]);
    assert.deepEqual(rules(r), []);
});

for (const [name, prose, quote] of [
    ['a mere mention', 'He thought of the gate guard back in Ashbridge, waving people through.', 'He thought of the gate guard back in Ashbridge'],
    ['a denied arrival', 'The gate guard from Ashbridge was nowhere to be seen on the landing.', 'The gate guard from Ashbridge was nowhere to be seen'],
    ['hearsay', 'Corr said the gate guard from Ashbridge would come down to the landing tomorrow.', 'the gate guard from Ashbridge would come down to the landing'],
]) test(`protect107: the explicit enter claim controls presence even with ${name} as its audit text`, () => {
    const r = world([enter(quote)], prose);
    assert.deepEqual(entered(r), [GUARD], name);
    assert.deepEqual(rules(r), []);
});

for (const [name, prose, quote] of [
    ['an arrival', 'The gate guard from Ashbridge pushed through the crowd and stopped beside him.', 'The gate guard from Ashbridge pushed through the crowd'],
    ['speech at the place, without the word enter', '"Fancy meeting you here," said the gate guard, leaning on the rail beside the ledger.', 'said the gate guard, leaning on the rail'],
]) test(`protect107: a known person travelling on their own arrives when the reply narrates it (${name})`, () => {
    const r = world([enter(quote)], prose);
    assert.deepEqual(entered(r), [GUARD], name);
    assert.deepEqual(rules(r), []);
});

test('protect107: an extractor that leaves enter.evidence out costs no legitimate return the reply narrates', () => {
    const r = world([enter(null)], 'Corr glanced up. The gate guard from Ashbridge came down the landing steps and nodded to him.');
    assert.deepEqual(entered(r), [GUARD]);
    assert.deepEqual(rules(r), []);
});

test('protect107: position and aware describe present people only; they bring no absent known person', () => {
    const prose = 'The gate guard from Ashbridge pushed through the crowd and stopped beside him.';
    const r = world([
        { seq: 1, type: 'position', who: GUARD, band: 'SHORT', cover: null, cluster: null, scope: null, evidence: null },
        { seq: 2, type: 'aware', who: GUARD, level: 'aware', scope: null, evidence: null },
        { seq: 3, type: 'position', who: 'npc.corr', band: 'ENGAGED', cover: null, cluster: null, scope: null, evidence: null },
    ], prose);
    // Arch-Paket 2 (§13.4.6, contract revision): since .252 a position or awareness of a known person the reply shows
    // admitted him; now only enter brings a known person back, and nothing is refused for it (§13.8)
    assert.deepEqual(entered(r), []);
    assert.deepEqual(rules(r), []);
    assert.ok(r.events.some((e) => e.t === 'scene.positioned' || JSON.stringify(e).includes('"npc.corr"')), 'a present person is still placed');
    assert.ok(!r.state.scene.positions[GUARD] && !r.state.scene.awareness[GUARD]);
});

test('protect107: creatures keep their presence rules (a returning beast is no person continuity case)', () => {
    const old = { seq: 1, type: 'enter', who: 'mon.cat', evidence: null };
    // Arch-P3/4 (§13.5, §13.7): the old enter answer → its creature line (a known creature comes back by its id)
    // ADAPTED MOCK (Arch-P3/4): tools/extract_adapter.mjs turns every old enter into a person line, and a person line names
    // people only (the cat would be an unnamed newcomer, ambient); the same answer in the line contract is a creature line
    // with the cat's id, derived here from the original answer
    const s = base();
    const r = lineWorld(J({ type: 'creature', id: old.who, species: s.entities[old.who].species, here: true }), 'The cat slunk back onto the landing.', s);
    assert.deepEqual(entered(r), ['mon.cat']);
    assert.deepEqual(r.rejected, []);
});

const reintroduce = { seq: 1, type: 'person.new', ref: GUARD, name: null, role: 'guard', desc: ['guard'], armed: null, present: true, relevant: true, threat: false, at: null, band: 'SHORT', distinct_from: null };
const fond = { seq: 3, type: 'attitude', who: GUARD, delta: 1, why: 'glad to see a familiar face' };

test('protect107: a known actor can enter explicitly after an unsuccessful reintroduction', () => {
    const prose = 'The gate guard from Ashbridge pushed through the crowd and stopped beside him.';
    const ok = world([reintroduce, enter('The gate guard from Ashbridge pushed through the crowd', 2), fond], prose);
    assert.deepEqual(entered(ok), [GUARD]);
    // .281 Etappe 11 (C-1, ENT-88/ENT-143): a liking reported as attitude is no fight stance and is refused as such
    // (attitude_social); that the entered guard's own claim is not blocked as npc_continuity is what this case keeps
    // Arch-P3/4 (§13.5, §13.8): the reintroduction refused npc_continuity → it is no longer unsuccessful: its person line
    // {id, here} brings him back (once, beside the enter); only the liking is refused, as attitude_social
    assert.deepEqual(refused(ok), ['attitude:attitude_social']);
    const bypass = world([reintroduce, enter(null, 2), fond], 'Corr set the pen down and priced the tooth.');
    assert.deepEqual(entered(bypass), [GUARD]);
    assert.deepEqual(refused(bypass), ['attitude:attitude_social']);
});

// ------------------------------------------------------------------------------------------------ 3. identity
test('protect107: a refused name expansion of a present person blocks only the new reference, never the person', () => {
    const expansion = { seq: 1, type: 'person.new', ref: 'corr_full', name: 'Corr Hallam', role: 'guild clerk', desc: ['clerk'], armed: null, present: true, relevant: true, threat: false, at: null, band: 'SHORT', distinct_from: null };
    const r = world([
        expansion,
        { seq: 2, type: 'attitude', who: 'npc.corr', delta: 1, why: 'Alaric was honest about the hide' },
        { seq: 3, type: 'memory', text: 'Corr re-priced the tooth and hide item by item for Alaric', who: ['npc.corr'], imp: 6 },
        { seq: 4, type: 'attitude', who: 'Corr Hallam', delta: 1, why: 'claimed by the refused name' },
    ], 'Corr set the pen down and priced the tooth, item by item.');
    // .281 Etappe 11 (C-1, ENT-88/ENT-143): the present person's liking (seq 2) is no fight stance (attitude_social), not
    // blocked by the refused name; the refused name's own claim (seq 4) still is
    // Arch-P3/4 (§13.5, §13.8): npc_identity for the expansion and npc_continuity for its claim → no identity refusal: the
    // line 'Corr Hallam' is read as the present Corr (identity only: no second person, his name unchanged); both likings
    // are refused as attitude_social, nothing blocks the person
    assert.deepEqual(refused(r), ['attitude:attitude_social', 'attitude:attitude_social']);
    assert.equal(r.state.entities['npc.corr'].name, 'Corr');
    const npcs = (s) => Object.values(s.entities).filter((e) => e.kind === 'npc').length;
    assert.equal(npcs(r.state), npcs(base()), 'no second person');
    assert.ok(r.events.some((e) => e.t === 'memory.recorded'), 'the present person keeps the memory of this reply');
    assert.ok(r.events.some((e) => e.t === 'memory.recorded' && e.d.memory.who.includes('npc.corr') && /re-priced/.test(e.d.memory.text)));
});

test('protect107: a refused reintroduction of an absent person still blocks claims that treat them as here', () => {
    const r = world([reintroduce, fond], 'Corr set the pen down and priced the tooth.');
    // Arch-P3/4 (§13.5, §13.6, §13.8): refused npc_continuity with its claim → the person line {id, here:true} brings the
    // known guard back (no language check of the reply); his liking is refused only as attitude_social
    assert.deepEqual(entered(r), [GUARD]);
    assert.deepEqual(refused(r), ['attitude:attitude_social']);
});

// ------------------------------------------------------------------------------------------------ 4. persistence block
test('protect107: a persistence block stays with its chat (A fails -> B unaffected -> A reloaded from disk)', async () => {
    const g = await campaign(content);
    const A0 = structuredClone(g.chat);
    let chatId = 'A', fail = true, initialized, calls = 0;
    const disk = { A: structuredClone(A0) };
    const c = {
        chat: g.chat, characters: [{ name: 'test', avatar: 'test.png' }], characterId: 0, extensionSettings: {}, getCurrentChatId: () => chatId, getRequestHeaders: () => ({}),
        eventTypes: { MESSAGE_RECEIVED: 'received', GENERATION_ENDED: 'ended', CHAT_COMPLETION_SETTINGS_READY: 'ready', GENERATION_STOPPED: 'stop', MESSAGE_EDITED: 'edited', CHAT_CHANGED: 'chat', MESSAGE_DELETED: 'deleted', MESSAGE_SWIPED: 'swiped' },
        eventSource: { on(type) { if (type === 'swiped') initialized(); } },
        saveChat: async () => { if (fail) throw Error('save failed'); disk[chatId] = structuredClone(c.chat); },
        saveSettingsDebounced() {}, setExtensionPrompt() {}, addOneMessage() {},
        generateRaw: async () => { calls++; return '{bad'; },
    };
    // SillyTavern 1.19 keeps ONE chat array and refills it in place when the chat changes
    const open = (id, messages) => { chatId = id; c.chat.splice(0, c.chat.length, ...structuredClone(messages)); };
    const send = async (text) => { c.chat.push({ mes: text, is_user: true, extra: {} }); await c.saveChat().catch(() => {}); await globalThis.averethInterceptor([], 8000, () => {}, 'normal'); };
    const keys = ['fetch', 'document', 'SillyTavern', 'toastr', 'averethInterceptor'], previous = Object.fromEntries(keys.map((k) => [k, globalThis[k]]));
    try {
        globalThis.fetch = async (url, options) => String(url).startsWith('file:')
            ? { ok: true, json: async () => JSON.parse(await readFile(url, 'utf8')) }
            : { ok: true, json: async () => [{}, ...structuredClone(disk[JSON.parse(options.body).file_name] || [])] };
        globalThis.document = { getElementById: () => null, querySelector: () => null };
        globalThis.SillyTavern = { getContext: () => c };
        globalThis.toastr = { error() {}, warning() {} };
        const ready = new Promise((r) => { initialized = r; });
        await import('../../index.js?protect107-chat-block');
        await ready;
        await send('I sell the pelts.');
        const failedInA = calls;
        assert.ok(failedInA > 0, 'chat A planned once; its NOT EXECUTED record could not be saved');
        fail = false;
        open('B', A0);
        await send('I wait by the road.');
        assert.ok(calls > failedInA, 'the block of chat A never stops chat B');
        const inB = calls;
        open('A', disk.A); // A reloaded from disk: its unsaved records are gone from memory too
        await send('I look around.');
        assert.ok(calls > inB, 'chat A, now exactly its disk state, plans again');
    } finally { for (const key of keys) globalThis[key] = previous[key]; }
});

// ------------------------------------------------------------------------------------------------ 5. prices
// Build .142 (§3.3, §4.1): the price check reads the role the planner assigns to his words (price_evidence: total or
// unit, quoting exactly the money) instead of guessing a rate from the whole quote; without it the number is simply
// unproven (no consent in advance), so each control states the evidence a fresh answer gives.
const held = { objects: [{ id: 'obj.pelts', name: 'wolf pelt', qty: 4 }, { id: 'obj.fangs', name: 'wolf fang', qty: 9 }, { id: 'obj.sword', name: 'old sword', qty: 1 }] };
const price = (type, c) => amountErrors([{ seq: 1, type, ...c }], held);
const ev = (basis, quote) => ({ price_evidence: { basis, quote } });

test('protect107: the three confirmed price misreadings', () => {
    assert.deepEqual(price('sell', { object: 'obj.sword', min_gold: 50, quote: '50 gold and not a gold less', ...ev('total', '50 gold') }), []);
    assert.deepEqual(price('buy', { qty: 1, max_gold: 15, quote: 'a room at 15 gold a night', ...ev('total', '15 gold') }), []);
    assert.deepEqual(price('sell', { object: 'obj.pelts', min_gold: 20, quote: 'the pelts for 20 gold a fair deal', ...ev('total', '20 gold') }), [], '"a fair deal" is no rate');
});

// Build .144 (S2): his limit binds only as a TOTAL; a price per unit for several units is a wish (no limit, no repair),
// one unit's price is its total, and the amount itself is still checked
test('protect107 (.144): price controls keep their meaning as totals', () => {
    assert.deepEqual(price('sell', { object: 'obj.pelts', min_gold: 8, quote: '2 gold a pelt', ...ev('unit', '2 gold') }), []);
    assert.deepEqual(price('sell', { object: 'obj.pelts', min_gold: 2, quote: '2 gold a pelt', ...ev('unit', '2 gold') }), []);
    // the unit price called the total of four pelts: the rate right after it says otherwise (gate 2) – no limit either
    assert.deepEqual(price('sell', { object: 'obj.pelts', min_gold: 2, quote: '2 gold a pelt', ...ev('total', '2 gold') }), []);
    assert.deepEqual(price('sell', { object: 'obj.pelts', min_gold: 8, quote: '8 gold for the four pelts', ...ev('total', '8 gold') }), []);
    assert.deepEqual(price('buy', { max_gold: 2, quote: 'a healing potion at 2 gold each', ...ev('total', '2 gold') }), [], 'one unit stays a normal purchase');
    assert.deepEqual(price('buy', { max_gold: 2, quote: 'a healing potion at 2 gold each', ...ev('unit', '2 gold') }), [], 'one unit: its price is the total');
    assert.equal(price('sell', { object: 'obj.sword', min_gold: 40, quote: '50 gold and not a gold less', ...ev('total', '50 gold') }).length, 1, 'the amount itself is still checked');
    assert.deepEqual(price('sell', { object: 'obj.sword', min_gold: 40, quote: '50 gold and not a gold less', price_evidence: null }), [], 'no evidence: nothing to check, the number is unproven');
});

test('protect107 (.144): a unit rate for several torches is no limit, never multiplied or asserted for one unit', () => {
    // without qty the unit price for one torch is its total: the 6 cp the model names are not that total (repair)
    const [e] = price('buy', { max_gold: 6, quote: 'three torches at 2 gold each', ...ev('unit', '2 gold') });
    assert.ok(e, 'the mismatch is still reported to the one repair');
    assert.match(e, /TOTAL/);
    assert.deepEqual(price('buy', { qty: 3, max_gold: 6, quote: 'three torches at 2 gold each', ...ev('unit', '2 gold') }), []);
    assert.deepEqual(price('buy', { qty: 3, max_gold: 2, quote: 'three torches at 2 gold each', ...ev('total', '2 gold') }), []);
    assert.deepEqual(price('buy', { qty: 3, max_gold: 6, quote: 'three torches for 6 gold', ...ev('total', '6 gold') }), []);
    assert.ok(price('buy', { qty: 3, max_gold: 7, quote: 'three torches for 6 gold', ...ev('total', '6 gold') }).length, 'a total is still checked');
});

// ------------------------------------------------------------------------------------------------ 6. NOT EXECUTED
test('protect107: NOT EXECUTED names the cause the planner validation actually found, and nothing it did not', async () => {
    const g = await campaign(content);
    g.chat.push({ mes: 'I wait.', is_user: true, extra: {} });
    const plan = JSON.stringify({ commands: [{ seq: 1, type: 'activity', kind: 'wait', quote: 'I juggle three apples', what: null, minutes: null, until: null, learn: null, teacher: null, tags: null, aspects: null, material: null }] });
    const r = await prepareGenerationAsync(g.chat, content, { llm: async () => plan, settings: { planner: true } });
    assert.equal(r.action, 'not_executed');
    assert.match(r.notice, /NOT EXECUTED/);
    assert.match(r.notice, /could not be matched to the exact words/);
    assert.deepEqual(rec(g.chat.at(-1)).events, []);
    const h = await campaign(content);
    h.chat.push({ mes: 'I wait.', is_user: true, extra: {} });
    const bad = await prepareGenerationAsync(h.chat, content, { llm: async () => '{bad', settings: { planner: true } });
    assert.equal(bad.action, 'not_executed');
    assert.doesNotMatch(bad.notice, /price|exact words|target/, 'an unparseable answer gets no invented cause');
});
