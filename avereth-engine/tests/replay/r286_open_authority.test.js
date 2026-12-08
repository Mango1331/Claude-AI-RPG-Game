// .286 the open movement authority (content/rules.json movement.authority "open", world.js opensEnd; tested as variant C of the
// A/B/C, ABC2 and OPT comparisons, branch experiment/abc2-reise, main: recherche/AVERETH_OPT_REISEKONTINUITAET.md). It differs
// from the strict rule of .285 only where .285 refuses a reported arrival of his own movement step for the end it took; there
// .286 books it where the report puts him and keeps the check as diagnosis (extract.applied c_open). Everything else is the
// strict rule's, byte for byte: place identity and duplicates, one new place per step, his own limit (an approach the planner
// chose), mechanical obstacles (a barred threshold, a closed business), Dungeon parts and gates, PULSE halts, a step's own
// condition (after, guide) and his sovereignty (no step of his own: no_go). Each case runs the same turn under both rules over
// the full data path.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import {
    content, loadChat, playTurn, observe, archivedAnswers, archivedReport, proseOf,
    assertAK1, assertAK2, assertAK3, assertAK4, PLAN, EXTRACT,
} from '../helpers/movement_chain.js';
import { foldChat } from '../../src/host.js';

const U25 = loadChat(new URL('./movement/user25_284.jsonl.gz', import.meta.url));
const U24 = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user24_originals.json.gz', import.meta.url)))).chat.slice(1);
const U22 = loadChat(new URL('../v4/fixtures/user22_277.jsonl.gz', import.meta.url));
const U17 = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./location/user17.json.gz', import.meta.url))));
const HABITAT = 'realm.valedorn_crown.the_wooded_bends_of_the_millbrook_road_east_of_alderwatch';
const GLASSMERE = 'loc.glassmere';
const BATH = 'loc.glassmere.bathhouse_by_the_old_laundry_weir';
const PHYSIKER = 'loc.glassmere.physikers_shop_on_tanners_row';
const CATACOMBS = 'loc.old_crown_catacombs';
const HALL = 'loc.ashbridge.guild_hall';
const ONE_CALL = { plan: ['plan'], extract: ['extract'] };

/** Run fn under a movement policy of this content ("open" is the product's since .286, "strict" the rule of .285). */
async function under(policy, fn) {
    const before = content.rules.movement;
    content.rules.movement = { ...(before || {}), authority: policy };
    try { return await fn(); } finally { content.rules.movement = before; }
}
const both = async (fn) => ({ strict: await under('strict', fn), open: await under('open', fn) });
const hard = (o, report, opts = {}) => { assertAK1(o, opts); assertAK2(o); assertAK3(o, report); assertAK4(o, report); };
const rejectedRules = (o) => (o.record?.rejected || []).map((x) => `${x.type}:${x.rule}`);
const applied = (o) => (o.record?.events || []).find((e) => e.t === 'extract.applied')?.d || {};
const turn = async (chat, player, prose, commands, report) => {
    const t = await playTurn(chat, player, prose, { plan: commands ? [PLAN(commands)] : null, extract: [EXTRACT(report)] });
    return { t, o: await observe(t.chat, t.x) };
};
/** The world a turn leaves, without the diagnosis (extract.applied) and timing. */
const world = (o) => JSON.stringify({ at: o.state.scene.at, places: o.state.places, links: o.state.links, present: o.state.scene.present, features: o.state.features, threads: o.state.threads });

test('.286 policy: the product ships movement.authority "open"; any other value is the strict rule of .285', () => {
    assert.equal(content.rules.movement?.authority, 'open');
});

test('.286 identity: where .285 books every arrival, .286 is the same world – User25 den (A1a), User24 physiker (A4), User17 catacombs M17–M22 (A9), User22 counter (A5)', async () => {
    const chains = [
        ['U25 M21/M22', () => turn(U25.slice(0, 21), U25[21], proseOf(U25[22], 1), null, archivedReport(U25[22], 1)), (t) => playTurn(U25.slice(0, 21), U25[21], proseOf(U25[22], 1), { extract: archivedAnswers(U25[22], 1) })],
        ['U24 M61/M62', null, () => playTurn(U24.slice(0, 61), U24[61], U24[62].mes, { extract: archivedAnswers(U24[62]) })],
        ['U22 M7/M8', null, () => playTurn(U22.slice(0, 7), U22[7], U22[8].mes, { extract: archivedAnswers(U22[8]) })],
    ];
    for (const [label, , play] of chains) {
        const r = await both(async () => { const t = await play(); return observe(t.chat, t.x); });
        assert.equal(world(r.open), world(r.strict), label);
        assert.deepEqual(rejectedRules(r.open), rejectedRules(r.strict), label);
        assert.equal(applied(r.open).moves?.c_open ?? 0, 0, `${label}: nothing overridden`);
    }
    // the archived User17 chain into the catacombs: gate by its names, first section, no second chapel
    const ans = (i) => U17.answers[i].map((x) => ({ purpose: x.purpose, content: x.content }));
    const chain = async () => {
        let chat = U17.messages.slice(0, 17);
        for (const [u, x] of [[17, 18], [19, 20], [21, 22]]) chat = (await playTurn(chat, U17.messages[u], U17.messages[x].mes, { plan: ans(u), extract: ans(x) })).chat;
        return foldChat(chat).state;
    };
    const r = await both(chain);
    assert.equal(r.open.scene.at, `${CATACOMBS}.l1_s1`);
    assert.equal(JSON.stringify(r.open.places), JSON.stringify(r.strict.places), 'U17: the same place book (no second chapel)');
});

test('.286 open: an arrival .285 refuses for its end is booked where the report puts him, the check kept as diagnosis – the lamp market for "the inn", the rat warren he went out to; Arch-Paket 2: the cellar he went into is the hall under both rules', async () => {
    const lamp = { scene: null, expected: { 1: { standpoint: null } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'the lamp market', kind: 'site', parent: 'loc.ashbridge' } }, open: true, evidence: 'stood at the lamp market' }] };
    const a = await both(() => turn(U22.slice(0, 7), '*i walk over to the inn*', 'Alaric walked out of the hall and stood at the lamp market.', [{ seq: 1, type: 'go', to: { scene: 'the inn' }, quote: 'i walk over to the inn' }], lamp));
    assert.equal(a.strict.o.state.scene.at, HALL);
    assert.equal(a.open.o.state.scene.at, 'loc.ashbridge.the_lamp_market');
    assert.deepEqual(applied(a.open.o).c_open.map((x) => x.cls), ['area']);
    assert.ok(!rejectedRules(a.open.o).some((r) => r.startsWith('arrive:')));
    hard(a.open.o, lamp);
    const CELLAR = { new: { name: 'the cellar', kind: 'interior', parent: HALL } };
    const cellar = { scene: null, expected: { 1: { standpoint: null } }, deltas: [{ seq: 1, type: 'arrive', at: CELLAR, evidence: 'went down the narrow steps into the cellar' },
        { seq: 2, type: 'creature.new', scene: null, ref: 'the rats', species: 'rat', anchor: 'rat', desc: ['two big rats'], count: 2, present: true, band: 'SHORT', life_stage: 'adult', population: 'independent', threat: true, evidence: 'Two big rats scuttled out from behind a barrel' }] };
    const down = (relation) => both(() => turn(U22.slice(0, 7), '*i head down to the cellar*', 'Alaric crossed the hall and went down the narrow steps into the cellar. Two big rats scuttled out from behind a barrel.',
        [{ seq: 1, type: 'go', to: { scene: 'the cellar' }, ...(relation ? { relation } : {}), quote: 'i head down to the cellar' }], cellar));
    // .286: the cellar (form of before) booked under the open authority with the rats, its limit the diagnosis; the approach the
    // planner chose stopped at its limit under both rules. Arch-Paket 2 (Fachplan §13.3.3, §13.8): the cellar is the hall's
    // told inside – under both rules and both forms he is in the hall with the rats, no room is made, nothing is missed
    for (const relation of [null, 'approach']) {
        const b = await down(relation);
        for (const [policy, x] of Object.entries(b)) {
            assert.equal(x.o.state.scene.at, HALL, `${policy} ${relation}`);
            assert.ok(!Object.values(x.o.state.places).some((p) => p.name === 'the cellar'), `${policy} ${relation}: no cellar of its own`);
            assert.deepEqual(x.o.record.end?.missed ?? [], [], `${policy} ${relation}`);
        }
        assert.ok(b.open.o.state.scene.present.some((id) => b.open.o.state.entities[id]?.kind === 'creature'), `${relation}: the rats are with him, where the story has them`);
        assert.equal(applied(b.open.o).c_open?.length ?? 0, 0, `${relation}: nothing to diagnose`);
        assert.equal(world(b.open.o), world(b.strict.o), String(relation));
        hard(b.open.o, cellar);
    }
    const RATS = { id: 'loc.glassmere.the_rat_warren_under_tanners_row', name: "the rat warren under Tanner's Row", kind: 'site', parent: GLASSMERE, realm: 'realm.caelreth', tags: [], by: 'reply', population: { anchor: 'rat', species: 'rat', levels: [1, 1] } };
    const chat = () => { const c = structuredClone(U24.slice(0, 61)); c.at(-1).extra.avereth.events.push({ t: 'place.created', d: { place: RATS } }); return c; };
    const warren = { scene: null, expected: { 1: { arrived: false } }, deltas: [{ seq: 1, type: 'arrive', at: RATS.id, evidence: `He went down into ${RATS.name}` }] };
    const c = await both(() => turn(chat(), '*i leave the bath*', `He left the bath. He went down into ${RATS.name}.`, [{ seq: 1, type: 'go', to: null, relation: 'exit', quote: 'i leave the bath' }], warren));
    assert.equal(c.strict.o.state.scene.at, GLASSMERE);
    assert.equal(c.open.o.state.scene.at, RATS.id);
    hard(c.open.o, warren);
});

test('.286 revisit: a place he knows, reported again by its id or by its own name, is the same place under both policies – no new place', async () => {
    const first = await turn(U24.slice(0, 61), U24[61], U24[62].mes, null, archivedReport(U24[62]));
    assert.equal(first.o.state.scene.at, PHYSIKER);
    const out = await turn(first.t.chat, '*i step out into Glassmere*', 'He stepped out of the shop into the streets of Glassmere.', [{ seq: 1, type: 'go', to: GLASSMERE, quote: 'i step out into Glassmere' }],
        { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: GLASSMERE, evidence: 'He stepped out of the shop into the streets of Glassmere' }] });
    assert.equal(out.o.state.scene.at, GLASSMERE);
    const known = Object.keys(out.o.state.places).length;
    for (const at of [PHYSIKER, { new: { name: out.o.state.places[PHYSIKER].name, kind: 'site', parent: GLASSMERE } }]) {
        const back = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at, evidence: "He went back into the physiker's shop" }] };
        const r = await both(() => turn(out.t.chat, "*i go back to the physiker's shop*", "He went back into the physiker's shop.", [{ seq: 1, type: 'go', to: PHYSIKER, quote: "i go back to the physiker's shop" }], back));
        for (const [policy, x] of Object.entries(r)) {
            assert.equal(x.o.state.scene.at, PHYSIKER, `${policy} ${JSON.stringify(at)}`);
            assert.equal(Object.keys(x.o.state.places).length, known, `${policy}: no new place`);
        }
    }
});

test('.286 keeps the mechanics: an obstacle\'s state (Arch-Paket 2: the den\'s slab, no barred room), a closed business, a Dungeon side way, the PULSE road halt – the same refusal and the same world under both policies', async () => {
    // the slab of the den (User25): .286 the way into the den's interior was barred (T4, blocked). Arch-Paket 2 (Fachplan
    // §13.3.3, §13.8): the den has a told inside and no interior place; the slab stays an obstacle with a check that only his
    // attempt passes (movement_chain T9/A1c) – a told squeeze past it changes nothing, under both rules
    const den = await turn(U25.slice(0, 21), U25[21], proseOf(U25[22], 1), null, archivedReport(U25[22], 1));
    const inside = { scene: null, expected: {}, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'the dark of the den', kind: 'interior', parent: den.o.state.scene.at } }, evidence: 'squeezed past the slab into the dark of the den' }] };
    const a = await both(() => turn(den.t.chat, '*i go into the den*', 'He squeezed past the slab into the dark of the den.', [], inside));
    for (const x of Object.values(a)) {
        assert.equal(x.o.state.scene.at, den.o.state.scene.at, 'in the den');
        assert.equal(x.o.state.features['feat.1'].status, 'active', 'the slab stays as it was');
    }
    assert.equal(world(a.open.o), world(a.strict.o));
    assert.deepEqual(a.open.o.record.end?.missed ?? [], []);
    // the physiker's shop is closed in the evening: his search for a trade does not end in it
    const late = structuredClone(U24.slice(0, 61));
    late.at(-1).extra.avereth.events.push({ t: 'time.advanced', d: { minutes: 600, why: 'test' } });
    const SHOP = { scene: null, expected: { 1: { minutes: 10, done: true } }, deltas: [{ seq: 1, type: 'arrive', at: PHYSIKER, evidence: "He pushed open the physiker's door and stepped inside" }] };
    const LOOK = { seq: 1, type: 'activity', kind: 'search', what: 'a merchant to sell my loot to', minutes: null, until: null, quote: 'i look for a merchant to sell my loot to' };
    const b = await both(() => turn(late, '*i look for a merchant to sell my loot to*', "He walked down Tanner's Row. He pushed open the physiker's door and stepped inside.", [LOOK], SHOP));
    assert.notEqual(b.strict.o.state.scene.at, PHYSIKER);
    assert.equal(world(b.open.o), world(b.strict.o), 'the closed business bars him under the open authority as well');
    // a side way into the catacombs from a foreign halt: a real halt, the passage refused (dungeon_way)
    const prose = 'Alaric turned off the track to shelter in the old watchtower on the ridge, still a good mile short of the catacombs. He went down into the watchtower cellar. A crack in the flagstones opened onto a burial vault, part of the catacombs below.';
    const side = { expected: { 1: { arrived: false } }, deltas: [
        { seq: 1, type: 'arrive', at: { new: { name: 'the old watchtower on the ridge', kind: 'site', parent: 'realm.valedorn_crown' } }, open: false, evidence: 'turned off the track to shelter in the old watchtower on the ridge' },
        { seq: 2, type: 'arrive', at: { new: { name: 'the watchtower cellar', kind: 'interior', parent: { new: 'the old watchtower on the ridge' } } }, evidence: 'He went down into the watchtower cellar' },
        { seq: 3, type: 'passage', from: { new: 'the watchtower cellar' }, to: { new: { name: 'a burial vault', kind: 'interior', parent: CATACOMBS } }, name: 'a crack in the flagstones', dir: 'down', hidden: null, one_way: null, feature: null }] };
    const plan = U17.answers[17].map((x) => ({ purpose: x.purpose, content: x.content }));
    const c = await both(async () => { const t = await playTurn(U17.messages.slice(0, 17), U17.messages[17], prose, { plan, extract: [EXTRACT(side)] }); return observe(t.chat, t.x); });
    for (const x of Object.values(c)) assert.ok(rejectedRules(x).includes('passage:dungeon_way'));
    assert.equal(world(c.open), world(c.strict));
    assert.ok(!Object.values(c.open.state.places).some((p) => /burial vault/i.test(p.name)));
    // PULSE: a halt on the road to the wooded bends stops him short of them; the reply's arrival there is refused (road_halt)
    const prose2 = 'Alaric left the guild hall and walked out along the Millbrook road. Half a mile on, two grey wolves came out of the ditch and blocked the road. He drove them off and by midday came to the wooded bends.';
    const wolves = { type: 'creature.new', ref: 'the wolves', species: 'wolf', anchor: 'wolf', desc: ['two grey wolves'], count: 2, present: true, band: 'MEDIUM', life_stage: 'adult', population: 'independent', threat: true, evidence: 'two grey wolves came out of the ditch' };
    const arrived = { scene: 'loc.alderwatch.guild_hall', expected: { 1: { arrived: true } }, deltas: [{ seq: 1, ...wolves }, { seq: 2, type: 'arrive', at: HABITAT, evidence: 'by midday came to the wooded bends' }] };
    const force = content.rules.pulse.force;
    content.rules.pulse.force = { open: true, kind: 'danger' };
    let d;
    try { d = await both(() => turn(U25.slice(0, 15), '*i walk out to the wooded bends*', prose2, [{ seq: 1, type: 'go', to: HABITAT, quote: 'i walk out to the wooded bends' }], arrived)); }
    finally { content.rules.pulse.force = force; }
    for (const x of Object.values(d)) { assert.equal(x.o.state.scene.at, 'realm.valedorn_crown', 'stopped on the road'); assert.ok(rejectedRules(x.o).includes('arrive:road_halt')); }
    assert.equal(world(d.open.o), world(d.strict.o));
});

test('.286 keeps his sovereignty: a question is no step (no_go), a step that waits for its prerequisite does not arrive without it (condition) – the same under both policies', async () => {
    const report = { scene: null, expected: {}, deltas: [{ seq: 1, type: 'arrive', at: PHYSIKER, evidence: 'He pushed open the physiker\'s door' }] };
    const q = await both(() => turn(U24.slice(0, 61), '*where can i find a merchant here?*', 'The worker pointed down Tanner\'s Row. He pushed open the physiker\'s door and stepped inside.', [], report));
    for (const x of Object.values(q)) { assert.equal(x.o.state.scene.at, BATH); assert.ok(rejectedRules(x.o).includes('arrive:no_go')); }
    assert.equal(world(q.open.o), world(q.strict.o));
    const toPhysiker = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: PHYSIKER, evidence: "pushed open the physiker's door and went in" }] };
    const w = await both(() => turn(U24.slice(0, 61), "*once the worker brings my boots i walk up to the physiker's door*", "Alaric did not wait for his boots. He walked barefoot down Tanner's Row, pushed open the physiker's door and went in.",
        [{ seq: 1, type: 'go', to: PHYSIKER, relation: 'approach', after: 'the worker brings my boots', quote: "once the worker brings my boots i walk up to the physiker's door" }], toPhysiker));
    for (const x of Object.values(w)) {
        assert.equal(x.o.state.scene.at, BATH, 'he waited for his boots: no arrival without them');
        assert.deepEqual(x.o.record.end.missed.map((m) => m.cls), ['condition']);
    }
    // an end the condition refuses after all is no override (review K4, finding 8): nothing counted as opened
    assert.equal(applied(w.open.o).c_open, undefined);
    assert.equal(applied(w.open.o).moves?.c_open, undefined);
    assert.equal(world(w.open.o), world(w.strict.o));
    hard(w.open.o, toPhysiker);
});
