// Review counter-probes for D9 / GPR1 / GPR2 / R3b (private copy of the reviewer d9-traps; red on d853050e).
// Same helpers and fixture as tests/ui/ui1_travel.test.js (User20: hidden trap feat.1 in part 2; way s4-s3-s2-s1-gate-town).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { prepareGenerationAsync, processReplyAny, runExtraction } from '../../src/v4/runtime.js';
import { rec, foldChat } from '../../src/host.js';

const content = await loadProductContent();
const FX = JSON.parse(gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user20_270.json.gz', import.meta.url))));
const S4 = 'loc.old_crown_catacombs.l1_s4', S3 = 'loc.old_crown_catacombs.l1_s3', S2 = 'loc.old_crown_catacombs.l1_s2', S1 = 'loc.old_crown_catacombs.l1_s1';
const CATA = 'loc.old_crown_catacombs', HALL = 'loc.alderwatch.guild_hall', TOWN = 'loc.alderwatch';
const NEVER = 1e9, SURE = 0.0001;
const upTo = (n) => structuredClone(FX.chat.slice(0, n + 1));
async function scores(set, fn) { const was = { ...content.rules.checks.difficulty_scores }; Object.assign(content.rules.checks.difficulty_scores, set); try { return await fn(); } finally { Object.assign(content.rules.checks.difficulty_scores, was); } }
const scripted = (queue) => async ({ purpose }) => { const next = queue.shift(); assert.equal(next?.purpose, purpose, `unexpected ${purpose} call`); return next.content; };
const plan = (commands) => [{ purpose: 'plan', content: JSON.stringify({ commands }) }];
const extract = (o) => [{ purpose: 'extract', content: JSON.stringify({ scene: 'here', memory: null, ...o }) }];
async function turn(chat, mes, cmds) { chat[49].mes = mes; delete chat[49].extra.avereth; await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(plan(cmds)) }); return rec(chat[49]).events.findLast((e) => e.t === 'outcome.recorded').d.outcome; }
async function answer(chat, i, mes, report) { if (chat[i]) { chat[i].mes = mes; delete chat[i].extra.avereth; delete chat[i].extra.display_text; } else chat.push({ mes, is_user: false, is_system: false, extra: {} }); assert.ok(processReplyAny(chat, i, content, {}).extract); await runExtraction(chat, i, content, scripted(extract(report))); return foldChat(chat).state; }
const arr = (at, seq = 1) => ({ seq, type: 'arrive', at, with: null, forced_by: null });
const OUT = 'I leave the dungeon and make my way back to the guild hall';
const WALK = 'He went up through the galleries; in the second a swept ring clicked and he slipped aside. Then out, and down the road to Alderwatch.';

test('F1a (GPR1, Fachplan §4.4): an avoided trap is booked by a confirmed arrival beyond its room that is no node of the authorized path (the town before its hall)', async () => {
    await scores({ moderate: SURE }, async () => {
        const chat = upTo(50);
        const o = await turn(chat, OUT, [{ seq: 1, type: 'go', to: HALL, quote: OUT }]);
        assert.equal(o.conditionals.filter((k) => k.kind === 'spring' && k.passed).length, 1);
        const s = await answer(chat, 50, WALK, { expected: { 1: { arrived: false, at: TOWN, with: null } }, deltas: [arr(TOWN)] });
        assert.equal(s.scene.at, TOWN, 'the town before its hall is an allowed arrival');
        assert.deepEqual([s.features['feat.1'].hidden, s.features['feat.1'].status], [false, 'disabled'], 'he walked through part 2: the avoided trap is found and spent');
    });
});
test('F1b: the same with the arrivals "town, then hall" (two arrive deltas)', async () => {
    await scores({ moderate: SURE }, async () => {
        const chat = upTo(50);
        await turn(chat, OUT, [{ seq: 1, type: 'go', to: HALL, quote: OUT }]);
        const s = await answer(chat, 50, WALK, { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [arr(TOWN, 1), arr(HALL, 2)] });
        assert.equal(s.scene.at, HALL);
        assert.deepEqual([s.features['feat.1'].hidden, s.features['feat.1'].status], [false, 'disabled']);
    });
});
test('F1c: two legs (GO gate, GO hall: the plan of the real turn of 04.11.2026) with ONE arrive at the hall', async () => {
    await scores({ moderate: SURE }, async () => {
        const chat = upTo(50);
        const MES = '*i turn back and exit the dungeon. I then make my way back to the guild hall*';
        await turn(chat, MES, [{ seq: 1, type: 'go', to: CATA, quote: 'i turn back and exit the dungeon' }, { seq: 2, type: 'go', to: HALL, quote: 'I then make my way back to the guild hall' }]);
        const s = await answer(chat, 50, WALK, { expected: { 1: { arrived: true, at: HALL, with: null }, 2: { arrived: true, at: HALL, with: null } }, deltas: [arr(HALL)] });
        assert.equal(s.scene.at, HALL);
        assert.deepEqual([s.features['feat.1'].hidden, s.features['feat.1'].status], [false, 'disabled']);
    });
});
test('F2a (GPR2): a fixed stop holds against a second arrive delta of the same reply', async () => {
    await scores({ moderate: NEVER }, async () => {
        const chat = upTo(50);
        const o = await turn(chat, OUT, [{ seq: 1, type: 'go', to: HALL, quote: OUT }]);
        assert.equal(o.auth.gos[0].stop, S2);
        const s = await answer(chat, 50, WALK, { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [arr(S2, 1), arr(HALL, 2)] });
        assert.equal(s.scene.at, S2, 'he is in part 2 after it, and goes on only by his next decision');
    });
});
test('F2b: a fixed stop holds where the destination room is reported in other words', async () => {
    await scores({ moderate: NEVER }, async () => {
        const chat = upTo(50);
        const before = foldChat(chat.slice(0, 49)).state;
        const o = await turn(chat, 'I go back to part 1', [{ seq: 1, type: 'go', to: S1, quote: 'I go back to part 1' }]);
        assert.equal(o.auth.gos[0].stop, S2);
        const at = { new: { name: 'the first gallery by the entry stair', kind: 'interior', parent: null } };
        const s = await answer(chat, 50, 'He went back up to the first gallery by the entry stair.', { expected: { 1: { arrived: true, at, with: null } }, deltas: [arr(at)] });
        assert.equal(s.scene.at, S2);
        assert.ok(s.entities.pc.sheet.hp < before.entities.pc.sheet.hp, 'the trap that caught him harms him');
    });
});
test('F3 (R3b): minutes told after the cut arrive are not booked either', async () => {
    await scores({ moderate: NEVER }, async () => {
        const chat = upTo(50);
        const before = foldChat(chat.slice(0, 49)).state;
        await turn(chat, OUT, [{ seq: 1, type: 'go', to: HALL, quote: OUT }]);
        const s = await answer(chat, 50, 'He went up and out. The road back to Alderwatch gave him mud and crows.', { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [arr(HALL, 1), { seq: 2, type: 'time', during: 'travel', evidence: 'The road back to Alderwatch gave him mud and crows', minutes: 60 }] });
        assert.equal(s.scene.at, S2);
        assert.equal(s.clock.minute - before.clock.minute, 15, 'the turn\'s minimum only, as with the time told before the arrive');
    });
});
test('F4 (GPR1): journey.continue through the Dungeon rolls the hidden trap of its way like a GO', async () => {
    const chat = upTo(50);
    await turn(chat, OUT, [{ seq: 1, type: 'go', to: HALL, quote: OUT }]);
    await answer(chat, 50, 'He climbs back to part 3 and stops to listen.', { expected: { 1: { arrived: false, at: S3, with: null } }, deltas: [arr(S3)] });
    chat.length = 51;
    chat.push({ mes: 'I continue on my way.', is_user: true, is_system: false, extra: {} });
    await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(plan([{ seq: 1, type: 'journey.continue', quote: 'I continue on my way' }])) });
    const o = rec(chat[51]).events.findLast((e) => e.t === 'outcome.recorded').d.outcome;
    assert.ok((o.conditionals || []).some((k) => k.kind === 'spring' && k.feature === 'feat.1'), 'the trap of part 2 on the way to the hall is rolled');
});
