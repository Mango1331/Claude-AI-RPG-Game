// .282 K5 – person identity and knowledge projection (Patchplan .282 §4 K5; E1-B confirmed, ENT-378).
// - E9-01/02 (GPT-281): a name two known people bear alike (both here, both away) stays open until the booking (enter,
//   leave, fact): makeResolver decides as resolvePersonRef does, never the first of them; a newcomer's ref that is only
//   the name binds no person Runtime V4 excluded.
// - E1-B (§9 Nr. 49/28, Replay b18-rogue#366): distinct_from may name several known people (delta-1.21); a new person of
//   the name only when every bearer of it is excluded, else the question with all of them.
// - E10-03 rest (GPT-GR2 C.1): the hint's handle of a person is the player projection (knownLabel, lookOf), never a
//   descriptor that only spells the name he does not know.
// - E8-05: NOT HERE never names a place of the world he has not learned of; a private fact he has no knowledge of is the
//   world's, marked; a hard fact names a person by what he knows of them.
// - E4-01/02: a whisper to "her" keeps its bound; a reading of something else than what he wrote on is no reading of it.
// - E12-05: his report at the counter is for the desk staff, not for everyone in the hall.
// - GR1 rest: person.named by an id learns the name by the source model alone.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { campaign, say, inject } from './patch8_lib.js';
import { foldChat } from '../../src/host.js';
import { turnContext } from '../../src/engine.js';
import { applyEvent } from '../../src/state.js';
import { pcNameSourceCheck, pcNameRecipients } from '../../src/knowledge.js';
import { HINT_SOURCES } from '../../src/v4/hint_slot.js';
import * as Guild from '../../src/v4/guild.js';
import { clone } from '../../src/util.js';

const content = await loadProductContent();

const P = (name, more = {}) => ({ seq: 1, type: 'person.new', ref: 'npc.newcomer', name, role: 'farmer', desc: ['an old man'], armed: null, present: true, relevant: true, threat: false, at: null, band: 'SHORT', distinct_from: null, ...more });
/** A campaign with these people (a test's precondition): [id, name, opts] – known (known_name), at (undefined: here; null: away), present, role. */
async function world(people = []) {
    const g = await campaign(content);
    const s = g.state();
    const ev = [];
    for (const [id, name, o = {}] of people) {
        ev.push({ t: 'entity.created', d: { entity: { id, kind: 'npc', name, ...('known' in o ? { known_name: o.known } : {}), descriptors: [o.role || 'herbalist'], traits: '', status: 'alive', location: s.scene.location,
            at: o.at === undefined ? s.scene.at : o.at, created: { turn: 0, minute: 0 }, source: { kind: 'narration', msg: 1 }, card: {}, template: 'commoner' } } });
        ev.push({ t: 'knowledge.gained', d: { who: id, about: 'f.pc.appearance', stance: 'knows', source: 'witnessed', turn: 0, minute: 0 } });
        if (o.present) ev.push({ t: 'scene.entered', d: { id, band: 'SHORT' } });
    }
    inject(g, ev);
    return g;
}
async function turn(g, prose, deltas, text = '*I look around the yard.*') {
    const before = new Set(Object.keys(g.state().entities));
    await say(g, text);
    const r = await g.reply(prose, { expected: {}, deltas });
    const s = g.state();
    return { s, fresh: Object.keys(s.entities).filter((id) => !before.has(id)), present: s.scene.present.filter((x) => x !== 'pc').sort(),
        refused: (r.record.rejected || []).map((x) => `${x.type}:${x.rule}`), corrections: r.record.corrections || [] };
}
const A = 'npc.dole_a', B = 'npc.dole_b';

// ------------------------------------------------------------------------------------------------ E9-01/02, E1-B
test('NAMENSVETTERN (E9-01/02): two Dole Merrow alike stay one open question until the booking; one of them here is that one', async () => {
    // both here: "Dole Merrow" leaves – nobody by order (until .282: the first of them, npc.dole_a, left)
    let r = await turn(await world([[A, 'Dole Merrow', { present: true }], [B, 'Dole Merrow', { present: true }]]), 'Dole Merrow walked out.', [{ seq: 1, type: 'leave', who: 'Dole Merrow' }]);
    assert.deepEqual(r.present, [A, B], 'until .282: [npc.dole_b]');
    // both away: "Dole Merrow" enters – nobody by order (until .282: npc.dole_a entered)
    r = await turn(await world([[A, 'Dole Merrow', { at: null }], [B, 'Dole Merrow', { at: null }]]), 'Dole Merrow came in from the road.', [{ seq: 1, type: 'enter', who: 'Dole Merrow', evidence: 'came in from the road' }]);
    assert.deepEqual([r.present, r.fresh], [[], []], 'until .282: [npc.dole_a]');
    // protection: one of them here – the one here
    r = await turn(await world([[A, 'Dole Merrow', { at: null }], [B, 'Dole Merrow', { present: true }]]), 'Dole Merrow walked out.', [{ seq: 1, type: 'leave', who: 'Dole Merrow' }]);
    assert.deepEqual(r.present, []);
    // protection: a single Dole Merrow by her name, and by her id
    r = await turn(await world([[A, 'Dole Merrow', { present: true }]]), 'Dole Merrow walked out.', [{ seq: 1, type: 'leave', who: 'Dole Merrow' }]);
    assert.deepEqual(r.present, []);
    r = await turn(await world([[A, 'Dole Merrow', { present: true }], [B, 'Dole Merrow', { present: true }]]), 'The younger Dole walked out.', [{ seq: 1, type: 'leave', who: B }]);
    assert.deepEqual(r.present, [A]);
});

test('E1-B (ENT-378, delta-1.21): distinct_from names one or several known people; a new person only when every bearer of the name is excluded, else the question with all of them', async () => {
    // .285 delta-1.22 (Fachplan Reise/Ort/Szene §3.6: optional arrive.realizes/step, expected.approach.at) keeps distinct_from as a list
    assert.ok(['delta-1.21', 'delta-1.22', 'delta-1.23-exp-arch1', 'delta-1.24-exp-arch3', 'delta-2.0-exp-arch4', 'delta-2.1-exp-u29', 'delta-2.2-exp-u30'].includes(content.deltaVocab.version));
    const both = () => world([['npc.tam_weldon', 'Tam Weldon', { at: null }], ['npc.tam_breech', 'Tam Breech', { at: null }]]);
    const TAM = 'A young carter called Tam unhitched his mule by the well.';
    // one of the two excluded: no new person, the correction names both and the one not yet excluded (until .282 the
    // correction recommended distinct_from with one id that could never settle it)
    // Arch-P3/4 (§13.5, §13.7.2, §13.8): old → distinct_from (one id or a list) set a newcomer apart from the known bearers
    // of the name, and a name left open was refused 'npc_identity' with the question; new → the person line has no
    // distinct_from (gone with person.new) and no identity refusal: a name several known people bear (none of them here) is
    // a new person here; a name that means one known person is that person (below, also in the protection cases)
    let r = await turn(await both(), TAM, [P('Tam', { role: 'carter', distinct_from: 'npc.tam_weldon' })]);
    assert.deepEqual([r.fresh.length, r.refused, r.corrections], [1, [], []]);
    assert.deepEqual([r.s.entities[r.fresh[0]].name, r.present], ['Tam', r.fresh]);
    // both excluded: a third Tam, here (until .282 a list was no distinct_from at all: refused)
    r = await turn(await both(), TAM, [P('Tam', { role: 'carter', distinct_from: ['npc.tam_weldon', 'npc.tam_breech'] })]);
    assert.deepEqual([r.fresh.length, r.refused], [1, []], 'until .282: person.new:npc_identity');
    assert.deepEqual([r.s.entities[r.fresh[0]].name, r.present], ['Tam', r.fresh]);
    // two Dole Merrow away and a third one by her whole name: only with both excluded
    const doles = () => world([[A, 'Dole Merrow', { at: null }], [B, 'Dole Merrow', { at: null }]]);
    r = await turn(await doles(), 'A woman named Dole Merrow sold eggs at the gate.', [P('Dole Merrow', { role: 'egg seller', distinct_from: [A] })]);
    assert.deepEqual([r.fresh.length, r.refused], [1, []]); // Arch-P3/4 (§13.5): was no person + 'npc_identity'
    r = await turn(await doles(), 'A woman named Dole Merrow sold eggs at the gate.', [P('Dole Merrow', { role: 'egg seller', distinct_from: [A, B] })]);
    assert.deepEqual([r.fresh.length, r.refused], [1, []]);
    // protection (ENT-323, .281 F5b): one known person and distinct_from as one id stays a namesake
    r = await turn(await world([['npc.tam_weldon', 'Tam Weldon', { known: 'Tam', at: null }]]), TAM, [P('Tam', { role: 'carter', distinct_from: 'npc.tam_weldon' })]);
    // Arch-P3/4 (§13.5): was a namesake (a new Tam) by distinct_from; now the name he knows her by is that Tam, back here
    assert.deepEqual([r.fresh.length, r.refused, r.present], [0, [], ['npc.tam_weldon']]);
    // protection: without distinct_from a return of the one known Tam is that Tam (no third person on doubt)
    r = await turn(await world([['npc.tam_weldon', 'Tam Weldon', { known: 'Tam', at: null }]]), TAM, [P('Tam', { role: 'carter' })]);
    assert.deepEqual(r.fresh, []);
});

test('E9-02: a newcomer set apart from his namesake is not bound back to that one by a ref that is the name', async () => {
    // Dole Merrow is here; the story brings a different woman of the same whole name; the extractor's ref is the name
    const r = await turn(await world([[A, 'Dole Merrow', { present: true }]]), 'Another woman, also called Dole Merrow, stepped in – a cousin, older and taller.',
        [P('Dole Merrow', { ref: 'Dole Merrow', role: 'cousin', distinct_from: A })]);
    // Arch-P3/4 (§13.5, §13.7.2, §13.8): old → distinct_from set the cousin apart: a second Dole Merrow here; new → the person
    // line has no distinct_from: the whole name means the one Dole Merrow here, no second person is made (none replaced)
    assert.equal(r.fresh.length, 0);
    assert.deepEqual([r.present, r.refused], [[A], []]);
});

// ------------------------------------------------------------------------------------------------ E10-03 rest
test('E10-03 (GPT-GR2 C.1): the hint names a person he never heard named by work or look, never by a descriptor that spells the name', async () => {
    const g = await campaign(content);
    const s = clone(g.state());
    const TOWN = s.scene.location, here = s.scene.at;
    const mk = (id, name, more) => { s.entities[id] = { id, kind: 'npc', name, descriptors: ['miller'], traits: '', status: 'alive', created: { turn: 1, minute: 0 }, template: 'commoner', card: {}, at: TOWN, ...more }; };
    mk('npc.maren_black', 'Maren Black', { known_name: '', descriptors: ['maren black'] });
    mk('npc.nera', 'Nera Black', { known_name: '', descriptors: ['nera black', 'woman with a scarred hand'] });
    mk('npc.ferry', 'Berta', { known_name: '', descriptors: ['ferrywoman'] });
    for (const id of ['npc.maren_black', 'npc.nera', 'npc.ferry']) s.memories.push({ id: `m.${id}`, text: `{pc} and ${id} shared a hard moment`, who: ['pc', id], importance: 7, turn: 1, minute: 10 });
    // a private occupation he never learned is no handle either
    applyEvent(s, { t: 'fact.asserted', d: { fact: { id: 'f.nera.job', s: 'npc.nera', p: 'occupation', o: 'smuggler', visibility: 'private', since: { turn: 1, minute: 0 } } } });
    const q = { window: { open: true, kind: 'meeting', frame: 'street', roll: 1 }, exposure: 'scene', presentIds: [], place: here, to: null };
    const lines = HINT_SOURCES.B[2](s, content, q);
    const of = (id) => lines.find((h) => h.id === id)?.line || '';
    assert.ok(!lines.some((h) => /maren black/i.test(h.line)), `until .282: "the maren black (whose name he does not know)": ${lines.map((h) => h.line).join(' | ')}`);
    assert.match(of('npc.nera'), /it may be the woman with a scarred hand \(whose name he does not know\)/, 'until .282: the nera black');
    assert.doesNotMatch(lines.map((h) => h.line).join(' '), /smuggler|Nera/);
    assert.match(of('npc.ferry'), /it may be the ferrywoman \(whose name he does not know\)/, 'protection (Nr. 12)');
});

// ------------------------------------------------------------------------------------------------ E8-05
const user21 = zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user21_276_full.jsonl.gz', import.meta.url))).toString().split('\n').slice(1).filter(Boolean).map((l) => JSON.parse(l));
const DORAN = 'npc.doran';
const ctx = (s, input) => turnContext(structuredClone(s), content, { input, lastReply: '', budget: 2400 });
const lineOf = (text, head) => text.split('\n').find((l) => l.startsWith(head)) || '';

test('E8-05: NOT HERE never names a place of the world he has not learned of; a private fact he has no knowledge of is marked as the world\'s', () => {
    const s = structuredClone(foldChat(user21, 78).state);
    const parent = s.places[s.scene.at]?.parent ?? null;
    s.places['loc.r282_ravine'] = { id: 'loc.r282_ravine', name: 'Hidden Ravine', kind: 'site', parent, realm: s.places[s.scene.at]?.realm ?? null, known: 'unknown' };
    s.entities[DORAN].at = 'loc.r282_ravine';
    applyEvent(s, { t: 'fact.asserted', d: { fact: { id: 'f.doran.plans.private', s: DORAN, p: 'plans', o: 'meets a fence at midnight', visibility: 'private', since: { turn: s.turn, minute: s.clock.minute } } } });
    const text = ctx(s, 'Where is Doran now?').text;
    assert.match(lineOf(text, 'NOT HERE — '), /^NOT HERE — Doran: he speaks of them/, 'until .282: "NOT HERE — Doran (Hidden Ravine)"');
    assert.doesNotMatch(text, /Hidden Ravine/);
    assert.match(text, /last witnessed at Adventurers' Guild hall, Glassmere \(minute \d+, historical\)/, 'the last place he witnessed him (his card)');
    assert.match(text, /plans: meets a fence at midnight \(world, not known to Alaric\)/, 'until .282: as something he knows');
    // protection: a place he knows (he left him there, or was told of it) is named
    s.places['loc.r282_ravine'].known = 'reported';
    assert.match(lineOf(ctx(s, 'Where is Doran now?').text, 'NOT HERE — '), /^NOT HERE — Doran \(Hidden Ravine\)/);
    // protection: what he knows of a private fact is plain
    applyEvent(s, { t: 'knowledge.gained', d: { who: 'pc', about: 'f.doran.plans.private', stance: 'knows', source: 'told', turn: s.turn, minute: s.clock.minute } });
    assert.match(ctx(s, 'Where is Doran now?').text, /plans: meets a fence at midnight(?! \(world)/);
});

test('E8-05: a hard fact names a person here by what Alaric knows of them, never a name the story has not said', async () => {
    const g = await world([['npc.hobb', 'Sergeant Hobb', { known: '', present: true, role: 'gate sergeant' }], ['npc.wick', 'Wick Arlen', { known: 'Wick', present: true, role: 'guard' }]]);
    const s = clone(g.state());
    applyEvent(s, { t: 'fact.asserted', d: { fact: { id: 'f.hobb.duty', s: 'npc.hobb', p: 'commands', o: 'npc.wick', visibility: 'public', hard: true, since: { turn: s.turn, minute: s.clock.minute } } } });
    const facts = ctx(s, 'I look at the guards.').text.split('\n\n').find((b) => b.startsWith('ESTABLISHED FACTS')) || '';
    assert.match(facts, /- the gate sergeant commands Wick \(since/, `until .282: "Sergeant Hobb commands Wick Arlen": ${facts}`);
    assert.doesNotMatch(facts, /Hobb|Arlen/);
});

// ------------------------------------------------------------------------------------------------ E4-01/02
const user22 = zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user22_277.jsonl.gz', import.meta.url))).toString().split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const MAREN = 'npc.maren', DOLE = 'npc.dole', TOBIN = 'npc.r281_porter';
const hallBase = foldChat(user22, 54).state;
/** The Guild hall at User22 M54 (Maren the clerk, Dole his companion) with an adventurer, Tobin; nobody knows a name of his. */
function hall(input = '') {
    const s = structuredClone(hallBase);
    s.entities[TOBIN] = { ...structuredClone(s.entities[MAREN]), id: TOBIN, name: 'Tobin', known_name: undefined, descriptors: ['adventurer'], traits: 'a young adventurer' };
    s.scene.present.push(TOBIN);
    for (const who of [MAREN, DOLE, TOBIN]) delete s.knowledge?.[who];
    s.last = { ...s.last, input };
    return s;
}
const learn = (s, prose) => [MAREN, DOLE, TOBIN].filter((who) => pcNameSourceCheck(s, who, 'given', { from: 'pc', input: s.last.input, present: s.scene.present, prose }).source === 'told:pc').sort();

test('E4-01/02: a whisper to "her" keeps its bound; a reading of something else than the slip he wrote on is none', () => {
    const whisper = hall('I whisper to her that my name is Alaric.');
    const r = pcNameRecipients(whisper, whisper.last.input, 'Alaric');
    assert.deepEqual([r.quiet, r.hearers], [true, []], `until .282: quiet false, everyone here heard it (${r.hearers})`);
    assert.deepEqual(learn(whisper, 'Alaric leans close and whispers.'), [], 'until .282: Maren, Dole and Tobin');
    // protection: a whisper to the one he names; said aloud, everyone here may overhear it
    assert.deepEqual(learn(hall('I whisper to Maren that my name is Alaric.'), 'He whispers.'), [MAREN]);
    assert.deepEqual(learn(hall('I tell her that my name is Alaric.'), 'He says it.').length, 3);
    // the slip he wrote on, and the menu board the clerk reads
    const slip = '*I write "Alaric" on a slip of paper.*';
    assert.deepEqual(learn(hall(slip), 'Maren reads the menu board above the counter and nods.'), [], 'until .282: [npc.maren] (any reading)');
    assert.deepEqual(learn(hall(slip), 'Maren reads the slip and nods.'), [MAREN], 'protection: the slip itself');
    // protection (testrun_v8 M9/M10): writing down without naming a surface, the clerk who takes it and marks the register
    assert.deepEqual(learn(hall('*i write down Alaric Red - 18 - no feud*'), 'Maren takes the coins, marks the register, and stamps the copper plate.'), [MAREN]);
});

// ------------------------------------------------------------------------------------------------ E12-05
test('E12-05 (Fachplan D §8.5): his report at the counter is for the clerk, not for the adventurer standing in the hall', () => {
    const s = hall();
    s.places['loc.r282_hut'] = { id: 'loc.r282_hut', name: 'Survey hut', kind: 'site', parent: s.places[s.scene.at]?.parent ?? null, realm: s.places[s.scene.at]?.realm ?? null };
    s.anchors = { ...(s.anchors || {}), 'anc.r282.hut': { id: 'anc.r282.hut', kind: 'site', place: 'loc.r282_hut', bound: {} } };
    const q = { id: 'quest.r282_report', anchors: { a1: 'anc.r282.hut' } };
    applyEvent(s, { t: 'fact.asserted', d: { fact: { id: 'f.r282.hut.roof', s: 'loc.r282_hut', p: 'state', o: 'its roof fell in', visibility: 'public', since: { turn: s.turn, minute: s.clock.minute } } } });
    applyEvent(s, { t: 'knowledge.gained', d: { who: 'pc', about: 'f.r282.hut.roof', stance: 'knows', source: 'witnessed', turn: s.turn, minute: s.clock.minute } });
    const told = Guild.reportEvents(s, q).map((e) => e.d.who).sort();
    assert.ok(told.includes(MAREN), 'the clerk at the counter');
    assert.ok(!told.includes(TOBIN), `until .282: the adventurer too (${told})`);
    assert.ok(!told.includes(DOLE), 'his companion in the hall is no desk staff either');
});

// ------------------------------------------------------------------------------------------------ GR1 rest
test('GR1 rest: person.named by an id learns the name he hears, not the whole name of the report', async () => {
    let r = await turn(await world([['npc.cart', null, { known: '', present: true, role: 'cart driver' }]]), 'The cart driver whistled to his mule.', [{ seq: 1, type: 'person.named', who: 'npc.cart', name: 'Dren Hollis' }]);
    assert.deepEqual([r.s.entities['npc.cart'].name, r.s.entities['npc.cart'].known_name], ['Dren Hollis', ''], 'until .282: known_name "Dren Hollis" without a source');
    r = await turn(await world([['npc.cart', null, { known: '', present: true, role: 'cart driver' }]]), '"Name\'s Dren," the cart driver said.', [{ seq: 1, type: 'person.named', who: 'npc.cart', name: 'Dren Hollis' }]);
    assert.equal(r.s.entities['npc.cart'].known_name, 'Dren');
});
