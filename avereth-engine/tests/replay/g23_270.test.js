// .270 (G2/G3, main: recherche/AVERETH_G2G3_SZENENAUTORITAET_ENTSCHEIDUNG.md): the stop of an open travel PULSE
// window becomes the place the reply names for it, and a person told before the arrival at their place is met there
// after it. On the real, archived prefixes and recorded raw extraction answers (no provider): the target cases Z1–Z3
// (red: as recorded on .265/.268; green: this build), Z4 (the wardens stay refused: the story left the Dungeon without
// a GO), the controls K1–K4, the negative probes N1–N8 (the archived Z2 answer told elsewhere) and the revision path
// of SillyTavern's stored swipes (host level: swipes/swipe_id/swipe_info as ST saves them; no browser).
import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { engineAt, normalizeEvent } from '../../tools/replay/replay.mjs';
import { onSwipedV4 } from '../../src/v4/runtime.js';
import { messageEvents } from '../../src/host.js';
import { sceneSteps } from '../../src/v4/extract.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const { pool, cases } = JSON.parse(gunzipSync(fs.readFileSync(new URL('g23/originals.json.gz', import.meta.url))));
const { host, runtime, content } = await engineAt(root);
const CASE = Object.fromEntries(cases.map((c) => [c.id, c]));
const messagesOf = (id) => structuredClone(CASE[id].messages.map((k) => pool[k]));
const REALM = 'realm.valedorn_crown', ROADSIDE = 'loc.roadside_west_of_alderwatch', SHRINE = 'loc.wayside_shrine_at_the_stream_crossing';
const others = (state) => state.scene.present.filter((id) => id !== 'pc').sort();
const rejected = (events) => events.filter((e) => e.t === 'delta.rejected').map((e) => `${e.d.item?.type}:${e.d.rule}`);
const created = (events, kind) => events.filter((e) => e.t === (kind === 'place' ? 'place.created' : 'entity.created')).map((e) => (kind === 'place' ? e.d.place : e.d.entity));

/** The negative probes: the archived Z2 answer with its scene and new people told elsewhere, or without people. */
function patched(raw, patch) {
    if (!patch) return raw;
    if ('scene' in patch) raw.scene = patch.scene;
    raw.deltas = raw.deltas.filter((d) => !patch.drop?.includes(d.type));
    for (const d of raw.deltas) if (d.type === 'person.new') Object.assign(d, patch.person || {});
    return raw;
}

/** Re-apply the recorded extraction of the case's last message on its archived prefix (deterministic reprocessing). */
async function reply(id, patch = null) {
    const msgs = messagesOf(id);
    const i = CASE[id].index;
    const recorded = msgs[i].extra.avereth;
    const raw = patched(structuredClone(recorded.extraction.raw), patch);
    const chat = structuredClone(msgs);
    delete chat[i].extra.avereth;
    runtime.processReplyAny(chat, i, content, {});
    const calls = [];
    await runtime.runExtraction(chat, i, content, async ({ purpose }) => { calls.push(purpose); return JSON.stringify(raw); });
    const fold = host.foldChat(chat);
    assert.deepEqual(fold.errors, []);
    return { chat, i, state: fold.state, events: host.rec(chat[i]).events, recorded: recorded.events, calls };
}

test('Z1 red/green: the pilgrim met at the new roadside place of an open travel window is met there, on a stop the engine makes of that place', async () => {
    const { state, events, recorded, calls } = await reply('Z1');
    assert.deepEqual(rejected(recorded).filter((r) => r.startsWith('person.new')), ['person.new:scene_context'], 'red: .265 refused her');
    assert.equal(recorded.find((e) => e.t === 'scene.moved')?.d.at, REALM, 'red: .265 stopped him on the realm road');
    assert.deepEqual(calls, ['extract']);
    const places = created(events, 'place');
    assert.deepEqual(places.map((p) => [p.id, p.parent, p.kind]), [['loc.roadside_rise_by_the_millstream_path', REALM, 'site']]);
    assert.equal(state.scene.at, 'loc.roadside_rise_by_the_millstream_path');
    assert.deepEqual(others(state), ['npc.npcpilgrim_woman']);
    assert.deepEqual(rejected(events).filter((r) => r.startsWith('person.new')), []);
    // still a stop short of the target (.181): no arrival there, the journey goes on
    assert.notEqual(state.scene.at, 'loc.old_crown_catacombs');
    assert.ok(events.some((e) => e.t === 'scene.moved' && e.d.place === 'On the way to Old Crown Catacombs'));
});

test('Z2 red/green: the four road robbers at the known roadside place on the way are met there with their toll, threat and obstacle; no new place', async () => {
    const { state, events, recorded } = await reply('Z2');
    assert.equal(rejected(recorded).filter((r) => r.endsWith(':scene_context')).length, 12, 'red: .265 refused people, awareness, positions, facts, thread, feature');
    assert.equal(state.scene.at, ROADSIDE);
    assert.deepEqual(created(events, 'place'), [], 'the known place, no duplicate');
    assert.deepEqual(created(events, 'npc').map((e) => e.id).sort(), ['npc.roadboy_sling', 'npc.roadman_big_leader', 'npc.roadman_thin_spear', 'npc.roadwoman_bow']);
    assert.deepEqual(others(state), ['npc.roadboy_sling', 'npc.roadman_big_leader', 'npc.roadman_thin_spear', 'npc.roadwoman_bow']);
    assert.deepEqual(rejected(events), []);
    assert.ok(Object.values(state.threads).some((t) => /road robbers bar the ford road/.test(t.text)));
    assert.ok(Object.values(state.facts).some((f) => f.s === 'npc.roadman_big_leader' && f.p === 'demands'));
});

test('Z3 red/green (G3): the Guild clerk told one step before the arrival at the hall is the known clerk there after it, not refused and not a second one', async () => {
    const { state, events, recorded } = await reply('Z3');
    assert.deepEqual(rejected(recorded), ['person.new:scene_context'], 'red: .268 refused the clerk');
    assert.equal(state.scene.at, 'loc.alderwatch.guild_hall');
    assert.deepEqual(rejected(events), []);
    assert.deepEqual(created(events, 'npc'), [], 'the clerk of the hall is a known person');
    assert.ok(state.scene.present.includes('npc.npcguild_counter_woman'));
    for (const id of ['npc.npcwiry_adventurer', 'npc.sera']) assert.ok(state.scene.present.includes(id), `party member ${id} came along`);
});

test('Z4: the wardens at the chapel stay refused; the story took Alaric out of the Dungeon on a local approach without a GO', async () => {
    const { state, events } = await reply('Z4');
    assert.equal(state.scene.at, 'loc.old_crown_catacombs.l1_s1');
    assert.deepEqual(rejected(events).filter((r) => /^(arrive|person\.new):/.test(r)), ['arrive:no_go', 'person.new:scene_context', 'person.new:scene_context']);
    assert.deepEqual(created(events, 'npc'), []);
    assert.deepEqual(created(events, 'place'), []);
});

test('K1–K4 controls: a reported arrive at the stop and a missing GO keep their handling', async () => {
    const k1 = await reply('K1');
    assert.equal(k1.state.scene.at, 'loc.old_crown_catacombs');
    assert.deepEqual(created(k1.events, 'place').map((p) => p.id), ['loc.alders_on_the_west_road']);
    assert.equal(k1.state.entities['npc.npcpig_woman'].at, 'loc.alders_on_the_west_road', 'met at the stop, stays there when he goes on');
    const k2 = await reply('K2');
    assert.equal(k2.state.scene.at, 'loc.clay_bank_narrows_on_the_ford_road');
    assert.deepEqual(others(k2.state), ['npc.npcbig_axeman', 'npc.npccrossbowman', 'npc.npcspearman']);
    assert.deepEqual(rejected(k2.events), []);
    for (const id of ['K3', 'K4']) {
        const k = await reply(id);
        assert.equal(k.state.scene.at, 'loc.ashbridge.ashbridge_market_district', `${id}: no GO, no move`);
        assert.ok(rejected(k.events).includes('arrive:no_go'));
        assert.ok(rejected(k.events).includes('person.new:scene_context'));
        assert.deepEqual(created(k.events, 'place'), []);
    }
});

const NEGATIVE = [
    ['N1 only seen from afar: the stop is the reply\'s own setting; nobody becomes present', { person: { present: false }, drop: ['aware', 'position'] },
        (r) => { assert.equal(r.state.scene.at, ROADSIDE); assert.deepEqual(others(r.state), []); assert.equal(created(r.events, 'npc').length, 4); assert.deepEqual(rejected(r.events), []); }],
    ['N2 a rumour: no person, facts only, no own scene — the realm road', { scene: null, drop: ['person.new', 'aware', 'position'] },
        (r) => { assert.equal(r.state.scene.at, REALM); assert.deepEqual(created(r.events, 'npc'), []); }],
    ['N3 people at the Guild hall of the town — no stop in a town', { scene: 'loc.alderwatch.guild_hall', person: { at: 'loc.alderwatch.guild_hall' } },
        (r) => { assert.equal(r.state.scene.at, REALM); assert.deepEqual(created(r.events, 'npc'), []); }],
    ['N4 people at a Dungeon gate — never a stop', { scene: 'loc.old_crown_catacombs', person: { at: 'loc.old_crown_catacombs' } },
        (r) => { assert.equal(r.state.scene.at, REALM); assert.deepEqual(created(r.events, 'npc'), []); }],
    ['N5 people in a Dungeon room — never a stop', { scene: 'loc.old_crown_catacombs.l1_s1', person: { at: 'loc.old_crown_catacombs.l1_s1' } },
        (r) => { assert.equal(r.state.scene.at, SHRINE); assert.deepEqual(created(r.events, 'npc'), []); }],
    ['N6 an unknown place id — no name is made from it', { scene: 'loc.unheard_of_dip', person: { at: 'loc.unheard_of_dip' } },
        (r) => { assert.equal(r.state.scene.at, SHRINE); assert.deepEqual(created(r.events, 'npc'), []); }],
    ['N7 a new place under the town — not out on the road', { scene: null, person: { at: { new: { name: "Cooper's Yard", kind: 'site', parent: 'loc.alderwatch' } } } },
        (r) => { assert.equal(r.state.scene.at, REALM); assert.deepEqual(created(r.events, 'npc'), []); }],
    ['N8 people where he set out — before he left', { scene: 'here', person: { at: 'here' } },
        (r) => { assert.equal(r.state.scene.at, REALM); assert.deepEqual(created(r.events, 'npc'), []); }],
];
for (const [name, patch, check] of NEGATIVE) {
    test(`negative probe ${name}`, async () => {
        const r = await reply('Z2', patch);
        check(r);
        assert.deepEqual(created(r.events, 'place'), [], 'no place is made');
        assert.notEqual(r.state.scene.at, 'loc.alderwatch', 'never the target');
    });
}

test('G3 keeps the order where it is not a single arrival: a person shown away (present:false) or told without a place stays before the arrival', () => {
    const state = { scene: { at: 'loc.a' }, places: { 'loc.a': { id: 'loc.a', name: 'A', kind: 'site', parent: null }, 'loc.b': { id: 'loc.b', name: 'B', kind: 'site', parent: null } } };
    const order = (deltas) => sceneSteps(deltas, 'loc.a', state, content, true).map((x) => x.d.seq);
    assert.deepEqual(order([{ seq: 1, type: 'person.new', at: 'loc.b' }, { seq: 2, type: 'arrive', at: 'loc.b' }]), [2, 1]);
    assert.deepEqual(order([{ seq: 1, type: 'person.new', at: 'loc.b', present: false }, { seq: 2, type: 'arrive', at: 'loc.b' }]), [1, 2]);
    assert.deepEqual(order([{ seq: 1, type: 'person.new' }, { seq: 2, type: 'arrive', at: 'loc.b' }]), [1, 2]);
    assert.deepEqual(order([{ seq: 1, type: 'person.new', at: 'loc.b' }, { seq: 2, type: 'arrive', at: 'loc.b' }, { seq: 3, type: 'arrive', at: 'loc.a' }, { seq: 4, type: 'arrive', at: 'loc.b' }]), [1, 2, 3, 4], 'a second visit is ambiguous');
});

test('deterministic prefix reprocessing (not a browser swipe): the same reply on the same prefix gives the same events; the saved chat folds to the same state', async () => {
    for (const id of ['Z1', 'Z2', 'Z3']) {
        const a = await reply(id), b = await reply(id);
        assert.deepEqual(a.events.map(normalizeEvent), b.events.map(normalizeEvent), id);
        assert.deepEqual(host.foldChat(JSON.parse(JSON.stringify(a.chat))).state, a.state, `${id}: save/reload`);
    }
});

test('revisions as SillyTavern stores them: a second swipe of the Z1 reply without the pilgrim, swiping back and forth, and a reload of the saved chat', async () => {
    const first = await reply('Z1');
    const { chat, i } = first;
    const msg = chat[i];
    const withPilgrim = structuredClone(first.state);
    assert.equal(withPilgrim.scene.at, 'loc.roadside_rise_by_the_millstream_path');
    assert.ok(withPilgrim.places['loc.roadside_rise_by_the_millstream_path'] && withPilgrim.entities['npc.npcpilgrim_woman']);
    // ST: the generated reply is swipe 0; a new swipe is generated with a copy of the previous extra (stale: other text)
    msg.swipes = [msg.mes];
    msg.swipe_id = 0;
    msg.swipe_info = [{ extra: structuredClone(msg.extra) }];
    const raw = patched(structuredClone(messagesOf('Z1')[i].extra.avereth.extraction.raw), { scene: null, drop: ['person.new', 'fact'] });
    msg.swipes.push('The road ran on west between the hedges, empty in the heat, and the chapel roof stayed a broken line on the hills.');
    msg.swipe_info.push({ extra: structuredClone(msg.extra) });
    msg.swipe_id = 1;
    msg.mes = msg.swipes[1];
    onSwipedV4(chat, i);
    assert.deepEqual(messageEvents(msg), [], 'the copied record of swipe 0 is stale for the new text');
    runtime.processReplyAny(chat, i, content, {});
    await runtime.runExtraction(chat, i, content, async () => JSON.stringify(raw));
    const empty = host.foldChat(chat).state;
    assert.equal(empty.scene.at, REALM, 'swipe 1 names no place: the realm road stop of .181');
    assert.equal(empty.places['loc.roadside_rise_by_the_millstream_path'], undefined, 'the place of swipe 0 does not exist on swipe 1');
    assert.equal(empty.entities['npc.npcpilgrim_woman'], undefined);
    const withoutPilgrim = structuredClone(empty);
    // back to swipe 0: its own record is active again; nothing is re-extracted or rolled
    msg.swipe_id = 0;
    msg.mes = msg.swipes[0];
    msg.extra = structuredClone(msg.swipe_info[0].extra);
    onSwipedV4(chat, i);
    assert.deepEqual(host.foldChat(chat).state, withPilgrim);
    // reload of the saved chat on either swipe
    const saved = JSON.parse(JSON.stringify(chat));
    assert.deepEqual(host.foldChat(saved).state, withPilgrim);
    saved[i].swipe_id = 1;
    saved[i].mes = saved[i].swipes[1];
    saved[i].extra = structuredClone(saved[i].swipe_info[1].extra);
    onSwipedV4(saved, i);
    assert.deepEqual(host.foldChat(saved).state, withoutPilgrim);
});
