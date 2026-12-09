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
import { areaChat } from '../helpers/area_model.js';

const F = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user26_286_originals.json.gz', import.meta.url))));
const answer = (k) => F.answers[k].content;
const VERGE = 'loc.ashbridge.verge';
const CULVERT = 'loc.ashbridge.verge.culvert_where_the_ditch_deepens';
const rejected = (o) => (o.record?.rejected || []).map((x) => `${x.type}:${x.rule}`);
const created = (o) => (o.record?.events || []).filter((e) => e.t === 'place.created').map((e) => e.d.place.id);
const serpents = (s) => Object.values(s.entities).filter((e) => e.kind === 'creature' && /serpent/.test(e.species || ''));
// ADAPTED (Arch-P3, K3 quarry port): the serpent his successful hunt search came upon is the engine's, booked with the roll
// before the story (src/v4/quarry.js, source engine/hunt) and present whatever the story tells; the protections below are
// about the serpent the story reports
const told = (s) => serpents(s).filter((e) => !(e.source?.kind === 'engine' && e.source.why === 'hunt'));
const targets = (s) => availableActions(s, content).targets.map((t) => `${t.label}@${t.band}`);
/** The archived M24 extractor answer with its creature (and what follows it) changed. */
const m24 = (change = (d) => d, extra = []) => {
    const a = JSON.parse(answer(33));
    a.deltas = a.deltas.map((d) => (d.type === 'creature.new' || d.type === 'aware') ? change(structuredClone(d)) : d);
    a.deltas.splice(1, 0, ...extra);
    a.deltas.forEach((d, i) => { d.seq = i + 1; });
    return a;
};
// ADAPTED (Arch-P3, area model): User26 was recorded before the area model (the serpents a population of the verge site,
// no Umland around Ashbridge); M24 is played on the recording carried over to it (tests/helpers/area_model.js): the verge
// lies in Ashbridge's countryside, the serpents' area
const UMLAND = 'loc.ashbridge.umland';
const F23 = areaChat(F.chat, (c) => foldChat(c), 23).slice(0, 23);
/** M23/M24 played again from the chat as saved up to M22 (Alaric at the culvert, serpent A dead). */
const playM24 = (report = answer(33)) => playTurn(F23, F.chat[23], F.chat[24], { plan: [{ purpose: 'plan', content: answer(31) }], extract: [EXTRACT(report)] });

test('B1 as played (U26 M24): the second serpent at the open verge around the culvert is booked where he stands; nobody moves (until d847e975)', async () => {
    const before = foldChat(F23).state; // ADAPTED (Arch-P3, area model): see UMLAND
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
    assert.equal(second.habitat, UMLAND); // ADAPTED (Arch-P3, area model): its habitat, the area
    assert.ok(!o.corrections.some((l) => /serpent|not added|not reached/i.test(l)), o.corrections.join(' | '));
    assertAK1(o);
    assertAK2(o);
    // the follow-up turn is playable: the HUD attack on it is valid
    assert.equal(validateActionSelection({ id: 'x', kind: 'attack', skill: 'mage.basic_attack', approach: false, target: second.id }, o.reloaded, content).ok, true);
});

test('B1 protections: dungeon, Guild hall and settlement stay refused, a remote sighting stays remote, a place below him is no scene (the equivalence line until d847e975)', async () => {
    for (const scene of ['loc.mossback_warrens', 'loc.ashbridge.guild_hall', 'loc.ashbridge']) {
        const t = await playM24(m24((d) => ({ ...d, scene })));
        const o = await observe(t.chat, t.x);
        // Arch-P3/4 (§13.7, §13.8): refused scene_context → a line has no scene of its own any more (the converted line
        // drops it) and nothing is refused for it; the story's serpent is still no second one in his scene
        assert.ok(!rejected(o).some((r) => /scene_context/.test(r)), `${scene}: ${rejected(o).join(', ')}`);
        assert.ok(!told(o.state).some((e) => e.status !== 'dead' && o.state.scene.present.includes(e.id)), scene);
    }
    // a sighting (present false) is no presence by itself; an awareness told at his scene brings it in at the open verge
    // around him exactly as at the culvert itself (src/delta.js: a report that places someone here brings them in, as
    // before .287), never at another place
    const presentAfter = async (scene, aware) => {
        const t = await playM24(m24((d) => d.type === 'creature.new' ? { ...d, present: false, scene } : aware ? { ...d, scene } : { ...d, who: 'nobody' }));
        const o = await observe(t.chat, t.x);
        return told(o.state).some((e) => e.status !== 'dead' && o.state.scene.present.includes(e.id));
    };
    assert.equal(await presentAfter(VERGE, false), false, 'a sighting is not presence');
    assert.equal(await presentAfter(VERGE, true), await presentAfter(CULVERT, true), 'the open verge around him is his scene, like his own place');
    assert.equal(await presentAfter('loc.mossback_warrens', true), false);
    // seen from the verge, the culvert below is a place of its own, not his scene
    const s = foldChat(F.chat, 17).state;
    assert.equal(s.scene.at, VERGE);
    const below = structuredClone(foldChat(F.chat, 23).state);
    below.scene.at = VERGE;
    assert.deepEqual(sceneRelation(below, content, CULVERT), { dir: 'below', scene: false });
    assert.equal(sceneRelation(below, content, 'loc.ashbridge'), null, 'a settlement is never his scene');
});

test('B1 protection (GPT-U26-05): after a refused arrival the parent named explicitly is not his scene', async () => {
    const away = { type: 'arrive', at: 'loc.mossback_warrens', evidence: 'Alaric walked on along the bank', open: true, forced_by: null, with: null, realizes: null, step: null };
    const t = await playM24(m24((d) => ({ ...d, scene: VERGE }), [away]));
    const o = await observe(t.chat, t.x);
    // Arch-P3/4 (§13.4.3, §13.7.2, §13.8): the arrive refused and the creature refused scene_context → arrive is no line
    // (an arrive at a known place converts to nothing) and a line has no scene: nothing refused for either; with no way of
    // his he stays at the culvert
    assert.ok(!rejected(o).some((r) => r.startsWith('arrive:') || /scene_context/.test(r)), rejected(o).join(', '));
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
    // Arch-P3/4 (§13.4.3, §13.8): the reach set his focus (scene.focus a string) → a step within his place books nothing,
    // no focus (local micro steps removed)
    assert.equal(o.state.scene.focus, undefined);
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
    // Arch-P3/4 (§13.4.3, §13.7.4, §13.8): a local step marked at the sign (auth.local[0].mark) and a repair round for its
    // arrive → the step is within his place: resolved, nothing booked, one extractor call (no repair round); he stays on
    // the verge, never at the hollow
    const outcome = rec(a.chat[a.u]).events.find((e) => e.t === 'outcome.recorded').d.outcome;
    assert.deepEqual(outcome.resolutions.map((x) => [x.type, x.status, x.reason]), [['go', 'resolved', 'within the place']]);
    assert.deepEqual(a.asked.extract, ['extract']);
    assert.equal(foldChat(a.chat).state.scene.at, VERGE);
    // a GO to the town with arrived:true and no arrive: repaired, never booked from expected
    const b = await playTurn(F.chat.slice(0, 17), F.chat[17], F.chat[18], {
        plan: [PLAN([{ seq: 1, type: 'go', to: 'loc.ashbridge.guild_hall', quote: 'i continue walking along the road looking for the serpents' }])],
        extract: [EXTRACT(answer(25)), EXTRACT(answer(25))] });
    // Arch-P3/4 (§13.4.1, §13.4.3, §13.7.4): a repair round, never booked → the GO to a known place of his settlement
    // arrives by default, one extractor call
    assert.deepEqual(b.asked.extract, ['extract']);
    assert.equal(foldChat(b.chat).state.scene.at, 'loc.ashbridge.guild_hall');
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
