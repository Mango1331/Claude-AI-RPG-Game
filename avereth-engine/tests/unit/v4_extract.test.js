// Runtime V4: the world-delta extractor (src/v4/extract.js, content/deltas.json; D2 = A). Prompt contract, the line
// reader (valid / incomplete / dropped lines) and the one repair. Arch-P4 (§13.5): the answer is JSON Lines; the tests of
// the one strict envelope schema (deltaSchema) and of the wrapped object.new form were rewritten for the lines
// (scratchpad p4x_tests.md).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { extractorSystem, extractorRequest, parseExtraction, formatRules, EXTRACT_PLAIN_FORMAT, expectedShape } from '../../src/v4/extract.js';
import { firewall } from '../../src/v4/firewall.js';
import { strictProblems } from '../../src/v4/schema.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const { loadProductContent } = await import('../helpers.js');
const vocab = (await loadProductContent()).deltaVocab;
const ids = { places: ['loc.redmarch', 'loc.redmarch.guild_hall'], quests: ['quest.herb_run_marshmint'], objects: ['obj.guild_plate'] };

test('the extractor prompt provides the validated wire grammar and active authority rules, and no <avereth> block', () => {
    const sys = extractorSystem(vocab);
    assert.ok(sys.length < 25000);
    for (const type of ['thread','creature','time','person','dungeon']) assert.ok(sys.includes(vocab.deltas.find(d=>d.type===type).summary));
    assert.match(sys,/New thread: omit id/);
    assert.match(sys, /quest.ready/);
    const free = extractorSystem(vocab, { guild: false });
    assert.doesNotMatch(free, /quest\.ready|listing\.gone/);
    assert.match(free, /more:true/);
    assert.match(free, /combat between others/);
    for (const r of formatRules(vocab)) assert.ok(sys.includes(r), r.slice(0, 40));
    for (const d of vocab.deltas) assert.ok(sys.includes(`- ${d.type} {`), d.type);
    assert.ok(!/<avereth>/.test(sys));
    const { messages } = extractorRequest(vocab, { catalog: 'CATALOG\nHERE: x', actions: '1. GOES — to the Guild hall.', expectedKeys: { 1: 'go' }, reply: 'He walks in.' });
    assert.equal(messages.length, 2);
    assert.equal(messages[0].content, sys);
    assert.ok(sys.endsWith(EXTRACT_PLAIN_FORMAT));
    assert.doesNotMatch(sys, /Answer with \{"expected":/);
    assert.match(messages[1].content, /PLAYER ACTIONS \(each status[^\n]*\):\n1\. GOES/);
    // Arch-P3/P4: the engine books his way; the go answer line only names who is with him when a halt stops him
    assert.match(messages[1].content, /ANSWER LINES — one per step: \{"type":"answer","step":"1"/);
    assert.match(messages[1].content, /For this GO only: nothing to answer about his arrival \(the engine books it\)/);
});

test('the answer shapes stay strict internally while the reader fills harmless soft omissions of a line', () => {
    // Handel Stufe 3: the buy step is gone (R5); pay has the same answer shape
    for (const t of ['go', 'pay']) assert.deepEqual(strictProblems(expectedShape(t)), [], t);
    const ok = parseExtraction([
        '{"type": "answer", "step": "1", "with": null, "met": null}',
        '{"type": "answer", "step": "2", "priced": true, "taken_anyway": false}',
        '{"type": "time", "minutes": 20}',
        '{"type": "offer", "seller": "innkeeper", "lines": [{"what": "room", "kind": "service", "service": "lodging", "qty": 1, "price_gold": 4}]}',
    ].join('\n'), vocab, ids, { 1: 'go', 2: 'pay' });
    assert.equal(ok.valid, true, ok.errors.join('; '));
    assert.equal(ok.complete, true);
    assert.deepEqual(ok.value.expected[2], { priced: true, taken_anyway: false });
    assert.deepEqual(ok.value.deltas.map((d) => [d.seq, d.type]), [[3, 'time'], [4, 'offer']], 'each line keeps its line number');
    assert.equal(ok.value.deltas[1].lines[0].phase, null, 'a nullable offer field left out is filled locally instead of causing a repair');
    const soft = parseExtraction('{"type": "person", "ref": "woman", "role": "washerwoman"}', vocab, ids, {});
    assert.equal(soft.valid, true, soft.errors.join('; '));
    for (const k of ['name', 'desc', 'here', 'away', 'home', 'relevant']) assert.equal(soft.value.deltas[0][k], null, k);
});

test('a missing answer line makes an answer incomplete, not invalid; a wrong id drops only its own line, naming it', () => {
    const incomplete = parseExtraction('{"type": "time", "minutes": 5}', vocab, ids, { 1: 'go' });
    assert.equal(incomplete.valid, true);
    assert.equal(incomplete.complete, false);
    assert.deepEqual(incomplete.missing, ['1']);
    assert.match(incomplete.errors.join('; '), /answer line for step "1" missing/);
    const wrongId = parseExtraction('{"type": "time", "minutes": 5}\n{"type": "quest.progress", "quest": "quest.herb_run", "objective": "herbs", "status": "done"}', vocab, ids, {});
    assert.equal(wrongId.rejected[0].delta.type, 'quest.progress');
    assert.deepEqual(wrongId.value.deltas.map((d) => d.type), ['time'], 'the readable line stays');
    assert.match(wrongId.errors.join('; '), /line 2/);
    const prose = parseExtraction('Sure! Here are the deltas.', vocab, ids, {});
    assert.equal(prose.valid, false);
    assert.equal(prose.usable, 0);
    assert.deepEqual(prose.value.deltas, []);
});

test('the one repair carries the invalid answer and the errors', () => {
    const { messages } = extractorRequest(vocab, { catalog: 'CATALOG', actions: 'none', expectedKeys: {}, reply: 'x' }, { previous: '{"type": "time", "minutes": "x"}', errors: ['line 1: time: $.minutes: expected integer'] });
    assert.equal(messages.length, 4);
    assert.equal(messages[2].role, 'assistant');
    assert.equal(messages[2].content, '{"type": "time", "minutes": "x"}');
    assert.match(messages[3].content, /line 1: time: \$\.minutes: expected integer/);
});

test('delta-0.10 keeps hard money/agency domains but treats ordinary world causality as persistence', () => {
    assert.ok(vocab.rules.some((r) => /registration fee are the engine's; report the story's words about them only as facts/.test(r)));
    assert.ok(vocab.rules.some((r) => /A price someone merely mentions is a fact/.test(r)));
    assert.deepEqual(Object.keys(vocab.expected.pay.shape), ['priced', 'taken_anyway']); // Trade Level 3: buy is gone (R5)
    assert.equal(vocab.expected.buy, undefined);
    // .305: the vocabulary is the one the extractor is sent (no private jobs; formerly worldVocab's translation)
    assert.match(vocab.deltas.find((d) => d.type === 'coin.gift').summary, /^An actual coin handover now.*no formal job/);
    assert.ok(!vocab.deltas.some((d) => d.type === 'quest.offer') && !('job' in vocab.deltas.find((d) => d.type === 'coin.gift').fields));
    assert.match(vocab.deltas.find((d) => d.type === 'object').summary, /TAKE\/GATHER/);
    assert.ok(!vocab.deltas.some((d) => d.type === 'check'), 'generic narrator check delta is gone');
    assert.ok(vocab.rules.some((r) => /Ordinary world causality is not overreach/));
});

test('soft-world extractor protects PC commitments while recording NPC/world agency and diegetic knowledge', () => {
    const player = '*i sign the card*';
    const { messages } = extractorRequest(vocab, { catalog: 'CATALOG', actions: 'NOTHING TO BOOK — Alaric decides nothing the engine resolves.', player, expectedKeys: {}, reply: 'He signs the card.' });
    const user = messages[1].content;
    assert.match(user, /PLAYER MESSAGE \(what the player wrote Alaric saying and doing\):\n\*i sign the card\*\n\nPLAYER ACTIONS \(each status[^\n]*\):\nNOTHING TO BOOK/);
    const sys = messages[0].content;
    assert.match(sys, /Overreach is only for meaningful voluntary PC commitments/);
    assert.match(sys, /Ordinary world causality is not overreach/);
    assert.match(sys, /known object voluntarily handed to Alaric by an NPC/i);
    // .279 (K1.1): the name rule names the sources the engine checks (his words, a knower's speech, a document read)
    assert.match(sys, /A person learns Alaric's name only from a source this reply shows/);
    assert.match(sys, /Narration calling the protagonist by name, being present, a document only carried or mentioned/);
    assert.match(sys, /Soft continuity lines are memory, not mechanics/);
    // no message (a caller without one): no empty section
    const none = extractorRequest(vocab, { catalog: 'CATALOG', actions: 'none', expectedKeys: {}, reply: 'x' }).messages[1].content;
    assert.doesNotMatch(none, /PLAYER MESSAGE/);
    // the one repair keeps the player message
    const rep = extractorRequest(vocab, { catalog: 'CATALOG', actions: 'none', player, expectedKeys: {}, reply: 'x' }, { previous: 'x', errors: ['line 1: not a JSON line'] });
    assert.match(rep.messages[1].content, /PLAYER MESSAGE[^]*\*i sign the card\*/);
});

test('an object line has the authority and the field checks of its type; an engine-booked grant is not booked twice', () => {
    const fields = { name: 'blue route note', kind: 'document', qty: 1, holder: 'pc', in: 'tin box' };
    const read = (line) => parseExtraction(JSON.stringify({ type: 'object', ...line }), vocab, ids, {});
    const note = read(fields);
    assert.equal(note.valid, true, note.errors.join('; '));
    assert.equal(note.value.deltas[0].type, 'object.new');
    assert.equal(note.value.deltas[0].holder, 'pc');
    const plate = read({ ...fields, kind: 'item', name: 'brass Guild plate' });
    const alreadyGranted = firewall(plate.value.deltas, { booked: { registration: true, grants: ['brass Guild plate'] } });
    assert.deepEqual(alreadyGranted.accept, []);
    assert.deepEqual(alreadyGranted.reject.map((r) => r.rule), ['engine_booked']);
    for (const invalid of [{ ...fields, qty: 'two' }, { ...fields, name: undefined }, { ...fields, kind: 'coin' }])
        assert.deepEqual(read(invalid).value.deltas, [], JSON.stringify(invalid));
});

test('reading order reflects actual groups and travel, recent references have no power of transfer', async () => {
    const { readingOrder } = await import('../../src/v4/report_brief.js');
    const { recentReferences } = await import('../../src/v4/catalog.js');
    const state = { scene:{present:[]}, entities:{}, objects:{ cup:{qty:1,name:'blue cup',holder:{loc:'remote'}} } };
    assert.doesNotMatch(readingOrder(state,[]),/Journey|more"|voice alone/);
    state.entities.first = {kind:'creature'};
    state.scene.present.push('first');
    const prior = structuredClone(state);
    assert.match(readingOrder(state,[{}]),/Journey.*\n.*"more":true/);
    const ref = { t:'object.created', d:{object:{id:'cup'}} };
    assert.equal(recentReferences(state,{},[ref],'cup'),'');
    assert.equal(recentReferences(state,{},[{...ref,t:'delta.rejected'}],''),'');
    const text = recentReferences(state,{},[ref,ref],'');
    assert.match(text,/blue cup.*remote/);
    assert.equal(text.match(/blue cup/g).length,1);
    assert.deepEqual(state,prior);
});
