// .279 K1 – one model of where a person has a name of Alaric's from (User22 R1/R2, GPT-277-01; counter-review §2):
// his own words, a knower's own direct speech (heard by those here), a document of his read or shown in this reply.
// A knower present but silent, a document only carried or mentioned and the learner as their own source are none. Two
// harmless report slips are read the one way they can mean (a new person's ref echoed as "who"; the learner put as the
// subject of his name). Red on .278 (d3887115), green on .279.
// Fixtures: the User22 originals (testrun_10b/user-20261130-195255-277/originals/chat.jsonl, verified against its
// manifest) and the 24 raw extractor answers from its ST log (counter-review data, extractor_antworten.json).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { processReplyAny, runExtraction } from './adapted/runtime.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { applyEvent } from '../../src/state.js';
import { turnContext } from '../../src/engine.js';
import { knows, pcIdentityFor, memoryText } from '../../src/knowledge.js';
import { Chat4 } from './harness.js';
import { say, GO, ALDERWATCH } from './patch8_lib.js';

const content = await loadProductContent();
const chat = gunzipSync(fs.readFileSync(new URL('./fixtures/user22_277.jsonl.gz', import.meta.url))).toString().split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const answers = JSON.parse(fs.readFileSync(new URL('./fixtures/user22_277_extractor_answers.json', import.meta.url), 'utf8'));
const answer = (m) => structuredClone(answers.find((x) => x.M === m).answer);
const NAME = 'f.pc.name';
const sources = (s) => Object.fromEntries(Object.entries(s.knowledge || {}).filter(([who, k]) => who !== 'pc' && k[NAME]).map(([who, k]) => [who, k[NAME].source]));

/** The User22 chat up to each of these replies, each read again through the product path with its original answer. */
async function replay(ms, edit = {}) {
    let copy = [];
    const records = {};
    for (const m of ms) {
        copy = copy.concat(chat.slice(copy.length, m + 1).map((x) => structuredClone(x)));
        const own = structuredClone(copy[m]);
        delete own.extra.avereth;
        copy[m] = own;
        assert.ok(processReplyAny(copy, m, content, {}).extract, `M${m} reads its world`);
        await runExtraction(copy, m, content, async () => JSON.stringify(edit[m] ? edit[m](answer(m)) : answer(m)));
        records[m] = rec(copy[m]);
    }
    const f = foldChat(copy, copy.length);
    assert.deepEqual(f.failures, []);
    return { s: f.state, records, rejected: (m) => records[m].events.filter((e) => e.t === 'delta.rejected').map((e) => `${e.d.rule}:${e.d.item?.type}#${e.d.item?.seq}`) };
}

// ------------------------------------------------------------------------------------------------ User22 originals
test('K1 User22 M8: the clerk\'s person.new with its own ref echoed as "who" is kept, and with it her learning his name from his own words (the learner as subject read as meant)', async () => {
    const { s, rejected } = await replay([8]);
    assert.ok(s.entities['npc.clerk'], 'until .278 the whole person was dropped (schema)');
    assert.ok(!rejected(8).some((x) => /person\.new|learn|aware/.test(x)), rejected(8).join(' '));
    assert.equal(s.knowledge['npc.clerk'][NAME].source, 'told:pc', 'M7: "Hello my Name is Alaric Red"');
    assert.equal(pcIdentityFor(s, 'npc.clerk').label, 'Alaric Red');
    assert.equal(s.scene.awareness['npc.clerk'], 'aware');
});

test('K1 User22 M10: the learn without p ("s": "name") reaches the world; what the clerk already knows is no refusal and nothing twice', async () => {
    const { s, records, rejected } = await replay([8, 10]);
    assert.deepEqual(rejected(10), [], 'until .278: schema learn#1');
    assert.ok(!records[10].events.some((e) => e.t === 'knowledge.gained' && e.d.who === 'npc.clerk'));
    assert.equal(s.knowledge['npc.clerk'][NAME].source, 'told:pc');
});

test('K1 User22 M12: Maren naming him "Red" in her own words, with herself as source, is no source', async () => {
    const { s, rejected } = await replay([8, 10, 12]);
    // Arch-P4: the learn is line 3 of the converted answer (ADAPTED MOCK; seq was 2): the same refusal
    assert.ok(rejected(12).some((x) => /^knowledge_source:learn#\d+$/.test(x)), JSON.stringify(rejected(12)));
    assert.ok(!knows(s, 'npc.maren', 'f.pc.surname'));
});

test('K1 User22 M24: the keeper reads his Guild plate (the learner reported as subject); Dole learns only from a source the reply shows; without one, nothing (GPT-277-01)', async () => {
    const { s } = await replay([8, 10, 12, 24]);
    assert.equal(s.knowledge['npc.ledger_keeper'][NAME].source, 'read:obj.guild_plate', 'until .278: identity_subject');
    assert.ok(!knows(s, 'npc.dole', NAME), 'the extractor reported nothing for Dole: no knowledge from mere presence or the plate');
    // her learning Dole's name from him, with herself as subject, is about Dole and never a name of hers
    assert.ok(!Object.values(s.claims || {}).some((c) => c.s === 'npc.ledger_keeper' && c.p === 'name'));
    assert.ok(!Object.values(s.facts || {}).some((f) => f.s === 'npc.ledger_keeper' && f.p === 'name'));
    // the keeper reading it out ("Alaric. Two of you.") is what Dole hears, when the report names her as the teller
    // (in the order the reply tells it: at the gate, before they go in)
    const heard = await replay([8, 10, 12, 24], { 24: (a) => ({ ...a, deltas: [...a.deltas.filter((d) => d.seq <= 3), { seq: 4, type: 'learn', who: 'npc.dole', from: 'npc.ledger_keeper', s: 'Alaric', p: 'name', o: 'Alaric', how: 'told' }, ...a.deltas.filter((d) => d.seq > 3).map((d) => ({ ...d, seq: d.seq + 1 }))], expected: a.expected }) });
    assert.equal(heard.s.knowledge['npc.dole'][NAME].source, 'told:npc.ledger_keeper');
    // Dole's card no longer says he does not know it, his memories use the name, the companion block says what he knows
    const ctx = turnContext(structuredClone(heard.s), content, { input: 'Dole, ready?', budget: 2400 }).text;
    assert.match(ctx.split('Dole [npc.dole] —')[1] || '', /knows him by name/);
    assert.doesNotMatch(ctx.split('Dole [npc.dole] —')[1]?.split('\n•')[0] || '', /does NOT know his name/);
});

test('K1 User22 M52: Maren\'s eyes go to the Guild plate in his hand: a reading (until .278 refused as a direct report)', async () => {
    const { s, rejected } = await replay([8, 10, 12, 24, 52]);
    assert.deepEqual(rejected(52).filter((x) => /learn/.test(x)), []);
    assert.equal(s.knowledge['npc.maren'][NAME].source, 'read:obj.guild_plate');
    assert.deepEqual(Object.keys(sources(s)).sort(), ['npc.clerk', 'npc.ledger_keeper', 'npc.maren']);
});

// ----------------------------------------------------------------------- the counter-review's synthetic cases A–G
async function atHall() {
    const g = new Chat4(content, { greeting: ALDERWATCH, planner: true, organicPlaces: true, fProgression: true });
    await g.player('Mage'); await g.player('Flame Lance + Arcane Wave');
    const ask = g.llm; g.llm = async (req) => (req.purpose.startsWith('plan') ? g.plans.shift() ?? null : ask(req));
    const HALL = 'loc.alderwatch.guild_hall';
    await say(g, 'I walk to the Guild hall.', GO(HALL, 'I walk to the Guild hall.'));
    await g.reply('He walks to the Guild hall. A clerk sits at the counter; a woodcutter leans by the door.', { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [
        { seq: 1, type: 'arrive', at: HALL, with: null, forced_by: null },
        { seq: 2, type: 'person.new', ref: 'p.clerk', name: null, role: 'Guild clerk', desc: ['clerk at the counter'], armed: null, present: true, relevant: true, threat: false, at: null, band: 'SHORT', distinct_from: null },
        { seq: 3, type: 'person.new', ref: 'p.wood', name: null, role: 'woodcutter', desc: ['woodcutter by the door'], armed: null, present: true, relevant: true, threat: false, at: null, band: 'SHORT', distinct_from: null }] });
    const s = g.state(), clerk = s.scene.present.find((id) => /clerk/.test(id)), wood = s.scene.present.find((id) => /wood/.test(id));
    await say(g, 'Register me, please; my name is Alaric. Here are the 20 gold.', { type: 'guild.register', quote: 'Register me' }, { type: 'pay', to: clerk, amount_gold: 20, for: 'the fee', quote: 'Here are the 20 gold' });
    await g.reply('The clerk writes "Alaric" into the ledger and hands him a Guild plate.', { expected: {}, deltas: [{ seq: 1, type: 'learn', who: clerk, s: 'Alaric', p: 'name', o: 'Alaric', how: 'told', from: 'pc' }] });
    return { g, clerk, wood };
}
const CASES = [
    ['A: the woodcutter reads the plate, the report names it as the source', 'The woodcutter squints at the Guild plate on his chest and reads the name aloud.', (c) => ({ who: c.wood, from: 'obj.guild_plate', how: 'witnessed' }), 'read:obj.guild_plate'],
    ['B: the same reading, no source reported', 'The woodcutter squints at the Guild plate on his chest and reads the name aloud.', (c) => ({ who: c.wood, from: null, how: 'witnessed' }), 'read:obj.guild_plate'],
    ['C: the plate only catches the light; the woodcutter guesses', 'His Guild plate catches the lamplight. "Alaric, is it?" the woodcutter says.', (c) => ({ who: c.wood, from: null, how: 'witnessed' }), null],
    ['D: the clerk knows it and is here, but says nothing', '"Alaric, is it?" the woodcutter says, guessing.', (c) => ({ who: c.wood, from: null, how: 'witnessed' }), null],
    ['E: the clerk says it', '"This is Alaric," the clerk tells the woodcutter.', (c) => ({ who: c.wood, from: c.clerk, how: 'told' }), 'told:clerk'],
    ['F: his own words', 'The woodcutter nods back.', (c) => ({ who: c.wood, from: 'pc', how: 'told' }), 'told:pc', 'I nod to the woodcutter. "I am Alaric."'],
    ['G: the learner as their own source', '"Alaric," the woodcutter repeats.', (c) => ({ who: c.wood, from: c.wood, how: 'told' }), null],
    ['E\': the clerk is named as the teller but the reply has someone else say it', '"This is Alaric," the woodcutter mutters to himself.', (c) => ({ who: c.wood, from: c.clerk, how: 'told' }), null],
];
for (const [name, prose, item, expected, input = 'I wait by the counter.'] of CASES) {
    test(`K1 source ${name}`, async () => {
        const { g, clerk, wood } = await atHall();
        await say(g, input, { type: 'other', what: 'wait', quote: input });
        const x = await g.reply(prose, { expected: {}, deltas: [{ seq: 1, type: 'learn', s: 'Alaric', p: 'name', o: 'Alaric', ...item({ clerk, wood }) }] });
        const s = g.state();
        const got = s.knowledge[wood]?.[NAME]?.source || null;
        assert.equal(got, expected === 'told:clerk' ? `told:${clerk}` : expected, x.record.events.filter((e) => e.t === 'delta.rejected').map((e) => e.d.reason).join(' | '));
    });
}

// --------------------------------------------------------------------------------------------- identity guards
test('K1.2: the learner as subject is read as meant only where unambiguous; a person called "Alaric" themself keeps the refusal, no source is made up', async () => {
    const s = structuredClone(foldChat(chat, 24).state);
    const keeper = { seq: 1, type: 'person.new', ref: 'npc.ledger_keeper', name: 'Alaric', role: 'guard', desc: ['woman in a Guild cloak at a plank table'], armed: null, present: true, relevant: true, threat: false, at: null, band: 'SHORT', distinct_from: null };
    const run = (learn) => applyWorld(structuredClone(s), content, { scene: s.scene.at, expected: {}, deltas: [keeper, { seq: 2, type: 'learn', p: 'name', o: 'Alaric', ...learn }] }, { msg: 24, prose: chat[24].mes });
    const named = run({ who: 'npc.ledger_keeper', s: 'npc.ledger_keeper', from: 'obj.guild_plate', how: 'witnessed' });
    // Arch-P4: identity_subject is a snap (a diagnostic), no refusal
    assert.ok(named.rejected.some((x) => x.rule === 'identity_subject') || (named.snaps || []).some((x) => x.rule === 'identity_subject'), 'her own name is Alaric: no reading as his');
    assert.ok(!knows(named.state, 'npc.ledger_keeper', NAME));
    // no source in the reply for someone else: nothing, however the subject is corrected
    const dole = run({ who: 'npc.dole', s: 'npc.dole', from: null, how: 'witnessed' });
    assert.ok(!knows(dole.state, 'npc.dole', NAME));
});


test('K1.3: joining his party gives no name; a companion block line says what each companion without a card knows of it', async () => {
    const { s } = await replay([8, 10, 12, 24]);
    s.party ||= { members: {}, agreements: {}, claims: {} };
    assert.equal(s.party.members['npc.dole']?.mode, 'follow');
    assert.ok(!knows(s, 'npc.dole', NAME), 'membership is no source');
    // with a card of his own (he is the one companion here), the card says it; in the companion block (another person
    // spoken to takes the card), his line says it
    const ctx = turnContext(structuredClone(s), content, { input: 'I look around.', budget: 2400 });
    assert.deepEqual(ctx.diagnostics.focusNpcIds, ['npc.dole']);
    assert.match(ctx.text.split('Dole [npc.dole] —')[1].split('\n•')[0], /does NOT know his name/);
    s.entities['npc.ledger_keeper'].name = 'Hesk';
    s.entities['npc.c279_ilse'] = { ...structuredClone(s.entities['npc.ledger_keeper']), id: 'npc.c279_ilse', name: 'Ilse' };
    s.scene.present = [...new Set([...s.scene.present, 'npc.ledger_keeper', 'npc.c279_ilse'])];
    const ASK = 'Hesk, Ilse, which way is the stair?';
    const other = turnContext(structuredClone(s), content, { input: ASK, budget: 2400 });
    assert.ok(!other.diagnostics.focusNpcIds.includes('npc.dole'), other.diagnostics.focusNpcIds.join(','));
    const line = other.text.split('\n').find((l) => l.includes('[npc.dole]') && l.includes(' · '));
    assert.match(line, /does NOT know his name/);
    assert.ok(other.diagnostics.social.companions['npc.dole'].includes('identity'));
    const m = s.memories.find((x) => (x.who || []).includes('npc.dole') && /\{pc\}/.test(x.text));
    if (m) assert.doesNotMatch(memoryText(s, m, 'npc.dole'), /Alaric/);
    // once he heard it from the keeper, the line says so
    const t = structuredClone(s);
    applyEvent(t, { t: 'knowledge.gained', d: { who: 'npc.dole', about: NAME, stance: 'knows', source: 'told:npc.ledger_keeper', turn: t.turn, minute: t.clock.minute } });
    const after = turnContext(t, content, { input: ASK, budget: 2400 }).text.split('\n').find((l) => l.includes('[npc.dole]') && l.includes(' · '));
    assert.match(after, /knows him as "Alaric"/);
});

test('K1: the extractor contract names the same sources: Alaric as the subject, the speaker\'s own speech, a document read; a self-address is none', () => {
    const rule = content.deltaVocab.rules.find((r) => r.startsWith("A person learns Alaric's name only from a source this reply shows"));
    assert.ok(rule);
    assert.match(rule, /s: "Alaric" \(always Alaric, never the learner\)/);
    assert.match(rule, /their own direct speech \(from that speaker's id, how "told", for each person here who hears it\)/);
    assert.match(rule, /reading or being shown it \(from the document's id, e\.g\. his Guild plate, how "witnessed"\)/);
    assert.match(rule, /Someone addressing or naming him in their own speech had the name before: no source, report nothing; nobody is their own source/);
});
