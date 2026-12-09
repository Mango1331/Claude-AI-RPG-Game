// .270 (G2/G3, main: recherche/AVERETH_G2G3_SZENENAUTORITAET_ENTSCHEIDUNG.md): the stop of an open travel PULSE
// window becomes the place the reply names for it, and a person told before the arrival at their place is met there
// after it. On the real, archived prefixes and recorded raw extraction answers (no provider): the target cases Z1–Z3
// (red: as recorded on .265/.268; green: this build), Z4 (the wardens stay refused: the story left the Dungeon without
// a GO), the controls K1–K4, the negative probes N1–N8 (the archived Z2 answer told elsewhere) and the revision path
// of SillyTavern's stored swipes (host level: swipes/swipe_id/swipe_info as ST saves them; no browser).
//
// Arch-P5 (Fachplan §13.4, §13.7, §13.8; replay class reconciled one test at a time, tests/replay/reference/arch5/
// replay_class_reconciliation.json): the recorded answers are of the old contract and played through the adapter
// (ADAPTED MOCK, tools/extract_adapter.mjs: its scene field and a present person's at are no fields of the line contract).
// The stop of an open journey is the engine's point on the realm road ("On the way to …", §13.4.1), no place the reply's
// setting makes (the stop places of G2 are removed with the standpoints and micro places, §13.8: category B/C); who is
// there follows the narration (class V, §13.1: the refusals scene_context and arrive:no_go are gone, category B); G3's
// reordering of people before an arrival is gone with the arrival chronology (§12.6, Arch-P4: the lines' own order).
// Kept (P/S): no arrival at the target from a stop, the journey goes on, no move without his GO (in a town, in a Dungeon
// part), no place is made from a rumour or a telling elsewhere, the same reply gives the same events, and ST's swipes and
// a reload fold to the state of the swipe shown. The negative probes N3–N8 (a patched scene or a present person's at) and
// the G3 order test are deleted: they secured the removed stop authority and chronology.
import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { engineAt, normalizeEvent } from '../../tools/replay/replay.mjs';
import { onSwipedV4 } from '../../src/v4/runtime.js';
import { messageEvents } from '../../src/host.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const { pool, cases } = JSON.parse(gunzipSync(fs.readFileSync(new URL('g23/originals.json.gz', import.meta.url))));
const { host, runtime, content } = await engineAt(root);
const CASE = Object.fromEntries(cases.map((c) => [c.id, c]));
const messagesOf = (id) => structuredClone(CASE[id].messages.map((k) => pool[k]));
const REALM = 'realm.valedorn_crown';
import { toJsonLines } from '../../tools/extract_adapter.mjs';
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
    // ADAPTED MOCK (Arch-P5): the recorded answer of the old contract is converted to JSON Lines (tools/extract_adapter.mjs);
    // the purpose of a retry is its role (extract_repair, …: the same extract)
    await runtime.runExtraction(chat, i, content, async ({ purpose }) => { calls.push(purpose); return toJsonLines(JSON.stringify(raw)); });
    const fold = host.foldChat(chat);
    assert.deepEqual(fold.errors, []);
    return { chat, i, state: fold.state, events: host.rec(chat[i]).events, recorded: recorded.events, calls };
}

test('Z1 red/green: the pilgrim met at the new roadside place of an open travel window is met there, on his stop on the realm road (Arch-P5: no stop place)', async () => {
    const { state, events, recorded, calls } = await reply('Z1');
    assert.deepEqual(rejected(recorded).filter((r) => r.startsWith('person.new')), ['person.new:scene_context'], 'red: .265 refused her');
    assert.equal(recorded.find((e) => e.t === 'scene.moved')?.d.at, REALM, 'red: .265 stopped him on the realm road');
    assert.deepEqual(calls, ['extract']);
    // Arch-P5 (category C/B): the stop is the engine's point on the realm road, no place of the reply's setting
    assert.deepEqual(created(events, 'place'), []);
    assert.equal(state.scene.at, REALM);
    assert.deepEqual(others(state), ['npc.npcpilgrim_woman']);
    assert.deepEqual(rejected(events).filter((r) => r.startsWith('person')), []);
    // still a stop short of the target (.181): no arrival there, the journey goes on
    assert.notEqual(state.scene.at, 'loc.old_crown_catacombs');
    assert.equal(state.scene.approaching, 'loc.old_crown_catacombs');
    assert.ok(events.some((e) => e.t === 'scene.moved' && e.d.place === 'On the way to Old Crown Catacombs'));
});

test('Z2 red/green: the four road robbers on the way are met at his stop with their toll, threat and obstacle; no new place (Arch-P5: the realm road stop)', async () => {
    const { state, events, recorded } = await reply('Z2');
    assert.equal(rejected(recorded).filter((r) => r.endsWith(':scene_context')).length, 12, 'red: .265 refused people, awareness, positions, facts, thread, feature');
    assert.equal(state.scene.at, REALM, 'Arch-P5 (C): his stop on the realm road');
    assert.deepEqual(created(events, 'place'), [], 'no place, no duplicate');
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

test('Z4: the story took Alaric out of the Dungeon on a local approach without a GO – he stays in its part, no place is made (Arch-P5: the wardens are no refusal)', async () => {
    const { state, events } = await reply('Z4');
    // kept (P, Dungeon structure; S): without his GO he does not leave the part of the Dungeon he is in, no place is made
    assert.equal(state.scene.at, 'loc.old_crown_catacombs.l1_s1');
    assert.ok(!events.some((e) => e.t === 'scene.moved'));
    assert.deepEqual(created(events, 'place'), []);
    // Arch-P5 (category B, §13.1 V, §13.8): the refusals of the wardens (scene_context) and of the arrive (no_go, no line of
    // the contract) are gone; who is there follows the narration
});

test('K1–K4 controls: a reported arrive at the stop and a missing GO keep their handling (Arch-P5: the stop on the realm road, no refusals)', async () => {
    const k1 = await reply('K1');
    assert.equal(k1.state.scene.at, 'loc.old_crown_catacombs');
    assert.deepEqual(created(k1.events, 'place').map((p) => [p.id, p.parent, p.kind]), [['loc.alders_on_the_west_road', REALM, 'wilderness']]);
    // Arch-P5 (category C, class V/D): the woman met at the stop is no longer booked at it (the flat model, Arch-Paket 2: her
    // place is the realm; the old two arrivals of one answer have no chronology in the line contract) – not asserted here
    const k2 = await reply('K2');
    assert.equal(k2.state.scene.at, REALM, 'Arch-P5 (C): his stop on the realm road; the place told is made');
    assert.deepEqual(created(k2.events, 'place').map((p) => p.id), ['loc.clay_bank_narrows_on_the_ford_road']);
    assert.deepEqual(others(k2.state), ['npc.npcbig_axeman', 'npc.npccrossbowman', 'npc.npcspearman']);
    assert.deepEqual(rejected(k2.events), []);
    for (const id of ['K3', 'K4']) {
        const k = await reply(id);
        assert.equal(k.state.scene.at, 'loc.ashbridge.ashbridge_market_district', `${id}: no GO, no move`);
        assert.ok(!k.events.some((e) => e.t === 'scene.moved'), `${id}: no move`);
        assert.deepEqual(created(k.events, 'place'), []);
        // Arch-P5 (category B): the refusals arrive:no_go and person.new:scene_context are gone (no arrive line; class V)
    }
});

const NEGATIVE = [
    ['N1 only seen from afar: nobody becomes present', { person: { present: false }, drop: ['aware', 'position'] },
        (r) => { assert.equal(r.state.scene.at, REALM, 'Arch-P5 (C): the realm road stop'); assert.deepEqual(others(r.state), []); assert.equal(created(r.events, 'npc').length, 4); assert.deepEqual(rejected(r.events), []); }],
    ['N2 a rumour: no person, facts only, no own scene — the realm road', { scene: null, drop: ['person.new', 'aware', 'position'] },
        (r) => { assert.equal(r.state.scene.at, REALM); assert.deepEqual(created(r.events, 'npc'), []); }],
    // Arch-P5: N3–N8 (the scene patched to the Guild hall, a Dungeon gate or room, an unknown id, a new place under the town,
    // "here"; a present person's at) deleted – those are no fields of the line contract (the adapter drops them, each probe
    // was the plain Z2 answer) and the stop authority they secured is removed (§13.8, category B)
];
for (const [name, patch, check] of NEGATIVE) {
    test(`negative probe ${name}`, async () => {
        const r = await reply('Z2', patch);
        check(r);
        assert.deepEqual(created(r.events, 'place'), [], 'no place is made');
        assert.notEqual(r.state.scene.at, 'loc.alderwatch', 'never the target');
    });
}

// Arch-P5: the test "G3 keeps the order where it is not a single arrival" (sceneSteps moving a person told at a place behind
// the arrival there) is deleted – the reordering is gone with the arrival chronology (§12.6, §13.8; Arch-P4: the lines'
// own order, src/v4/extract.js sceneSteps), category B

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
    assert.equal(withPilgrim.scene.at, REALM, 'Arch-P5 (C): his stop on the realm road');
    assert.ok(withPilgrim.entities['npc.npcpilgrim_woman']);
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
    await runtime.runExtraction(chat, i, content, async () => toJsonLines(JSON.stringify(raw))); // ADAPTED MOCK (Arch-P5)
    const empty = host.foldChat(chat).state;
    assert.equal(empty.scene.at, REALM, 'swipe 1 names no place: the realm road stop of .181');
    assert.equal(empty.entities['npc.npcpilgrim_woman'], undefined, 'the pilgrim of swipe 0 does not exist on swipe 1');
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
