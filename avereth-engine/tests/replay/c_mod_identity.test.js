// A / C-offen / C-modified comparison, variant C-modified (branch experiment/abc2-reise, content/rules.json movement
// {authority: "open", identity: "checked"}): offline protection and positive cases. C-modified differs from C-offen only where
// C-offen books an arrival the .285 end checks refuse (extract.applied c_open); there the place must be the one the report
// evidences (world.js checkedEnd):
//   R1 a known place given by its id stands with evidence that speaks of it (its own words no other known place of its area
//      has in its name); else the one known place of the area the evidence names in full; else the .285 refusal stands;
//   R2 a new place whose own name and a known place's of the same area lie one within the other, where his step names that
//      known place, is that known place (a revisit, no second id).
// Where .285 books, all three policies are the same world; the mechanics and his sovereignty stay those of .285.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import {
    content, loadChat, playTurn, observe, archivedAnswers, archivedReport, proseOf,
    assertAK1, assertAK2, assertAK3, assertAK4, assertNoSelfContradiction, PLAN, EXTRACT,
} from '../helpers/movement_chain.js';
import { placeName } from '../../src/v4/domain.js';

const U25 = loadChat(new URL('./movement/user25_284.jsonl.gz', import.meta.url));
const U24 = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user24_originals.json.gz', import.meta.url)))).chat.slice(1);
const U22 = loadChat(new URL('../v4/fixtures/user22_277.jsonl.gz', import.meta.url));
const GLASSMERE = 'loc.glassmere';
const BATH = 'loc.glassmere.bathhouse_by_the_old_laundry_weir';
const PHYSIKER = 'loc.glassmere.physikers_shop_on_tanners_row';
const LAMPS = 'loc.glassmere.lantern_stone_sellers_shop';
const HALL = 'loc.ashbridge.guild_hall';

const POLICY = { strict: { authority: 'strict' }, open: { authority: 'open' }, checked: { authority: 'open', identity: 'checked' } };
/** Run fn under one movement policy of this content. */
async function under(policy, fn) {
    const before = content.rules.movement;
    content.rules.movement = { ...POLICY[policy] };
    try { return await fn(); } finally { content.rules.movement = before; }
}
const three = async (fn) => ({ strict: await under('strict', fn), open: await under('open', fn), checked: await under('checked', fn) });
const hard = (o, report, opts = {}) => { assertAK1(o, opts); assertAK2(o); assertAK3(o, report); assertAK4(o, report); };
/** A rebound or revisited arrival is booked at the place it is (not at the id or name the report gave): AK1, AK2, and the next
 * block names that place without telling a place he did not reach (AK3/AK4 would ask for the report's own reference). */
const held = (o) => {
    assertAK1(o); assertAK2(o); assertNoSelfContradiction(o);
    const here = placeName(o.state, o.state.scene.at);
    assert.ok(o.where.some((l) => l.startsWith('WHERE') && l.includes(here)), `WHERE does not name ${here}: ${o.where.join(' | ')}`);
    assert.ok(!o.where.some((l) => /not reached/i.test(l)), `no place is told as not reached: ${o.where.join(' | ')}`);
};
const rejectedRules = (o) => (o.record?.rejected || []).map((x) => `${x.type}:${x.rule}`);
const applied = (o) => (o.record?.events || []).find((e) => e.t === 'extract.applied')?.d || {};
const mods = (o) => (applied(o).c_open || []).map((x) => x.mod || null);
const turn = async (chat, player, prose, commands, report) => {
    const t = await playTurn(chat, player, prose, { plan: commands ? [PLAN(commands)] : null, extract: [EXTRACT(report)] });
    return { t, o: await observe(t.chat, t.x) };
};
const world = (o) => JSON.stringify({ at: o.state.scene.at, places: o.state.places, links: o.state.links, present: o.state.scene.present, features: o.state.features, threads: o.state.threads });
const places = (o) => Object.keys(o.state.places).length;
const arrive = (at, evidence, expected = { 1: { standpoint: null } }) => ({ scene: null, expected, deltas: [{ seq: 1, type: 'arrive', at, evidence }] });
const go = (scene, quote, extra = {}) => [{ seq: 1, type: 'go', to: { scene }, quote, ...extra }];
const IN_BATH = () => U24.slice(0, 61);

test('C-modified policy: this branch ships movement {authority: "open", identity: "checked"}', () => {
    assert.deepEqual({ authority: content.rules.movement?.authority, identity: content.rules.movement?.identity }, POLICY.checked);
});

test('C-modified identity: where .285 books every arrival, all three policies are the same world – User25 den (A1a), User24 physiker (A4), User22 counter (A5)', async () => {
    const chains = [
        ['U25 M21/M22', () => playTurn(U25.slice(0, 21), U25[21], proseOf(U25[22], 1), { extract: archivedAnswers(U25[22], 1) })],
        ['U24 M61/M62', () => playTurn(U24.slice(0, 61), U24[61], U24[62].mes, { extract: archivedAnswers(U24[62]) })],
        ['U22 M7/M8', () => playTurn(U22.slice(0, 7), U22[7], U22[8].mes, { extract: archivedAnswers(U22[8]) })],
    ];
    for (const [label, play] of chains) {
        const r = await three(async () => { const t = await play(); return observe(t.chat, t.x); });
        assert.equal(world(r.checked), world(r.strict), label);
        assert.deepEqual(rejectedRules(r.checked), rejectedRules(r.strict), label);
        assert.equal(applied(r.checked).moves?.c_open ?? 0, 0, `${label}: nothing overridden`);
    }
});

test('C-modified keeps what C-offen gains: a new place plausibly reached is booked where the report puts him – the lamp market for "the inn", the cellar with its rats, a known warren named by its id and the evidence', async () => {
    const lamp = { scene: null, expected: { 1: { standpoint: null } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'the lamp market', kind: 'site', parent: 'loc.ashbridge' } }, open: true, evidence: 'stood at the lamp market' }] };
    const a = await three(() => turn(U22.slice(0, 7), '*i walk over to the inn*', 'Alaric walked out of the hall and stood at the lamp market.', go('the inn', 'i walk over to the inn'), lamp));
    assert.equal(a.strict.o.state.scene.at, HALL);
    assert.equal(a.checked.o.state.scene.at, 'loc.ashbridge.the_lamp_market');
    assert.equal(world(a.checked.o), world(a.open.o));
    assert.deepEqual(mods(a.checked.o), ['kept']);
    hard(a.checked.o, lamp);
    const cellar = { scene: null, expected: { 1: { standpoint: null } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'the cellar', kind: 'interior', parent: HALL } }, evidence: 'went down the narrow steps into the cellar' },
        { seq: 2, type: 'creature.new', scene: null, ref: 'the rats', species: 'rat', anchor: 'rat', desc: ['two big rats'], count: 2, present: true, band: 'SHORT', life_stage: 'adult', population: 'independent', threat: true, evidence: 'Two big rats scuttled out from behind a barrel' }] };
    const b = await three(() => turn(U22.slice(0, 7), '*i head down to the cellar*', 'Alaric crossed the hall and went down the narrow steps into the cellar. Two big rats scuttled out from behind a barrel.',
        go('the cellar', 'i head down to the cellar', { relation: 'approach' }), cellar));
    assert.equal(b.checked.o.state.places[b.checked.o.state.scene.at]?.name, 'the cellar');
    assert.ok(b.checked.o.state.scene.present.some((id) => b.checked.o.state.entities[id]?.kind === 'creature'), 'the rats are with him in the cellar');
    assert.equal(world(b.checked.o), world(b.open.o));
    hard(b.checked.o, cellar);
    const RATS = { id: 'loc.glassmere.the_rat_warren_under_tanners_row', name: "the rat warren under Tanner's Row", kind: 'site', parent: GLASSMERE, realm: 'realm.caelreth', tags: [], by: 'reply', population: { anchor: 'rat', species: 'rat', levels: [1, 1] } };
    const chat = () => { const c = structuredClone(IN_BATH()); c.at(-1).extra.avereth.events.push({ t: 'place.created', d: { place: RATS } }); return c; };
    const warren = arrive(RATS.id, `He went down into ${RATS.name}`, { 1: { arrived: false } });
    const c = await three(() => turn(chat(), '*i leave the bath*', `He left the bath. He went down into ${RATS.name}.`, [{ seq: 1, type: 'go', to: null, relation: 'exit', quote: 'i leave the bath' }], warren));
    assert.equal(c.strict.o.state.scene.at, GLASSMERE);
    assert.equal(c.checked.o.state.scene.at, RATS.id);
    assert.deepEqual(mods(c.checked.o), ['kept']);
    hard(c.checked.o, warren);
});

test('C-modified R1: a known place the report gives by a wrong id – the .285 refusal stands where the evidence names no known place; the one known place it names is where he is; a word every shop shares is no evidence', async () => {
    // the fish market told, the physiker's id reported: C-offen books him into the physiker's shop
    const fish = arrive(PHYSIKER, 'stood among the gutting tables');
    const a = await three(() => turn(IN_BATH(), '*i walk over to the fish market*', 'He walked down to the fish market and stood among the gutting tables.', go('the fish market', 'i walk over to the fish market'), fish));
    assert.equal(a.open.o.state.scene.at, PHYSIKER);
    assert.equal(a.checked.o.state.scene.at, BATH);
    assert.equal(world(a.checked.o), world(a.strict.o));
    assert.deepEqual(rejectedRules(a.checked.o), rejectedRules(a.strict.o));
    assert.deepEqual(mods(a.checked.o), ['refused']);
    assert.ok(a.checked.o.record.end, 'the turn end tells where he is');
    // the lantern-stone seller's shop told, the physiker's id reported: "shop" is in both names, only the lantern seller is named
    const lamps = arrive(PHYSIKER, "stopped at the lantern-stone seller's shop");
    const b = await three(() => turn(IN_BATH(), '*i walk over to the lamp seller*', "He walked across the square and stopped at the lantern-stone seller's shop.", go('the lamp seller', 'i walk over to the lamp seller'), lamps));
    assert.equal(b.open.o.state.scene.at, PHYSIKER);
    assert.equal(b.checked.o.state.scene.at, LAMPS);
    assert.deepEqual(mods(b.checked.o), ['rebound']);
    assert.equal(places(b.checked.o), places(b.strict.o), 'no new place');
    held(b.checked.o);
    // the right id with evidence that speaks of it stands (as under C-offen)
    const right = arrive(PHYSIKER, "walked down Tanner's Row to the physiker's shop");
    const c = await three(() => turn(IN_BATH(), '*i walk over to the physiker*', "He walked down Tanner's Row to the physiker's shop.", go('the physiker', 'i walk over to the physiker'), right));
    for (const x of Object.values(c)) assert.equal(x.o.state.scene.at, PHYSIKER);
});

test('C-modified R1 (correction after the live runs, C2-s285b T127): a place named after a known place is no rival for its words – the known place by its id stands with evidence that names it', async () => {
    // "the bench outside the physiker's shop on Tanner's Row" holds every word of the physiker's own name; it took them all
    const BENCH = { id: 'loc.glassmere.the_bench_outside_the_physikers_shop_on_tanners_row', name: "the bench outside the physiker's shop on Tanner's Row", kind: 'site', parent: GLASSMERE, realm: 'realm.caelreth', tags: [], by: 'reply' };
    const chat = () => { const c = structuredClone(IN_BATH()); c.at(-1).extra.avereth.events.push({ t: 'place.created', d: { place: BENCH } }); return c; };
    const back = arrive(PHYSIKER, "crossed the lane into the physiker's shop");
    const a = await three(() => turn(chat(), '*i walk over to the bench*', "He crossed the lane into the physiker's shop.", go('the bench', 'i walk over to the bench'), back));
    assert.notEqual(a.strict.o.state.scene.at, PHYSIKER, '.285 refuses the end');
    assert.equal(a.open.o.state.scene.at, PHYSIKER);
    assert.equal(a.checked.o.state.scene.at, PHYSIKER, 'the evidence names the physiker: the bench takes none of its words');
    assert.deepEqual(mods(a.checked.o), ['kept']);
});

test('C-modified R1 v3 (offline candidate after the live runs): a known place he has been at is a revisit by its id – no word evidence asked; a place known by report alone still needs it', async () => {
    // the Guild hall, where he registered (no report-only mark): its id with evidence that never names it stands as under C-offen
    // (v1/v2 refused it – the trade-off: a wrong id of a place he has been at is no longer caught; none in the 363 recorded arrival turns)
    const HALL_G = 'loc.glassmere.guild_hall';
    const back = arrive(HALL_G, 'stood under the lamps by the door');
    const a = await three(() => turn(IN_BATH(), '*i walk over to the fish market*', 'He walked over and stood under the lamps by the door.', go('the fish market', 'i walk over to the fish market'), back));
    assert.equal(a.strict.o.state.scene.at, BATH, '.285 refuses the end');
    assert.equal(a.open.o.state.scene.at, HALL_G);
    assert.equal(a.checked.o.state.scene.at, HALL_G);
    assert.deepEqual(mods(a.checked.o), ['kept']);
    // the physiker, known by report alone (the clerk told of it): the wrong-id case of the fish market stays refused (R1 test above)
    assert.equal(a.strict.o.state.places[PHYSIKER].known, 'reported');
});

test('C-modified R2: a known place reported again under a near name is that place (no second id) – where his step names it; another place of a shared word is not', async () => {
    const near = arrive({ new: { name: "Tanner's Row physiker", kind: 'site', parent: GLASSMERE } }, "walked up to the physiker on Tanner's Row");
    const a = await three(() => turn(IN_BATH(), "*i walk up to the physiker on Tanner's Row*", "He walked up to the physiker on Tanner's Row.", go("the physiker on Tanner's Row", "i walk up to the physiker on Tanner's Row", { relation: 'approach' }), near));
    assert.equal(a.open.o.state.scene.at, 'loc.glassmere.tanners_row_physiker', 'C-offen makes a second physiker');
    assert.equal(places(a.open.o), places(a.strict.o) + 1);
    assert.equal(a.checked.o.state.scene.at, PHYSIKER);
    assert.equal(places(a.checked.o), places(a.strict.o), 'no new place');
    assert.deepEqual(mods(a.checked.o), ['revisit']);
    held(a.checked.o);
    // a new shop of its own beside the known ones ("shop" alone ties it to none): booked as new, as under C-offen
    const other = arrive({ new: { name: "the cooper's shop", kind: 'site', parent: GLASSMERE } }, "stopped at the cooper's shop");
    const b = await three(() => turn(IN_BATH(), "*i walk over to the cooper's shop*", "He walked across the square and stopped at the cooper's shop.", go("the cooper's shop", "i walk over to the cooper's shop", { relation: 'approach' }), other));
    assert.equal(b.checked.o.state.scene.at, b.open.o.state.scene.at);
    assert.equal(b.checked.o.state.places[b.checked.o.state.scene.at]?.name, "the cooper's shop");
});

test('C-modified keeps the mechanics and his sovereignty: a barred threshold, a closed business, a question (no_go), a step waiting for its prerequisite – the same world as .285', async () => {
    const den = await turn(U25.slice(0, 21), U25[21], proseOf(U25[22], 1), null, archivedReport(U25[22], 1));
    const IN = `${den.o.state.scene.at}.wolf_den_interior`;
    const inside = { scene: null, expected: {}, deltas: [{ seq: 1, type: 'arrive', at: IN, evidence: 'squeezed past the slab into the dark of the den' }] };
    const a = await three(() => turn(den.t.chat, '*i go into the den*', 'He squeezed past the slab into the dark of the den.', [{ seq: 1, type: 'go', to: IN, quote: 'i go into the den' }], inside));
    assert.equal(world(a.checked.o), world(a.strict.o));
    const late = structuredClone(IN_BATH());
    late.at(-1).extra.avereth.events.push({ t: 'time.advanced', d: { minutes: 600, why: 'test' } });
    const SHOP = { scene: null, expected: { 1: { minutes: 10, done: true } }, deltas: [{ seq: 1, type: 'arrive', at: PHYSIKER, evidence: "He pushed open the physiker's door and stepped inside" }] };
    const LOOK = { seq: 1, type: 'activity', kind: 'search', what: 'a merchant to sell my loot to', minutes: null, until: null, quote: 'i look for a merchant to sell my loot to' };
    const b = await three(() => turn(late, '*i look for a merchant to sell my loot to*', "He walked down Tanner's Row. He pushed open the physiker's door and stepped inside.", [LOOK], SHOP));
    assert.equal(world(b.checked.o), world(b.strict.o), 'the closed business bars him');
    const report = { scene: null, expected: {}, deltas: [{ seq: 1, type: 'arrive', at: PHYSIKER, evidence: "He pushed open the physiker's door" }] };
    const q = await three(() => turn(IN_BATH(), '*where can i find a merchant here?*', "The worker pointed down Tanner's Row. He pushed open the physiker's door and stepped inside.", [], report));
    assert.ok(rejectedRules(q.checked.o).includes('arrive:no_go'));
    assert.equal(world(q.checked.o), world(q.strict.o));
    const toPhysiker = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: PHYSIKER, evidence: "pushed open the physiker's door and went in" }] };
    const w = await three(() => turn(IN_BATH(), "*once the worker brings my boots i walk up to the physiker's door*", "Alaric did not wait for his boots. He walked barefoot down Tanner's Row, pushed open the physiker's door and went in.",
        [{ seq: 1, type: 'go', to: PHYSIKER, relation: 'approach', after: 'the worker brings my boots', quote: "once the worker brings my boots i walk up to the physiker's door" }], toPhysiker));
    assert.deepEqual(w.checked.o.record.end.missed.map((m) => m.cls), ['condition']);
    assert.equal(world(w.checked.o), world(w.strict.o));
});
