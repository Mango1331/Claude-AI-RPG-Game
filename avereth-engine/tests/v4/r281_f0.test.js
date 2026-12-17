// .281 Etappe 1 – F0 Bestandskorrekturen (Fachplan F §4.8, §10.3 F0; F3 Beleg 06 §3; ENT-330, ENT-340): (1) a |null field
// nested in a field, left out as FORMAT_RULES[0] allows, is null like one on the delta itself, never a lost delta or step;
// (2) a contract is created once: a stored repetition neither stops the fold nor replaces the contract silently, the
// Prüfer refuses it, the producers pick a free id; (3) the local Guild register line is written, not only counted;
// (4) a HUD id without a secure context. "until .280" marks a case red on 502b4c76.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { parseExtraction } from './adapted/extract.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { foldChat, foldBlock } from '../../src/host.js';
import * as State from '../../src/state.js';
import { buildContext } from '../../src/context.js';
import { bookBoard } from '../../src/v4/guild.js';
import { checkEvents } from '../../tools/replay/mechanical_invariants.mjs';
import * as Util from '../../src/util.js';
import { campaign, inject } from './patch8_lib.js';

const content = await loadProductContent();
const vocab = content.deltaVocab;
const ids = { places: ['loc.a', 'loc.b'], quests: ['quest.x'], objects: ['obj.knife'] };
const read = (answer, expectedKeys = {}) => parseExtraction(JSON.stringify(answer), vocab, ids, expectedKeys, {});
const without = (o, k) => Object.fromEntries(Object.entries(o).filter(([x]) => x !== k));

// ------------------------------------------------------------------------------------------------ (1) parser
test('F0 (1): a nested |null field left out reads as null – offer service, a new place\'s parent, approach standpoint, sell price', () => {
    const line = { what: 'bread', kind: 'goods', service: null, qty: 1, price_gold: 2, said: '2 gold', phase: 'firm', condition: null, pricing: { basis: 'total', quote: '2 gold' } };
    const mill = { new: { name: 'Mill', kind: 'site', parent: null } };
    const room = { new: { name: 'Room', kind: 'interior', parent: { new: { name: 'Inn', kind: 'site', parent: null } } } };
    const strip = (ref) => (ref?.new ? { new: { ...without(ref.new, 'parent'), ...(ref.new.parent?.new ? { parent: strip(ref.new.parent) } : {}) } } : ref);
    const pairs = [
        ['offer line service', { expected: {}, deltas: [{ seq: 1, type: 'offer', seller: 'npc.x', lines: [line] }] }, (a) => { a.deltas[0].lines[0] = without(line, 'service'); }],
        ['arrive at a new place', { expected: {}, deltas: [{ seq: 1, type: 'arrive', at: mill }] }, (a) => { a.deltas[0].at = strip(mill); }],
        ['arrive in a new room of a new inn', { expected: {}, deltas: [{ seq: 1, type: 'arrive', at: room }] }, (a) => { a.deltas[0].at = strip(room); }],
        ['person.new at a new place', { expected: {}, deltas: [{ seq: 1, type: 'person.new', ref: 'c', role: 'clerk', desc: [], present: true, at: mill }] }, (a) => { a.deltas[0].at = strip(mill); }],
        ['place.reported', { expected: {}, deltas: [{ seq: 1, type: 'place.reported', place: mill, how: 'told' }] }, (a) => { a.deltas[0].place = strip(mill); }],
        ['scene of the answer and of a delta', { scene: mill, expected: {}, deltas: [{ seq: 1, type: 'fact', s: 'a', p: 'b', o: 'c', scene: room }] }, (a) => { a.scene = strip(mill); a.deltas[0].scene = strip(room); }],
        ['expected go at', { expected: { 1: { arrived: true, at: mill } }, deltas: [{ seq: 1, type: 'arrive', at: mill }] }, (a) => { a.expected[1].at = strip(mill); a.deltas[0].at = strip(mill); }, { 1: 'go' }],
        // Arch-P3/4 (§13.4.3, §13.8): the pair 'expected approach standpoint' ({standpoint: null} of an approach step) → removed:
        // the approach answer and its standpoint are gone from the contract (an approach step is answered {done} like any other)
        // Handel Stufe 3: the sell step is gone (R5); the desk step's handled_by is the nullable answer field left out
        ['expected desk handled_by', { expected: { 1: { handled_by: null } }, deltas: [] }, (a) => { a.expected[1] = {}; }, { 1: 'desk' }],
    ];
    for (const [what, explicit, leaveOut, keys = {}] of pairs) {
        const omitted = structuredClone(explicit);
        leaveOut(omitted);
        const a = read(explicit, keys), b = read(omitted, keys);
        assert.ok(a.valid && a.complete && !a.rejected.length, `${what}: the explicit null is valid (${a.errors})`);
        assert.ok(b.valid && b.complete && !b.rejected.length, `until .280: ${what} left out lost the delta or the step (${[...b.errors, ...b.rejected.map((r) => r.why)].join(' | ').slice(0, 200)})`);
        assert.deepEqual(b.value, a.value, `${what}: left out is exactly null`);
    }
    // a repeated short scene names the same new place as its arrival, also when the arrival leaves the parent out (User05 I34)
    const short = read({ scene: { new: 'Mill' }, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: strip(mill) }] }, { 1: 'go' });
    assert.ok(short.valid, `until .280: ${short.errors}`);
    // Arch-P3/4 (§13.7, §13.7.2): the answer's scene names the new Mill → there is no scene field any more: the arrival that
    // leaves the parent out is the place line of that same new Mill (parent null), where he is
    assert.deepEqual(short.value.deltas.filter((d) => d.type === 'place.reported').map((d) => [d.place, d.alaric_here]), [[mill, true]]);
    // protection: only fields the schema has as |null – a field that needs a value stays an error for the repair
    assert.equal(read({ expected: {}, deltas: [{ seq: 1, type: 'offer', seller: 'npc.x', lines: [without(line, 'qty')] }] }).rejected.length, 1, 'qty is required');
    // Arch-P3/4 (§13.7.1, §13.7.2): kind of a new place was required (the arrive refused) → a place line without its kind is a
    // site (fewer required fields), nothing refused
    const kindless = read({ expected: {}, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'Mill', parent: null } } }] });
    assert.equal(kindless.rejected.length, 0, 'kind is no longer required');
    assert.deepEqual(kindless.value.deltas.find((d) => d.type === 'place.reported').place, mill);
    assert.equal(read({ expected: { 1: { price_gold: 5 } }, deltas: [] }, { 1: 'sell' }).complete, false, 'sold is required');
    assert.equal(read({ expected: {}, deltas: [{ seq: 1, type: 'object.new', name: 'Primer', kind: 'document', qty: 1, holder: 'npc.x', teaches: {} }] }).rejected.length, 1, 'teaches.source is required');
});

// ------------------------------------------------------------------------------------------------ (3) register line
test('F0 (3): at the desk of his own branch the narrator block writes the local Guild register line it counts', () => {
    const chat = gunzipSync(fs.readFileSync(new URL('./fixtures/user22_277.jsonl.gz', import.meta.url))).toString().split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
    const s = foldChat(chat, 54).state; // User22 M54: registered at Ashbridge, in its Guild hall
    assert.equal(s.guild.membership.branch, 'loc.ashbridge');
    const ctx = buildContext(s, content, { input: 'I ask the clerk under which name I am on the register.', outcome: { c: true }, budget: 2400 });
    assert.ok(ctx.sections.some((x) => x.name === 'branch_register'), 'until .280: counted against the budget but never written');
    assert.match(ctx.text, /Local Guild register: Alaric \(available at this desk\)\./);
    // protection: elsewhere (outside a Guild hall) there is no register line
    const away = structuredClone(s);
    away.scene.at = 'loc.ashbridge';
    assert.doesNotMatch(buildContext(away, content, { input: 'I look around.', outcome: { c: true }, budget: 2400 }).text, /Local Guild register/);
});

// ------------------------------------------------------------------------------------------------ (4) HUD id
test('F0 (4): a HUD id without a secure context (no crypto.randomUUID), never a claim of protection across tabs', () => {
    assert.equal(typeof Util.randomId, 'function', 'until .280: action_composer called crypto.randomUUID() without a fallback');
    const real = Object.getOwnPropertyDescriptor(globalThis, 'crypto');
    try {
        Object.defineProperty(globalThis, 'crypto', { configurable: true, value: { getRandomValues: (a) => real.get ? real.get.call(globalThis).getRandomValues(a) : real.value.getRandomValues(a) } });
        const a = Util.randomId(), b = Util.randomId();
        assert.match(a, /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
        assert.notEqual(a, b);
        Object.defineProperty(globalThis, 'crypto', { configurable: true, value: undefined });
        assert.ok(Util.randomId() && Util.randomId() !== Util.randomId());
    } finally { Object.defineProperty(globalThis, 'crypto', real); }
    assert.match(Util.randomId(), /^[0-9a-f-]{36}$/);
    const src = (p) => fs.readFileSync(new URL(p, import.meta.url), 'utf8');
    for (const p of ['../../src/action_composer.js', '../../src/v4/request_control.js']) {
        assert.doesNotMatch(src(p), /crypto\??\.randomUUID/, p);
        assert.match(src(p), /randomId/, p);
    }
    // the settings say that saves are not coordinated across tabs without Web Locks (no pretended protection)
    assert.match(src('../../index.js'), /navigator\?\.locks \? '' : '<div[^']*No secure context \(HTTPS or localhost\): saves are not coordinated across browser tabs/);
});
