// User30 .289 AP4 (A4 + B2; C30-03, C30-05, C30-12/19, C30-25; GPT-Gegenreview A4/B2): populations, groups and the hunt.
// testrun_10b/user-20261213-083903-288 (main): M112 the reply's "boar sounder" ×4 (two young pigs and two grown sows) was
// booked as four adult Level-1 "boar sounders" of no population (familyOf took the collective "sounder" as the kind), so the
// two sows killed in M113 counted 0 of 2 (M114); M143–M157 every hunt search made one goblin, the three survivors of M146
// had no habitat and the next three searches made three new goblins. User decisions: collective names are the kind's
// (species, family, population, group and individual kept apart); a narrated mixed group is booked by its ages; a
// successful hunt finds one animal or a whole group as the kind lives, never sized by the contract's remaining need; those
// that fled keep their identity and are found again; stronger foes come naturally (the population's window, the existing
// variation of Content #7, a search that seeks stronger prey) – never by Alaric's level, never guaranteed.
// The turns are rebuilt on the User30 campaign (tests/v4/fixtures/user30_288.json.gz) with the recorded planner and
// extractor answers.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { Chat4 } from './harness.js';
import { say } from './patch8_lib.js';
import { rec, foldChat } from '../../src/host.js';
import { prepareGenerationAsync, onEditedV4 } from '../../src/v4/runtime.js';
import { applyEvent } from '../../src/state.js';
import { Dice } from '../../src/rng.js';
import { validateState } from '../../src/validate.js';
import { toJsonLines } from '../../tools/extract_adapter.mjs';
import * as domain from '../../src/v4/domain.js';
import * as population from '../../src/v4/population.js';
import * as quarry from '../../src/v4/quarry.js';
import { huntWhyNot } from '../../src/v4/guild.js';

const content = await loadProductContent();
const chat = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user30_288.json.gz', import.meta.url)))).chat;
const ORCHARD = 'loc.alderwatch.umland.the_cider_orchards_and_wood_edge_at_hollowbrook_hamlet_half_a_day_northeast_of_alderwatch';
const FORD = 'loc.alderwatch.umland.the_mill_ford_on_the_alder_water_an_hour_downstream_of_alderwatch';
const L = (...xs) => xs.map((x) => JSON.stringify(x)).join('\n');
const memberSpecies = domain.memberSpecies ?? ((c, x) => x);

/** The campaign as recorded before message n (its events folded as they were). */
function at(n) {
    const g = new Chat4(content, { planner: true });
    g.chat = chat.slice(0, n).map((m) => structuredClone(m));
    const ask = g.llm;
    g.llm = async (req) => (req.purpose.startsWith('plan') ? g.plans.shift() ?? null : ask(req));
    return g;
}
/** Message n (a player message) again on this build, with the planner's recorded commands. */
async function player(g, n, text = chat[n].mes) {
    const plan = rec(chat[n]).events.find((e) => e.t === 'cmd.interpreted')?.d.commands || [];
    return say(g, text, ...plan.map(({ seq, ...c }) => ({ ...c, quote: c.quote && text.includes(c.quote) ? c.quote : text.replace(/^\*|\*$/g, '') })));
}
/** Message n (a reply) again on this build, with the extractor's recorded answer. */
const replyOf = (g, n) => g.reply(chat[n].mes, toJsonLines(JSON.stringify(rec(chat[n]).extraction.raw)));
const userRecord = (g) => rec(g.chat.findLast((m) => m.is_user));
const created = (r) => r.events.filter((e) => e.t === 'entity.created').map((e) => e.d.entity.id);
const rules = (r) => (r.record.rejected || r.record.extraction?.rejected || []).map((x) => x.rule);
async function withGroups(groups, fn) {
    const was = content.monsters.hunt_groups;
    content.monsters.hunt_groups = { ...(was || {}), ...groups };
    try { return await fn(); } finally { content.monsters.hunt_groups = was; }
}

test('C30-03 collective names: a sounder, pack or band is the group, never the kind (family, member species); counter-probes', () => {
    for (const [name, family] of [['boar sounder', 'boar'], ['wolf pack', 'wolf'], ['goblin band', 'goblin'], ['sounder of boars', 'boar'],
        ['pack of grey wolves', 'wolf'], ['boars', 'boar'], ['wolves', 'wolf'], ['grey wolf', 'wolf'], ['goblin war band', 'goblin']])
        assert.equal(domain.familyOf(content, name), family, name);
    assert.equal(domain.familyOf(content, 'pack mule'), domain.familyOf(content, 'mule'), 'a collective word before the kind is no group');
    for (const [name, one] of [['boar sounder', 'boar'], ['wolf pack', 'wolf'], ['goblin band', 'goblin'], ['sounder of boars', 'boars'],
        ['a pack of grey wolves', 'grey wolves'], ['boars', 'boars'], ['pack mule', 'pack mule'], ['swarm', 'swarm'], ['goblin war band', 'goblin']])
        assert.equal(memberSpecies(content, name), one, name);
    // the population of the orchard by the kind (boars), and no arbitrary choice between two of one family
    const s = at(111).state();
    assert.equal(population.populationFor(s, ORCHARD, memberSpecies(content, 'boar sounder'), { content, anchor: 'boar' })?.species, 'boars');
    const two = structuredClone(s);
    two.places[ORCHARD].populations.push({ anchor: 'boar', species: 'tusked boars', levels: [8, 11] });
    assert.equal(population.populationFor(two, ORCHARD, memberSpecies(content, 'boar sounder'), { content, anchor: 'boar' })?.species, 'boars', 'the plain kind is its own population');
    two.places[ORCHARD].populations[0].species = 'wild boars';
    assert.equal(population.populationFor(two, ORCHARD, memberSpecies(content, 'boar sounder'), { content, anchor: 'boar' }), null, 'two boar populations, neither the plain kind: none picked');
    assert.equal(population.populationFor(two, ORCHARD, memberSpecies(content, 'sounder of tusked boars'), { content, anchor: 'boar' })?.species, 'tusked boars');
    // another family on the same body plan is no member (a wild dog is not a wolf)
    assert.equal(population.populationFor(s, 'loc.alderwatch.umland', memberSpecies(content, 'wild dog pack'), { content, anchor: 'wolf' }), null);
});

test('C30-03/C30-25 (M112–M114): the sounder is four boars of the orchard population – two young, two grown in its window; the grown sows are what the contract counts', async () => {
    const g = at(111);
    await player(g, 111);
    const r = await replyOf(g, 112);
    const s = g.state();
    const ids = [1, 2, 3, 4].map((i) => `mon.crehollowbrook_sounder_${i}`);
    assert.ok(ids.every((id) => s.entities[id]), 'the four ids as recorded (ids come from the story ref)');
    assert.deepEqual(ids.map((id) => s.entities[id].species), ['boars', 'boars', 'boars', 'boars'], 'until .289: "boar sounder"');
    assert.ok(ids.every((id) => s.entities[id].habitat === ORCHARD && population.populationOf(s, s.entities[id])?.key === `${ORCHARD}#boars`));
    assert.deepEqual(ids.map((id) => population.lifeStageOf(s.entities[id])), ['young', 'young', 'adult', 'adult'], 'two young pigs, then the sows');
    for (const id of ids.slice(2)) assert.ok(s.entities[id].profile.level >= 4 && s.entities[id].profile.level <= 7, `${id}: the population window 4–7`);
    assert.equal(new Set(ids.map((id) => s.entities[id].group)).size, 1, 'one group');
    const q = s.quests['quest.cull_boars_in_the_hollowbrook_orchards'];
    const why = huntWhyNot(s, content, q);
    assert.deepEqual(ids.map((id) => why(s.entities[id], { alive: true })?.why ?? null),
        ['a young one (the contract is for grown ones)', 'a young one (the contract is for grown ones)', null, null], 'until .289: "another kind" for all four');
    assert.deepEqual(rules(r), []);
    assert.deepEqual(validateState(s, content), []);
});

test('C30-25 mixed ages are read from the group\'s description only, never from a name; counter-probes', () => {
    const young = domain.youngInGroup ?? (() => null);
    assert.deepEqual(young(content, ['two young pigs, a lean sow over them, and a second grown sow behind a fern bank'], 4), { n: 2, first: true });
    assert.deepEqual(young(content, ['a big sow with three piglets at her heels'], 4), { n: 3, first: false });
    assert.deepEqual(young(content, ['two half-grown young and two heavy grown boars'], 4), { n: 2, first: true });
    assert.deepEqual(young(content, ['an old she-wolf', 'a pair of young wolves'], 3), { n: 2, first: false });
    assert.equal(young(content, ['four grey wolves, lean and scarred'], 4), null, 'no young named');
    assert.equal(young(content, ['several young boars and their sows'], 5), null, 'no number: unclear, nothing split');
    assert.equal(young(content, ['five piglets'], 3), null, 'more young than the group: unclear');
});

test('C30-05 (M146/M147): the survivors of the band keep the area; the next search finds them again, no new goblin', async () => {
    const g = at(146);
    const r146 = await replyOf(g, 146);
    let s = g.state();
    const survivors = created(r146.record).filter((id) => /survivors/.test(id));
    assert.equal(survivors.length, 3);
    assert.ok(survivors.every((id) => s.entities[id].habitat === FORD), 'until .289: habitat null');
    assert.ok(survivors.every((id) => population.populationOf(s, s.entities[id])?.key === `${FORD}#goblins`));
    await player(g, 147);
    const u = userRecord(g);
    s = g.state();
    const check = u.events.find((e) => e.t === 'check.recorded' && e.d.quarry);
    assert.equal(check.d.result?.kind, 'contact');
    assert.deepEqual([...(check.d.result.ids || [check.d.result.ref])].sort(), [...survivors].sort(), 'until .289: a new mon.goblins.hunt.67');
    assert.deepEqual(created(u), [], 'nobody new');
    assert.ok(survivors.every((id) => s.scene.present.includes(id)));
    const line = u.events.findLast((e) => e.t === 'outcome.recorded').d.outcome.actions.join(' ');
    for (const id of survivors) assert.match(line, new RegExp(id.replace(/\./g, '\\.')));
    assert.match(line, /fled him before|that fled/i);
});

test('B2 group hunt (M143): a search may come upon the whole group – each its own id, all of the population, independent of the contract\'s need; the reply names them, never more', async () => {
    const g = at(143);
    await withGroups({ goblin: [3, 3] }, () => player(g, 143));
    const u = userRecord(g);
    const s = g.state();
    const check = u.events.find((e) => e.t === 'check.recorded' && e.d.quarry);
    const ids = check.d.result?.ids || [];
    assert.equal(ids.length, 3, 'until .289: one goblin per search');
    assert.equal(ids[0], 'mon.goblins.hunt.65', 'the first keeps the id of a single find');
    assert.equal(new Set(ids).size, 3);
    assert.ok(ids.every((id) => s.scene.present.includes(id) && s.entities[id].habitat === FORD && s.entities[id].life_stage === 'adult'));
    assert.ok(ids.every((id) => population.populationOf(s, s.entities[id])?.key === `${FORD}#goblins`));
    assert.ok(ids.every((id) => s.entities[id].profile.level >= 1 && s.entities[id].profile.level <= 3), 'the population window');
    assert.equal(new Set(ids.map((id) => s.entities[id].group)).size, 1, 'one group');
    const line = u.events.findLast((e) => e.t === 'outcome.recorded').d.outcome.actions.join(' ');
    assert.match(line, /group of 3/);
    for (const id of ids) assert.match(line, new RegExp(id.replace(/\./g, '\\.')));
    // the reply's report of the group names them (by its own ref, its count): no rejection, no new one
    const named = await g.reply('Three goblins crouch at a low fire by the mill race.', L({ type: 'creature', ref: 'cre.goblin_camp', species: 'goblins', anchor: 'goblin', desc: ['three at a low fire'], count: 3, here: true, threat: true }));
    assert.deepEqual(rules(named), []);
    assert.deepEqual(created(named.record), []);
    // a reply that tells one more than the engine found adds none (no multiplication of the contact)
    const g2 = at(143);
    await withGroups({ goblin: [3, 3] }, () => player(g2, 143));
    const more = await replyOf(g2, 144);
    assert.deepEqual(created(more.record), []);
    assert.deepEqual(rules(more), ['group_unclear']);
});

test('B2 counter-probe: a kind that lives alone, or a single roll, is one animal as before (same id, same line)', async () => {
    const g = at(143);
    await withGroups({ goblin: [1, 1] }, () => player(g, 143));
    const u = userRecord(g);
    const check = u.events.find((e) => e.t === 'check.recorded' && e.d.quarry);
    assert.equal(check.d.result.ref, 'mon.goblins.hunt.65');
    assert.deepEqual(created(u), ['mon.goblins.hunt.65']);
    const line = u.events.findLast((e) => e.t === 'outcome.recorded').d.outcome.actions.join(' ');
    assert.doesNotMatch(line, /group of/);
});

/** A fresh engine find of the quarry on a copy of the state at the mill ford (turn t), applied as the world applies it. */
function findAt(base, t, { stronger = false, pcLevel = null } = {}) {
    const s = structuredClone(base);
    s.turn = t;
    if (pcLevel) s.entities.pc.sheet.level = pcLevel;
    for (const e of Object.values(s.entities)) if (e.kind === 'creature' && e.habitat === FORD) e.status = 'dead';
    const q = { population: `${FORD}#goblins`, area: FORD, species: 'goblins', anchor: 'goblin', age: 'adult', hunt: 'quest.cull_goblins_at_the_mill_ford', goal: 'individual', ...(stronger ? { stronger: true } : {}) };
    const dice = Dice.from(s);
    const r = quarry.findIndividual(s, content, q, dice, (e) => applyEvent(s, e));
    const ids = r?.ids || (r ? [r.ref] : []);
    return ids.map((id) => ({ level: s.entities[id].profile.level, strong: s.entities[id].variation === 'strong' }));
}

test('C30-12/19 stronger foes: natural group sizes and stronger individuals, a search for stronger prey raises their share – within the population window, never by his level, never guaranteed', () => {
    const base = at(143).state();
    const plain = [], sought = [];
    for (let t = 100; t < 400; t++) { plain.push(findAt(base, t)); sought.push(findAt(base, t, { stronger: true })); }
    const sizes = plain.map((x) => x.length);
    assert.ok(sizes.every((n) => n >= 1 && n <= 4), 'the goblin band size 1–4');
    const share = (n) => sizes.filter((x) => x === n).length;
    assert.ok(share(1) > share(4) && share(2) > 0 && share(4) > 0, `singles commoner than bands of four: ${[1, 2, 3, 4].map(share)}`);
    const all = (xs) => xs.flat();
    assert.ok(all(plain).every((x) => x.level >= 1 && x.level <= 3) && all(sought).every((x) => x.level >= 1 && x.level <= 3), 'never outside the window 1–3');
    const strong = (xs) => all(xs).filter((x) => x.strong).length / all(xs).length;
    assert.ok(strong(plain) > 0.03 && strong(plain) < 0.2, `some ordinary finds are stronger individuals: ${strong(plain)}`);
    assert.ok(strong(sought) > strong(plain) * 2 && strong(sought) < 0.6, `seeking stronger prey: more of them, never all: ${strong(sought)}`);
    const mean = (xs) => all(xs).reduce((n, x) => n + x.level, 0) / all(xs).length;
    assert.ok(mean(sought) > mean(plain), 'seeking stronger prey favours the upper part of the window');
    // his own level changes nothing
    assert.deepEqual(findAt(base, 123), findAt(base, 123, { pcLevel: 30 }));
});

test('C30-12/19: a search for something stronger seeks the strongest prey of the land; a successful hunt shows the animal or its group, not another trail', async () => {
    // the orchard after the sounder (boars 4–7): the hunt line names the prey and its animal, no "tracks or signs" alternative
    const g = at(115);
    const s = g.state();
    assert.equal(s.scene.at === ORCHARD || population.habitatOf(s, s.scene.at) === ORCHARD, true);
    await say(g, '*i search the wood edge for something stronger*', { type: 'activity', kind: 'search', what: 'something stronger', quote: 'i search the wood edge for something stronger' });
    const line = userRecord(g).events.findLast((e) => e.t === 'outcome.recorded').d.outcome.actions.join(' ');
    assert.match(line, /HUNT/, 'until .289: an ordinary search (OPEN)');
    assert.match(line, /boars/);
    assert.match(line, /in sight/);
    assert.doesNotMatch(line, /tracks or signs that lead/);
    // counter-probes: stronger words without prey are no hunt; an ordinary look round stays an ordinary search
    const seeks = domain.seeksStronger ?? (() => false);
    assert.equal(seeks('something stronger'), true);
    assert.equal(seeks('bigger game'), true);
    assert.equal(seeks('a stronger rope'), false);
    assert.equal(seeks('the boars'), false);
    const h = at(115);
    await say(h, '*i look around the orchard*', { type: 'activity', kind: 'search', what: 'the orchard', quote: 'i look around the orchard' });
    assert.doesNotMatch(userRecord(h).events.findLast((e) => e.t === 'outcome.recorded').d.outcome.actions.join(' '), /HUNT/);
});

// Abschluss .289: the group a search finds is state like any other – saved and reloaded, regenerated, edited away and
// restored, and found again the same on the same prefix (the size and levels are drawn from the campaign seed and the
// turn, apart from the fight's dice).
test('B2 revision (M143): the group found is the same after a reload and a regenerate, an edit takes it away and restoring the text brings the same group back; the same prefix finds the same group', async () => {
    const play = async () => {
        const g = at(143);
        await withGroups({ goblin: [3, 3] }, () => player(g, 143));
        return g;
    };
    const g = await play();
    const u = g.chat.length - 1;
    const r = rec(g.chat[u]);
    const ids = r.events.find((e) => e.t === 'check.recorded' && e.d.quarry).d.result.ids;
    const after = g.state();
    const profiles = ids.map((id) => after.entities[id].profile);
    assert.equal(ids.length, 3);
    assert.deepEqual(validateState(after, content), []);
    // reload: the saved chat folds to the same state
    assert.deepEqual(foldChat(JSON.parse(JSON.stringify(g.chat))).state, after, 'reload gives the same state');
    // regenerate: the record is reused, nobody is created twice
    await prepareGenerationAsync(g.chat, content, { type: 'regenerate', settings: { planner: true }, llm: g.llm });
    assert.deepEqual(rec(g.chat[u]).events, r.events);
    assert.equal(g.chat.flatMap((m) => m.extra?.avereth?.events || []).filter((e) => e.t === 'entity.created' && ids.includes(e.d.entity.id)).length, 3);
    assert.deepEqual(g.state(), after);
    // an edit of his message: the search is no longer played, the group is not there; the original text restores it
    const original = g.chat[u].mes;
    g.chat[u].mes = 'I sit by the mill race and wait.';
    onEditedV4(g.chat, u, content);
    const edited = g.state();
    assert.ok(ids.every((id) => !edited.entities[id]), 'the edited turn books nobody of the old one');
    g.chat[u].mes = original;
    onEditedV4(g.chat, u, content);
    assert.deepEqual(g.state(), after, 'restored: the same group, once');
    // the same prefix finds the same group: ids, levels and profiles
    const again = (await play()).state();
    assert.deepEqual(ids.map((id) => again.entities[id]?.profile), profiles);
});
