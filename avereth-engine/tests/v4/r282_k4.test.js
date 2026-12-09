// .282 K4 – Soziale und mechanische Autorität (Patchplan .282 §4 K4; S9, S10, S11, GPT-282-03; GPT-281-E11-01/C.2 P1,
// E11-02, E11-03, E11-07/C.3, E4-03, E4-04, E5-06; GR2 open: plan hearing by delta order). "until .281" marks a case red on
// 8d49ec3a; the rest are protection cases.
//   (1) S11/C.2 (P1): a fight stance needs its own deed aimed at him (hostile) or a pledge not denied (ally); passive,
//       aimless or denied words stay social; through to the side in the next turn. Real enmity and a pledge stay.
//   (2) S9/C.3: an opposite regard note of another matter is no change of mind; one of the same matter is.
//   (3) Plans: a settled plan is not reopened under its id; hearsay and a firm plan without a time are possibilities; a
//       change to a habit inherits no date; the hearing does not depend on the delta order.
//   (4) S10/GPT-282-03: a companion who never left him shows a lasting trait after a shared fight only with its habit;
//       the encounter (and with it a trader's) stays the same.
//   (5) E4-04, E4-03, E5-06: a share named after his quote conditions it; a level's number must be the quote's; a denied
//       handover or a promise before a colon pays nothing.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign } from './patch8_lib.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { sideOf } from '../../src/v4/scene_handles.js';
import { applyEvent } from '../../src/state.js';
import * as K from '../../src/knowledge.js';
const { regardOf, regardTurn, spokeBeforeLeaving, socialSince } = K;
const sharedDevelopment = K.sharedDevelopment || (() => 'not in this build');
import { invitationShare } from '../../src/party.js';
import { threadEvents } from '../../src/threads.js';

const content = await loadProductContent();
// a new campaign of this build (planner path, no legacy private quests)
const base = (await campaign(content)).state();
function after(state, input = 'x') {
    const s = structuredClone(state);
    s.last = { ...s.last, input, outcome: { kind: 'v4', c: true, actions: [], extra: [], resolutions: [], expected_keys: {}, conditionals: [], booked: { registration: false, grants: [], turnIns: [], accepted: [], sellers: [] }, search_checks: [], check_die: null,
        auth: { c: true, go: null, gos: [], roam: false, take: [], gather: false, rest: false, timeCap: 120 } } };
    return s;
}
const npc = (id, name) => ({ id, kind: 'npc', name, descriptors: ['drover'], traits: '', status: 'alive', location: base.scene.location, at: base.scene.at, card: {}, template: 'commoner', created: { turn: 1, minute: 0 } });
function scene(actors) {
    const s = structuredClone(base);
    for (const a of actors) {
        s.entities[a.id] = structuredClone(a); s.scene.present.push(a.id); s.scene.positions[a.id] = { band: 'SHORT', cover: 'none' }; s.scene.awareness[a.id] = 'aware';
        // she has seen him before (no first sighting of hers is booked by the steps below)
        applyEvent(s, { t: 'knowledge.gained', d: { who: a.id, about: 'f.pc.appearance', stance: 'knows', source: 'witnessed', turn: 0, minute: 0 } });
    }
    return s;
}
const world = (s, deltas, prose, input = 'x') => applyWorld(after(s, input), content, { expected: {}, deltas }, { msg: 9, prose });
const rules = (r) => r.events.filter((e) => e.t === 'delta.rejected').map((e) => e.d.rule);
const stance = (s, id) => s.relations?.[`rel.${id}.attitude.pc`]?.value;
const MAREN = npc('npc.maren', 'Maren');
const ATT = (kind, evidence) => ({ seq: 1, type: 'attitude', who: 'npc.maren', kind, why: 'x', evidence });

test('(1) S11/C.2 (P1): passive, aimless or denied words move no fight stance; her own deed against him does', () => {
    const s = scene([MAREN]);
    for (const [kind, prose, evidence] of [
        ['hostile', 'Maren folded her arms and looked away.', 'Maren folded her arms and looked away'],
        ['hostile', 'Maren was struck by Alaric in the scuffle.', 'Maren was struck by Alaric'],
        ['ally', '"I will not fight for you," Maren said.', 'I will not fight for you'],
    ]) {
        const r = world(s, [ATT(kind, evidence)], prose);
        assert.deepEqual(rules(r), ['attitude_social'], `until .281: "${evidence}" set the ${kind} stance`);
        assert.equal(stance(r.state, 'npc.maren'), undefined);
        // the next turn reads her side from the state: neutral
        assert.equal(sideOf(r.state, 'npc.maren'), 'neutral');
    }
    // protection: her own deed aimed at him is enmity at the threshold; a pledge of hers is a side; a stand-down in words
    const enmity = world(s, [ATT('hostile', 'Maren drew her knife and lunged at Alaric')], 'Maren drew her knife and lunged at Alaric.');
    assert.equal(stance(enmity.state, 'npc.maren'), -20);
    const pledge = world(s, [ATT('ally', 'I will stand with you against them')], '"I will stand with you against them," Maren said.');
    assert.equal(sideOf(pledge.state, 'npc.maren'), 'ally');
    const down = world(pledge.state, [ATT('stand_down', 'I have no quarrel left with anyone here')], '"I have no quarrel left with anyone here," Maren said.');
    assert.equal(sideOf(down.state, 'npc.maren'), 'neutral');
});

test('(2) S9/C.3: an opposite regard note of another matter stands beside the old one; one of the same matter turns it', () => {
    const s = structuredClone(base);
    const mem = (id, minute, facet, note) => ({ id, text: 'x', who: ['npc.maren', 'pc'], witnesses: [], turn: minute, minute, regard: { holder: 'npc.maren', facet, note, toward: 'pc' } });
    s.memories = [mem('m.1', 1, 'distrust', 'doubts his honesty about payment'), mem('m.2', 2, 'trust', 'trusts his knowledge of healing herbs')];
    assert.deepEqual(regardOf(s, 'npc.maren').now.map((n) => n.facet).sort(), ['distrust', 'trust'], 'until .281: the doubt became history');
    assert.equal(regardTurn(s, 'npc.maren'), null, 'until .281: m.2, a change of mind that asks a declined invitation again');
    s.memories.push(mem('m.3', 3, 'trust', 'trusts his honesty about payment after all'));
    assert.equal(regardTurn(s, 'npc.maren'), 'm.3');
});

test('(3) plans: no reopening of a settled plan by its id; hearsay and a firm plan without time are possibilities; a habit inherits no date; hearing is not the delta order', () => {
    const s = scene([MAREN]);
    const plan = { id: 'thread.p1', text: 'Maren will be at the mill', kind: 'plan', status: 'resolved', since: { turn: 1 }, updated: { turn: 1 }, source: { kind: 'narration' }, at: null, who: ['npc.maren'], mode: 'concrete', resolution: 'she went' };
    s.threads[plan.id] = plan;
    const r = threadEvents(s, { id: 'thread.p1', text: 'Maren will be at the mill again', kind: 'plan', status: 'open' }, { at: { turn: 2 }, src: { kind: 'narration' } });
    assert.match(r.reject || '', /settled plan/, 'until .281: the settled plan was reopened under its id');
    // a change to a habit
    s.threads[plan.id] = { ...plan, status: 'open', window: { from: 500, to: 600 } };
    const changed = threadEvents(s, { id: 'thread.p1', text: 'Maren goes to the mill every evening', kind: 'plan', status: 'open', changed: true, mode: 'habit' }, { at: { turn: 2 }, src: { kind: 'narration' } });
    const next = changed.events.at(-1).d.thread;
    assert.equal(next.window, undefined, 'until .281: the habit kept the old date');
    // a firm plan without its time, and one passed on by someone else: a possibility
    const there = Object.keys(s.places).find((id) => s.places[id].kind === 'site' || s.places[id].kind === 'interior') || s.scene.at;
    const firm = world(scene([MAREN]), [{ seq: 1, type: 'thread', id: null, text: 'Maren will meet him at the gate', kind: 'plan', status: 'open', who: ['npc.maren'], recall_at: there, mode: 'concrete', window: null, said: 'I will meet you at the gate' }],
        '"I will meet you at the gate," Maren said.');
    const t = Object.values(firm.state.threads).find((x) => x.kind === 'plan' && x.text.includes('gate'));
    assert.ok(t, JSON.stringify(rules(firm)));
    assert.equal(t.mode, 'possibility', 'until .281: a firm plan without a time stood without end');
    // the hearing: she says it, then goes; the report lists her going first
    const gone = world(scene([MAREN]), [{ seq: 1, type: 'leave', who: 'npc.maren', evidence: 'Maren walked out' }, { seq: 2, type: 'thread', id: null, text: 'Maren will be at the gate', kind: 'plan', status: 'open', who: ['npc.maren'], recall_at: there, mode: 'possibility', window: null, said: 'I will be at the gate' }],
        '"I will be at the gate," Maren said. Maren walked out.');
    const listed = world(scene([MAREN]), [{ seq: 2, type: 'thread', id: null, text: 'Maren will be at the gate', kind: 'plan', status: 'open', who: ['npc.maren'], recall_at: there, mode: 'possibility', window: null, said: 'I will be at the gate' }, { seq: 1, type: 'leave', who: 'npc.maren', evidence: 'Maren walked out' }],
        '"I will be at the gate," Maren said. Maren walked out.');
    const has = (r) => Object.values(r.state.threads).some((x) => x.kind === 'plan' && x.text.includes('gate'));
    assert.equal(has(gone), has(listed), 'the same reply, the same verdict in either order');
    assert.equal(has(gone), true);
});

test('(4) S10/GPT-282-03: after a fight shared to its end a companion who never left him shows a trait only with its habit; the encounter stays', () => {
    const s = scene([MAREN]);
    s.scene.since = { ...(s.scene.since || {}), 'npc.maren': 1 };
    s.social = { since: { 'npc.maren': 1 }, from: { 'npc.maren': 0 }, apart: {} };
    s.turn = 5;
    s.memories = [{ id: 'm.1', kind: 'meeting', text: 'Maren met Alaric', who: ['npc.maren', 'pc'], witnesses: [], turn: 1, minute: 0 }];
    const voice = (value) => world(s, [{ seq: 1, type: 'fact', s: 'npc.maren', p: 'manner', o: value }], `Maren ${value}.`);
    assert.ok(rules(voice('always hums before a fight')).includes('anchor_first_contact'), 'no later encounter, no shared deed: nothing');
    s.memories.push({ id: 'm.2', kind: 'combat', text: 'Maren and Alaric fought off the wolves', who: ['npc.maren', 'pc'], witnesses: [], turn: 4, minute: 30, fight: { allies: ['pc', 'npc.maren'], foes: ['mon.wolf'], bosses: [], fates: {} } });
    assert.deepEqual(sharedDevelopment(s, 'npc.maren'), { turn: 4, kind: 'fight' });
    const habit = voice('always hums before a fight');
    assert.ok(!rules(habit).length, `until .281: refused (${rules(habit)}): a companion who never left him showed no trait`);
    assert.ok(rules(voice('grinned wildly')).includes('anchor_development'), 'this moment\'s conduct after a routine fight is no trait');
    assert.equal(socialSince(habit.state, 'npc.maren'), 1, 'the encounter (and a trader\'s) stays the same one');
});

test('(5) E4-04, E4-03, E5-06: a share after his quote, a level\'s number, a denied handover or a promise before a colon', () => {
    assert.deepEqual(invitationShare('Fifty-fifty and we team up', 'Fifty-fifty and we team up, but I want 60% of the loot'), { odd: '60%', mixed: true }, 'until .281: equal');
    assert.deepEqual(invitationShare('Fifty-fifty and we team up', 'Sixty-forty? No. Fifty-fifty and we team up'), { equal: true }, 'protection (.280)');
    const s = scene([MAREN]);
    const went = (prose, statement, said) => spokeBeforeLeaving(s, 'npc.maren', prose, s.scene.present, statement, said);
    assert.equal(went('"I will meet you on level 1," Maren said. Maren walked out.', 'Maren will meet him on level 2', 'I will meet you on level 1'), false, 'until .281: true');
    assert.equal(went('"I will meet you on level 2," Maren said. Maren walked out.', 'Maren will meet him on level 2', 'I will meet you on level 2'), true);
    const gift = (prose, said) => world(s, [{ seq: 1, type: 'coin.gift', from: 'npc.maren', gold: 5, phase: 'transferred', relation: 'independent', why: 'a gift', said, money: { quote: '5 gold' } }], prose);
    const paid = (r) => r.events.some((e) => e.t === 'coin.changed');
    assert.equal(paid(gift('Maren did not give Alaric 5 gold.', 'Maren did not give Alaric 5 gold')), false, 'until .281: paid');
    assert.equal(paid(gift('Maren promised: 5 gold when the job is done.', '5 gold when the job is done')), false, 'until .281: paid');
    assert.equal(paid(gift('Maren pressed 5 gold into his hand.', 'Maren pressed 5 gold into his hand')), true, 'protection');
});
