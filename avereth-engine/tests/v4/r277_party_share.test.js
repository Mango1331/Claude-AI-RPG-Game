// .277 K1.1 (User21 R2-01, decision E2): one classification of a worker's coin for a quest. The archived User21 chat
// (tests/v4/fixtures/user21_276.jsonl.gz, avereth records of testrun_10b/user-20261130-143042-276) is folded up to the
// turn-in (M43); the Guild's turn-in is then booked by the product path (completeContract).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { applyEvent } from '../../src/state.js';
import { completeContract } from '../../src/v4/guild.js';
import { recordWork, settleQuest, feeAgreement, heldOf, openOf } from '../../src/party_rewards.js';

const content = await loadProductContent();
const chat = gunzipSync(fs.readFileSync(new URL('./fixtures/user21_276.jsonl.gz', import.meta.url))).toString().split('\n').slice(1).map((l) => JSON.parse(l));
const Q = 'quest.clear_glimmerdeep_grotto_level_1', DORAN = 'npc.doran', OTHERS = ['npc.brenna', 'npc.sera', 'npc.tam'];
const at = (end) => { const f = foldChat(chat, end); assert.deepEqual(f.failures, []); return f.state; };
const beforeTurnIn = at(43);
const run = (s, fn) => { const events = []; fn((e) => { applyEvent(s, e); events.push(e); }); return events; };
function turnIn(edit = () => {}) {
    const s = structuredClone(beforeTurnIn);
    edit(s);
    const coin = s.entities.pc.sheet.gold;
    const events = run(s, (emit) => assert.ok(completeContract(s, content, s.quests[Q], emit, { c: true }).ok));
    const rows = (who) => Object.values(s.party.claims).filter((r) => r.source === Q && r.who === who);
    const owed = (who) => rows(who).reduce((n, r) => n + r.amount, 0), paid = (who) => rows(who).reduce((n, r) => n + r.paid, 0);
    return { s, events, owed, paid, kept: s.entities.pc.sheet.gold - coin };
}

test('R2-01 User21: the even split of the 50 cp includes Doran, 5 × 10 cp, one payment each', () => {
    const a = Object.values(beforeTurnIn.party.agreements).find((x) => x.who === DORAN);
    assert.equal(a.terms.quest, Q);
    assert.ok(!a.terms.half && !a.terms.gold, 'his agreement names no pay of its own');
    assert.equal(feeAgreement(beforeTurnIn, DORAN, Q), null);
    const r = turnIn();
    for (const who of [DORAN, ...OTHERS]) { assert.equal(r.owed(who), 10, who); assert.equal(r.paid(who), 10, who); }
    assert.equal(r.kept, 10);
    assert.equal(r.events.filter((e) => e.t === 'transaction.completed' && e.d.from === 'pc').length, 4);
    // a second settlement pays nothing more
    const again = run(r.s, (emit) => settleQuest(r.s, emit, r.s.quests[Q]));
    assert.equal(again.filter((e) => e.t === 'coin.changed').length, 0);
});

test('R2-01: a real special claim is settled first; the rest is the ordinary even split', () => {
    const terms = (t) => (s) => Object.assign(Object.values(s.party.agreements).find((x) => x.who === DORAN).terms, t);
    const half = turnIn(terms({ half: true }));
    assert.equal(half.paid(DORAN), 25);
    assert.deepEqual(OTHERS.map(half.paid), [6, 6, 6]);
    assert.equal(half.kept, 7);
    const fee = turnIn(terms({ gold: 10 }));
    assert.equal(fee.paid(DORAN), 10);
    assert.deepEqual(OTHERS.map(fee.paid), [10, 10, 10]);
    assert.equal(fee.kept, 10);
});

test('E2: an agreement about goods alone keeps the ordinary coin share', () => {
    const r = turnIn((s) => { Object.values(s.party.agreements).find((x) => x.who === DORAN).terms.loot = { kind: 'item', goods: 'crystal' }; });
    assert.equal(r.paid(DORAN), 10);
    assert.equal(r.kept, 10);
});

// User29 P12 (E6, Fachplan §6 P12): until P12 an absent partner's share stayed Alaric's debt (he held it). Since P12 the
// Guild keeps it at the turn-in and holds it for them (custody): never paid out of turn, never twice, no debt of his; a
// dead partner's share stays as it was (blocked)
test('absent, dead and departed partners: the share is never paid out of turn, never twice; the Guild holds an absent living partner\'s share', () => {
    const absent = turnIn((s) => { s.scene.present = s.scene.present.filter((id) => id !== DORAN); });
    assert.equal(absent.owed(DORAN), 10);
    assert.equal(absent.paid(DORAN), 0);
    assert.equal(heldOf(absent.s.party.claims[`${Q}/${DORAN}`]), 10, 'held by the Guild');
    assert.equal(openOf(absent.s.party.claims[`${Q}/${DORAN}`]), 0, 'no debt of his');
    assert.equal(absent.kept, 10, 'Alaric keeps his own share; the open one the Guild holds');
    const dead = turnIn((s) => { s.entities[DORAN].status = 'dead'; });
    assert.equal(dead.owed(DORAN), 10);
    assert.equal(dead.paid(DORAN), 0);
    assert.equal(heldOf(dead.s.party.claims[`${Q}/${DORAN}`]), 0, 'no custody for the dead');
    const left = turnIn((s) => { s.party.members[DORAN].mode = 'left'; s.scene.present = s.scene.present.filter((id) => id !== DORAN); });
    assert.equal(left.owed(DORAN), 10);
    assert.equal(left.paid(DORAN), 0);
    assert.equal(heldOf(left.s.party.claims[`${Q}/${DORAN}`]), 10);
});

test('recordWork: one entry per worker, partners without pay of their own among the standard workers', () => {
    const s = structuredClone(at(25));
    const q = s.quests[Q];
    const events = run(s, (emit) => recordWork(s, emit, q, 'probe/277', ['pc', DORAN, 'npc.brenna', DORAN, 'npc.brenna', 'pc']));
    const work = events.find((e) => e.t === 'quest.party_work').d;
    assert.deepEqual(work.members, ['pc', DORAN, 'npc.brenna']);
    assert.deepEqual(work.standard, [DORAN, 'npc.brenna']);
});
