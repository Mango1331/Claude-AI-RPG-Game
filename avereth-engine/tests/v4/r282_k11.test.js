// .282 K11 – context protection and catalogs (Patchplan .282 §4 K11; GPT-281-E8-01/03/06/07, E9-04, E9-05 rest, GPT-GR1
// C.3, GR1 "the Pewter"; budget 2400, rules 800 and the caps PLACES 24 / ANCESTRY 24 / OBJECTS 16 / QUESTS 6 / PRESENT 12
// kept; switch off byte-equal (r281_directories)).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { campaign, inject } from './patch8_lib.js';
import { foldChat } from '../../src/host.js';
import { turnContext } from '../../src/engine.js';
import { buildCatalog, extractorCatalog } from '../../src/v4/catalog.js';
import { catalogText } from '../../src/v4/interpret.js';
import { resolvePlaceRef } from '../../src/v4/place_book.js';
import { itemTraits } from '../../src/v4/items.js';
import { DIRECTORY_CAPS } from '../../src/context_sources.js';

const content = await loadProductContent();
const user21 = zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user21_276_full.jsonl.gz', import.meta.url))).toString().split('\n').slice(1).filter(Boolean).map((l) => JSON.parse(l));
const ctx = (s, input, more = {}) => turnContext(structuredClone(s), content, { input, lastReply: '', budget: 2400, ...more });
const blockOf = (text, head) => text.split('\n\n').find((b) => b.startsWith(head)) || '';
const line = (text, head) => text.split('\n').find((l) => l.startsWith(head)) || '';
const entries = (l) => (l.replace(/^[^:]+: /, '').match(/(?:^| · )((?:loc|realm|obj|item|quest|npc)\.[^\s(]+)/g) || []).map((x) => x.replace(/^ · /, ''));
const WORDS = ['Ashen', 'Birch', 'Cobble', 'Dovecote', 'Elder', 'Fuller', 'Gable', 'Hazel', 'Iron', 'Juniper', 'Kestrel', 'Linden',
    'Miller', 'Nettle', 'Osier', 'Pewter', 'Quarry', 'Rowan', 'Saddler', 'Tanner', 'Umber', 'Vintner', 'Willow', 'Yarrow',
    'Alder', 'Bramble', 'Chandler', 'Drover', 'Ember', 'Furrow', 'Glover', 'Heron', 'Ivy', 'Joiner', 'Kiln', 'Lark', 'Mason', 'Nutmeg', 'Orchard', 'Plover'];
const THING = (id, name, holder, more = {}) => ({ t: 'object.created', d: { object: { id, name, kind: 'item', stack: false, qty: 1, unit: null, holder, marks: [], for_quests: [], source: { turn: 0, how: 'story' }, ...more } } });

/** 40 yards of Alderwatch, 30 things of his, an open learning goal bound to an old primer, an active delivery to the Old Ferry. */
async function crowded() {
    const g = await campaign(content);
    const ev = [];
    for (let i = 0; i < 40; i++) ev.push({ t: 'place.created', d: { place: { id: `loc.alderwatch.yard_${i}`, name: `${WORDS[i]} Yard`, kind: 'site', parent: 'loc.alderwatch', realm: 'realm.valedorn_crown', by: 'reply' } } });
    ev.push({ t: 'place.created', d: { place: { id: 'loc.alderwatch.old_ferry', name: 'the Old Ferry', kind: 'site', parent: 'loc.alderwatch', realm: 'realm.valedorn_crown', by: 'reply', population: { species: 'river rat', anchor: 'rat', levels: [1, 2] } } } });
    ev.push({ t: 'place.created', d: { place: { id: 'loc.alderwatch.false_well', name: 'the Wishing Well', kind: 'site', parent: 'loc.alderwatch', realm: 'realm.valedorn_crown', by: 'reply', known: 'false' } } });
    ev.push({ t: 'quest.created', d: { quest: { id: 'quest.ferry', title: 'Parcel to the Old Ferry', kind: 'guild_contract', status: 'active', rank: 'F', payout_gold: 40, notes: [], details: [], proof: [], history: [],
        desired_end_state: 'The parcel is at the ferry.', objectives: [{ id: 'o1', verb: 'DELIVER', what: 'parcel', qty: 1, status: 'open', where: 'loc.alderwatch.old_ferry' }] } } });
    // the primer of his open goal first (oldest of his things), then thirty newer trinkets
    ev.push({ t: 'object.created', d: { object: { id: 'obj.old_primer', name: 'Primer of Ward', kind: 'document', stack: false, qty: 1, unit: null, ...itemTraits(content, { name: 'Primer of Ward', kind: 'document', teaches: { source: 'manual', fn: 'guard', tags: ['Defense'], aspects: null } }, 0), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: 0, how: 'story' } } } });
    for (let i = 0; i < 30; i++) ev.push(THING(`obj.trinket_${i}`, `${WORDS[i]} trinket`, { entity: 'pc' }));
    ev.push({ t: 'growth.opened', d: { goal: { id: 'learn.1', n: 1, status: 'active', target: { fn: 'guard', tags: ['Defense'], aspects: [] }, source: { kind: 'material', object: 'obj.old_primer', name: 'Primer of Ward', basis: 'material', key: 'mat:obj.old_primer', turn: 0, minute: 0 }, lp: 10, need: 100, opened: { turn: 0, minute: 0 }, days: {}, fights: [] } } });
    inject(g, ev);
    return g;
}

// ------------------------------------------------------------------------------------------------ catalog
test('E8-06/E9-05/C.3: the manual of his open goal, an active delivery\'s target with its chain, no refuted place; caps unchanged', async () => {
    const s = (await crowded()).state();
    // ADAPTED (Arch-P3): PLACE ANCESTRY and its directory are removed (§13.8)
    assert.deepEqual(DIRECTORY_CAPS, { places: 24, objects: 16, quests: 6, present: 12 });
    const c = buildCatalog(s, content, { known: true, c: true, mentions: '*I study my primer for an hour*', player: '*I study my primer for an hour*' });
    const text = catalogText(c);
    const full = entries(line(text, 'OBJECTS: '));
    assert.equal(full.length, 16, 'the cap holds');
    assert.ok(full.includes('obj.old_primer'), `until .282: the bound manual short, without its technique (${full.join(' ')})`);
    // the delivery's target in PLACES and its chain with its population in PLACE ANCESTRY (until .282 neither)
    assert.ok(entries(line(text, 'PLACES: ')).includes('loc.alderwatch.old_ferry'));
    const x = extractorCatalog(s, content, { c: true, known: true, input: '*I look around*' });
    // ADAPTED (Arch-P3): PLACE ANCESTRY is removed (§13.8); the target stays a valid place reference of the extractor
    assert.ok(x.places.includes('loc.alderwatch.old_ferry'));
    // a place whose report proved false is no candidate (until .282 in PLACES as one of his places)
    assert.ok(!c.places.some((p) => p.id === 'loc.alderwatch.false_well'));
});

test('GR1 "the Pewter": {new} with the word that begins exactly one known place\'s name is that place; a word many carry stays new', async () => {
    const s = (await crowded()).state();
    assert.deepEqual(resolvePlaceRef(s, { new: 'the Pewter' }), { existing: 'loc.alderwatch.yard_15' }, 'until .282: a second place "the Pewter"');
    assert.deepEqual(resolvePlaceRef(s, { new: 'Ember' }), { existing: 'loc.alderwatch.yard_28' });
    assert.ok(resolvePlaceRef(s, { new: 'the Yard' }).new, 'a word of forty names: new (or a question), never one of them');
    assert.ok(resolvePlaceRef(s, { new: 'the Tannery' }).new, 'no known place begins with it');
});

// ------------------------------------------------------------------------------------------------ the narrator block
test('E8-01: six current corrections are six; "I study the Primer of Ward" shows what he carries; dropped hard facts are diagnosed', async () => {
    const s = (await crowded()).state();
    const corrections = Array.from({ length: 6 }, (_, i) => `Correction ${i + 1}: the engine keeps its booked state for item ${i + 1}.`);
    const c = ctx(s, '*I look around*', { corrections });
    const block = blockOf(c.text, 'CORRECTIONS');
    assert.equal((block.match(/^- Correction \d/gm) || []).length, 6, `until .282: 4 (${block})`);
    for (const input of ['*I study the Primer of Ward*', 'Do I still have the Primer of Ward?', '*I check my trinkets*']) {
        assert.match(ctx(s, input).text, /Carried: /, `until .282: no Carried line (${input})`);
    }
    assert.doesNotMatch(ctx(s, '*I look at the sky*').text, /Carried: /, 'protection: nothing of his named, no Carried line');
    // eight hard facts of the place: six shown, the two oldest named in the diagnosis
    const t = structuredClone(s);
    for (let i = 0; i < 8; i++) t.facts[`f.k11.${i}`] = { id: `f.k11.${i}`, s: t.scene.at, p: `mark_${i}`, o: `stone ${i}`, hard: true, visibility: 'public', since: { turn: 0, minute: i }, until: null };
    const d = ctx(t, '*I look around*').diagnostics;
    assert.deepEqual(d.lost?.find((x) => x.source === 'facts')?.dropped, ['f.k11.0', 'f.k11.1']);
    assert.ok(d.caps.some((x) => x.kind === 'limit') && d.caps.some((x) => x.kind === 'guide'));
});

test('E8-06/E9-04: Tam (three letters) has the NOT HERE guard; a NAMED card the budget cannot deliver leaves a short stand-in with id and absence', () => {
    const s = structuredClone(foldChat(user21, 78).state);
    const v2 = ctx(s, 'I miss Tam.');
    assert.match(line(v2.text, 'NOT HERE — '), /Tam/, 'until .282: no NOT HERE for a name of three letters');
    // a tiny flexible budget: the NAMED card of Doran does not fit
    const tiny = ctx(s, 'Where is Doran now?', { flexBudget: 40 });
    assert.doesNotMatch(tiny.text, /NAMED, NOT PRESENT \(continuity/, 'the full card does not fit');
    assert.match(tiny.text, /NAMED, NOT PRESENT \(short\):\n- Doran \[npc\.doran\] — NOT PRESENT \(elsewhere; their card did not fit\)/, 'until .282: the card lost without a trace');
    assert.deepEqual(tiny.diagnostics.standIn, ['npc.doran']);
    // protection: with the budget of 2400 the full card, no stand-in
    assert.equal(ctx(s, 'Where is Doran now?').diagnostics.standIn, undefined);
});
