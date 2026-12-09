// .281 Etappe 11 Teil C – Fachplan C stage C-3, steps 3.1–3.3 (§4.8, §4.9, §9.4, §10 Nr. 14 and 17, §11 B-01–B-04;
// ENT-97, ENT-98, ENT-146, ENT-147) and the acceptance of the whole Etappe 11 (C-1, C-2, C-3):
//   - the invitation's one call knows the person's own history with him, their notes, anchors, own concern and their last
//     answer; it may weigh either way and forces no answer (no further call; terms, counter, pay unchanged)
//   - an identical declined invitation stays locked; only a relevant change of the person's own (a shown change of mind,
//     their own concern) or of the situation (terms, a shared goal, status) asks again; a fight, a note or a count does
//     not (.281 Gegenreview 2, S9: nor the next room or place, a level-up or a contract that is no venture of theirs)
//   - their own concern is the existing fact agenda, a card line and the hint's source: never a task, reward or authority
//   - one shared probe of the stage: violence boundary, intention, hint and invitation of one person, and the one change of
//     the narrator contract
// The file imports the new functions by namespace (red on 502b4c76 for want of them; the lock's new unlock is new mechanics).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { loadProductContent, ROOT } from '../helpers.js';
import { gunzipSync } from 'node:zlib';
import { campaign } from './patch8_lib.js';
import { foldChat } from '../../src/host.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { applyEvent } from '../../src/state.js';
import { buildContext } from '../../src/context.js';
import { peopleModel } from '../../src/ui/model/people.js';
import { runCommands } from '../../src/commands.js';
import { extractorCatalog } from '../../src/v4/catalog.js';
import { sideOf } from '../../src/v4/scene_handles.js';
import { mayOpenFight } from '../../src/v4/envelope.js';
import { clone, estimateTokens, NARRATOR_CONTRACT_REVISION } from '../../src/util.js';
import * as K from '../../src/knowledge.js';
import * as P from '../../src/party.js';
import * as PA from '../../src/v4/party_actions.js';
import * as H from '../../src/v4/hint_slot.js';

const content = await loadProductContent();
const planned = (await campaign(content)).state();
const HALL = planned.scene.at;
const user21 = gunzipSync(fs.readFileSync(new URL('./fixtures/user21_276_full.jsonl.gz', import.meta.url))).toString().split('\n').slice(1).filter(Boolean).map((l) => JSON.parse(l));
const npc = (id, name, role) => ({ id, kind: 'npc', name, descriptors: [role], traits: '', status: 'alive', location: planned.scene.location, at: HALL, card: {}, template: 'commoner', created: { turn: 1, minute: 0 } });
const BRENNA = npc('npc.brenna', 'Brenna', 'adventurer'), DORAN = npc('npc.doran', 'Doran', 'adventurer');
let seq = 0;
const memory = (s, text, who, extra = {}) => applyEvent(s, { t: 'memory.recorded', d: { memory: { id: `m.c3.${++seq}`, turn: s.turn, minute: s.clock.minute, text, who, witnesses: who, seen: who.filter((x) => x !== 'pc'), location: s.scene.location, place: s.scene.place, importance: 7, kind: 'narrated', ...extra } } });
const note = (s, holder, facet, text, extra = {}) => memory(s, `${s.entities[holder].name} spoke with {pc}`, [holder, 'pc'], { regard: { holder, toward: 'pc', facet, note: text, evidence: 'her own words' }, ...extra });
const fact = (s, subject, p, o, visibility = 'public') => { for (const e of K.setFactEvents(s, { s: subject, p, o, visibility, source: 'test' })) applyEvent(s, e); };
const later = (s, minutes = 60) => { applyEvent(s, { t: 'time.advanced', d: { minutes, why: 'wait' } }); s.turn += 1; };
/**
 * Brenna (and Doran) here at the Guild hall, aware of him: Brenna met him, travelled in his party once and left after a
 * quarrel over the shares (her note: resentment), her manner and her own concern on record; Doran has notes of his own.
 */
function brenna() {
    const s = clone(planned);
    for (const a of [BRENNA, DORAN]) { s.entities[a.id] = clone(a); s.scene.present.push(a.id); s.scene.positions[a.id] = { band: 'SHORT', cover: 'none' }; s.scene.awareness[a.id] = 'aware'; (s.scene.since ||= {})[a.id] = s.turn; }
    memory(s, 'Brenna met {pc} at the Guild hall', ['npc.brenna', 'pc'], { kind: 'meeting', importance: 6 });
    applyEvent(s, { t: 'party.member', d: { who: 'npc.brenna', mode: 'follow', at: HALL, previous: 0, source: { actor: 'pc', quote: 'join me', turn: s.turn, at: HALL } } });
    later(s, 600);
    applyEvent(s, { t: 'party.member', d: { ...s.party.members['npc.brenna'], mode: 'left', previous: 1, source: { actor: 'pc', quote: 'we part here', turn: s.turn, at: HALL } } });
    note(s, 'npc.brenna', 'resentment', 'thinks {pc} kept the larger cut');
    note(s, 'npc.doran', 'distrust', 'doubts the mage is worth a share');
    fact(s, 'npc.brenna', 'manner', 'looks people over without hurry');
    fact(s, 'npc.brenna', 'agenda', 'wants a healer for the bite');
    fact(s, 'npc.doran', 'agenda', 'means to sell his old staff');
    later(s);
    return s;
}
/** His invitation of Brenna on this state; the partner answers `decision`. Returns the result, the calls and the next state. */
async function invite(s, decision = 'decline', proposal = null) {
    const calls = [];
    const r = await PA.partyControl(s, content, { act: 'invite', ref: 'npc.brenna', source: '*I nod to Brenna* Come with me again?', revision: `r${s.turn}.${seq++}`, proposal }, async (messages) => {
        calls.push(messages);
        const { invitation, who } = JSON.parse(messages.at(-1).content);
        return { content: JSON.stringify({ invitation, who, decision }), call: { purpose: 'party_decision' } };
    });
    const next = clone(s);
    for (const e of r.events) applyEvent(next, e);
    return { r, calls, next, panel: r.command.panels.join('\n'), payload: calls[0] ? JSON.parse(calls[0].at(-1).content) : null, system: calls[0]?.[0].content };
}
const agreement = (s) => Object.values(s.party?.agreements || {}).filter((a) => a.who === 'npc.brenna').at(-1);

// ------------------------------------------------------------------------------------------------ 3.1 invitation
test('C-3 Einladung mit Geschichte (3.1, B-01; ENT-98): the one call knows her own history, notes, anchors, concern and last answer; either answer stands; nothing of anyone else', async () => {
    const s = brenna();
    const d = await invite(s, 'decline');
    assert.equal(d.calls.length, 1, 'one call, no further one (T-03)');
    assert.match(d.system, /The choice of whether to join is always yours\. Past experience with him may weigh either way; it never forces an answer\.$/);
    const p = d.payload;
    assert.match(p.history, /travelled in his party/);
    assert.deepEqual(p.regard.map((x) => x.split(' – ')[0]), ['resentment']);
    // his name only as she knows it (knowledge.js memoryText): she never learned it in this state
    assert.match(p.regard[0], /^resentment – thinks the stranger kept the larger cut \(D\d+\)$/);
    assert.deepEqual(p.anchors, { manner: 'looks people over without hurry' });
    assert.equal(p.concern, 'wants a healer for the bite');
    assert.equal(p.last_invitation, undefined, 'no earlier answer of hers to a proposal of his');
    // the terms, the counter and the rest of the call are as they were: the standard terms, his words, his contracts
    assert.equal(p.terms, 'Travel and fight together; equal shares of shared quest work. Personal gear stays personal.');
    const NEW = ['history', 'regard', 'anchors', 'concern', 'last_invitation'];
    assert.deepEqual(Object.keys(p).slice(-4), ['history', 'regard', 'anchors', 'concern'], 'added after the fields of .280');
    // nothing of a third person (ENT-98, ENT-147): Doran's note and concern are not hers
    const all = JSON.stringify(p);
    for (const other of ['doubts the mage', 'distrust', 'old staff']) assert.ok(!all.includes(other), other);
    // B-01: her past may weigh either way – a decline is booked as hers, so is an accept (no automatic answer)
    assert.equal(agreement(d.next).phase, 'declined');
    assert.match(d.panel, /Brenna declined the invitation\./);
    const a = await invite(s, 'accept');
    assert.equal(a.next.party.members['npc.brenna'].mode, 'follow');
    assert.deepEqual(agreement(a.next).terms, { combat: true, quest: null, text: p.terms });
    // a first meeting: no history, notes, anchors or concern – the call is the one of .280 besides the system sentence
    const fresh = clone(planned);
    fresh.entities['npc.brenna'] = clone(BRENNA);
    fresh.scene.present.push('npc.brenna');
    fresh.scene.awareness['npc.brenna'] = 'aware';
    const f = await invite(fresh, 'decline');
    assert.ok(Object.keys(f.payload).every((k) => !NEW.includes(k)), Object.keys(f.payload).join());
    // her last answer comes with the next invitation, once something relevant has changed (below)
    const n = clone(d.next);
    later(n);
    fact(n, 'npc.brenna', 'agenda', 'wants to see the second chamber again');
    const again = await invite(n, 'decline');
    assert.deepEqual(again.payload.last_invitation, { answer: 'declined', situation: `${n.places[HALL].name}: the same terms`, turn: s.turn });
    assert.equal(again.payload.concern, 'wants to see the second chamber again');
    // cost (§4.9 estimates about 60 tokens an invitation; its own example fields are 92 by the engine's estimate): what
    // this person's record adds to the one call, with all five fields
    const added = estimateTokens(JSON.stringify(PA.invitationContext(n, 'npc.brenna', p.terms)));
    assert.ok(added <= 92, `${added} tokens`);
});

// ------------------------------------------------------------------------------------------------ 3.2 the lock
test('C-3 Wiederholungssperre (3.2, B-02, B-03; ENT-146, GPT-C-05): identical stays locked; a fight, a new or repeated note or a count does not unlock; a new shared goal, a change of mind or her own concern do', async () => {
    const declined = (await invite(brenna(), 'decline')).next;
    const asked = async (s) => (await invite(s, 'decline')).calls.length === 1;
    // B-02: the identical invitation again: nobody is asked
    const same = await invite(declined, 'accept');
    assert.equal(same.calls.length, 0);
    assert.match(same.panel, /Brenna has already declined this invitation\./);
    assert.deepEqual(same.r.events, []);
    // B-03 counter-case: a further fight at his side, a new note beside the old one, the same note again, hours and days
    // (counts: fights, days, shares) – none of them is a relevant change
    const busy = clone(declined);
    later(busy, 3 * 1440);
    memory(busy, 'Brenna and {pc} fought off the rats', ['npc.brenna', 'pc'], { kind: 'combat', fight: { allies: ['pc', 'npc.brenna'], foes: ['mon.rat'], bosses: [], fates: {} } });
    note(busy, 'npc.brenna', 'respect', 'thinks {pc} keeps his head in a fight');
    note(busy, 'npc.brenna', 'resentment', 'still thinks {pc} kept the larger cut');
    note(busy, 'npc.doran', 'trust', 'trusts the mage after all');
    assert.equal(await asked(busy), false, 'a fight, notes beside the old one and counts unlock nothing');
    // B-03: a relevant change of the situation: a new goal they share; changed terms (the proposal's quest, fee, share,
    // due, goods) likewise, as tests/v4/k279_*.test.js book them.
    // .281 Gegenreview 2 (ENT-146 "neues gemeinsames Ziel", user decision S9 "gemeinsame Unternehmung"; Nr. 11): until
    // here any active contract of his counted as their shared goal (a contract that is nothing of hers asked again);
    // now a contract is their shared venture when she gave it to him or worked it at his side – an unrelated new one of
    // his stays locked (tests/v4/r281_gr2_social.test.js)
    const goal = clone(busy);
    goal.quests['quest.c3.rats'] = { id: 'quest.c3.rats', title: 'Rats in the cellar', status: 'active', kind: 'guild_contract', payout_gold: 30 };
    assert.equal(await asked(goal), false, 'a contract of his that is no venture of hers unlocks nothing');
    goal.quests['quest.c3.rats'].giver = 'npc.brenna';
    assert.equal(await asked(goal), true, 'a new shared goal asks again');
    // a shown change of mind (ENT-146 "belegter Meinungswechsel"): a note that overcomes her resentment
    const turned = clone(busy);
    note(turned, 'npc.brenna', 'gratitude', 'grateful {pc} gave her the larger cut after all'); // .282 K4 (S9): the same matter
    assert.ok(K.regardTurn(turned, 'npc.brenna'));
    assert.equal(await asked(turned), true, 'her change of mind asks again');
    // her own situation (ENT-146 "wesentlich veränderte persönliche Situation"): her concern changes or ends
    const healed = clone(busy);
    fact(healed, 'npc.brenna', 'agenda', 'none');
    assert.equal(await asked(healed), true, 'her concern ended');
    // and after the next decline in that new situation, the lock holds again
    const again = (await invite(turned, 'decline')).next;
    assert.equal((await invite(again, 'accept')).calls.length, 0);
    // a decline booked before .281 (no change of her own in the key) keeps its lock. .281 Gegenreview 2 (Nr. 11): the key
    // has a new form without the place and the level (until here it was the .280 key then); a decline booked in the
    // .280 form is read by its relevant parts (party.js sameInvitationSituation, no migration)
    const plain = clone(planned);
    plain.entities['npc.brenna'] = clone(BRENNA);
    plain.scene.present.push('npc.brenna');
    const old = JSON.stringify([plain.scene.at, 'alive', undefined, Object.values(plain.quests).filter((q) => q.status === 'active').map((q) => q.id).sort()]);
    const key = P.invitationSituation(plain, 'npc.brenna');
    assert.ok(P.sameInvitationSituation(plain, 'npc.brenna', old, key));
    // a secret agenda is no concern of the key either (nothing secret decides anything visible)
    const secret = clone(plain);
    fact(secret, 'npc.brenna', 'agenda', 'means to rob the hall', 'secret');
    assert.equal(P.invitationSituation(secret, 'npc.brenna'), key);
    assert.ok(P.sameInvitationSituation(secret, 'npc.brenna', old, key));
});

// ------------------------------------------------------------------------------------------------ 3.3 own concern
test('C-3 eigenes Anliegen (3.3, B-04; ENT-97, ENT-147): the fact agenda, a card line and the companion\'s own part; never a task, reward or authority; a secret one shows nowhere', () => {
    const s = brenna();
    // the extractor's hint: only with people with history here (Teil A line), now with the plan's agenda clause
    const line = extractorCatalog(s, content, { c: true, known: true }).text.split('\n').find((l) => l.startsWith('PEOPLE WITH HISTORY'));
    assert.match(line, /A goal one now pursues or gives up: fact p agenda \(o none ends it\)\.$/);
    // B-04: "wants a healer for the bite" is the fact agenda; no quest, thread, claim, coin, offer or party event
    const fresh = clone(s);
    for (const e of K.setFactEvents(fresh, { s: 'npc.brenna', p: 'agenda', o: 'none', source: 'test' })) applyEvent(fresh, e);
    const t = clone(fresh);
    t.last = { ...t.last, input: 'x', outcome: { kind: 'v4', c: true, actions: [], extra: [], resolutions: [], expected_keys: {}, conditionals: [], booked: { registration: false, grants: [], turnIns: [], accepted: [], sellers: [] }, search_checks: [], check_die: null, auth: { c: true, go: null, gos: [], roam: false, take: [], gather: false, rest: false, timeCap: 120 } } };
    const r = applyWorld(t, content, { expected: {}, deltas: [{ seq: 1, type: 'fact', s: 'npc.brenna', p: 'agenda', o: 'wants a healer for the bite' }] }, { msg: 9, prose: 'Brenna rubbed her arm. "I need a healer for this bite before anything else," she said.' });
    assert.deepEqual(r.events.filter((e) => e.t === 'fact.asserted').map((e) => [e.d.fact.p, e.d.fact.o]), [['agenda', 'wants a healer for the bite']]);
    assert.deepEqual(r.events.filter((e) => /^(?:quest\.|thread\.|party\.|coin\.|offer\.|transaction\.|xp\.|object\.)/.test(e.t)), [], 'no task, reward, payment or thing');
    assert.equal(K.ownConcern(r.state, 'npc.brenna').o, 'wants a healer for the bite');
    // the narrator's compact card names an own concern only where room is left (§4.5 field 7): Doran's card has room, his
    // concern is on it and not repeated in the additional recall; Brenna's three recall rows are full (regard, shared,
    // last personal), so hers stays where it was, in her additional recall, once
    const ctx = buildContext(s, content, { input: 'I talk to Brenna and Doran', outcome: s.last?.outcome, budget: 2600 });
    const rows = ctx.text.split('\n');
    const cardOf = (id) => { const i = rows.findIndex((l) => l.startsWith('• ') && l.includes(`[${id}]`) && !l.includes('additional recall')); return rows.slice(i, i + 6).filter((l, k) => k === 0 || l.startsWith('  ')); };
    assert.equal(cardOf('npc.doran').at(-1), '  own concern: means to sell his old staff', ctx.text);
    assert.ok(cardOf('npc.doran').length <= 5 && cardOf('npc.brenna').length <= 5);
    assert.ok(!cardOf('npc.brenna').some((l) => l.includes('own concern')));
    assert.equal(ctx.text.split('means to sell his old staff').length, 2, 'his once');
    assert.equal(ctx.text.split('wants a healer for the bite').length, 2, 'hers once');
    assert.ok(ctx.diagnostics.social.cards['npc.doran'].includes('concern'));
    // a companion without a card of their own (User21 turn 17, four companions; he speaks with Tam and Brenna): Doran's
    // line carries his own part in the plan's order (§4.9: anchor, own note, own concern, turning point, history), ≤ 80
    // characters together; the diagnosis names what the cap left in it (T-04)
    const u = structuredClone(foldChat(user21, 42).state);
    note(u, 'npc.doran', 'gratitude', 'owes {pc} for the bandage', { turn: 2, minute: 60 });
    fact(u, 'npc.doran', 'agenda', 'wants a healer for the bite');
    const c = buildContext(u, content, { input: 'I ask Tam and Brenna about the way back', budget: 2600 });
    const row = c.text.split('\n').find((l) => l.startsWith('Doran [npc.doran]'));
    const own = row.split(' · ').at(-1);
    assert.equal(own, 'gratitude: owes the stranger for the bandage; own concern: wants a healer for t…');
    assert.equal(own.length, 80);
    assert.deepEqual(c.diagnostics.social.companions['npc.doran'], ['mechanics', 'identity', 'regard', 'concern']);
    const u2 = structuredClone(u);
    fact(u2, 'npc.doran', 'agenda', 'means to sell the crystals behind his back', 'secret');
    const row2 = buildContext(u2, content, { input: 'I ask Tam and Brenna about the way back', budget: 2600 }).text.split('\n').find((l) => l.startsWith('Doran [npc.doran]'));
    assert.ok(!row2.includes('own concern') && !row2.includes('crystals'), row2);
    const m = clone(s);
    // a secret agenda is no own concern: no card line, no companion part, no hint, no invitation field, nothing for the player
    const hidden = clone(m);
    fact(hidden, 'npc.brenna', 'agenda', 'means to rob the hall', 'secret');
    assert.equal(K.ownConcern(hidden, 'npc.brenna'), null);
    assert.ok(!buildContext(hidden, content, { input: 'I look at the board', outcome: hidden.last?.outcome, budget: 2600 }).text.includes('own concern: means to rob'));
    assert.equal(PA.invitationContext(hidden, 'npc.brenna').concern, undefined);
    assert.equal(H.hintSlot(hidden, content, { presentIds: ['npc.brenna'] }, { B: [], C: [H.HINT_SOURCES.C[4]] }), null);
    const shown = JSON.stringify(peopleModel(hidden, content)) + runCommands(clone(hidden), content, '#npc Brenna').panels.join('\n');
    for (const x of ['rob the hall', 'resentment', 'larger cut']) assert.ok(!shown.includes(x), x);
    // the hint of her open concern says it is no task (C-2 source, the same reading)
    const h = H.hintSlot(s, content, { presentIds: ['npc.brenna'] }, { B: [], C: [H.HINT_SOURCES.C[4]] });
    assert.match(h.line, /Brenna.*— own concern: wants a healer for the bite\. It is no task, reward or errand for Alaric\.$/);
});

// ------------------------------------------------------------------------------------------------ acceptance of the stage
test('Etappe 11 Abnahme (§11 M-, P-, I-, B-; ENT-143, ENT-91, ENT-142, ENT-146): one person with a note, a plan and a concern – no violence or side from it, a plan is no presence, one hint a turn, the invitation forces nothing', async () => {
    const s = brenna();
    // a warm note and an old-form attitude from the same reply: no stance, no side in a fight, no violence (M-01, M-05)
    note(s, 'npc.brenna', 'warmth', 'glad {pc} came back');
    const t = clone(s);
    t.last = { ...t.last, input: 'x', outcome: { kind: 'v4', c: true, actions: [], extra: [], resolutions: [], expected_keys: {}, conditionals: [], booked: { registration: false, grants: [], turnIns: [], accepted: [], sellers: [] }, search_checks: [], check_die: null, auth: { c: true, go: null, gos: [], roam: false, take: [], gather: false, rest: false, timeCap: 120 } } };
    const plan = { seq: 2, type: 'thread', id: null, text: 'Brenna means to be at the Guild hall tomorrow morning', kind: 'plan', status: 'open', who: ['npc.brenna'], recall_at: HALL, window: { day: 1, part: 'morning' }, mode: 'concrete', said: "I'll be back here tomorrow morning" };
    const r = applyWorld(t, content, { expected: {}, deltas: [{ seq: 1, type: 'attitude', who: 'npc.brenna', delta: 40, why: 'glad he came back' }, plan] },
        { msg: 9, prose: 'Brenna grinned and clapped his shoulder. "I\'ll be back here tomorrow morning," Brenna said.' });
    const after = r.state;
    assert.deepEqual(r.events.filter((e) => e.t === 'delta.rejected').map((e) => e.d.rule), ['attitude_social']);
    assert.equal(after.relations?.['rel.npc.brenna.attitude.pc'], undefined);
    assert.equal(sideOf(after, 'npc.brenna'), 'neutral');
    assert.equal(mayOpenFight(after, content, 'npc.brenna', { c: true }).rule, 'provoked_only');
    // her plan is a thread of the catalog, never presence or movement (P-01)
    const planned2 = Object.values(after.threads).filter((x) => x.kind === 'plan');
    assert.equal(planned2.length, 1);
    assert.ok(!r.events.some((e) => /^scene\.(entered|left|moved)$|^entity\.moved$|^party\./.test(e.t)));
    // the shared hint slot: one hint a turn of hers at most, the lock by evidence version (I-01, I-02)
    let st = clone(after);
    const types = [];
    for (let n = 0; n < 6; n++) {
        const h = H.hintSlot(st, content, { presentIds: ['npc.brenna', 'npc.doran'] });
        types.push(h ? `${h.type}:${h.id}` : null);
        if (!h) break;
        applyEvent(st, { t: 'outcome.recorded', d: { outcome: { kind: 'v4', auth: { hint: { src: h.src, type: h.type, key: h.key, id: h.id ?? null } } }, situations: [] } });
    }
    assert.equal(types.at(-1), null, 'each unchanged occasion once');
    assert.equal(new Set(types.filter(Boolean)).size, types.filter(Boolean).length);
    // the invitation knows all of hers and forces nothing; her plan stays hers (no presence, no task)
    const inv = await invite(after, 'decline');
    assert.deepEqual(inv.payload.regard.map((x) => x.split(' – ')[0]), ['warmth', 'resentment']);
    assert.equal(inv.payload.concern, 'wants a healer for the bite');
    assert.equal(agreement(inv.next).phase, 'declined');
    assert.equal(sideOf(inv.next, 'npc.brenna'), 'neutral');
    // the one change of the narrator contract in .281 (Etappe 11): its sentence in NPC CONTINUITY; the revision line is
    // Etappe 14's
    const contract = fs.readFileSync(path.join(ROOT, 'content/narrator/Avereth_Narrator_Contract_v4.txt'), 'utf8').replace(/\r\n/g, '\n');
    const npcContinuity = contract.split('\nNPC CONTINUITY\n')[1].split('\n\n')[0];
    assert.match(npcContinuity, /\nA regard line is that person's own view of Alaric since a moment the story showed, not a score or a side in a fight: play it in what they say and do, never announce it\. A plan line is only what someone said they would do: they, like anyone marked NOT YET SHOWN, are here only once the story shows them arrive\. An IF IT FITS line is optional, ignoring it is fine, and it brings nothing and nobody; it, a plan or an own concern is never a task, reward or decision for Alaric\.$/);
    assert.equal(contract.split('\n')[1], NARRATOR_CONTRACT_REVISION);
});

// ------------------------------------------------------------------------------------------------ the linear Prüfer
test('C-3 Invariante (ENT-146): the linear checker refuses an invitation answered again unchanged after a decline; the engine\'s own flow passes', async () => {
    const { engineAt } = await import('../../tools/replay/replay.mjs');
    const Pruefer = await import('../../tools/replay/mechanical_invariants.mjs');
    const E = await engineAt();
    const s = brenna();
    const first = await invite(s, 'decline');
    const n = clone(first.next);
    const change = K.setFactEvents(n, { s: 'npc.brenna', p: 'agenda', o: 'wants to see the second chamber again', source: 'test' });
    for (const e of change) applyEvent(n, e);
    const second = await invite(n, 'accept');
    assert.equal(second.calls.length, 1);
    // the engine's own: her decline, a change of her own, his invitation again and her accept – one linear pass
    const run = clone(s);
    assert.doesNotThrow(() => { Pruefer.checkRecord(E, run, first.r.events, 'decline'); Pruefer.checkRecord(E, run, change, 'change'); Pruefer.checkRecord(E, run, second.r.events, 'accept'); });
    // a stored answer to the identical invitation after her decline (the lock bypassed) is refused
    const forged = first.r.events.map((e) => e.t === 'party.agreement' ? { ...e, d: { ...clone(e.d), id: `${e.d.id}.again`, phase: 'accepted', answer: { actor: 'npc.brenna', decision: 'accept' } } } : e);
    const bad = clone(s);
    Pruefer.checkRecord(E, bad, first.r.events, 'decline');
    assert.throws(() => Pruefer.checkRecord(E, bad, forged, 'again'), /invitation asked again unchanged after a decline/);
});
