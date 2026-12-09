// Build .182 – Patch 3 of the natural NPC/PULSE batch 12./13.11.2026 (testrun_10b/npc-20261112-220625Z/REVIEW.md on
// main: GPT §6, Fable §8.3 C and §8.4 P2-4/P2-5, GPT §9.3, GPT §10). Two separate corrections in one build:
//   P2-4  a status correction of a contract this very reply turned in tells its final status, not the one the firewall
//         saw before the turn-in (Mage T40 → T42: "ACTIVE … nothing paid" beside a booked payout);
//   P2-5  form without meaning (a string for a one-element list, evidence on a delta type that reads none, a seq as
//         digits, a time without seq at a place beyond doubt) no longer loses the answer or asks a repair; an extra aware
//         on person.new (Mage T3) is NOT among them: it decides a later stealth check, so it stays the repair's.
// The batch ZIP is not in the repository (SOURCE_MANIFEST.md): P2-4 runs on the original User04 turn I63/I64 (GO +
// conditional turn-in, its original prose) with a synthetic status claim of the kind Mage T40 had; P2-5 on the forms
// the review names and the corpus b16–b19 shows (eight first answers repaired for exactly these).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { playerTurnV4, replyTurnV4 } from './adapted/turn.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { parseExtraction } from './adapted/extract.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { extractorCatalog } from '../../src/v4/catalog.js';
import { campaign, say } from './patch8_lib.js';
import { Chat4 } from './harness.js';
// ADAPTED (Arch-P3, area model): the recordings' hunts predate areas (no migration of old saves); exactly they are excepted
import { validateRecorded as validateState } from '../helpers/area_model.js';
import { applyWorld } from './adapted/world.js';

const content = await loadProductContent();

// ------------------------------------------------------------------------------------------------ P2-4
const f = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user04_qol159.json.gz', import.meta.url))));
const before = (i) => foldChat(structuredClone(f.chat), i).state;
const cmds = (i) => rec(f.chat[i]).events.find((e) => e.t === 'cmd.interpreted').d.commands;
const HALL = 'loc.alderwatch.guild_hall', CLERKS = 'npc.npcguild_clerks';
const CATA = 'quest.clear_the_old_crown_catacombs_level_1', VIPER = 'quest.the_millrace_viper';
const p63 = playerTurnV4(before(63), content, f.chat[63].mes, { msg: 63, c: true, commands: cmds(63), board: f.board });
const ARRIVE = { scene: null, seq: 1, type: 'arrive', at: HALL, forced_by: null, with: null };
const ENTER = { scene: null, seq: 2, type: 'enter', who: CLERKS, evidence: null };
const PAID = (seq = 3, s = CATA) => ({ scene: null, seq, type: 'fact', s, p: 'status', o: 'completed and paid' });
const i64 = (deltas, { arrived = true } = {}) => replyTurnV4(structuredClone(p63.state), content,
    { scene: arrived ? HALL : null, expected: { 1: { arrived, at: arrived ? HALL : null, with: null, met: null } }, deltas }, { prose: f.chat[64].mes, msg: 64 });
const title = (id) => p63.state.quests[id].title;
const ACTIVE = (id) => `"${title(id)}" is ACTIVE: accepted, not yet turned in, nothing paid (the engine's state; the story does not change it).`;
const COMPLETED = (id) => `"${title(id)}" is COMPLETED: turned in and paid once (the engine's state; the story does not change it).`;
const coins = (r) => r.events.filter((e) => e.t === 'coin.changed').map((e) => e.d.delta);

test('.182 P2-4 Mage T40 kind (User04 I64): the conditional turn-in is booked on arrival; the correction of the paid claim tells COMPLETED, not "ACTIVE … nothing paid" (.181)', () => {
    // Arch-P3/4 (§13.4.2, §13.7.5): turn-in conditional, booked by the reply's arrival, the paid claim corrected to COMPLETED
    // → coupled travel: GO + turn-in book the arrival and the turn-in at command time (paid once, 90); the reply pays nothing
    // again and its paid claim agrees with the engine's state, so no correction of that contract is told at all (never ACTIVE)
    assert.equal(p63.state.quests[CATA].status, 'completed');
    assert.equal(p63.state.last.outcome.resolutions.find((x) => x.type === 'quest.turn_in')?.status, 'resolved');
    assert.deepEqual(coins(p63), [90]);
    assert.equal(p63.events.filter((e) => e.t === 'quest.status' && e.d.id === CATA).length, 1, 'one turn-in');
    const r = i64([ARRIVE, ENTER, PAID()]);
    assert.equal(r.state.quests[CATA].status, 'completed');
    assert.deepEqual(coins(r), [], 'paid once, at command time');
    assert.equal(r.events.filter((e) => e.t === 'quest.status' && e.d.id === CATA).length, 0, 'no second turn-in');
    assert.ok(r.rejected.some((x) => x.rule === 'engine_owned_fact'), 'the free fact is still the engine\'s to refuse');
    assert.ok(!r.corrections.includes(ACTIVE(CATA)), JSON.stringify(r.corrections));
    assert.deepEqual(r.corrections.filter((c) => c.includes(title(CATA))), [], JSON.stringify(r.corrections));
});

test('.182 P2-4: a quest note told before the arrival (its own step still saw ACTIVE) is told as the reply ends too', () => {
    // told where he set out from, before he walks over (its own step sees the contract ACTIVE)
    const paid = { scene: p63.state.scene.at, seq: 1, type: 'quest.detail', quest: CATA, note: 'Contract completed; payout 90 cp paid.', schedule: null };
    // Arch-P3/4 (§13.4.2, §13.7.5): the note before the arrival told COMPLETED as the reply ends → the turn-in is booked at
    // command time, so the note already meets COMPLETED; it agrees, no status correction of that contract (never ACTIVE)
    const r = i64([paid, { ...ARRIVE, seq: 2 }, { ...ENTER, seq: 3 }]);
    assert.ok(!r.rejected.some((x) => x.seq === 1 && x.rule === 'scene_context'), JSON.stringify(r.rejected));
    assert.equal(r.state.quests[CATA].status, 'completed');
    assert.deepEqual(coins(r), []);
    assert.ok(!r.corrections.includes(ACTIVE(CATA)), JSON.stringify(r.corrections));
    assert.deepEqual(r.corrections.filter((c) => c.includes(title(CATA)) && /is (?:ACTIVE|COMPLETED)/.test(c)), [], JSON.stringify(r.corrections));
});

test('.182 P2-4 against: the turn-in does not happen (no arrival): the correction stays ACTIVE; nothing paid', () => {
    // Arch-P3/4 (§13.4.2 2nd bullet): no arrival told → turn-in not booked, ACTIVE, nothing paid → the coupled turn-in was
    // booked at command time (paid once, 90); a reply telling he did not get there undoes nothing and pays nothing again,
    // shows the COUPLED TRAVEL hint with swipe, and no ACTIVE correction contradicts the booked payout
    assert.deepEqual(coins(p63), [90]);
    const r = i64([PAID(1)], { arrived: false });
    assert.equal(r.state.quests[CATA].status, 'completed');
    assert.deepEqual(coins(r), []);
    assert.ok(/COUPLED TRAVEL/.test(r.system ?? ''), r.system);
    assert.ok(!r.corrections.includes(ACTIVE(CATA)), JSON.stringify(r.corrections));
});

test('.182 P2-4 against: another contract whose status did not change keeps its correction beside the updated one', () => {
    const other = p63.state.quests[VIPER];
    assert.equal(other.status, 'listed', 'a contract on the board the reply does not touch');
    const r = i64([ARRIVE, ENTER, PAID(), { ...PAID(4, VIPER), o: 'accepted and active' }]);
    assert.equal(r.state.quests[VIPER].status, 'listed');
    assert.deepEqual(r.corrections.filter((c) => c.includes(other.title)),
        [`"${other.title}" is still LISTED on the Guild board: Alaric has not accepted it and nothing is logged for him (the engine's state; the story does not change it).`], JSON.stringify(r.corrections));
    // Arch-P3/4 (§13.4.2): CATA corrected to COMPLETED → turned in at command time, the claim agrees: no CATA correction
    assert.deepEqual(r.corrections.filter((c) => c.includes(title(CATA))), [], JSON.stringify(r.corrections));
});

// ------------------------------------------------------------------------------------------------ P2-5: parse
const ASHBRIDGE = 'SYSTEM INITIALIZATION COMPLETE\n`Location: Public roadside verge outside Ashbridge, Duskreach`';
const AHALL = 'loc.ashbridge.guild_hall';
const base = await campaign(content, { greeting: ASHBRIDGE });
await say(base, '*I walk into the Guild hall*', { type: 'go', to: AHALL, quote: 'I walk into the Guild hall' });
const S0 = base.state();
const parse = (answer, s = S0, text = JSON.stringify(answer)) => {
    const cat = extractorCatalog(s, content, { c: true });
    return parseExtraction(text, content.deltaVocab, { places: cat.places, objects: cat.objects, quests: cat.quests }, s.last.outcome.expected_keys,
        { sceneRequired: true, explicitArrivals: true, startScene: s.scene.at, state: s, content });
};
// Arch-P3/4 (§13.7.1): the same reading for an answer already in the line contract (one object per line), which the
// adapted reader passes through as it is: the engine's own parse, no adapter between
const parseLines = (lines, s = S0) => parse(null, s, lines.map((l) => JSON.stringify(l)).join('\n'));
const ANSWER1 = { type: 'answer', step: 1, with: null };
const GO1 = { 1: { arrived: true, at: AHALL, with: null } };
const CLERK = { type: 'person.new', ref: 'clerk', name: null, role: 'Guild clerk', desc: ['clerk with ink-stained cuffs'], present: true, relevant: true, threat: false, at: null, band: 'SHORT' };
// ADAPTED (Arch-P3, area model): creature.new reports no population any more (the engine places it in its area)
const RAT = { type: 'creature.new', ref: 'rat', species: 'cellar rat', anchor: 'rat', desc: ['a fat cellar rat'], count: 1, present: true, band: 'SHORT', cluster: null, stronger: null, threat: true, more: null, life_stage: 'adult' };
const answer = (...deltas) => ({ scene: AHALL, expected: GO1, deltas: [{ seq: 1, type: 'arrive', at: AHALL, forced_by: null, with: null }, ...deltas] });
const errorsOf = (a) => parse(a).errors;

test('.182 P2-5 forms without meaning are valid: a one-string desc, evidence on leave, a seq as digits, desc null', () => {
    for (const [why, a] of [
        ['desc as its one string (corpus: 8 repairs)', answer({ seq: 2, ...RAT, desc: 'a fat cellar rat' })],
        ['leave with evidence (corpus: 1 repair)', answer({ seq: 2, ...CLERK }, { seq: 3, type: 'leave', who: 'clerk', evidence: 'the clerk went back to the ledger room' })],
        ['seq "2" as digits', answer({ seq: '2', ...CLERK })],
        ['desc null is an empty description', answer({ seq: 2, ...CLERK, desc: null })],
    ]) {
        const p = parse(a);
        assert.deepEqual(p.errors, [], why);
        assert.equal(p.valid, true, why);
    }
    const p = parse(answer({ seq: 2, ...RAT, desc: 'a fat cellar rat' }, { seq: '3', ...CLERK }, { seq: 4, type: 'leave', who: 'clerk', evidence: 'he went out' }));
    // Arch-P3/4 (§13.7.1): seq = the written numbers [1, 2, 3, 4] → seq = the line number of the JSON Lines answer (a person
    // or creature brings its own position line; an arrive to a known id is no line at all); the one-string desc as its list
    // and no evidence on the leave as before – and so on lines the engine reads itself
    assert.deepEqual(p.value.deltas.map((d) => `${d.seq} ${d.type}`), ['1 creature.new', '2 position', '3 person', '4 position', '5 leave']);
    assert.deepEqual(p.value.deltas[0].desc, ['a fat cellar rat']);
    assert.ok(!('evidence' in p.value.deltas[4]));
    const lines = parseLines([{ type: 'creature', ref: 'rat', species: 'cellar rat', desc: 'a fat cellar rat', count: 1, here: true },
        { type: 'person', ref: 'clerk', role: 'Guild clerk', desc: null, here: true }, { type: 'gone', who: 'clerk', evidence: 'he went out' }, ANSWER1]);
    assert.deepEqual(lines.errors, []);
    assert.deepEqual(lines.value.deltas.map((d) => `${d.seq} ${d.type}`), ['1 creature.new', '2 person', '3 leave']);
    assert.deepEqual(lines.value.deltas[0].desc, ['a fat cellar rat']);
    assert.ok(!('evidence' in lines.value.deltas[2]));
});

test('.182 P2-5 Rogue T38: a time without seq takes the free number at its written place; nothing is guessed otherwise', () => {
    // Arch-P3/4 (§13.7.1, §13.7.3): a time without seq takes the free number at its written place, a seq error otherwise →
    // the line contract has no seq: every line, a time line too, is the number of the place it is written at; no seq error
    // and no refusal for order or numbering is left (the old cases below now read as their lines, valid)
    const t = { type: 'time', minutes: 30 };
    const ok = parseLines([{ type: 'person', ref: 'clerk', role: 'Guild clerk', desc: ['clerk with ink-stained cuffs'], here: true }, t, { type: 'gone', who: 'clerk' }, ANSWER1]);
    assert.deepEqual(ok.errors, []);
    assert.deepEqual(ok.value.deltas.map((d) => `${d.seq} ${d.type}`), ['1 person', '2 time', '3 leave']);
    const last = parseLines([t, ANSWER1]);
    assert.deepEqual(last.value.deltas.map((d) => `${d.seq} ${d.type}`), ['1 time']);
    for (const [why, deltas] of [
        ['no free number', [{ seq: 1, type: 'arrive', at: AHALL, forced_by: null, with: null }, { seq: 2, ...CLERK }, t, { seq: 3, type: 'leave', who: 'clerk' }]],
        ['written out of order', [{ seq: 2, ...CLERK }, { seq: 1, type: 'arrive', at: AHALL, forced_by: null, with: null }, t, { seq: 5, type: 'leave', who: 'clerk' }]],
        ['another delta without seq too', [{ seq: 1, type: 'arrive', at: AHALL, forced_by: null, with: null }, { ...CLERK }, t]],
        ['not a time', [{ seq: 1, type: 'arrive', at: AHALL, forced_by: null, with: null }, { ...CLERK }]],
    ]) {
        const p = parse({ ...answer(), deltas });
        assert.deepEqual(p.errors, [], why);
        assert.equal(p.valid, true, why);
    }
});

test('.182 P2-5 against: what may mean something stays an error for the repair', () => {
    // Arch-P3/4 (§13.7.1, §13.7.3, §13.7.4, §13.4.6): an error for the repair → there is no repair round any more; a stray
    // field (aware, remote, evidence) is dropped from its line, a null role or count is no longer a required value, seq is
    // the line number, the arrive and its {"new": …} place are gone (the default arrival). What mattered stays: awareness
    // comes only from an aware line of its own, never from a stray field (so no ambush from it); an empty string for a list
    // is still an error – of its own line only
    for (const [why, a] of [
        ['Mage T3: person.new aware "aware"', answer({ seq: 2, ...CLERK, aware: 'aware' })],
        ['aware true', answer({ seq: 2, ...CLERK, aware: true })],
        ['aware "unaware" (an ambush is the engine\'s)', answer({ seq: 2, ...CLERK, aware: 'unaware' })],
        ['another extra field (remote)', answer({ seq: 2, ...CLERK, remote: true })],
        ['evidence on a delta that reads none, as a number', answer({ seq: 2, ...CLERK }, { seq: 3, type: 'leave', who: 'clerk', evidence: 4 })],
        ['null where a value was needed (role)', answer({ seq: 2, ...CLERK, role: null })],
        ['count null (how many is not known)', answer({ seq: 2, ...RAT, count: null })],
        ['a seq as digits that another delta has', answer({ seq: '1', ...CLERK })],
        ['a place as {"new": "name"}', { ...answer(), deltas: [{ seq: 1, type: 'arrive', at: { new: 'the back room' }, forced_by: null, with: null }] }],
    ]) {
        const p = parse(a);
        assert.deepEqual(p.errors, [], why);
        assert.ok(p.value.deltas.every((d) => d.type !== 'aware' && !('aware' in d) && !('remote' in d) && !('evidence' in d)), `${why}: ${JSON.stringify(p.value.deltas)}`);
    }
    for (const aware of ['aware', true, 'unaware']) {
        const p = parseLines([{ type: 'person', ref: 'clerk', role: 'Guild clerk', desc: ['clerk with ink-stained cuffs'], here: true, aware, remote: true }, ANSWER1]);
        assert.deepEqual(p.errors, [], String(aware));
        assert.deepEqual(p.value.deltas.map((d) => d.type), ['person'], 'no awareness from a stray field');
        assert.ok(!('aware' in p.value.deltas[0]) && !('remote' in p.value.deltas[0]));
    }
    const empty = parse(answer({ seq: 2, ...RAT, desc: '' }));
    assert.ok(empty.errors.some((x) => /^line 1: creature: .*desc/.test(x)), JSON.stringify(empty.errors));
    assert.ok(!empty.value.deltas.some((d) => d.type === 'creature.new'), 'that line is dropped');
});

// ------------------------------------------------------------------------------------------------ P2-5: host path
test('.182 P2-5 corpus kind (b18-mage #40): an arrival beside a creature.new whose desc is one string, answered so twice, is recorded without a repair (.181: WORLD NOT RECORDED, the arrival lost)', async () => {
    const g = await campaign(content, { greeting: ASHBRIDGE });
    const from = g.state().scene.at;
    await say(g, '*I walk into the Guild hall*', { type: 'go', to: AHALL, quote: 'I walk into the Guild hall' });
    const calls = g.calls.length;
    const r = await g.reply('He steps into the Guild hall. A fat cellar rat scuttles along the wainscot.',
        { scene: AHALL, expected: GO1, deltas: [{ seq: 1, type: 'arrive', at: AHALL, forced_by: null, with: null }, { seq: 2, ...RAT, desc: 'a fat cellar rat' }, { seq: 3, type: 'time', minutes: 5 }] });
    assert.equal(r.record.extraction.status, 'applied', JSON.stringify(r.record.extraction));
    assert.deepEqual(g.calls.slice(calls).map((c) => c.purpose), ['extract'], 'no repair call');
    assert.notEqual(from, AHALL);
    assert.equal(g.state().scene.at, AHALL);
    const rat = g.state().scene.present.find((id) => g.state().entities[id]?.kind === 'creature');
    assert.ok(rat && g.state().entities[rat].descriptors.includes('a fat cellar rat'));
});

test('.182 P2-5 Rogue T38 kind: a time without seq beside the arrival no longer loses the answer', async () => {
    const g = await campaign(content, { greeting: ASHBRIDGE });
    await say(g, '*I walk into the Guild hall*', { type: 'go', to: AHALL, quote: 'I walk into the Guild hall' });
    const r = await g.reply('He walks in out of the rain and waits his turn at the counter.',
        { scene: AHALL, expected: GO1, deltas: [{ seq: 1, type: 'arrive', at: AHALL, forced_by: null, with: null }, { type: 'time', minutes: 20 }] });
    assert.equal(r.record.extraction.status, 'applied', JSON.stringify(r.record.extraction));
    assert.equal(g.state().scene.at, AHALL);
    // Arch-P3/4 (§13.4.4): the told 20 min booked as one time → credited first against the walk booked this turn (15 min
    // travel), only the rest added: 20 in all, never more
    assert.deepEqual(r.record.events.filter((e) => e.t === 'time.advanced').map((e) => `${e.d.minutes} ${e.d.why}`), ['15 travel', '5 narration']);
});

test('.182 P2-5 against (host, Mage T3 kind): person.new with aware is refused while the valid arrival is kept', async () => {
    const g = await campaign(content, { greeting: ASHBRIDGE });
    const from = g.state().scene.at;
    await say(g, '*I walk into the Guild hall*', { type: 'go', to: AHALL, quote: 'I walk into the Guild hall' });
    const r = await g.reply('He steps into the Guild hall. The clerk looks up at him.',
        { scene: AHALL, expected: GO1, deltas: [{ seq: 1, type: 'arrive', at: AHALL, forced_by: null, with: null }, { seq: 2, ...CLERK, aware: 'aware' }] });
    assert.equal(r.record.extraction.status, 'applied');
    assert.notEqual(from, AHALL);
    assert.equal(g.state().scene.at, AHALL);
    // Arch-P3/4 (§13.7.1, §13.7.3, §13.4.6): the person with a stray aware refused (schema) → the stray field is dropped and
    // the clerk stands at the hall; his awareness is not taken from it (only an aware line of its own sets it)
    assert.ok(!(r.record.rejected ?? []).some((x) => x.rule === 'schema'), JSON.stringify(r.record.rejected));
    const clerk = r.record.events.find((e) => e.t === 'entity.created')?.d.entity.id;
    assert.ok(clerk && g.state().scene.present.includes(clerk));
    assert.equal(g.state().scene.awareness?.[clerk], undefined);
});

// ------------------------------------------------------------------------------------------------ Patch 3, full brief
// The mandatory cases of the complete Patch 3 brief beyond the ones above: several contracts changing in one reply,
// Save/Reload and determinism on the host path, linked deltas behind an invalid one (no partial acceptance), no
// authority gained by a normalized form, and the place of what is booked.
const STALKER = 'quest.break_the_ashfen_stalker';
const LISTED = (id) => `"${title(id)}" is still LISTED on the Guild board: Alaric has not accepted it and nothing is logged for him (the engine's state; the story does not change it).`;

test('.182 P2-4 several contracts in one reply: a turn-in and an acceptance on arrival both tell their final status; a third, untouched, keeps its own', () => {
    const s = before(63);
    const cs = [...cmds(63), { seq: 3, type: 'quest.accept', quest: VIPER, quote: 'and take the Millrace Viper', needs: 1 }];
    const p = playerTurnV4(s, content, `${f.chat[63].mes} And I take the Millrace Viper.`, { msg: 63, c: true, commands: cs, board: f.board });
    const r = replyTurnV4(structuredClone(p.state), content, { scene: HALL, expected: { 1: { arrived: true, at: HALL, with: null, met: null } }, deltas: [
        ARRIVE, ENTER, PAID(3, CATA), { ...PAID(4, VIPER), o: 'accepted and active' }, { ...PAID(5, STALKER), o: 'completed and paid' }] }, { prose: f.chat[64].mes, msg: 64 });
    // Arch-P3/4 (§13.4.2): turn-in and acceptance booked by the reply's arrival, both corrected to their final status →
    // coupled travel: both booked at command time (one payout of 90, the same two status changes); the reply books neither
    // again, its claims for them agree with the state (no correction); STALKER, untouched, keeps its own correction
    assert.deepEqual([p.state.quests[CATA].status, p.state.quests[VIPER].status, p.state.quests[STALKER].status], ['completed', 'active', 'listed']);
    assert.deepEqual(coins(p), [90], 'one payout');
    assert.deepEqual(p.events.filter((e) => e.t === 'quest.status').map((e) => `${e.d.id} ${e.d.from}>${e.d.to}`).sort(), [`${CATA} active>completed`, `${VIPER} listed>active`].sort());
    assert.deepEqual([r.state.quests[CATA].status, r.state.quests[VIPER].status, r.state.quests[STALKER].status], ['completed', 'active', 'listed']);
    assert.deepEqual(coins(r), [], 'not paid again');
    assert.deepEqual(r.events.filter((e) => e.t === 'quest.status'), []);
    assert.deepEqual(r.corrections.filter((c) => /\(the engine's state; the story does not change it\)/.test(c)).sort(), [LISTED(STALKER)], JSON.stringify(r.corrections));
});

test('.182 P2-4 host path: the reply record holds the final correction; a reload folds the same valid state; the same reply again gives the same record', async () => {
    const run = async () => {
        const g = new Chat4(content);
        g.chat = f.chat.slice(0, 64).map((m) => structuredClone(m));
        return { g, r: await g.reply(f.chat[64].mes, { scene: HALL, expected: { 1: { arrived: true, at: HALL, with: null, met: null } }, deltas: [ARRIVE, ENTER, PAID()] }) };
    };
    const { g, r } = await run();
    assert.equal(r.record.extraction.status, 'applied', JSON.stringify(r.record.extraction));
    assert.equal(g.state().quests[CATA].status, 'completed');
    assert.ok(r.record.corrections.includes(COMPLETED(CATA)), JSON.stringify(r.record.corrections));
    assert.ok(!r.record.corrections.includes(ACTIVE(CATA)));
    assert.equal(r.record.events.filter((e) => e.t === 'coin.changed' && e.d.delta === 90).length, 1);
    const folded = foldChat(structuredClone(g.chat)).state;
    assert.deepEqual(folded, g.state());
    assert.deepEqual(validateState(folded, content), []);
    const again = (await run()).r.record;
    const strip = (x) => JSON.parse(JSON.stringify(x, (k, v) => (k === 'ms' ? undefined : v)));
    assert.deepEqual(strip(again.events), strip(r.record.events));
    assert.deepEqual(again.corrections, r.record.corrections);
});

test('.182 P2-5 partial acceptance: an arrive of the wrong form with a person after it, answered so twice, books neither; dropping only the arrive would put the person at the place he left', async () => {
    // Arch-P3/4 (§13.4.1, §13.7.2, §13.7.3): the wrong arrive form refuses the whole answer (no arrival, nobody booked), lest
    // a dropped arrive put the clerk at the verge → arrive is no line any more and there are no dependent refusals: his GO
    // arrives by default at the hall, the old {"new": …} shorthand names nothing (a place is a line of its own), and the
    // clerk is booked where he stands now, the hall – never at the verge he left
    const shorthand = { seq: 1, type: 'arrive', at: { new: 'the back room' }, forced_by: null, with: null };
    const bad = { scene: AHALL, expected: GO1, deltas: [shorthand, { seq: 2, ...CLERK }] };
    assert.deepEqual(parse(bad).errors, []);
    const g = await campaign(content, { greeting: ASHBRIDGE });
    const from = g.state().scene.at;
    await say(g, '*I walk into the Guild hall*', { type: 'go', to: AHALL, quote: 'I walk into the Guild hall' });
    const people = Object.keys(g.state().entities).length;
    const r = await g.reply('He steps into the back room of the Guild hall, where a clerk with ink-stained cuffs looks up.', bad);
    assert.equal(r.record.extraction.status, 'applied');
    assert.notEqual(from, AHALL);
    assert.equal(g.state().scene.at, AHALL);
    assert.equal(Object.keys(g.state().entities).length, people + 1, 'the clerk, once');
    const clerk = r.record.events.find((e) => e.t === 'entity.created')?.d.entity.id;
    assert.ok(clerk && g.state().scene.present.includes(clerk), 'the clerk stands at the hall');
});

test('.182 P2-5 no authority by normalizing: a companion named as one string is still checked; a time without seq is still capped; booked people stand where he arrived', async () => {
    const g = await campaign(content, { greeting: ASHBRIDGE });
    await say(g, '*I walk into the Guild hall*', { type: 'go', to: AHALL, quote: 'I walk into the Guild hall' });
    const original = { scene: AHALL, expected: { 1: { arrived: true, at: AHALL, with: null } }, deltas: [
        { seq: 1, type: 'arrive', at: AHALL, forced_by: null, with: 'Bren' }, { seq: 2, ...CLERK }, { type: 'time', minutes: 900 }] };
    // ADAPTED MOCK (Arch-P3/4): the line contract has no arrive (§13.7.2), so the adapter drops the companion the old arrive
    // named; the new contract carries him on the step's answer line (with), where he is moved here, derived from the original
    const adapted = { ...original, expected: { 1: { ...original.expected[1], with: original.deltas[0].with } } };
    const r = await g.reply('He walks into the Guild hall with Bren, and a clerk looks up; he waits a long while.', adapted);
    assert.equal(r.record.extraction.status, 'applied', JSON.stringify(r.record.extraction));
    const s = g.state();
    assert.equal(s.scene.at, AHALL);
    // Arch-P3/4 (§13.7.2): "arrive.with: unknown person Bren" → the same world_rule refusal for the answer line's with
    assert.ok(r.record.rejected.some((x) => x.rule === 'world_rule' && /with: unknown person Bren/.test(x.why)), JSON.stringify(r.record.rejected));
    assert.ok(!Object.values(s.entities).some((e) => e.name === 'Bren'), 'nobody made of the companion string');
    assert.ok(r.record.rejected.some((x) => x.rule === 'time_cap'), 'the cap holds for the normalized time');
    const clerk = r.record.events.find((e) => e.t === 'entity.created')?.d.entity.id;
    assert.ok(clerk && s.scene.present.includes(clerk), 'the clerk is at the hall he reached');
});
