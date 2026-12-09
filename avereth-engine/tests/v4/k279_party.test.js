// .279 K2 – natural party talk (User22 R3, counter-review §3): a share the engine cannot book (60:40, a percentage) is
// never stored or paid as another share, it stays talk; his counter-proposal of the ordinary equal share is his own
// invitation, decided by the partner's own decision path; the speaker of an NPC's offer keeps their name beside it.
// K5 – small continuity fixes: M36 (a reflexive pronoun is no fallen kind), M54 (a speaker who goes keeps what they said
// before going), a companion walking off stays a member, shown as not here.
// Red on .278 (d3887115), green on .279. Fixture: the User22 originals (tests/v4/fixtures/user22_277.jsonl.gz) and
// the raw extractor answers of its ST log.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { replyTurnV4 } from './adapted/turn.js';
import { partyDecision, partySummary } from '../../src/party.js';
import { partyControl } from '../../src/v4/party_actions.js';
import { applyEvent } from '../../src/state.js';
import { completeContract, contractReady } from '../../src/v4/guild.js';
import { turnContext } from '../../src/engine.js';

const content = await loadProductContent();
const chat = gunzipSync(fs.readFileSync(new URL('./fixtures/user22_277.jsonl.gz', import.meta.url))).toString().split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const answers = Object.fromEntries(JSON.parse(fs.readFileSync(new URL('./fixtures/user22_277_extractor_answers.json', import.meta.url), 'utf8')).map((x) => [x.M, x.answer]));
const Q = 'quest.clear_mossback_warrens_level_1', DOLE = 'npc.dole';
const at = (end) => { const f = foldChat(chat, end); assert.deepEqual(f.failures, []); return structuredClone(f.state); };
const PARTY = { object: null, qty: null, loot: null, goods: null, claim: null, due: null, priority: null, target: null, agreement: null, quest: null, combat: null, share: null, amount: null, money: null };
const offer = (quote, extra = {}) => ({ seq: 1, type: 'party', act: 'offer', who: DOLE, ...PARTY, quest: Q, combat: true, quote, ...extra });
const world = (s, prose, deltas) => applyWorld(s, content, { scene: s.scene.at, expected: {}, deltas }, { msg: 99, prose });
const agreements = (s) => Object.values(s.party?.agreements || {}).filter((a) => a.who === DOLE);

// ------------------------------------------------------------------------------------------------ K2.1 shares
test('K2.1 User22 M16: Dole\'s "Sixty-forty" with his name beside it is no agreement: refused as a share the engine cannot book, told as such, the talk open', () => {
    const r = world(at(17), '"Sixty-forty, my share\'s the sixty, and we fight the goblins together," Dole said.', [offer("Sixty-forty, my share's the sixty, and we fight the goblins together,")]);
    assert.deepEqual(agreements(r.state), [], 'until .278: an open agreement with its text alone (paid out as 50:50 on acceptance)');
    assert.deepEqual(r.rejected.map((x) => x.rule), ['party_share']);
    assert.match(r.corrections.join('\n'), /PARTY DISCUSSION — "Sixty-forty" is a share the engine cannot book .*nothing was agreed or booked, the talk stays open/);
});

test('K2.1: an open offer naming such a share (kept from before .279) is never accepted as the ordinary share; a fixed fee and half the payout still are', () => {
    const s = at(17);
    applyEvent(s, { t: 'party.agreement', d: { id: 'party.npc.dole.c279', who: DOLE, phase: 'open', terms: { quest: Q, combat: true, text: "Sixty-forty, my share's the sixty" }, proposer: DOLE, source: { actor: DOLE, quote: 'Sixty-forty', turn: s.turn, at: s.scene.at }, previous: 0 } });
    const events = [];
    const r = partyDecision(s, content, { act: 'accept', who: DOLE, agreement: 'party.npc.dole.c279', quote: 'Annehmen' }, 'Annehmen', 'pc', (e) => { applyEvent(s, e); events.push(e); }, contractReady, true);
    assert.equal(r.code, 'unsupported_share');
    assert.equal(s.party.agreements['party.npc.dole.c279'].phase, 'open');
    assert.ok(!s.party.members[DOLE], 'no member, nothing to pay out as 80/80');
    // a fixed fee and half the payout keep their own terms
    const fee = world(at(17), '"10 gold and I fight with you," Dole said.', [offer('10 gold and I fight with you,', { amount: 10, money: '10 gold' })]);
    assert.deepEqual(agreements(fee.state).map((a) => a.terms.gold), [10]);
    const half = world(at(17), '"Half the pay and I fight with you," Dole said.', [offer('Half the pay and I fight with you,', { share: 'half' })]);
    assert.deepEqual(agreements(half.state).map((a) => a.terms.half), [true]);
});

test('K2.1: Alaric\'s own offer of such a share is told as talk to him; nothing is booked', async () => {
    const s = at(18);
    const r = await partyControl(s, content, { act: 'invite', ref: DOLE, source: 'seventy-thirty and we team up', revision: 'r', proposal: { type: 'party', act: 'offer', who: DOLE, ...PARTY, quest: Q, combat: true, quote: 'seventy-thirty and we team up' } }, async () => { throw new Error('no partner decision for a share that cannot be booked'); });
    assert.match(r.command.panels[0], /PARTY DISCUSSION — "seventy-thirty" is a share the engine cannot book/);
    assert.deepEqual(r.events, []);
});

// ------------------------------------------------------------------------------------- K2.2 counter-proposals
test('K2.2 User22 M17: "split fifty-fifty and we can team up" as his invitation is the ordinary party (no special term), decided by Dole himself; no #party invite needed', async () => {
    const copy = chat.slice(0, 18).map((m) => structuredClone(m));
    delete copy[17].extra.avereth;
    const calls = [];
    const { object, qty, ...args } = PARTY;
    const plan = { commands: [{ seq: 1, type: 'party', act: 'invite', who: DOLE, ...args, quote: 'split fifty-fifty and we can team up' }] };
    await prepareGenerationAsync(copy, content, { type: 'normal', settings: {}, llm: async ({ purpose, messages }) => {
        calls.push(purpose);
        if (purpose.startsWith('plan')) return JSON.stringify(plan);
        const { invitation, who } = JSON.parse(messages.at(-1).content);
        return JSON.stringify({ invitation, who, decision: 'accept' });
    } });
    assert.deepEqual(calls, ['plan', 'party_decision']);
    const s = foldChat(copy, 18).state;
    assert.equal(s.party.members[DOLE]?.mode, 'follow', 'until .278 the equal split was read as a special term and failed');
    const a = s.party.agreements[s.party.members[DOLE].agreement];
    assert.ok(!a.terms.half && !a.terms.gold, 'the ordinary equal share');
    // paid at the real turn-in as the ordinary share (M53: 160 cp, 80 each)
    const s53 = at(53);
    const before = s53.entities[DOLE].sheet.gold;
    completeContract(s53, content, s53.quests[Q], (e) => applyEvent(s53, e), { c: true });
    assert.equal(s53.entities[DOLE].sheet.gold - before, 80);
});

test('K2.2: a counter-share in an answer is no acceptance; an answer by someone else or only by a pronoun after the name\'s paragraph accepts nothing', () => {
    const s = at(18);
    applyEvent(s, { t: 'party.agreement', d: { id: 'party.npc.dole.c279b', who: DOLE, phase: 'open', terms: { quest: null, combat: true, text: 'split fifty-fifty and we can team up' }, proposer: 'pc', standard: true, source: { actor: 'pc', quote: 'split fifty-fifty and we can team up', turn: s.turn, at: s.scene.at }, previous: 0 } });
    const accept = (quote) => ({ seq: 1, type: 'party', act: 'accept', who: DOLE, ...PARTY, agreement: 'party.npc.dole.c279b', quote });
    const counter = world(structuredClone(s), '"Sixty-forty, then, and I\'m in," Dole said.', [accept("Sixty-forty, then, and I'm in,")]);
    assert.ok(!counter.state.party.members?.[DOLE]);
    const pronoun = world(structuredClone(s), 'Dole\'s jaw shifted.\n\n"Agreed, fifty-fifty," he said, and shook his hand.', [accept('Agreed, fifty-fifty,')]);
    assert.ok(!pronoun.state.party.members?.[DOLE], 'a pronoun across paragraphs is no speaker');
    const named = world(structuredClone(s), '"Agreed, fifty-fifty," Dole said, and shook his hand.', [accept('Agreed, fifty-fifty,')]);
    assert.equal(named.state.party.members[DOLE]?.mode, 'follow');
});

test('K2.2/K2.3: the planner contract plans his counter-proposal as his own; the narrator keeps a speaker\'s name beside their words and books no nod', () => {
    const party = content.commandVocab?.commands?.find?.((c) => c.type === 'party') || JSON.parse(fs.readFileSync(new URL('../../content/commands.json', import.meta.url), 'utf8')).commands.find((c) => c.type === 'party');
    assert.match(party.summary, /the ordinary equal share \(splitting fifty-fifty with one partner, equal shares, teaming up\) is invite\. His counter-proposal to their offer is his own proposal: invite or offer, never no command\./);
    assert.match(party.summary, /A share like 60:40, two-thirds or a percentage is no supported term: no party command, it stays dialogue\./);
    const contract = fs.readFileSync(new URL('../../content/narrator/Avereth_Narrator_Contract_v4.txt', import.meta.url), 'utf8');
    assert.match(contract, /PARTY TALK: When someone offers to join Alaric, names a share or answers his offer, put their name \(or the role he knows them by\) in the same paragraph as their spoken words/);
    assert.match(contract, /a companion's reaction to his tactical words is no agreement to a tactic the engine has not booked/);
});

// ---------------------------------------------------------------------------------------------- K5 continuity
test('K5.1 User22 M36: "cut down the staggered survivor himself" is a survivor of the fight, no fallen kind "survivor himself"; a wrong count stays refused', () => {
    const r = replyTurnV4(at(36), content, structuredClone(answers[36]), { msg: 36, prose: chat[36].mes });
    assert.ok(!r.rejected.some((x) => x.rule === 'engine_owned_combat'), r.rejected.map((x) => x.why).join(' | '));
    assert.ok(r.events.some((e) => e.t === 'memory.recorded' && /staggered survivor himself/.test(e.d.memory.text)));
    const wrong = structuredClone(answers[36]);
    wrong.deltas.find((d) => d.type === 'memory').text = "Dole saw Alaric's ring of force killed five goblins at once, and cut down the last survivor himself";
    assert.ok(replyTurnV4(at(36), content, wrong, { msg: 36, prose: chat[36].mes }).rejected.some((x) => x.rule === 'engine_owned_combat'));
});

test('K5.2 User22 M54: Dole\'s offer at the door is kept although the report lists his leave first; a speaker who only was here at the start, or who speaks after going, keeps nothing', () => {
    const r = replyTurnV4(at(54), content, structuredClone(answers[54]), { msg: 54, prose: chat[54].mes });
    assert.ok(!r.rejected.some((x) => x.rule === 'thread_source'), 'until .278: thread_source');
    assert.ok(r.events.some((e) => e.t === 'thread.set' && /Dole offers to guide Alaric/.test(e.d.thread.text)));
    const counter = 'Maren counted the coins out. "Party share, per the ledger rules," she said, and pushed one stack across to Dole.';
    const silent = `${counter}\n\nDole swept the silver into his pouch and left; the door swung shut behind him.`;
    assert.ok(replyTurnV4(at(54), content, structuredClone(answers[54]), { msg: 54, prose: silent }).rejected.some((x) => x.rule === 'thread_source'), 'no speech of his: no source');
    const after = `${silent} "If you go down to level two, find me first," Dole called from the street.`;
    assert.ok(replyTurnV4(at(54), content, structuredClone(answers[54]), { msg: 54, prose: after }).rejected.some((x) => x.rule === 'thread_source'), 'his words after his going');
});

test('K5.3: a companion walking off stays a member and is shown as not here; only their own declared exit ends the membership', () => {
    const s = at(54);
    assert.equal(s.party.members[DOLE].mode, 'follow');
    const r = replyTurnV4(s, content, structuredClone(answers[54]), { msg: 54, prose: chat[54].mes });
    assert.equal(r.state.party.members[DOLE].mode, 'follow', 'the leave of the scene is no exit');
    assert.ok(!r.state.scene.present.includes(DOLE));
    assert.match(partySummary(r.state).find((l) => l.startsWith(DOLE)), /npc\.dole · Dole Merrow · follow · NOT PRESENT \(last seen at [^)]+\)/);
    const ctx = turnContext(structuredClone(r.state), content, { input: 'I wonder where Dole went.', budget: 2400 }).text;
    assert.match(ctx, /^AWAY — Dole Merrow \[npc\.dole\] · away at Adventurers' Guild hall, Ashbridge \(last seen Day 1, 15:50\) · NOT PRESENT/m, 'until .278 only his full name brought the line');
    assert.doesNotMatch(ctx.split('COMPANIONS')[1]?.split('\nAWAY')[0] || '', /\[npc\.dole\]/);
    // his own words "I'm done with this party" are his exit
    const t = at(54);
    const exit = partyDecision(t, content, { act: 'leave', who: DOLE, ...PARTY, quote: "I'll leave your party now" }, `"I'll leave your party now," Dole said.`, DOLE, (e) => applyEvent(t, e), contractReady);
    assert.ok(exit.done, exit.reason);
    assert.equal(t.party.members[DOLE].mode, 'left');
});

test('K2.3: his given name names the speaker only while nobody else here bears it', () => {
    const exit = (extra) => {
        const t = at(54);
        if (extra) { t.entities['npc.dole_hask'] = { ...structuredClone(t.entities[DOLE]), id: 'npc.dole_hask', name: 'Dole Hask' }; t.scene.present.push('npc.dole_hask'); }
        return partyDecision(t, content, { act: 'leave', who: DOLE, ...PARTY, quote: "I'll leave your party now" }, `"I'll leave your party now," Dole said.`, DOLE, (e) => applyEvent(t, e), contractReady);
    };
    assert.ok(exit(false).done);
    assert.equal(exit(true).status, 'clarify', 'two Doles here: the given name is no speaker');
});
