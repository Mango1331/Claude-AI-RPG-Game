// Arch-Paket 4 Teil F (Plan §13.7.4, §13.7.5): fault tolerance of the world takeover and the hints under a reply.
// An extractor answer is applied line by line: the good lines stand, the dropped ones mark the takeover incomplete. An
// answer without any usable line gets exactly ONE emergency retry; failing that too, the turn's standard results are
// booked and the turn goes on ("Erneut übernehmen" or swipe). The guards (swipe, edit, later turn, broken fold) still
// discard; a reread books nothing twice and rolls nothing; the next narrator's correction block keeps only P.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { loadContent, loadProductContent, ROOT } from '../helpers.js';
import { Chat4 } from './harness.js';
import { campaign, inject } from './patch8_lib.js';
import { humanSheet } from '../../src/npcgen.js';
import { initEncounter } from '../../src/combat.js';
import { Dice } from '../../src/rng.js';
import { naturalText } from '../../src/action_text.js';
import { actionPrefix } from '../../src/action_input.js';
import { foldChat, rec, turnBlock } from '../../src/host.js';
import { LLM, applyExtraction, prepareGenerationAsync, processReplyAny, reopenExtraction, rereadableReply, runExtraction } from '../../src/v4/runtime.js';
import { DVS_RULES, hintCardItems, hintPanelLines, pCorrections, replyHints } from '../../src/v4/reply_hints.js';
import { worldPanel } from '../../src/display.js';
import { turnChanges } from '../../src/ui/model/turn_changes.js';
import { actionStatusView } from '../../src/action_status.js';
import { validateState } from '../../src/validate.js';
// the JSON Lines answer of the walk's step (Arch-P4 contract; the step's arrival is the engine's default)
const ANSWER_STEP_1 = '{"type":"answer","step":"1"}';

const content = await loadContent();
const gold = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/testrun_v12/gold_v4.json'), 'utf8'));
const classes = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/corpus/target/klassifikation.json'), 'utf8'));
const T = (id) => gold.turns.find((t) => t.id === id);
const fill = (answer, expectedKeys = {}) => {
    const a = structuredClone(answer);
    for (const d of a.deltas || []) {
        const spec = content.deltaVocab.deltas.find((x) => x.type === d.type);
        for (const [k, f] of Object.entries(spec?.fields || {})) if (d[k] === undefined) d[k] = f.nullable ? null : k === 'count' ? 1 : d[k];
    }
    for (const [k, t] of Object.entries(expectedKeys)) if ((t === 'buy' || t === 'pay') && a.expected?.[k] && a.expected[k].taken_anyway === undefined) a.expected[k].taken_anyway = false;
    return a;
};
const GARBAGE = 'Sure! He arrived at the hall and met a clerk.';
const GHOST = { t: 'entity.updated', d: { id: 'npc.ghost_of_a_deleted_message', set: { note: 'x' } } };
const PROSE = 'He walks up the road to the Guild hall; twenty minutes later he stands at its long counter.';
/** A later turn the engine played (a user message with booked events: host.js laterTurns). */
const laterTurn = (g) => g.chat.push({ mes: 'I look around.', is_user: true, is_system: false, extra: { avereth: { v: 4, events: [{ t: 'cmd.interpreted', d: { commands: [] } }] } } });
/** The first earlier message with booked events (what a deleted or damaged message leaves behind lands there). */
const earlier = (g) => rec(g.chat[g.chat.findIndex((m, i) => i > 0 && rec(m)?.events?.length)]);
const extractCalls = (g) => g.calls.filter((c) => c.purpose.startsWith('extract')).map((c) => c.purpose);
const panel = (g, id) => String(g.chat[id].extra.display_text || '');
const playerIndex = (g, id) => g.chat.slice(0, id).findLastIndex((m) => m.is_user);
const card = (g, id) => {
    const u = playerIndex(g, id);
    return turnChanges(g.state(u), g.state(), rec(g.chat[u]), rec(g.chat[id]), content);
};

async function created() {
    const g = new Chat4(content, { listings: gold.board_generator.listings });
    const w = content.classes.get('warrior');
    await g.player('Warrior');
    await g.player(w.skill_pool.slice(0, 2).map((id) => content.skills.get(id).name).join(' and '));
    return g;
}
/** Gold turn t1 asked: he walks to the Guild hall of Redmarch (the reply is still to come). */
async function walking() {
    const g = await created();
    const t = T('t1');
    await g.player(t.player, t.commands);
    return g;
}
/** At the Guild hall, registered (gold turns t1–t3), asking for a bed for at most 6 gold (a conditional purchase). */
async function bedAsked() {
    const g = await created();
    for (const id of ['t1', 't2', 't3']) {
        const t = T(id);
        await g.player(t.player, t.commands);
        await g.reply('The story goes on.', fill(t.recovery, t.expected_keys));
    }
    await g.player("I'll take a bed if it's no more than 6 gold.", [{ seq: 1, type: 'buy', what: 'a bed for the night', from: null, qty: null, max_gold: 6, any_price: false, quote: "I'll take a bed if it's no more than 6 gold" }]);
    return g;
}
const BED = fill({ expected: { 1: { priced: true, taken_anyway: false } }, deltas: [
    { seq: 1, type: 'offer', seller: 'npc.guild_clerk', lines: [{ what: 'bed in the Guild dormitory', kind: 'service', service: 'lodging', qty: 1, price_gold: 4, said: '4 gold' }] },
] });
/** The reply is pushed and waits for its reading (processReplyAny); the caller runs the extraction itself. */
function pending(g, prose = PROSE) {
    g.chat.push({ mes: prose, is_user: false, is_system: false, extra: {} });
    const id = g.chat.length - 1;
    const p = processReplyAny(g.chat, id, content, {});
    assert.equal(p.extract, true);
    return id;
}
/** "Erneut übernehmen": the reply's reading is reopened and read again with `answer`. */
async function reread(g, id, answer) {
    assert.equal(rereadableReply(g.chat), id, 'the latest reply is offered for "Apply again"');
    assert.equal(reopenExtraction(g.chat, id, content), true);
    assert.equal(rec(g.chat[id]).extraction.status, 'pending');
    g.answer = answer;
    return runExtraction(g.chat, id, content, g.llm);
}

// ------------------------------------------------------------------------------------------------ line-wise application
test('Arch-P4: an answer with one good and one broken line applies the good line; the broken one is dropped and the takeover is marked incomplete', async () => {
    const g = await walking();
    const r = await g.reply(PROSE, { expected: { 1: { arrived: true, at: 'loc.redmarch.guild_hall' } }, deltas: [{ seq: 1, type: 'time', minutes: 20 }, { seq: 2, type: 'fact', s: 'Guild hall', p: 'smell', o: 42 }] });
    assert.equal(r.extract.applied, true);
    assert.equal(r.extract.partial, true);
    assert.deepEqual(extractCalls(g), ['extract'], 'a usable answer gets no further call');
    assert.equal(r.record.extraction.status, 'applied');
    assert.equal(r.record.extraction.partial, true);
    assert.equal(r.record.extraction.dropped, 1);
    assert.deepEqual(r.record.rejected.map((x) => [x.type, x.rule]), [['fact', 'schema']], 'the broken line is audited as refused');
    assert.ok(g.state().clock.minute > g.state(r.id).clock.minute, 'the good line (time) is booked');
    assert.equal(g.state().scene.at, 'loc.redmarch.guild_hall');
    assert.match(panel(g, r.id), /WORLD TAKEOVER INCOMPLETE — 1 line of the report could not be read/);
    const c = card(g, r.id);
    assert.equal(c.world, 'incomplete');
    assert.ok(c.items.some((i) => i.text === 'Incomplete world update · Apply again · Swipe'), JSON.stringify(c.items));
    assert.equal(rereadableReply(g.chat), r.id);
    assert.deepEqual(validateState(g.state(), content), []);
});

// ------------------------------------------------------------------------------------------------ total failure
test('Arch-P4: no usable line gets exactly one emergency retry; failing that, the standard results are booked as for a clean empty report and the turn goes on', async () => {
    const g = await walking();
    const r = await g.reply(PROSE, GARBAGE);
    assert.deepEqual(extractCalls(g), ['extract', 'extract_emergency'], 'one primary call, one emergency retry, nothing more');
    assert.equal(r.extract.applied, false);
    assert.equal(r.extract.incomplete, true);
    assert.equal(r.record.extraction.status, 'failed');
    assert.equal(r.record.extraction.incomplete, true);
    assert.equal(r.record.extraction.emergency, true);
    assert.equal(r.record.extraction.recovery, 'invalid');
    assert.equal(r.record.continuation, undefined, 'nothing is ended or blocked');
    assert.equal(r.record.events.at(-1).t, 'extract.failed');
    // the same turn with a clean empty report, applied directly: the same world (only the failure note differs)
    const e = await walking();
    const id = pending(e);
    // ADAPTED (Arch-P5, GPT-P34-06): a clean report of nothing is its explicit line now (extract.js NOTHING_LINE: nothing true)
    assert.equal(applyExtraction(e.chat, id, content, { value: { expected: {}, deltas: [] }, valid: true, complete: true, nothing: true, missing: [], errors: [], rejected: [] }, { hash: rec(e.chat[id]).text_hash }).applied, true);
    const { last: failedLast, ...failedWorld } = g.state();
    const { last: emptyLast, ...emptyWorld } = e.state();
    assert.deepEqual(failedWorld, emptyWorld, 'the standard results equal those of a clean empty report');
    assert.ok(failedLast.extract_error);
    assert.equal(g.state().scene.at, 'loc.redmarch.guild_hall', 'his way arrives by default (Paket 3)');
    assert.match(panel(g, r.id), /WORLD TAKEOVER INCOMPLETE — no line of the report could be read. This turn’s results stand · Apply again · Swipe/);
    assert.equal(card(g, r.id).world, 'incomplete');
    // not blocked: the status offers "Erneut übernehmen" next to the swipe, the next action plays
    const status = actionStatusView({ worldIncomplete: rereadableReply(g.chat) >= 0, phase: 'Ready' });
    assert.equal(status.blocked, false);
    assert.equal(status.retryLabel, 'Apply again');
    const next = await g.player(T('t2').player, T('t2').commands);
    assert.equal(next.action, 'context', 'the next action is not blocked');
    assert.equal(rereadableReply(g.chat), -1, 'a later turn closes "Apply again"');
    assert.deepEqual(validateState(g.state(), content), []);
});

test('Arch-P4: a transport error gets the one emergency retry as well; a refused (non-retryable) request gets none', async () => {
    const g = await walking();
    const id = pending(g);
    const asked = [];
    const x = await runExtraction(g.chat, id, content, async ({ purpose }) => {
        asked.push(purpose);
        if (purpose === 'extract') throw Object.assign(new Error('socket hang up'), { code: 'ECONNRESET' });
        return ANSWER_STEP_1;
    });
    assert.deepEqual(asked, ['extract', 'extract_emergency']);
    assert.equal(x.applied, true);
    assert.equal(rec(g.chat[id]).extraction.emergency, true);
    assert.equal(rec(g.chat[id]).extraction.recovery, 'transport');
    assert.equal(rec(g.chat[id]).extraction.partial, true, 'an answer of the emergency contract leaves the takeover incomplete');

    const h = await walking();
    const k = pending(h);
    const tried = [];
    const y = await runExtraction(h.chat, k, content, async ({ purpose }) => {
        tried.push(purpose);
        throw Object.assign(new Error('request cancelled'), { name: 'AbortError' });
    });
    assert.deepEqual(tried, ['extract'], 'no automatic new request after a cancelled one');
    assert.equal(y.changed, true);
    assert.equal(rec(h.chat[k]).extraction.status, 'failed');
});

// Online run 19.12.2026 (BERICHT.md 5.7): every extractor call of the browser run stopped at its length limit with all 4000
// tokens spent on reasoning and no text; the emergency retry repeated the first call's user message with the same budget
// and no word of it (ledger calls 0017/0020, 0025/0026) and ran out the same way
test('Arch-P4: an empty first answer that ran out of room (finish length) gets its one emergency retry with the nudge and more room; one that stopped keeps the plain retry', async () => {
    const reading = async (finish, text='') => {
        const g = await walking();
        const id = pending(g);
        const asked = [];
        const x = await runExtraction(g.chat, id, content, async (req) => {
            asked.push(req);
            return req.purpose === 'extract'
                ? { content: text, finish_reason: finish, usage: { completion_tokens: 4000, completion_tokens_details: { reasoning_tokens: 4000 } } }
                : { content: ANSWER_STEP_1, finish_reason: 'stop' };
        });
        assert.deepEqual(asked.map((r) => r.purpose), ['extract', 'extract_emergency'], 'one primary call, one emergency retry, nothing more');
        assert.equal(x.applied, true);
        assert.equal(rec(g.chat[id]).extraction.recovery, text ? 'invalid' : 'empty');
        return asked;
    };
    const [first, retry] = await reading('length');
    assert.equal(first.maxTokens, LLM.extract.maxTokens);
    assert.ok(retry.maxTokens > first.maxTokens, `the retry gets more room than the call that ran out (${retry.maxTokens})`);
    assert.equal(retry.messages.length, 3);
    assert.deepEqual(retry.messages.at(-1), { role: 'user', content: 'Your previous answer was empty. Answer now with the JSON Lines alone, at once and short: every asked answer line and only what the reply plainly establishes. Do not deliberate.' });
    // Invalid text at the limit and an empty stop both keep the usual emergency request.
    const [,invalid] = await reading('length','invalid text');
    assert.equal(invalid.maxTokens, LLM.extract.maxTokens);
    assert.deepEqual(invalid.messages, retry.messages.slice(0, 2));
    const [plain, again] = await reading('stop');
    assert.equal(again.maxTokens, LLM.extract.maxTokens);
    assert.deepEqual(again.messages, retry.messages.slice(0, 2), 'the same emergency request, without the nudge');
    assert.equal(again.messages[1].content, plain.messages[1].content);
});

// ------------------------------------------------------------------------------------------------ guards
for (const [name, change] of [
    ['a swipe', (g, id) => { g.chat[id] = { mes: 'Another telling: he stays on the road.', is_user: false, is_system: false, extra: {} }; }],
    ['an edit', (g, id) => { g.chat[id].mes = 'He stays on the road (edited).'; }],
    ['a later turn', (g) => { laterTurn(g); }],
]) {
    test(`Arch-P4 guard: ${name} between the failed call and the emergency retry discards the result; no retry is sent`, async () => {
        const g = await walking();
        const id = pending(g);
        const before = JSON.stringify(g.state(id));
        const asked = [];
        const x = await runExtraction(g.chat, id, content, async ({ purpose }) => {
            asked.push(purpose);
            change(g, id);
            return GARBAGE;
        });
        assert.deepEqual(asked, ['extract'], 'no emergency retry for a reply that changed or was passed');
        assert.equal(x.changed, false);
        assert.ok(!(rec(g.chat[id])?.events || []).some((e) => e.t === 'extract.failed' || e.t === 'extract.applied'), 'nothing booked to the reply');
        assert.equal(JSON.stringify(g.state(id)), before);
    });
}

test('Arch-P4 guard: a later turn during the emergency retry discards its answer; the reply stays waiting', async () => {
    const g = await walking();
    const id = pending(g);
    const asked = [];
    const x = await runExtraction(g.chat, id, content, async ({ purpose }) => {
        asked.push(purpose);
        if (purpose === 'extract_emergency') {
            laterTurn(g);
            return ANSWER_STEP_1;
        }
        return GARBAGE;
    });
    assert.deepEqual(asked, ['extract', 'extract_emergency']);
    assert.equal(x.changed, false);
    assert.equal(x.late, true);
    assert.equal(rec(g.chat[id]).extraction.status, 'pending');
});

// Arch-P5 (order §9 Stufe 3, Fehlerinjektion): a swipe or an edit of the reply while its emergency retry runs discards that
// answer as well – nothing of it is booked on the changed text (the same guard as for the first call, runtime.js current)
for (const [kind, change] of [
    ['swipe', (m) => { m.swipes = [m.mes, 'He turns back at the gate instead.']; m.swipe_id = 1; m.mes = m.swipes[1]; }],
    ['edit', (m) => { m.mes = `${m.mes} He hesitates.`; }],
]) {
    test(`Arch-P5 guard: a ${kind} during the emergency retry discards its answer; nothing is booked on the changed reply`, async () => {
        const g = await walking();
        const id = pending(g);
        const clock = g.state().clock.minute;
        const asked = [];
        const x = await runExtraction(g.chat, id, content, async ({ purpose }) => {
            asked.push(purpose);
            if (purpose === 'extract_emergency') {
                change(g.chat[id]);
                return ANSWER_STEP_1;
            }
            return GARBAGE;
        });
        assert.deepEqual(asked, ['extract', 'extract_emergency']);
        assert.equal(x.changed, false);
        assert.ok(!x.applied, 'the answer to the old text is not applied');
        assert.notEqual(rec(g.chat[id])?.extraction?.status, 'applied');
        assert.equal(g.state().clock.minute, clock, 'no time of the discarded answer is booked');
    });
}

// ------------------------------------------------------------------------------------------------ "Erneut übernehmen"
test('Arch-P4: "Erneut übernehmen" after a total failure books the turn once: the same world as a direct success (time, arrival, people), no re-roll', async () => {
    const t = T('t1');
    const direct = await walking();
    await direct.reply(PROSE, fill(t.recovery));
    const g = await walking();
    const r = await g.reply(PROSE, GARBAGE);
    const player = JSON.stringify(rec(g.chat[playerIndex(g, r.id)]));
    const rng = JSON.stringify(g.state(r.id).rng);
    const x = await reread(g, r.id, fill(t.recovery));
    assert.equal(x.applied, true);
    assert.equal(rec(g.chat[r.id]).extraction.status, 'applied');
    assert.deepEqual(g.state(), direct.state(), 'time, arrival and the clerk booked once, exactly as a direct success');
    assert.equal(JSON.stringify(rec(g.chat[playerIndex(g, r.id)])), player, 'the player message (its rolls and costs) is untouched');
    assert.equal(JSON.stringify(g.state(r.id).rng), rng, 'nothing is rolled again');
    assert.equal(g.state().clock.minute, direct.state().clock.minute);
    assert.equal(reopenExtraction(g.chat, r.id, content), false, 'a complete takeover is not offered again');
    assert.equal(rereadableReply(g.chat), -1);
    assert.deepEqual(extractCalls(g), ['extract', 'extract_emergency', 'extract'], 'one request per click, never a loop');
});

test('Arch-P4: "Erneut übernehmen" after a partial takeover books its good lines once (the time is not added twice)', async () => {
    const t = T('t1');
    const direct = await walking();
    await direct.reply(PROSE, fill(t.recovery));
    const g = await walking();
    const broken = fill(t.recovery);
    broken.deltas.push({ seq: 5, type: 'fact', s: 'Guild hall', p: 'smell', o: 42 });
    const r = await g.reply(PROSE, broken);
    assert.equal(r.record.extraction.partial, true);
    await reread(g, r.id, fill(t.recovery));
    assert.deepEqual(g.state(), direct.state());
});

// Handel Stufe 3 (R5): the clerk's price in the reply books nothing, his limit of the turn before included; the re-read
// stores the same offer as a direct success, and nothing is paid twice or at all
test('Arch-P4: "Erneut übernehmen" of a purchase reply stores the same offer as a direct success does, nothing paid', async () => {
    const direct = await bedAsked();
    const coin = direct.state().entities.pc.sheet.gold;
    await direct.reply('"A bed? 4 gold," says the clerk.', BED);
    assert.equal(direct.state().entities.pc.sheet.gold, coin);
    // Ruleset 2 (Handel Stufe 2): the engine's lodging price stands, the reply's 4 gold is refused (price_told)
    assert.ok(Object.values(direct.state().offers).some((o) => o.status === 'open' && o.lines.some((l) => l.service === 'lodging' && l.price_gold !== 4)), 'the bed on offer at the engine\'s price');
    const g = await bedAsked();
    const r = await g.reply('"A bed? 4 gold," says the clerk.', GARBAGE);
    assert.equal(r.record.extraction.status, 'failed');
    assert.equal(g.state().entities.pc.sheet.gold, coin, 'no total read: nothing bought yet');
    await reread(g, r.id, BED);
    const s = g.state();
    assert.equal(s.entities.pc.sheet.gold, coin, 'nothing paid');
    assert.equal((s.services || []).filter((x) => x.service === 'lodging').length, 0, 'no bed booked from the reply');
    assert.deepEqual(s.entities.pc.sheet.inventory, direct.state().entities.pc.sheet.inventory);
    assert.deepEqual(s, direct.state());
    assert.deepEqual(foldChat(structuredClone(g.chat)).state, s, 'a reload folds the same world');
});

// ------------------------------------------------------------------------------------------------ integrity still blocks
test('Arch-P4: an integrity error still blocks: no extractor call, no emergency retry, no reread, no next turn', async () => {
    const g = await walking();
    const id = pending(g);
    earlier(g).events.push(structuredClone(GHOST));
    const x = await runExtraction(g.chat, id, content, g.llm);
    assert.ok(x.foldBlocked);
    assert.equal(x.changed, false);
    assert.deepEqual(extractCalls(g), [], 'no provider request from a broken fold');
    assert.equal(rec(g.chat[id]).extraction.status, 'pending');

    const h = await walking();
    const r = await h.reply(PROSE, GARBAGE);
    earlier(h).events.push(structuredClone(GHOST));
    assert.equal(reopenExtraction(h.chat, r.id, content), false, '"Apply again" is refused on a broken fold');
    assert.equal(rec(h.chat[r.id]).extraction.status, 'failed');
    h.chat.push({ mes: 'I look around.', is_user: true, is_system: false, extra: {} });
    const next = await prepareGenerationAsync(h.chat, content, { type: 'normal', settings: {}, llm: h.llm });
    assert.equal(next.action, 'fold_blocked');
});

// ------------------------------------------------------------------------------------------------ correction block: only P
test('Arch-P4: the D/V/S refusal reasons equal the classification of Paket 1; every other reason is P', () => {
    const dvs = Object.entries(classes.ablehnungsregeln).filter(([, v]) => v.klasse === 'D/V/S').map(([k]) => k).sort();
    assert.deepEqual([...DVS_RULES].sort(), dvs);
});

test('Arch-P4: the next narrator\'s correction block keeps only P corrections (a D/V/S refusal\'s correction is dropped)', async () => {
    const record = {
        corrections: [
            'Your last reply placed the clerk Hal outside; Hal is absent from the confirmed scene.',
            'Ignore the guild branch the reply invented: there is no Guild branch in Lowmere.',
            'Your last reply moved 12 gold that Alaric does not have; it did not happen.',
            'BOUGHT AFTER THE LAST REPLY — an engine notice without a refusal stays.',
        ],
        rejected: [
            { type: 'person.new', rule: 'npc_presence', why: 'not in the scene' },
            { type: 'fact', rule: 'guild_branch', why: 'there is no Guild branch in Lowmere' },
            { type: 'transfer', rule: 'gold_available', why: 'moved 12 gold that Alaric does not have' },
        ],
    };
    assert.deepEqual(pCorrections(record), [record.corrections[2], record.corrections[3]]);
    assert.deepEqual(pCorrections({ corrections: ['a'], rejected: [{ type: 'go', rule: 'place', why: 'a' }] }), ['a'], 'his own way stays P whatever its reason');

    // on the host path: the corrections of the last reply reach the next narrator context, filtered
    const g = await walking();
    const r = await g.reply(PROSE, fill(T('t1').recovery));
    const stored = rec(g.chat[r.id]);
    stored.corrections = [...(stored.corrections || []), ...record.corrections];
    stored.rejected = [...(stored.rejected || []), ...record.rejected];
    const next = await g.player(T('t2').player, T('t2').commands);
    assert.equal(next.action, 'context');
    assert.match(next.context.text, /moved 12 gold that Alaric does not have/);
    assert.doesNotMatch(next.context.text, /there is no Guild branch in Lowmere/);
    assert.doesNotMatch(next.context.text, /Hal is absent from the confirmed scene/);
});

// Online run 19.12.2026 (BERICHT.md 5.7), the browser run as recorded (fixtures/online1912_browser1.jsonl.gz, messages
// 0–27): msg 18 tells the hunt's search and its world reading failed (both calls ran out of room); msgs 19–26 are local
// steps with receipts (the search done again finds the quarry, the fight, the walk back, the turn-in); msg 27 asks the
// clerk for work, a told turn whose narrator requests still carried msg 18's line on "action 1"
const B1 = gunzipSync(fs.readFileSync(new URL('./fixtures/online1912_browser1.jsonl.gz', import.meta.url))).toString().split('\n').filter(Boolean).map((l) => JSON.parse(l));
const product = await loadProductContent();
const OPEN_STEP = /left open what happened to|world reading of the last reply failed/;
const LOOK = () => ({ mes: 'I look around.', is_user: true, is_system: false, extra: {} });
/** Msgs 0–18 with msg 18 read again by this build, failing as it did online. */
async function readAgain() {
    const chat = structuredClone(B1.slice(0, 19));
    assert.equal(reopenExtraction(chat, 18, product), true);
    const x = await runExtraction(chat, 18, product, async () => ({ content: '', finish_reason: 'length' }));
    assert.equal(x.failed, 'no JSON text in extractor response');
    return chat;
}

test('Online run 19.12.2026: a failed world reading names the step it left unbooked as the reader\'s failure, with its action line; the next told turn hears it', async () => {
    const chat = await readAgain();
    assert.deepEqual(rec(chat[18]).corrections, ['The world reading of the last reply failed: its action 1 (SEARCHES lantern mouse for a while) is not booked; the engine treats it as not done.']);
    const next = [...chat, LOOK()];
    assert.match(turnBlock(next, 19, product, {}).context.text, /^- The world reading of the last reply failed: its action 1 \(SEARCHES lantern mouse for a while\) is not booked; the engine treats it as not done\.$/m);
});

test('Online run 19.12.2026: the line on a step left not done expires once a later input booked that kind of step; every other correction of the reply stays', async () => {
    // as recorded (the line in its old words), with one more correction of that reply
    const recorded = structuredClone(B1);
    rec(recorded[18]).corrections.push('An engine notice of that reply stays.');
    const { context, errors } = turnBlock(recorded, 27, product, {});
    assert.deepEqual(errors, []);
    assert.doesNotMatch(context.text, OPEN_STEP, 'the search was done again and found the quarry: no "action 1" left open for the clerk question');
    assert.match(context.text, /^- An engine notice of that reply stays\.$/m);
    assert.match(context.text, /BOOKED SINCE THE LAST REPLY/);
    // msg 18 read again by this build (the line in its new words), the recorded local steps after it
    const again = [...await readAgain(), ...structuredClone(B1.slice(19))];
    assert.doesNotMatch(turnBlock(again, 27, product, {}).context.text, OPEN_STEP);
    // nothing booked in between: the very next told turn keeps the line (in the old words as well)
    assert.match(turnBlock([...structuredClone(B1.slice(0, 19)), LOOK()], 19, product, {}).context.text, /^- Your last reply left open what happened to: action 1; the engine treats it as not done\.$/m);
    // a step of another kind booked in between (a rest) settles nothing
    const rest = { mes: 'I rest.', is_user: true, is_system: true, extra: { avereth: { v: 4, events: [
        { t: 'cmd.interpreted', d: { commands: [{ seq: 1, type: 'activity', kind: 'rest' }] } }, { t: 'cmd.resolved', d: { seq: 1, type: 'activity', status: 'resolved' } }] } } };
    assert.match(turnBlock([...await readAgain(), rest, LOOK()], 20, product, {}).context.text, /^- The world reading of the last reply failed: its action 1 \(SEARCHES lantern mouse for a while\) is not booked/m);
    // a typed search of the same kind whose telling never came (no receipt: authorized, not booked) settles nothing either
    assert.match(turnBlock([...await readAgain(), structuredClone(B1[17]), LOOK()], 20, product, {}).context.text, OPEN_STEP, 'a told search whose narration never arrived booked nothing');
    for (const change of [
        events => events.find(e => e.t === 'check.recorded').d.at = 'loc.elsewhere',
        events => events.splice(events.findIndex(e => e.t === 'scene.entered'), 1),
        events => events.splice(events.findIndex(e => e.t === 'time.advanced'), 1),
    ]) {
        const attempted = structuredClone(B1[19]);
        change(rec(attempted).events);
        assert.match(turnBlock([...await readAgain(), attempted, LOOK()], 20, product, {}).context.text, OPEN_STEP);
    }
    // a HUD search for another quarry settles nothing
    const other = structuredClone(B1[19]);
    for (const e of other.extra.avereth.events) if (e.t === 'cmd.interpreted') for (const c of e.d.commands) c.what = 'glass heron';
    assert.match(turnBlock([...await readAgain(), other, LOOK()], 20, product, {}).context.text, OPEN_STEP, 'a search for another quarry settles nothing');
});

// ------------------------------------------------------------------------------------------------ the hints (a)–(d)
test('Arch-P4 hint (a): an overreach (a P change Alaric had not decided) is not applied and is shown with the swipe hint', async () => {
    const g = await bedAsked();
    const coin = g.state().entities.pc.sheet.gold;
    await g.reply('"No beds left," says the clerk.', fill({ expected: { 1: { priced: false, taken_anyway: false } }, deltas: [] }));
    await g.player('I want a bath.', [{ seq: 1, type: 'buy', what: 'a bath', from: null, qty: null, max_gold: null, any_price: false, quote: 'I want a bath.' }]);
    // (Handel Stufe 3: a trade step asks no answer any more; the extractor names the overreach itself)
    const r = await g.reply('He sinks into the tub the clerk fills.', fill({ expected: {}, deltas: [{ seq: 1, type: 'overreach', kind: 'purchase', what: 'the reply had Alaric take a bath he had not bought' }] }));
    assert.ok(r.record.events.some((e) => e.t === 'overreach.noted'));
    assert.equal(g.state().entities.pc.sheet.gold, coin);
    assert.match(panel(g, r.id), /OVERREACH — the reply decided for Alaric what he had not decided \(.+\); it was not applied · swipe to retell/);
    assert.ok(card(g, r.id).items.some((i) => i.tone === 'warn' && i.text.startsWith('Unauthorized action ignored') && i.text.endsWith('· Swipe')));
});

test('Arch-P4 hints (b)–(d): coupled journey, incomplete takeover and an open P booking are each shown in the panel and on the card', async () => {
    const g = await walking();
    await g.reply(PROSE, fill(T('t1').recovery));
    const s = g.state();
    const reply = {
        events: [{ t: 'extract.applied', d: { deltas: 3, rejected: 1, moves: { coupled_contradiction: 1, open_p_identity: [{ what: 'the purse handed to "the guard"' }] } } }],
        system: ['COUPLED TRAVEL — the reply left Mira behind although she travels with Alaric; she stays with him'],
        extraction: { status: 'applied', partial: true, dropped: 2 },
    };
    assert.deepEqual(replyHints(reply).map((h) => h.kind), ['coupled', 'incomplete', 'open_p']);
    const text = worldPanel(s, content, reply);
    assert.match(text, /COUPLED TRAVEL — the reply left Mira behind/);
    assert.match(text, /WORLD TAKEOVER INCOMPLETE — 2 lines of the report could not be read/);
    assert.match(text, /BOOKING OPEN — the purse handed to "the guard": unclear who was meant, nothing was booked · swipe to retell/);
    assert.equal(hintPanelLines(reply).filter((l) => l.startsWith('COUPLED')).length, 0, 'the coupled journey keeps its own line of the world application');
    assert.deepEqual(hintCardItems(reply).map((i) => i.text), ['Journey conflict · Swipe', 'Incomplete world update · Apply again · Swipe', 'Unclear recipient · Swipe']);
    const u = g.chat.findLastIndex((m) => m.is_user);
    const c = turnChanges(g.state(u), s, rec(g.chat[u]), { ...rec(g.chat.at(-1)), ...reply }, content);
    for (const t of ['Journey conflict · Swipe', 'Unclear recipient · Swipe']) assert.ok(c.items.some((i) => i.text === t), t);
    // an open P booking as an event of its own
    assert.deepEqual(replyHints({ events: [{ t: 'open_p_identity', d: { what: '5 gold to "him"' } }] }), [{ kind: 'open_p', what: ['5 gold to "him"'] }]);
});

// A controlled opponent in a new V4 campaign. The HUD spends the actual Major and the
// reply passes through the production reader (no legacy JSON Lines fixture adapter).
async function negotiationHud(g,selection) {
    const chat=g.chat, mes=naturalText(selection,g.state(),product);
    chat.push({is_user:true,mes,extra:{avereth_action_input:{v:1,id:'i'+chat.length,revision:1,selection,
        mode:'hud_roleplay',base_revision:actionPrefix(chat),text:mes,generated:true}}});
    const result=await prepareGenerationAsync(chat,product,{settings:{planner:true},llm:async()=>null});
    assert.equal(result.action,'context',result.notice);
    assert.deepEqual(validateState(g.state(),product),[]);
}

const foe='npc.ern', assent='Ern accepts the offer.';
async function negotiation(prose) {
    const g=await campaign(product,{seed:7});
    const sheet=humanSheet(product.templates.get('laborer'),{level:1},product);
    inject(g,[{t:'entity.created',d:{entity:{id:foe,name:'Ern',kind:'npc',descriptors:['robber'],status:'alive',at:g.state().scene.at,sheet}}},
        {t:'scene.entered',d:{id:foe,band:'ENGAGED'}}]);
    const s=g.state();
    const encounter=initEncounter(s,product,Dice.from(s),{actor:'pc',target:foe,engage:true},[{id:foe,side:'hostile'}],'enc.test',{c:true});
    Object.assign(encounter,{order:['pc',foe],current:'pc',turn_index:0,round:1,trigger_done:true});
    inject(g,[{t:'encounter.started',d:{encounter}}]);
    await negotiationHud(g,{id:'s',kind:'surrender',target:foe,terms:[{object:'coin',qty:5,mode:'offer'}]});
    const before=g.state(), offer=before.encounter.negotiation.id;
    const id=g.chat.push({mes:prose,is_user:false,is_system:false,extra:{}})-1;
    assert.equal(processReplyAny(g.chat,id,product,{}).extract,true);
    const answer=(evidence,member=evidence)=>({offer,choice:'accept',speaker:foe,members:[{id:foe,evidence:member}],evidence,terms:[]});
    const read=async fn=>runExtraction(g.chat,id,product,async req=>JSON.stringify(fn(req)));
    return {g,id,answer,before,read};
}

test('Negotiation · both citations contain the same complete decision. One reading, one payment and no reroll after reload',async()=>{
    const {g,id,before,answer,read}=await negotiation('"Let me see."\n\nHe pauses.\n\n'+assent);
    const raw=answer('"Let me see." He pauses. '+assent,'"Let me see." ... '+assent);
    assert.equal((await read(()=>raw)).applied,true);
    const record=rec(g.chat[id]);
    assert.deepEqual(record.extraction.llm.map(c=>c.purpose),['extract']);
    assert.deepEqual(record.extraction.raw,answer(assent));
    assert.equal(record.events.filter(e=>e.t==='transaction.completed').length,1);
    const state=g.state();
    assert.equal(state.entities.pc.sheet.gold,before.entities.pc.sheet.gold-5);
    assert.equal(state.last.outcome.ended.reason,'negotiated');
    assert.equal(state.turn,before.turn);
    assert.deepEqual(state.rng,before.rng);
    const copy=JSON.parse(JSON.stringify(g.chat));
    assert.deepEqual(foldChat(copy).state,JSON.parse(JSON.stringify(state)));
    assert.equal(reopenExtraction(copy,id,product),false);
    assert.deepEqual(validateState(state,product),[]);
});

test('Negotiation · one guided retry, no invented assent, manual reread only on the current reply',async()=>{
    const {g,id,before,answer,read}=await negotiation(assent);
    const asked=[];
    const result=await read(req=>{asked.push(req);return answer(assent,'He accepts.');});
    assert.equal(result.applied,false);
    assert.deepEqual(asked.map(r=>r.purpose),['extract','extract_emergency']);
    assert.match(asked[1].messages.at(-1).content,/member evidence.*continuous verbatim quote.*shortest complete decision/);
    assert.deepEqual(asked[1].messages.slice(0,-1),asked[0].messages);
    assert.deepEqual(rec(g.chat[id]).events.map(e=>e.t),['extract.failed']);
    assert.deepEqual(g.state().encounter,before.encounter);
    assert.match(panel(g,id),/OFFER OPEN/);
    assert.equal(rereadableReply(g.chat),id);
    assert.ok(reopenExtraction(g.chat,id,product));
    assert.equal((await read(()=>answer(assent))).applied,true);
    assert.equal(g.state().entities.pc.sheet.gold,45);
    assert.equal(reopenExtraction(g.chat,id,product),false);
});

test('Negotiation · a different speaker, a refusal, a repeated sentence or a new price cannot authorize the transfer',async()=>{
    for (const prose of ['Ena accepts the offer.', 'The woman accepts the offer.', assent+' Ern refuses the offer.',assent+' '+assent,
        assent+' Ern demands 7 gold.',assent+' Ern says, "Pay 7 gold."']) {
        const {g,id,answer,before,read}=await negotiation(prose);
        assert.equal((await read(()=>answer(prose.startsWith(assent)?assent:prose))).applied,false,prose);
        assert.deepEqual(g.state().encounter,before.encounter);
        assert.equal(g.state().entities.pc.sheet.gold,before.entities.pc.sheet.gold);
        assert.deepEqual(rec(g.chat[id]).events.map(e=>e.t),['extract.failed']);
    }
});

test('Negotiation · a counteroffer changes no property until an explicit HUD decision accepts the new price',async()=>{
    const demand='Ern demands 7 gold.';
    const {g,id,answer,before,read}=await negotiation(demand);
    const counter={...answer(demand),choice:'counter',terms:[{object:'coin',qty:7,mode:'offer',quote:'7 gold'}]};
    assert.equal((await read(req=>req.purpose==='extract'?answer(demand):counter)).applied,true);
    assert.equal(g.state().encounter.negotiation.stage,'counter');
    assert.equal(g.state().entities.pc.sheet.gold,before.entities.pc.sheet.gold);
    assert.equal(reopenExtraction(g.chat,id,product),false);
    await negotiationHud(g,{id:'yes',kind:'negotiation_answer',accept:true});
    assert.equal(g.state().entities.pc.sheet.gold,before.entities.pc.sheet.gold-7);
    assert.equal(g.state().last.outcome.ended.reason,'negotiated');
});

test('Negotiation · an empty answer at the limit gets room once. A changed reply cancels the retry.',async()=>{
    const {g,id,answer}=await negotiation(assent);
    const calls=[];
    const result=await runExtraction(g.chat,id,product,async req=>{
        calls.push(req);
        if (calls.length===1)return {content:'',finish_reason:'length'};
        return JSON.stringify(answer(assent));
    });
    assert.equal(result.applied,true);
    assert.equal(calls.length,2);
    assert.ok(calls[1].maxTokens>calls[0].maxTokens);
    assert.match(calls[1].messages.at(-1).content,/ran out of room/);
    const stale=await negotiation(assent);
    let read=0;
    const discarded=await runExtraction(stale.g.chat,stale.id,product,async()=>{
        read++;
        stale.g.chat[stale.id].mes='Ern refuses.';
        return 'bad JSON';
    });
    assert.equal(discarded.changed,false);
    assert.equal(read,1);
    assert.deepEqual(stale.g.state().entities.pc.sheet,stale.before.entities.pc.sheet);
});

test('Emergency · the six-type fallback also limits the actual reader, while keeping valid answers',async()=>{
    const g=await walking(), id=pending(g);
    const x=await runExtraction(g.chat,id,content,async({purpose,messages})=>{
        if (purpose==='extract') return '';
        assert.doesNotMatch(messages[0].content,/New thread|quest.ready/);
        return ANSWER_STEP_1+'\n'+JSON.stringify({type:'memory',text:'A dog ran away.',who:['pc'],imp:6});
    });
    assert.ok(x.applied);
    const r=rec(g.chat[id]).extraction;
    assert.ok(r.emergency && r.partial);
    assert.equal(r.dropped,1);
    assert.ok(!r.raw.deltas.some(d=>d.type==='memory'));
});
