// .281 Gegenreview 2, Gruppe 4 – soziale Schicht (Befunde 11, 13, 14, 16; Nr. 17 a known limit, no test; Fachplan C
// §4.1, §4.4, §4.6, §4.9, §6, §9.4 step 3.2, §11 A-04, B-02, B-03, M-02; ENT-98, ENT-136, ENT-143, ENT-146, ENT-147;
// user decisions S9, S11). No provider, no network: the partner's decision is scripted.
//  1. (Nr. 11) A declined invitation is asked again only after a change relevant to it (ENT-146, S9: terms, a shared
//     venture, a change of mind, their own situation): the next room or place, a level of theirs or a contract of his
//     that is nothing of theirs unlock nothing; a contract they gave him or worked at his side does. A decline booked in
//     the .280 key form stays locked (no migration), now also in the next room.
//  2. (Nr. 13) What the WORLD ENVELOPE line and the engine's correction name as the cause that turns a person against him
//     is what the engine books since Etappe 11 C-1 (ENT-143, S11): harm, or hostility shown in deeds, not words alone; a
//     reply that follows the old advice (an insult, a threat) is refused, one that shows the deed is not.
//  3. (Nr. 14) A short absence with a short rest begins no new social span (Fachplan C §4.4, ENT-136): a rest apart
//     counts by its time; a long rest or a night apart still does, so does 120 minutes apart.
//  4. (Nr. 16) A plan is his to know only as heard (Fachplan C §6, ENT-147): one of its people who leaves his scene in
//     the reply is heard only in what the reply has them say before going (the reporter's existing check); words said
//     after they left are booked as no plan and are not in his journal.
// Red before this group (fdb3ae4c with Gruppen 1–3 in the tree): 1 (the next room, a level-up and an unrelated contract
// each asked the declined partner again), 2 (the line and the correction named "an insult, a threat"), 3 (six minutes
// apart with a five-minute rest began a later encounter), 4 (the plan said outside after leaving was booked and listed).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign } from './patch8_lib.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { envelopeLines, mayOpenFight } from '../../src/v4/envelope.js';
import { perceiveAll } from '../../src/engine.js';
import { applyEvent } from '../../src/state.js';
import { runCommands } from '../../src/commands.js';
import { validateState } from '../../src/validate.js';
import { clone } from '../../src/util.js';
import * as K from '../../src/knowledge.js';
import * as P from '../../src/party.js';
import * as PA from '../../src/v4/party_actions.js';

const content = await loadProductContent();
const planned = (await campaign(content)).state();
const TOWN = 'loc.alderwatch', HALL = 'loc.alderwatch.guild_hall', MILL = 'loc.alderwatch.mill', YARD = 'loc.alderwatch.mill_yard';
const npc = (id, name, role, extra = {}) => ({ id, kind: 'npc', name, descriptors: [role], traits: '', status: 'alive', location: planned.scene.location, at: HALL, card: {}, template: 'commoner', created: { turn: 1, minute: 0 }, ...extra });
/** The town with the mill and its yard; Alaric at the Guild hall with these people (they have seen him). */
function town(people) {
    const s = clone(planned);
    s.places[MILL] = { id: MILL, name: 'the mill', kind: 'site', parent: TOWN, realm: s.places[TOWN].realm, tags: [] };
    s.places[YARD] = { id: YARD, name: 'the mill yard', kind: 'site', parent: TOWN, realm: s.places[TOWN].realm, tags: [] };
    s.scene.at = HALL;
    for (const a of people) { s.entities[a.id] = clone(a); s.scene.present.push(a.id); s.scene.positions[a.id] = { band: 'SHORT', cover: 'none' }; s.scene.awareness[a.id] = 'aware'; (s.scene.since ||= {})[a.id] = s.turn; }
    perceiveAll(s, (e) => applyEvent(s, e));
    return s;
}
function after(state, input = 'x') {
    const s = clone(state);
    s.last = { ...s.last, input, outcome: { kind: 'v4', c: true, actions: [], extra: [], resolutions: [], expected_keys: {}, conditionals: [], booked: { registration: false, grants: [], turnIns: [], accepted: [], sellers: [] }, search_checks: [], check_die: null,
        auth: { c: true, go: null, gos: [], roam: false, take: [], gather: false, rest: false, timeCap: 120 } } };
    return s;
}
const world = (s, deltas, prose, input = 'x') => applyWorld(after(s, input), content, { expected: {}, deltas }, { msg: 9, prose });
const rejected = (r) => r.events.filter((e) => e.t === 'delta.rejected').map((e) => [e.d.rule, e.d.reason]);
let seq = 0;

// ------------------------------------------------------------------------------------------------ 1. Nr. 11
const MIRA = npc('npc.mira', 'Mira', 'carter', { sheet: { level: 3 } });
/** His invitation of Mira on this state; the partner answers `decision`. Returns the calls made and the next state. */
async function invite(s, decision = 'decline') {
    const calls = [];
    const r = await PA.partyControl(s, content, { act: 'invite', ref: 'npc.mira', source: '*I nod to Mira* Come with me?', revision: `r${s.turn}.${seq++}`, proposal: null }, async (messages) => {
        calls.push(messages);
        const { invitation, who } = JSON.parse(messages.at(-1).content);
        return { content: JSON.stringify({ invitation, who, decision }), call: { purpose: 'party_decision' } };
    });
    const next = clone(s);
    for (const e of r.events) applyEvent(next, e);
    return { r, calls, next, panel: r.command.panels.join('\n') };
}
const asked = async (s) => (await invite(s)).calls.length === 1;
const moveTo = (s, at) => { s.scene.at = at; s.entities['npc.mira'].at = at; return s; };

test('Nr. 11 Einladungssperre (ENT-146, S9; Fachplan C §4.9, B-02/B-03): the next room, a level or a contract that is nothing of hers unlock nothing; a shared venture does; a .280 decline stays locked', async () => {
    const s = town([MIRA]);
    const first = await invite(s);
    assert.equal(first.calls.length, 1);
    const declined = first.next;
    assert.equal(Object.values(declined.party.agreements).find((a) => a.who === 'npc.mira').phase, 'declined');
    // the same invitation again: nobody is asked
    const same = await invite(declined, 'accept');
    assert.equal(same.calls.length, 0);
    assert.match(same.panel, /Mira has already declined this invitation\./);
    // the reviewer's three ways of re-rolling her answer: until here each asked her again
    assert.equal(await asked(moveTo(clone(declined), MILL)), false, 'another place (the mill) unlocks nothing');
    assert.equal(await asked(moveTo(clone(declined), YARD)), false, 'the next room unlocks nothing');
    const level = clone(declined);
    level.entities['npc.mira'].sheet.level = 4;
    assert.equal(await asked(level), false, 'her level is a count, no change of the invitation');
    const contract = clone(declined);
    contract.quests['quest.gr2.wolves'] = { id: 'quest.gr2.wolves', title: 'Cull the wolves', status: 'active', kind: 'guild_contract', payout_gold: 40, giver: null };
    assert.equal(await asked(contract), false, 'a contract of his that is no venture of hers unlocks nothing');
    // a shared venture is a relevant change: a job she gives him, a contract she worked at his side
    const hers = clone(contract);
    hers.quests['quest.gr2.cart'] = { id: 'quest.gr2.cart', title: 'Mend the cart axle', status: 'active', kind: 'private', payout_gold: 10, giver: 'npc.mira' };
    assert.equal(await asked(hers), true, 'a job she gave him asks again');
    const worked = clone(contract);
    worked.quests['quest.gr2.wolves'].party_work = { 'turn.3': ['pc', 'npc.mira'] };
    assert.equal(await asked(worked), true, 'a contract she worked at his side asks again');
    // her own change (Etappe 11) still asks again; her status likewise
    const concern = clone(declined);
    for (const e of K.setFactEvents(concern, { s: 'npc.mira', p: 'agenda', o: 'wants to see her brother in Ashbridge', source: 'test' })) applyEvent(concern, e);
    assert.equal(await asked(concern), true, 'her own concern asks again');
    // the key holds nothing of the place or the level
    assert.equal(P.invitationSituation(moveTo(level, MILL), 'npc.mira'), P.invitationSituation(declined, 'npc.mira'));
    // no migration: a decline booked in the .280 key form ([place, status, level, his active contracts]) stays locked
    // for the identical invitation, here and (now) in the next room
    const old = clone(declined);
    const a = Object.values(declined.party.agreements).find((x) => x.who === 'npc.mira');
    const legacy = JSON.stringify([HALL, 'alive', 3, Object.values(s.quests).filter((q) => q.status === 'active').map((q) => q.id).sort()]);
    old.party.agreements[a.id] = { ...clone(a), situation: legacy };
    assert.equal(await asked(old), false, 'the .280 decline, the identical invitation');
    assert.equal(await asked(moveTo(clone(old), YARD)), false, 'the .280 decline, the next room');
    const oldHers = clone(old);
    oldHers.quests['quest.gr2.cart'] = clone(hers.quests['quest.gr2.cart']);
    assert.equal(await asked(oldHers), true, 'a shared venture asks again after the .280 decline as well');
    assert.equal(P.sameInvitationSituation(old, 'npc.mira', legacy, P.invitationSituation(old, 'npc.mira')), true);
});

// ------------------------------------------------------------------------------------------------ 2. Nr. 13
const BREN = npc('npc.bren', 'Bren', 'barkeep');
test('Nr. 13 Gewaltgrenze im Text (ENT-143, S11): the envelope line and the correction name harm or hostility shown in deeds, never an insult or a threat; the old advice is refused, the deed is not', () => {
    const s = town([BREN]);
    assert.equal(mayOpenFight(s, content, 'npc.bren', { c: true }).rule, 'provoked_only');
    const line = envelopeLines(s, content, { c: true }).find((l) => l.includes('Bren'));
    assert.equal(line, 'Violent only once the story gives them cause first (harm or hostility in deed): Bren.');
    assert.doesNotMatch(line, /insult|threat/);
    // the reply follows the old advice: Alaric's insult, Bren's threat in words, then his attack
    const WORDS = 'Alaric called Bren a watered-ale cheat. "Say that again and I will break your nose," Bren growled. Bren attacks Alaric.';
    const words = world(s, [{ seq: 1, type: 'attitude', who: 'npc.bren', kind: 'hostile', why: 'insulted by Alaric', evidence: 'Say that again and I will break your nose' }, { seq: 2, type: 'hostile', by: ['npc.bren'] }], WORDS);
    assert.deepEqual(rejected(words).map((x) => x[0]), ['attitude_social', 'envelope']);
    assert.match(rejected(words)[0][1], /words alone/);
    const correction = words.corrections.find((c) => c.startsWith('Bren did not turn on Alaric'));
    assert.match(correction, /Only harm, or hostility the story first shows them act on \(not words alone\), turns them against him\.$/);
    assert.doesNotMatch(correction, /insult|threat/);
    // what the correction names is what the engine books: his enmity shown in a deed, then the attack
    const DEED = 'Alaric called Bren a watered-ale cheat. Bren came over the bar with his cudgel raised. Bren attacks Alaric.';
    const deed = world(s, [{ seq: 1, type: 'attitude', who: 'npc.bren', kind: 'hostile', why: 'insulted by Alaric', evidence: 'Bren came over the bar with his cudgel raised' }, { seq: 2, type: 'hostile', by: ['npc.bren'] }], DEED);
    assert.deepEqual(rejected(deed), []);
    assert.ok(deed.events.some((e) => e.t === 'combat.pending' || e.t === 'encounter.started'));
});

// ------------------------------------------------------------------------------------------------ 3. Nr. 14
test('Nr. 14 soziale Spanne (Fachplan C §4.4, ENT-136; A-04): a short absence with a short rest begins nothing; a long rest or night apart and 120 minutes apart do', () => {
    const s = clone(planned);
    s.entities['npc.mira'] = { id: 'npc.mira', kind: 'npc', name: 'Mira', status: 'alive', descriptors: ['carter'] };
    let turn = s.turn;
    const ev = (t, d) => applyEvent(s, { t, d });
    const next = () => ev('turn.begun', { turn: ++turn, input: 'x' });
    const apart = (...spans) => { ev('scene.left', { id: 'npc.mira' }); for (const [minutes, why] of spans) ev('time.advanced', { minutes, why }); next(); ev('scene.entered', { id: 'npc.mira' }); };
    next(); ev('scene.entered', { id: 'npc.mira' });
    const met = turn;
    s.memories = [...(s.memories || []), { id: 'm.gr2.1', turn, minute: s.clock.minute, text: 'shared a meal', who: ['pc', 'npc.mira'], importance: 6 }];
    // the reviewer's probe (p5_social_span.mjs): six minutes apart, five of them his rest – until here a later encounter
    apart([5, 'rest'], [1, 'narration']);
    assert.equal(K.socialSince(s, 'npc.mira'), met, 'a short absence with a short rest begins nothing');
    assert.equal(K.sharedBefore(s, 'npc.mira'), false, 'no later encounter');
    apart([30, 'rest'], [60, 'sleep']);
    assert.equal(K.socialSince(s, 'npc.mira'), met, 'ninety minutes apart, resting and dozing, is still a short absence');
    // a night apart, or the 120 minutes, are a real separation
    apart([480, 'sleep']);
    assert.equal(K.socialSince(s, 'npc.mira'), turn, 'a night apart begins a later span');
    assert.equal(K.sharedBefore(s, 'npc.mira'), true);
    const night = turn;
    apart([150, 'rest']);
    assert.equal(K.socialSince(s, 'npc.mira'), turn, 'a long rest apart');
    apart([125, 'wait']);
    assert.equal(K.socialSince(s, 'npc.mira'), turn, '120 minutes apart');
    assert.ok(turn > night && !s.social.apart['npc.mira']);
});

// ------------------------------------------------------------------------------------------------ 4. Nr. 16
const DANN = npc('npc.dann', 'Dann', 'adventurer'), SERA = npc('npc.sera', 'Sera', 'adventurer');
const PLAN = { seq: 3, type: 'thread', id: null, text: 'Dann and Sera plan to be at the mill by midnight', kind: 'plan', status: 'open', who: ['npc.dann', 'npc.sera'], recall_at: MILL, window: { day: 0, part: 'night' }, mode: 'concrete', said: 'We will be at the mill by midnight' };
const LEAVE = [{ seq: 1, type: 'leave', who: 'npc.dann' }, { seq: 2, type: 'leave', who: 'npc.sera' }];
test('Nr. 16 Absicht nur gehört (Fachplan C §6, ENT-147): a plan said after its people left his scene is no plan of his journal; said before they go, or here, it is', () => {
    const s = town([DANN, SERA]);
    const journal = (st) => runCommands(st, content, '#journal').panels.join('\n');
    // outside, after they walked out: out of his hearing (until here booked and listed in his journal)
    const OUTSIDE = 'Alaric kept reading the board. Dann and Sera walked out of the hall together.\n\nOutside, far from the door, Dann leaned close to Sera. "We will be at the mill by midnight, and nobody hears of it," Dann said.';
    const out = world(s, [...LEAVE, PLAN], OUTSIDE, 'I keep reading the board.');
    assert.deepEqual(out.state.scene.present, ['pc']);
    assert.deepEqual(rejected(out).map((x) => x[0]), ['plan_evidence']);
    assert.equal(out.events.filter((e) => e.t === 'thread.set').length, 0);
    assert.doesNotMatch(journal(out.state), /mill by midnight/);
    // said to him before they go: heard, a plan of his journal (never presence)
    const BEFORE = 'Dann shouldered his pack. "We will be at the mill by midnight if you want in," Dann said. Dann and Sera walked out of the hall together.';
    const told = world(s, [...LEAVE, PLAN], BEFORE, 'I keep reading the board.');
    assert.deepEqual(rejected(told), []);
    const plan = told.events.find((e) => e.t === 'thread.set')?.d.thread;
    assert.equal(plan?.kind, 'plan');
    assert.match(journal(told.state), /\(plan\) Dann and Sera plan to be at the mill by midnight/);
    assert.deepEqual(told.state.scene.present, ['pc']);
    // said here by one who stays: as before
    const HERE = 'Dann leaned on the counter. "We will be at the mill by midnight if you want in," Dann said.';
    const here = world(s, [PLAN], HERE, 'I listen.');
    assert.deepEqual(rejected(here), []);
    assert.equal(here.events.filter((e) => e.t === 'thread.set').length, 1);
    // the booked turns keep the shared state checks clean
    for (const r of [out, told, here]) assert.deepEqual(validateState(r.state, content), []);
});
