// .286 the open movement authority (content/rules.json movement.authority "open", world.js opensEnd; tested as variant C of the
// A/B/C, ABC2 and OPT comparisons, branch experiment/abc2-reise, main: recherche/AVERETH_OPT_REISEKONTINUITAET.md). It differs
// from the strict rule of .285 only where .285 refuses a reported arrival of his own movement step for the end it took; there
// .286 books it where the report puts him and keeps the check as diagnosis (extract.applied c_open). Everything else is the
// strict rule's, byte for byte: place identity and duplicates, one new place per step, his own limit (an approach the planner
// chose), mechanical obstacles (a barred threshold, a closed business), Dungeon parts and gates, PULSE halts, a step's own
// condition (after, guide) and his sovereignty (no step of his own: no_go). Each case runs the same turn under both rules over
// the full data path.
// Arch-P5 (Einzelabgleich der Replay-Testklasse, Fachplan §13.8 „Strict/Open-Schalter: entfernen“): the switch and its
// rules.json entry are gone (no source read it since Arch-P3/4), and with them the arrival end checks both policies shared
// (§13.4.1: an authorized way arrives by default; a halt is the report's). Removed here (B): the policy value, the world
// identity of both policies (User25 den, User24 physiker, User17 catacombs, User22 counter), the open end of an arrival
// .285 refused and the revisit under both policies. Kept, under the one rule (P and his sovereignty, §13.1, §13.8): the
// obstacle's state, the closed business, the Dungeon side way, the PULSE road halt, a question that is no step. The rule
// names of the old refusals (dungeon_way, road_halt, no_go) are no longer asserted: the engine books nothing there.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import {
    content, loadChat, playTurn, observe, archivedReport, proseOf, PLAN, EXTRACT,
} from '../helpers/movement_chain.js';

const U25 = loadChat(new URL('./movement/user25_284.jsonl.gz', import.meta.url));
const U24 = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user24_originals.json.gz', import.meta.url)))).chat.slice(1);
const U17 = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./location/user17.json.gz', import.meta.url))));
const HABITAT = 'realm.valedorn_crown.the_wooded_bends_of_the_millbrook_road_east_of_alderwatch';
const BATH = 'loc.glassmere.bathhouse_by_the_old_laundry_weir';
const PHYSIKER = 'loc.glassmere.physikers_shop_on_tanners_row';
const CATACOMBS = 'loc.old_crown_catacombs';
const turn = async (chat, player, prose, commands, report) => {
    const t = await playTurn(chat, player, prose, { plan: commands ? [PLAN(commands)] : null, extract: [EXTRACT(report)] });
    return { t, o: await observe(t.chat, t.x) };
};

test('mechanics under the one rule: an obstacle\'s state (the den\'s slab), a closed business, a Dungeon side way, the PULSE road halt', async () => {
    // the slab of the den (User25): the den has a told inside and no interior place; the slab stays an obstacle with a check
    // that only his attempt passes (movement_chain T9/A1c) – a told squeeze past it changes nothing
    const den = await turn(U25.slice(0, 21), U25[21], proseOf(U25[22], 1), null, archivedReport(U25[22], 1));
    const inside = { scene: null, expected: {}, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'the dark of the den', kind: 'interior', parent: den.o.state.scene.at } }, evidence: 'squeezed past the slab into the dark of the den' }] };
    const a = await turn(den.t.chat, '*i go into the den*', 'He squeezed past the slab into the dark of the den.', [], inside);
    assert.equal(a.o.state.scene.at, den.o.state.scene.at, 'in the den');
    assert.equal(a.o.state.features['feat.1'].status, 'active', 'the slab stays as it was');
    // the physiker's shop is closed in the evening: his search for a trade does not end in it
    const late = structuredClone(U24.slice(0, 61));
    late.at(-1).extra.avereth.events.push({ t: 'time.advanced', d: { minutes: 600, why: 'test' } });
    const SHOP = { scene: null, expected: { 1: { minutes: 10, done: true } }, deltas: [{ seq: 1, type: 'arrive', at: PHYSIKER, evidence: "He pushed open the physiker's door and stepped inside" }] };
    const LOOK = { seq: 1, type: 'activity', kind: 'search', what: 'a merchant to sell my loot to', minutes: null, until: null, quote: 'i look for a merchant to sell my loot to' };
    const b = await turn(late, '*i look for a merchant to sell my loot to*', "He walked down Tanner's Row. He pushed open the physiker's door and stepped inside.", [LOOK], SHOP);
    assert.notEqual(b.o.state.scene.at, PHYSIKER, 'the closed business bars him');
    // a side way into the catacombs from a halt on the way: nothing of the Dungeon is made by the story
    const prose = 'Alaric turned off the track to shelter in the old watchtower on the ridge, still a good mile short of the catacombs. He went down into the watchtower cellar. A crack in the flagstones opened onto a burial vault, part of the catacombs below.';
    const side = { expected: { 1: { arrived: false } }, deltas: [
        { seq: 1, type: 'arrive', at: { new: { name: 'the old watchtower on the ridge', kind: 'site', parent: 'realm.valedorn_crown' } }, open: false, evidence: 'turned off the track to shelter in the old watchtower on the ridge' },
        { seq: 2, type: 'arrive', at: { new: { name: 'the watchtower cellar', kind: 'interior', parent: { new: 'the old watchtower on the ridge' } } }, evidence: 'He went down into the watchtower cellar' },
        { seq: 3, type: 'passage', from: { new: 'the watchtower cellar' }, to: { new: { name: 'a burial vault', kind: 'interior', parent: CATACOMBS } }, name: 'a crack in the flagstones', dir: 'down', hidden: null, one_way: null, feature: null }] };
    const plan = U17.answers[17].map((x) => ({ purpose: x.purpose, content: x.content }));
    const t = await playTurn(U17.messages.slice(0, 17), U17.messages[17], prose, { plan, extract: [EXTRACT(side)] });
    const c = await observe(t.chat, t.x);
    assert.ok(!Object.values(c.state.places).some((p) => /burial vault/i.test(p.name)), 'no vault of the Dungeon');
    assert.ok(!Object.keys(c.state.places).some((id) => id.startsWith(CATACOMBS + '.')), 'no part of the Dungeon');
    assert.ok(!String(c.state.scene.at).startsWith(CATACOMBS), 'not in the catacombs');
    assert.ok(!(c.record?.events || []).some((e) => ['dungeon.part', 'coin.changed'].includes(e.t)));
    // PULSE: a halt on the road to the wooded bends stops him short of them, whatever the reply tells
    const prose2 = 'Alaric left the guild hall and walked out along the Millbrook road. Half a mile on, two grey wolves came out of the ditch and blocked the road. He drove them off and by midday came to the wooded bends.';
    const wolves = { type: 'creature.new', ref: 'the wolves', species: 'wolf', anchor: 'wolf', desc: ['two grey wolves'], count: 2, present: true, band: 'MEDIUM', life_stage: 'adult', population: 'independent', threat: true, evidence: 'two grey wolves came out of the ditch' };
    const arrived = { scene: 'loc.alderwatch.guild_hall', expected: { 1: { arrived: true } }, deltas: [{ seq: 1, ...wolves }, { seq: 2, type: 'arrive', at: HABITAT, evidence: 'by midday came to the wooded bends' }] };
    const force = content.rules.pulse.force;
    content.rules.pulse.force = { open: true, kind: 'danger' };
    let d;
    try { d = await turn(U25.slice(0, 15), '*i walk out to the wooded bends*', prose2, [{ seq: 1, type: 'go', to: HABITAT, quote: 'i walk out to the wooded bends' }], arrived); }
    finally { content.rules.pulse.force = force; }
    assert.equal(d.o.state.scene.at, 'realm.valedorn_crown', 'stopped on the road');
});

test('his sovereignty under the one rule: a question is no step; a way with a condition the report leaves unanswered arrives by default (§13.4.2: a V slip, no P step)', async () => {
    const report = { scene: null, expected: {}, deltas: [{ seq: 1, type: 'arrive', at: PHYSIKER, evidence: 'He pushed open the physiker\'s door' }] };
    const q = await turn(U24.slice(0, 61), '*where can i find a merchant here?*', 'The worker pointed down Tanner\'s Row. He pushed open the physiker\'s door and stepped inside.', [], report);
    assert.equal(q.o.state.scene.at, BATH, 'a question takes him nowhere');
    assert.ok(!(q.o.record?.events || []).some((e) => ['coin.changed', 'transaction.completed', 'object.moved'].includes(e.t)));
    // Arch-P3 (§13.4.2, last point): a way that waits for someone not of his party is an open way; the report's halt says the
    // condition was missed. The old answer here reports him arrived (no halt): the default arrival stands, a V slip the next
    // turn or a swipe corrects; until Arch-P3 the condition check kept him in the bath (record.end.missed "condition").
    const toPhysiker = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: PHYSIKER, evidence: "pushed open the physiker's door and went in" }] };
    const step = [{ seq: 1, type: 'go', to: PHYSIKER, relation: 'approach', after: 'the worker brings my boots', quote: "once the worker brings my boots i walk up to the physiker's door" }];
    const w = await turn(U24.slice(0, 61), "*once the worker brings my boots i walk up to the physiker's door*", "Alaric did not wait for his boots. He walked barefoot down Tanner's Row, pushed open the physiker's door and went in.", step, toPhysiker);
    assert.ok(!(w.o.record?.events || []).some((e) => ['coin.changed', 'transaction.completed', 'object.moved'].includes(e.t)), 'no P step of his');
    // with the halt the condition missed, he stays in the bath
    const halted = await turn(U24.slice(0, 61), "*once the worker brings my boots i walk up to the physiker's door*", 'Alaric waited, but the worker did not come back with his boots.', step, [JSON.stringify({ type: 'halt', step: 1 }), JSON.stringify({ type: 'answer', step: '1' })].join('\n'));
    assert.equal(halted.o.state.scene.at, BATH, 'the condition missed: no arrival');
});
