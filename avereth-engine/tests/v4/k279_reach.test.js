// .279 K3 – target choice by real reach (User22 R5; counter-review §4): a last attacker a foe cannot strike in this Turn
// gives way to one it can, by the product's own legality (src/combat.js reachesThisTurn: the attack it would choose
// after at most its one normal step; skills, weapon, ammunition, resources, cover, relation; a dry run). Retaliation in
// reach, declared targets, a charge's protection, the instinctive exception, neutral relations, flight and initiative
// stay as they were; nobody in reach: it goes after its last attacker as before. No Sprint, no binding, no interception.
// Red on .278 (d3887115) for the User22 turns; the protection cases are green on both.
// The real turns are the User22 HUD turns (M25 Kampf 1, M43/M45 Kampf 3), re-run through the product without a model.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { lineTarget } from '../../src/party_line.js';
import * as combat from '../../src/combat.js';
import { actionPrefix } from '../../src/action_input.js';

const content = await loadProductContent();
const chat = gunzipSync(fs.readFileSync(new URL('./fixtures/user22_277.jsonl.gz', import.meta.url))).toString().split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const CHIEF = 'mon.mossback_warrens_c1_l1_e3', DOLE = 'npc.dole', B = 'mon.mossback_warrens_c1_l1_e1_2';

/**
 * User29 P05 (Fachplan §6 P05, F3): a companion without a formation now starts on Alaric's side of the line at the band
 * the scene gives (Dole SHORT: x −1); until AP1 every companion started on the foes' side (+band). These tests are about
 * the foes' choice of target and their sprint (K3, .282 K9), not about the start: their fight starts keep Dole where he
 * stood then by his explicit formation front (x +1, one step toward the foes), the very place he had.
 */
function front(copy, i, who = 'npc.dole') {
    const m = foldChat(copy, i).state.party.members[who];
    const k = copy.findLastIndex((x, j) => j < i && x.extra?.avereth?.events);
    copy[k].extra.avereth.events.push({ t: 'party.member', d: { ...structuredClone(m), formation: 'front', previous: m.revision } });
    if (copy[i].extra.avereth_action_input) copy[i].extra.avereth_action_input.base_revision = actionPrefix(copy, i);
}
/** Re-run the User22 HUD turn chat[i] through the product (no model call); edit(enc) changes the fight it starts from. */
async function rerun(i, edit = null, { start = false } = {}) {
    const copy = chat.slice(0, i + 1).map((m) => structuredClone(m));
    delete copy[i].extra.avereth;
    if (start) front(copy, i);
    if (edit) {
        const at = copy.findLastIndex((m, k) => k < i && m.extra?.avereth?.events?.some((e) => /^encounter\.(started|updated)$/.test(e.t)));
        const e = copy[at].extra.avereth.events.findLast((x) => /^encounter\.(started|updated)$/.test(x.t));
        edit(e.d.encounter || e.d);
        // the HUD selection was made on that fight: it is made on the changed one (otherwise refused as stale)
        copy[i].extra.avereth_action_input.base_revision = actionPrefix(copy, i);
    }
    await prepareGenerationAsync(copy, content, { type: 'normal', settings: {}, llm: async ({ purpose }) => { throw new Error(`no model call expected (${purpose})`); } });
    const e = rec(copy[i]).events.findLast((x) => /^encounter\.(started|updated|ended)$/.test(x.t) && (x.d.encounter || x.d).log);
    return (e.d.encounter || e.d);
}
const turnOf = (enc, actor, round) => enc.log.filter((r) => r.actor === actor && r.round === round);
const struck = (records) => records.flatMap((r) => (r.strikes || []).map((k) => k.target));

// ------------------------------------------------------------------------------------------- the User22 fights
test('K3 User22 Kampf 3 (M43): the Chief never walks a step a round after the mage without ever striking; .282: hurt most by the lance, he sprints after him (S1/S2)', async () => {
    const enc = await rerun(43, null, { start: true });
    const r2 = turnOf(enc, CHIEF, 2);
    // until .278: "move closer 1 → 0", no attack, every round; .279–.281: he struck Dole beside him; .282 K9 (S1, GPT-282-02):
    // a tactically minded goblin may keep after the mage whose lance hurt him most (46 against Dole's 20), and his sprint
    // (S2) brings him to the mage in one turn (r282_k9 has the case where Dole hurt him more: he keeps on Dole)
    assert.deepEqual(r2.map((r) => [r.kind, r.dir]), [['sprint', 'closer']]);
    assert.deepEqual(struck(r2), [], 'a sprint is the whole turn');
    assert.equal(enc.line.x[CHIEF], enc.line.x.pc, 'ENGAGED with the mage: no endless walk');
});

test('K3 User22 Kampf 3 (M45, from the original fight): round 3 the same: Alaric two bands back, the Chief sprints to him', async () => {
    const enc = await rerun(45);
    // until .278: "move closer 0 → -1"; .279–.281: he struck Dole; .282 K9: two steps to the mage, nothing else this turn
    assert.deepEqual(turnOf(enc, CHIEF, 3).map((r) => [r.kind, r.dir]), [['sprint', 'closer']]);
    assert.equal(enc.line.x[CHIEF], enc.line.x.pc);
    assert.equal(enc.combatants.pc.current.hp, 76, 'Alaric is not struck (a sprint provokes and strikes nothing)');
});

test('K3 User22 Kampf 1 (M25): Goblin B, hurt more by the mage\'s wave than by Dole, reaches the mage in round 2 (no walk "through" Dole a step a round)', async () => {
    const enc = await rerun(25, null, { start: true });
    // until .278: "move closer 1 → 0", no attack; .279–.281: he struck Dole; .282 K9 (S1/S2): the wave did 23, Dole 18
    const r2 = turnOf(enc, B, 2);
    assert.deepEqual(r2.map((r) => [r.kind, r.dir]), [['sprint', 'closer']]);
    assert.equal(enc.line.x[B], enc.line.x.pc);
});

test('K3 protection (User22 M27, original fight): a foe that can reach its last attacker after one step still goes for him; a companion with no foe in reach closes in', async () => {
    const enc = await rerun(27);
    const r3 = turnOf(enc, B, 3);
    assert.deepEqual(r3.map((r) => r.kind), ['move', 'attack']);
    assert.deepEqual(struck(r3), ['pc'], 'retaliation in reach is kept');
    assert.deepEqual(turnOf(enc, DOLE, 3).map((r) => r.kind), ['sprint'], 'nobody in reach: he closes in (.282 K9: two steps)');
});

// ------------------------------------------------------------------------------- full Turns on changed positions
test('K3 protection (M45 variants): in reach he answers Alaric; out of everyone\'s reach he goes after Alaric; a story\'s flight stays a flight', async () => {
    // Alaric did not step back in round 1: after his lance and step he stands SHORT, one step away
    const near = await rerun(45, (enc) => { enc.line.x.pc = 0; });
    assert.deepEqual(struck(turnOf(near, CHIEF, 3)), ['pc'], 'retaliation in reach, Dole beside him or not');
    // Dole three bands behind the Chief, Alaric two in front: nobody in reach, he goes after his last attacker
    const apart = await rerun(45, (enc) => { enc.line.x[DOLE] = 3; });
    const r3 = turnOf(apart, CHIEF, 3);
    // .282 K9 (S2): out of reach after one step, two steps (until .282: one, to -1)
    assert.deepEqual(r3.map((r) => [r.kind, r.dir]), [['sprint', 'closer']]);
    assert.equal(apart.line.x[CHIEF], -2, 'towards Alaric');
    // the story has him flee: he flees, Dole in reach or not
    const flight = await rerun(45, (enc) => { enc.intents[CHIEF] = 'flee'; });
    assert.ok(!struck(turnOf(flight, CHIEF, 3)).length);
    assert.ok(turnOf(flight, CHIEF, 3).some((r) => /flee|escape|move/.test(r.kind)), JSON.stringify(turnOf(flight, CHIEF, 3)));
});

// --------------------------------------------------------------------------- the legality it asks (dry run only)
test('K3.2 reach is the product\'s legality: one step and the attack it would choose; cover, relation, known attacks and resources count; nothing is rolled or booked', () => {
    const state = foldChat(chat, 44).state;
    const ctx = (edit) => { const enc = structuredClone(state.encounter); edit?.(enc); return { enc, state, content, c: true }; };
    const reaches = (c, a, b) => combat.reachesThisTurn(c, a, b);
    // the Chief (natural spear, ENGAGED): Dole beside him, Alaric one band off (a step and a thrust), two bands not
    assert.equal(reaches(ctx(), CHIEF, DOLE), true);
    assert.equal(reaches(ctx(), CHIEF, 'pc'), true);
    assert.equal(reaches(ctx((e) => { e.line.x.pc = -2; }), CHIEF, 'pc'), false);
    // full cover hides him; a neutral is no foe
    assert.equal(reaches(ctx((e) => { e.combatants[DOLE].current.cover = 'full'; }), CHIEF, DOLE), false);
    assert.equal(reaches(ctx((e) => { e.combatants[CHIEF].side = 'neutral'; }), CHIEF, DOLE), false);
    // a person: Dole's Weapon Strike reaches the Chief; a known attack he can pay for reaches, one he cannot pay for not
    assert.equal(reaches(ctx(), DOLE, CHIEF), true);
    assert.equal(reaches(ctx((e) => { e.line.x.pc = -3; }), 'pc', CHIEF), true, 'Flame Lance reaches from LONG');
    const lanceOnly = (mp) => ctx((e) => { e.line.x.pc = -3; e.combatants.pc.fixed.actions = { 'mage.flame_lance': e.combatants.pc.fixed.actions['mage.flame_lance'] }; e.combatants.pc.current.mp = mp; });
    assert.equal(reaches(lanceOnly(32), 'pc', CHIEF), true);
    assert.equal(reaches(lanceOnly(0), 'pc', CHIEF), false, 'no mana for the only attack he knows');
    // a dry run: the fight is unchanged, no die rolled, no resource spent
    const c = ctx();
    const before = structuredClone(c.enc), rng = structuredClone(state.rng);
    for (const [a, b] of [[CHIEF, DOLE], [CHIEF, 'pc'], [DOLE, CHIEF], ['pc', CHIEF]]) reaches(c, a, b);
    assert.deepEqual(c.enc, before);
    assert.deepEqual(state.rng, rng);
});

// ------------------------------------------------------------------------------------ the choice (lineTarget)
const fight = ({ x, log = [], priority = null, sides = {}, cover = {}, model = 'creature', sapient = false, range = 'ENGAGED' }) => {
    const ids = Object.keys(x);
    const combatants = Object.fromEntries(ids.map((id) => [id, {
        id, side: sides[id] || (id.startsWith('foe') ? 'hostile' : id === 'pc' ? 'pc' : 'ally'), model: id === 'foe' ? model : 'character',
        fixed: { sapient: id === 'foe' ? sapient : true, attack: { range } }, current: { defeated: false, escaped: false, surrendered: false, cover: cover[id] || 'none', priority: id === 'foe' ? priority : null },
    }]));
    return { order: ids, combatants, log, line: { lo: -3, hi: 3, x }, agreements: [] };
};
const hit = (actor, target, round = 1) => ({ round, actor, kind: 'attack', strikes: [{ target }] });
const within = (enc, actor) => (id) => Math.abs(enc.line.x[id] - enc.line.x[actor]) <= 1;

test('K3.1 choice: an unreachable last attacker gives way to the latest other attacker in reach, then the nearest; none in reach: the last attacker', () => {
    const enc = fight({ x: { pc: -2, dole: 0, tam: 1, foe: 0 }, log: [hit('tam', 'foe'), hit('dole', 'foe'), hit('pc', 'foe')] });
    assert.equal(lineTarget(enc, 'foe'), 'pc', 'without the legality: the product before .279');
    assert.equal(lineTarget(enc, 'foe', { reaches: within(enc, 'foe') }), 'dole', 'Dole struck it after Tam');
    const near = fight({ x: { pc: -2, dole: 1, tam: 0, foe: 0 }, log: [hit('pc', 'foe')] });
    assert.equal(lineTarget(near, 'foe', { reaches: within(near, 'foe') }), 'tam', 'no other attacker: the nearest in reach');
    const none = fight({ x: { pc: -2, dole: 3, foe: 0 }, log: [hit('dole', 'foe'), hit('pc', 'foe')] });
    assert.equal(lineTarget(none, 'foe', { reaches: within(none, 'foe') }), 'pc');
    const inReach = fight({ x: { pc: -1, dole: 0, foe: 0 }, log: [hit('dole', 'foe'), hit('pc', 'foe')] });
    assert.equal(lineTarget(inReach, 'foe', { reaches: within(inReach, 'foe') }), 'pc', 'retaliation in reach');
    // guarding a charge nobody struck: its own last attacker out of reach gives way as well
    const guard = fight({ x: { pc: -3, dole: 0, foe: 0, foe2: 2 }, log: [hit('foe2', 'dole'), hit('pc', 'foe')], priority: { kind: 'protect', target: 'foe2' } });
    guard.combatants.foe2.side = 'hostile';
    assert.equal(lineTarget(guard, 'foe', { reaches: within(guard, 'foe') }), 'dole');
});

test('K3.1 protection: a declared target and the one who struck a charge are kept; the instinctive exception, neutrals and full cover as before', () => {
    const far = (extra) => fight({ x: { pc: -3, dole: 0, foe: 0 }, log: [hit('dole', 'foe'), hit('pc', 'foe')], ...extra });
    const t = far({ priority: { kind: 'target', target: 'pc' } });
    assert.equal(lineTarget(t, 'foe', { reaches: within(t, 'foe') }), 'pc', 'declared target');
    const ward = fight({ x: { pc: -3, dole: 0, foe: 0, foe2: 2 }, log: [hit('pc', 'foe2'), hit('dole', 'foe')], priority: { kind: 'protect', target: 'foe2' } });
    ward.combatants.foe2.side = 'hostile';
    assert.equal(lineTarget(ward, 'foe', { reaches: within(ward, 'foe') }), 'pc', 'the one who struck its charge, in reach or not');
    const wolf = far({ model: 'creature' });
    wolf.line.x.pc = -2; wolf.line.x.dole = 1; wolf.line.x.tam = 0; wolf.order.push('tam');
    wolf.combatants.tam = { ...structuredClone(wolf.combatants.dole), id: 'tam' };
    assert.equal(lineTarget(wolf, 'foe', { instinctive: true, reaches: within(wolf, 'foe') }), 'tam', 'instinctive: the one ENGAGED with it');
    const neutral = far({ sides: { dole: 'neutral' } });
    assert.equal(lineTarget(neutral, 'foe', { reaches: within(neutral, 'foe') }), 'pc', 'a neutral is never chosen');
    const hidden = far({ cover: { dole: 'full' } });
    assert.equal(lineTarget(hidden, 'foe', { reaches: within(hidden, 'foe') }), 'pc', 'full cover: not seen');
});
