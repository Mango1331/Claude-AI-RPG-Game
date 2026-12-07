// .287 Paket B (main: recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md; User26, testrun_10b/user-20261207-020724-286):
// local scene and movement continuity, over the full data path with the archived answers (planner, reply, extractor,
// fold, save round trip, the next turn). The fixture holds the original chat M0–M24 and the answers of the ST log in
// request order (answer 23: planner M17, 25/26: extractor M18 first answer and repair, 31: planner M23, 33: extractor M24).
//   B1 (GPT-U26-05) one relation "where he is" (movement.js sceneRelation) for nearHere and the scene check: the open
//      ground around his place is his scene; never a settlement, district, region or realm, a separate interior, a true
//      dungeon, a place below him, a remote sighting or anything after an unconfirmed arrival of the same reply.
//   B2 (GPT-U26-07) a local reach to a sign (MARKS) of his own scene stands at it without an arrive: no repair, no new place;
//      a sign elsewhere and a real GO keep asking for the arrive.
//   B3 (V1) the extractor's "Search began at" line only for a search begun at another place.
// "until d847e975" marks a case red on the development head before .287.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { content, playTurn, observe, assertAK1, assertAK2, PLAN, EXTRACT } from '../helpers/movement_chain.js';
import { foldChat, rec } from '../../src/host.js';
import { extractionRequest, processReplyAny } from '../../src/v4/runtime.js';
import { availableActions, validateActionSelection } from '../../src/action_input.js';
import { sceneRelation } from '../../src/v4/movement.js';

const F = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user26_286_originals.json.gz', import.meta.url))));
const answer = (k) => F.answers[k].content;
const VERGE = 'loc.ashbridge.verge';
const CULVERT = 'loc.ashbridge.verge.culvert_where_the_ditch_deepens';
const rejected = (o) => (o.record?.rejected || []).map((x) => `${x.type}:${x.rule}`);
const created = (o) => (o.record?.events || []).filter((e) => e.t === 'place.created').map((e) => e.d.place.id);
const serpents = (s) => Object.values(s.entities).filter((e) => e.kind === 'creature' && /serpent/.test(e.species || ''));
const targets = (s) => availableActions(s, content).targets.map((t) => `${t.label}@${t.band}`);
/** The archived M24 extractor answer with its creature (and what follows it) changed. */
const m24 = (change = (d) => d, extra = []) => {
    const a = JSON.parse(answer(33));
    a.deltas = a.deltas.map((d) => (d.type === 'creature.new' || d.type === 'aware') ? change(structuredClone(d)) : d);
    a.deltas.splice(1, 0, ...extra);
    a.deltas.forEach((d, i) => { d.seq = i + 1; });
    return a;
};
/** M23/M24 played again from the chat as saved up to M22 (Alaric at the culvert, serpent A dead). */
const playM24 = (report = answer(33)) => playTurn(F.chat.slice(0, 23), F.chat[23], F.chat[24], { plan: [{ purpose: 'plan', content: answer(31) }], extract: [EXTRACT(report)] });

test('B1 as played (U26 M24): the second serpent at the open verge around the culvert is booked where he stands; nobody moves (until d847e975)', async () => {
    const before = foldChat(F.chat, 23).state;
    assert.equal(before.scene.at, CULVERT);
    assert.deepEqual(sceneRelation(before, content, VERGE), { dir: 'above', scene: true });
    const t = await playM24();
    assert.deepEqual(t.asked, { plan: ['plan'], extract: ['extract'] });
    const o = await observe(t.chat, t.x);
    assert.deepEqual(rejected(o).filter((r) => /scene_context|creature/.test(r)), [], rejected(o).join(', '));
    assert.equal(o.state.scene.at, CULVERT, 'nobody moved');
    const second = serpents(o.state).find((e) => e.status !== 'dead');
    assert.ok(second && o.state.scene.present.includes(second.id), 'the found serpent is in the scene');
    assert.deepEqual(targets(o.state), ['Ditch Serpent B@MEDIUM']);
    assert.equal(o.state.scene.awareness?.[second.id] ?? o.state.entities[second.id].awareness ?? 'unaware', 'unaware');
    assert.equal(second.population_at, VERGE);
    assert.ok(!o.corrections.some((l) => /serpent|not added|not reached/i.test(l)), o.corrections.join(' | '));
    assertAK1(o);
    assertAK2(o);
    // the follow-up turn is playable: the HUD attack on it is valid
    assert.equal(validateActionSelection({ id: 'x', kind: 'attack', skill: 'mage.basic_attack', approach: false, target: second.id }, o.reloaded, content).ok, true);
});

test('B1 protections: dungeon, Guild hall and settlement stay refused, a remote sighting stays remote, a place below him is no scene (the equivalence line until d847e975)', async () => {
    // Keep the archived prefix, prose and extractor report. Searching for drag marks gives
    // the extractor a free observation, with no individual already located by the player step.
    const action = 'I search the bank for drag marks';
    const freeSearch = report => playTurn(F.chat.slice(0, 23), action, F.chat[24].mes, {
        plan: [PLAN([{ seq: 1, type: 'activity', kind: 'search', what: 'drag marks on the bank', minutes: null, until: null, quote: action }])],
        extract: [EXTRACT(report)],
    });
    for (const scene of ['loc.mossback_warrens', 'loc.ashbridge.guild_hall', 'loc.ashbridge']) {
        const t = await freeSearch(m24((d) => ({ ...d, scene })));
        const o = await observe(t.chat, t.x);
        assert.ok(rejected(o).includes('creature.new:scene_context'), `${scene}: ${rejected(o).join(', ')}`);
        assert.ok(!serpents(o.state).some((e) => e.status !== 'dead' && o.state.scene.present.includes(e.id)), scene);
    }
    // a sighting (present false) is no presence by itself; an awareness told at his scene brings it in at the open verge
    // around him exactly as at the culvert itself (src/delta.js: a report that places someone here brings them in, as
    // before .287), never at another place
    const presentAfter = async (scene, aware) => {
        const t = await freeSearch(m24((d) => d.type === 'creature.new' ? { ...d, present: false, scene } : aware ? { ...d, scene } : { ...d, who: 'nobody' }));
        const o = await observe(t.chat, t.x);
        return serpents(o.state).some((e) => e.status !== 'dead' && o.state.scene.present.includes(e.id));
    };
    assert.equal(await presentAfter(VERGE, false), false, 'a sighting is not presence');
    assert.equal(await presentAfter(VERGE, true), true, 'the open verge around him is his scene');
    assert.equal(await presentAfter(CULVERT, true), true, 'he perceives the animal at his own place');
    assert.equal(await presentAfter('loc.mossback_warrens', true), false);
    // seen from the verge, the culvert below is a place of its own, not his scene
    const s = foldChat(F.chat, 17).state;
    assert.equal(s.scene.at, VERGE);
    const below = structuredClone(foldChat(F.chat, 23).state);
    below.scene.at = VERGE;
    assert.deepEqual(sceneRelation(below, content, CULVERT), { dir: 'below', scene: false });
    assert.equal(sceneRelation(below, content, 'loc.ashbridge'), null, 'a settlement is never his scene');
});

test('B1 original follow-up hunt: an extractor report from a separate place cannot add or move the already located individual', async () => {
    for (const scene of ['loc.mossback_warrens', 'loc.ashbridge.guild_hall', 'loc.ashbridge']) {
        const t = await playM24(m24(d => ({ ...d, scene })));
        const beforeReply = foldChat(t.chat, t.x).state;
        const contact = beforeReply.searches.at(-1).result;
        assert.equal(contact.kind, 'contact');
        assert.equal(beforeReply.entities[contact.ref].at, CULVERT);
        assert.equal(beforeReply.entities[contact.ref].source.why, 'hunt');
        const o = await observe(t.chat, t.x);
        assert.ok(rejected(o).includes('creature.new:scene_context'));
        assert.ok(rejected(o).includes('aware:creature_continuity'));
        assert.ok(!o.record.events.some(e => e.t === 'entity.created' || e.t === 'scene.entered'));
        for (const state of [beforeReply, o.state, o.reloaded]) {
            assert.equal(state.scene.at, CULVERT);
            const living = serpents(state).filter(e => e.status !== 'dead');
            assert.deepEqual(living.map(e => e.id), [contact.ref], scene);
            assert.ok(state.scene.present.includes(contact.ref));
            assert.equal(living[0].at, CULVERT);
        }
    }
});

test('B1 protection (GPT-U26-05): after a refused arrival the parent named explicitly is not his scene', async () => {
    const away = { type: 'arrive', at: 'loc.mossback_warrens', evidence: 'Alaric walked on along the bank', open: true, forced_by: null, with: null, realizes: null, step: null };
    const t = await playM24(m24((d) => ({ ...d, scene: VERGE }), [away]));
    const o = await observe(t.chat, t.x);
    assert.ok(rejected(o).some((r) => r.startsWith('arrive:')), rejected(o).join(', '));
    assert.ok(rejected(o).includes('creature.new:scene_context'), rejected(o).join(', '));
    assert.equal(o.state.scene.at, CULVERT);
    assertAK1(o);
});

test('B1 people and things: a person and a thing told at the open verge around him are booked here (until d847e975)', async () => {
    const extra = [
        { type: 'person.new', ref: 'npc.carter', name: null, role: 'carter', desc: ['a carter leading a mule along the road'], present: true, relevant: true, threat: false, band: 'LONG', scene: VERGE },
        { type: 'object.new', name: 'shed serpent skin', kind: 'resource', qty: 1, holder: 'here', scene: VERGE },
    ];
    const t = await playM24(m24((d) => d, extra));
    const o = await observe(t.chat, t.x);
    assert.deepEqual(rejected(o).filter((r) => /scene_context/.test(r)), []);
    const carter = Object.values(o.state.entities).find((e) => e.kind === 'npc' && /carter/.test((e.descriptors || []).join(' ')));
    assert.ok(carter && o.state.scene.present.includes(carter.id), 'the carter is in the scene');
    const skin = Object.values(o.state.objects).find((x) => /serpent skin/.test(x.name));
    assert.ok(skin, 'the thing is booked');
    assert.equal(o.state.scene.at, CULVERT);
    assertAK1(o);
});

test('B2 as played (U26 M18): the reach to the sign at his own verge needs no arrive – one extractor call, no new place (until d847e975)', async () => {
    const before = foldChat(F.chat, 17).state;
    const t = await playTurn(F.chat.slice(0, 17), F.chat[17], F.chat[18], { plan: [{ purpose: 'plan', content: answer(23) }], extract: [EXTRACT(answer(25)), EXTRACT(answer(26))] });
    assert.deepEqual(t.asked.extract, ['extract'], 'no repair round');
    const o = await observe(t.chat, t.x);
    assert.deepEqual(created(o), []);
    assert.equal(o.state.scene.at, VERGE);
    assert.equal(typeof o.state.scene.focus, 'string');
    assert.deepEqual(targets(o.state), ['Ditch Serpent A@SHORT']);
    assert.deepEqual(o.state.scene.present.filter((id) => !before.scene.present.includes(id)).map((id) => o.state.entities[id].kind), ['creature']);
    assertAK1(o);
    assertAK2(o);
});

test('B2 protections: a sign at a place below him and a real GO without an arrive still ask for it (no arrival from expected alone)', async () => {
    // the sign told at a site of its own below the verge (a hollow he saw from there): reaching it is an arrival there
    const below = structuredClone(F.chat.slice(0, 17));
    const events = below[16].extra.avereth.events;
    events.splice(events.findIndex((e) => e.t === 'thread.set'), 0, { t: 'place.created', d: { place: { id: `${VERGE}.reed_hollow`, name: 'reed hollow below the verge', kind: 'site', parent: VERGE, realm: 'realm.duskreach', tags: [], by: 'reply' } } });
    const set = events.find((e) => e.t === 'thread.set').d.thread;
    set.at = set.recall_at = `${VERGE}.reed_hollow`;
    const a = await playTurn(below, F.chat[17], F.chat[18], { plan: [{ purpose: 'plan', content: answer(23) }], extract: [EXTRACT(answer(25)), EXTRACT(answer(25))] });
    const step = rec(a.chat[a.u]).events.find((e) => e.t === 'outcome.recorded').d.outcome.auth.local[0];
    assert.equal(step.mark, 'thread.t8.1');
    assert.deepEqual(a.asked.extract, ['extract', 'extract_repair']);
    // a GO to the town with arrived:true and no arrive: repaired, never booked from expected
    const b = await playTurn(F.chat.slice(0, 17), F.chat[17], F.chat[18], {
        plan: [PLAN([{ seq: 1, type: 'go', to: 'loc.ashbridge.guild_hall', quote: 'i continue walking along the road looking for the serpents' }])],
        extract: [EXTRACT(answer(25)), EXTRACT(answer(25))] });
    assert.deepEqual(b.asked.extract, ['extract', 'extract_repair']);
    assert.notEqual(foldChat(b.chat).state.scene.at, 'loc.ashbridge.guild_hall');
});

test('B3 (V1): the extractor hears "Search began at" only for a search begun at another place (until d847e975)', async () => {
    const t = await playTurn(F.chat.slice(0, 23), F.chat[23], F.chat[24], { plan: [{ purpose: 'plan', content: answer(31) }], extract: [EXTRACT(answer(33))] });
    const copy = structuredClone(t.chat.slice(0, t.x + 1));
    delete copy[t.x].extra.avereth;
    processReplyAny(copy, t.x, content, {});
    const text = (r) => r.messages.map((m) => m.content).join('\n');
    assert.ok(!/Search began at/.test(text(extractionRequest(copy, t.x, content))), 'a search where he stands');
    // the same search held for another place (a search with the way to it, .286 OPT D2) keeps the line
    const outcome = rec(copy[t.u]).events.find((e) => e.t === 'outcome.recorded').d.outcome;
    assert.ok(outcome.auth.roam && outcome.search_checks.some((c) => c.success));
    outcome.search_checks.forEach((c) => { c.at = VERGE; });
    assert.match(text(extractionRequest(copy, t.x, content)), /Search began at loc\.ashbridge\.verge\./);
});
