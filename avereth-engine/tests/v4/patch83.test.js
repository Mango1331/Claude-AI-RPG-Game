// Patch 8.3 (docs/PATCH8_3_DUNGEON_FLOORS_CULLS.md): Dungeon floor identity, reachable cull quests and the quest
// context, against the live test of 22.10.2026 02:00 (tests/v4/live_1022a.json, build .27, GLM-5.3-Flash): the stair
// down from the gate of the Old Crown Catacombs booked "Old Crown Catacombs, level 1" as level 2 (behind level 1's
// seal), and "Skeletons in the Burial Galleries (3)" asked 3 restless skeletons of a level whose cycle held 2.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { loadProductContent, ROOT } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { buildContext } from '../../src/context.js';
import { prepareGenerationAsync, processReplyAny } from '../../src/v4/runtime.js';
import { levelVia } from '../../src/v4/dungeon.js';
import { floorAt, levelSpan, sealRefusal, runNow, syncEvents } from '../../src/v4/living.js';
import { bookBoard, defeatTally, goalText, contractReady } from '../../src/v4/guild.js';
import { Chat4 } from './harness.js';
import { campaign, say, walk, inject, living, ahead, slotDelta, delve, hero, fightAll, linesOf, way, GO, CATA, GROTTO } from './patch8_lib.js';

const content = await loadProductContent();
const fx = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/v4/live_1022a.json'), 'utf8'));
const ROOM = 'loc.old_crown_catacombs.old_crown_catacombs_level_1';
const SKELETONS = 'quest.skeletons_in_the_burial_galleries';
const raw = (n) => fx.messages[n].extra.avereth.extraction.raw;
const newRoom = (name, parent = CATA) => ({ new: { name, kind: 'interior', parent } });

/** The live chat up to message n (exclusive), played on with a scripted planner. */
function live(n) {
    const g = new Chat4(content);
    g.chat = fx.messages.slice(0, n).map((m) => structuredClone(m));
    const ask = g.llm;
    g.llm = async (req) => (req.purpose.startsWith('plan') ? g.plans.shift() ?? null : ask(req));
    return g;
}
/** Delve on until the level's encounters are met and fought (as tests/v4/patch8.test.js clearLevel). */
async function clearLevel(g, floor, { root = CATA, names = 'Part', max = 8 } = {}) {
    for (let i = 0; i < max; i++) {
        if (living(g, root).run.floors[floor].cleared) return;
        await delve(g, `${names} ${floor}.${i + 1}`, { root });
        await fightAll(g);
    }
    assert.fail(`level ${floor} not cleared`);
}
/** A creature of the story or of an encounter, dead (the engine's death: its status fact). */
function dead(s, id, e) {
    s.entities[id] = { id, kind: 'creature', status: 'dead', ...e };
    s.facts[`f.${id}.status`] = { id: `f.${id}.status`, s: id, p: 'status', o: 'dead', since: { turn: s.turn, minute: s.clock.minute }, until: null, hard: true, visibility: 'public', importance: 0.9, source: { kind: 'engine' } };
}
const NEED = { branch: 'loc.alderwatch', rank: 'Novice', missing: 5, day: 1, have: [], c: true };
/** The live board of #11 (its five listings as the generator wrote them, numbers as booked) booked again on its state. */
function liveBoard(s = structuredClone(foldChat(fx.messages, 11).state)) {
    const listings = rec(fx.messages[11]).events.filter((e) => e.t === 'quest.created').map((e) => e.d.quest)
        .map((q) => ({ title: q.title, client: q.client, rank: q.rank, level: q.level, qtype: q.qtype, payout_gold: q.payout_gold, task: q.task, desired_end_state: q.desired_end_state, objectives: q.objectives.map(({ id, status, ...o }) => o), proof: q.proof.map(({ id, ...p }) => p) }));
    return book(s, listings);
}
function book(s, listings) {
    const p = parseBoard(JSON.stringify({ listings }), content, NEED, s);
    const events = [];
    bookBoard(s, content, NEED, p.listings, (e) => events.push(e));
    return { p, s, quests: events.filter((e) => e.t === 'quest.created').map((e) => e.d.quest), events };
}
const active = (q, s) => ({ ...q, status: 'active', taker: 'pc', history: [...q.history, { turn: s.turn, minute: s.clock.minute, status: 'active' }] });

// ------------------------------------------------------------------------------------------------ A. floor identity
test('8.3 floor 1 (live #16): the stair down from the gate of the Catacombs reaches level 1, not level 2 behind its seal; the live save keeps its stored level 2; reading the reply again (a regenerate) books level 1, once', async () => {
    // the live run as stored: the room "level 1" on level 2, and level 1's seal in front of it (a dead end)
    const old = foldChat(fx.messages).state;
    assert.equal(old.places[ROOM].level, 2, 'the stored place.created of .27 is not repaired by the code');
    assert.match(sealRefusal(old, ROOM), /sealed until the guardian of level 1 falls/);
    // the same reply read again under this build (its regenerate or swipe with the same answer)
    const g = live(16);
    const r = await g.reply(fx.messages[16].mes, raw(16));
    const s = g.state();
    assert.equal(s.scene.at, CATA, 'at the gate');
    assert.equal(s.places[ROOM].level, 1, 'the first level below the gate');
    assert.equal(floorAt(s, ROOM), 1);
    assert.equal(sealRefusal(s, ROOM), null, 'nothing above level 1 to seal it');
    assert.deepEqual(levelSpan(s, ROOM), s.dungeons[CATA].floors[1].spans.minion, 'its foes are level 1\'s');
    const link = Object.values(s.links).find((l) => l.b === ROOM);
    assert.equal(link.a, CATA);
    assert.equal(link.dir, 'down');
    assert.equal(link.feature, 'feat.1', 'the crumbled flight still bars it');
    const made = r.record.events.filter((e) => e.t === 'place.created' && e.d.place.id === ROOM);
    assert.equal(made.length, 1);
    assert.equal(made[0].d.place.level, 1);
    // replay is the same state, and receiving the reply again changes nothing (no second room, no second event)
    assert.equal(JSON.stringify(foldChat(g.chat).state), JSON.stringify(s));
    assert.deepEqual(processReplyAny(g.chat, r.id, content, {}), { changed: false });
});

test('8.3 floor 2 (Old Crown, played): gate → stair down → level 1 with level 1\'s encounter; its seal holds the stair to level 2 until level 1 is cleared (his credit); back to the gate and in again; then level 2', async () => {
    const g = await campaign(content);
    hero(g);
    await walk(g, CATA, { text: '*I go to the Old Crown Catacombs*', prose: 'The ruined chapel; a stair goes down.' });
    // the stair down from the gate, shown and taken in one reply (13B in one answer)
    await say(g, '*I take the stair down*', GO({ new: 'the stair down' }, 'I take the stair down'));
    const a = ahead(g);
    assert.equal(a.floor, 1, 'the engine\'s first encounter is level 1\'s');
    await g.reply('He goes down the stair into the upper gallery.', { expected: { 1: { arrived: true, at: newRoom('Upper gallery'), with: null } }, deltas: [way(newRoom('Upper gallery'), { dir: 'down', name: 'stair down' }), slotDelta(a.slot)] });
    let s = g.state();
    const upper = s.scene.at;
    assert.notEqual(upper, CATA, 'in, not turned back by a seal (.27: level 2 behind level 1\'s seal)');
    assert.equal(s.places[upper].level, 1);
    const foes = s.dungeons[CATA].run.floors[1].slots[0].entities;
    assert.equal(foes.length, a.slot.count);
    const span = s.dungeons[CATA].floors[1].spans.minion;
    for (const id of foes) assert.ok(s.entities[id].profile.level >= span[0] && s.entities[id].profile.level <= span[1], 'a foe of level 1\'s window');
    await fightAll(g);
    // .190 (B5, D1c): the way down is at the end of level 1, not here; a stair the story tells is no way
    await say(g, '*I take the stair down*', GO({ new: 'the stair down' }, 'I take the stair down'));
    assert.match(linesOf(g), /there is no way down here: the way down to level 2 of Old Crown Catacombs is at the end of level 1/);
    await g.reply('He goes down the stair into the deep ossuary.', { expected: { 1: { arrived: true, at: newRoom('Deep ossuary'), with: null } }, deltas: [way(newRoom('Deep ossuary'), { dir: 'down', name: 'stair down' })] });
    s = g.state();
    assert.equal(s.scene.at, upper, 'he stays');
    assert.ok(!Object.values(s.places).some((p) => p.name === 'Deep ossuary'), 'no room the story made');
    // level 1 cleared by him
    await clearLevel(g, 1);
    const x = living(g);
    assert.ok(x.clears.some((c) => c.floor === 1 && c.credit === 'pc'), 'his credit');
    // the way back: out to the gate and in again by the known room (still level 1)
    const at1 = g.state().scene.at;
    await say(g, '*I go back up to the chapel*', GO(CATA, 'I go back up to the chapel'));
    await g.reply('He climbs back up into the daylight of the chapel.', { expected: { 1: { arrived: true, at: CATA, with: null } }, deltas: [] });
    assert.equal(g.state().scene.at, CATA);
    await say(g, '*I go back down to the upper gallery*', GO(upper, 'I go back down to the upper gallery'));
    await g.reply('He goes back down into the upper gallery.', { expected: { 1: { arrived: true, at: upper, with: null } }, deltas: [] });
    s = g.state();
    assert.equal(s.scene.at, upper);
    assert.equal(s.places[upper].level, 1);
    assert.ok(at1);
    // the way down is open now, at the end of level 1 where he cleared it: back there along the parts he knows, then down
    await say(g, '*I walk back to the warden\'s hall*', GO(at1, 'I walk back to the warden\'s hall'));
    await g.reply('He walks back through the galleries.', { expected: { 1: { arrived: true, at: at1, with: null } }, deltas: [] });
    assert.equal(g.state().scene.at, at1);
    await say(g, '*I take the stair down to the deep ossuary*', GO({ new: 'the stair down to the deep ossuary' }, 'I take the stair down to the deep ossuary'));
    assert.equal(ahead(g).floor, 2);
    await g.reply('He goes down into the deep ossuary.', { expected: { 1: { arrived: true, at: newRoom('Deep ossuary'), with: null } }, deltas: [] });
    s = g.state();
    const deep = s.scene.at;
    assert.equal(deep, `${CATA}.l2_s1`);
    // Arch-P3/4 (§13.4.1, §13.3.3): the section keeps the story's name 'Deep ossuary' → the engine's name (a part told by the story is refused dungeon_way; the default arrival enters the engine's section)
    assert.equal(s.places[deep].name, 'part 1 of level 2');
    assert.equal(floorAt(s, deep), 2);
});

test('8.3 floor 3 (Glimmerdeep, a part beside its gate): a way from the gate without a stair reaches level 1, and so does a way up; the encounter there is level 1\'s', async () => {
    const g = await campaign(content, { greeting: 'SYSTEM INITIALIZATION COMPLETE\n`Location: Public roadside verge outside Glassmere, Caelreth`' });
    hero(g);
    inject(g, [{ t: 'guild.registered', d: { rank: 'Novice', branch: 'loc.glassmere', power_rank: 'F' } }]);
    await walk(g, GROTTO, { text: '*I go to the Glimmerdeep Grotto*', prose: 'The cleft in the hills.' });
    // in by the gate's fee (Patch 8.1), then on into a part beside it
    const fee = Object.values(g.state().offers).find((o) => o.gate === GROTTO && o.status === 'open');
    if (fee) {
        await say(g, '*I pay the fee*', { type: 'offer.accept', offer: fee.id, lines: ['l1'], qty: null, quote: 'I pay the fee' });
        await g.reply('He pays.', { expected: {}, deltas: [] });
    }
    const first = await delve(g, 'Outer Gallery', { root: GROTTO });
    const s = g.state();
    // Arch-P3/4 (§13.4.1, §13.3.3): the part named by the story ('Outer Gallery') → the engine's first section of level 1 (the told part is refused dungeon_way; the default arrival enters the section)
    const outer = s.places[`${GROTTO}.l1_s1`];
    assert.equal(s.scene.at, outer.id);
    assert.ok(!Object.values(s.places).some((p) => p.name === 'Outer Gallery'), 'no room the story made');
    assert.equal(outer.level, 1);
    assert.ok(first.slot, 'an encounter placed ahead');
    assert.ok(s.dungeons[GROTTO].run.floors[1].slots.some((sl) => sl.id === first.slot.id), 'one of level 1\'s');
    // every way from a gate into its Dungeon reaches level 1, beside it, down or up
    for (const dir of [null, 'down', 'up']) assert.equal(levelVia(s, GROTTO, { a: GROTTO, dir }), 1, String(dir));
    // .190 B1 (R-B6): Glimmerdeep has one level: a way down is a slope of level 1, never a level 2 that does not exist
    assert.equal(levelVia(s, outer.id, { a: outer.id, dir: 'down' }), 1, 'no level 2 in a one-level Dungeon');
    assert.equal(levelVia(s, outer.id, { a: outer.id, dir: null }), 1);
});

test('8.3 floor 4: a building or cave explored room by room that is no true Dungeon keeps its own place as level 1 (its cellar is level 2, as before)', () => {
    const s = {
        places: {
            'loc.town': { id: 'loc.town', kind: 'settlement', parent: null },
            'loc.town.inn': { id: 'loc.town.inn', kind: 'site', parent: 'loc.town', rooms: true },
            'loc.cata': { id: 'loc.cata', kind: 'site', parent: null, rooms: true, dungeon: { real: true } },
            'loc.cata.hall': { id: 'loc.cata.hall', kind: 'interior', parent: 'loc.cata', level: 1 },
            'loc.cata.ossuary': { id: 'loc.cata.ossuary', kind: 'interior', parent: 'loc.cata', level: 2 },
        },
        links: {},
    };
    assert.equal(levelVia(s, 'loc.town.inn', { a: 'loc.town.inn', dir: 'down' }), 2, 'the inn\'s cellar');
    assert.equal(levelVia(s, 'loc.town.inn', { a: 'loc.town.inn', dir: null }), 1);
    assert.equal(levelVia(s, 'loc.cata', { a: 'loc.cata', dir: 'down' }), 1, 'the gate of a true Dungeon');
    assert.equal(levelVia(s, 'loc.cata.hall', { a: 'loc.cata.hall', dir: 'down' }), 2);
    assert.equal(levelVia(s, 'loc.cata.ossuary', { a: 'loc.cata.ossuary', dir: 'up' }), 1);
    assert.equal(levelVia(s, 'loc.cata.ossuary', { a: 'loc.cata.hall', dir: 'down' }), 1, 'the way back up from level 2');
});

test('8.3 cull 4: the board reads the cycle the Dungeon holds at the time: after a reset falls due (not booked yet) the next cycle\'s draw, the same the reset books when he comes', () => {
    const s = structuredClone(foldChat(fx.messages).state);
    const x = s.dungeons[CATA];
    s.scene.at = 'loc.alderwatch.guild_hall';
    s.clock.minute = x.cycle_start + x.reset_min + 30;
    const predicted = runNow(s, content, CATA);
    const events = [];
    syncEvents(s, content, (e) => events.push(e));
    const reset = events.find((e) => e.t === 'dungeon.reset' && e.d.id === CATA);
    assert.equal(reset.d.cycle, 2);
    assert.deepEqual(predicted.floors, reset.d.floors);
    assert.deepEqual(runNow(foldChat(fx.messages).state, content, CATA), foldChat(fx.messages).state.dungeons[CATA].run, 'within its cycle, the cycle it holds');
});

// ------------------------------------------------------------------------------------------------ D. quest context
test('8.3 context 1: the Guild pays, its client and the locals never (no local sign-off suggested); QUEST PLAY: for a contract in a Living Dungeon the Dungeon is its complication, no further hurdle on the way in, a hazard of the place stays possible; a contract outside keeps the general line', () => {
    const s = foldChat(fx.messages, 16).state;
    const text = buildContext(s, content, { input: 'Skeletons in the Burial Galleries' }).text;
    assert.doesNotMatch(text, /locals confirm/);
    assert.match(text, /paid by the Guild when turned in at a front desk, never by its client or other locals/);
    assert.match(text, /For a contract in a Living Dungeon \(Old Crown Catacombs\) the Dungeon itself is that complication: its foes, dangerous parts, guardian and seals, which the engine places; invent no further hurdle for the contract in front of it or on the way in\. A hazard the place plausibly holds of itself \(a trap, a damaged stair\) stays possible\./);
    const t = structuredClone(s);
    t.quests[SKELETONS].status = 'listed';
    t.quests['quest.wolves_at_the_sheepfolds'] = active(t.quests['quest.wolves_at_the_sheepfolds'], t);
    const outside = buildContext(t, content, { input: 'wolves' }).text;
    assert.match(outside, /QUEST PLAY: only when the current scene\/action is actually pursuing a nontrivial active Quest/);
    assert.doesNotMatch(outside, /Living Dungeon \(/);
});

test('8.3 blocked 1 (live #17): "i enter it" stays BLOCKED by the crumbled flight: he may come up to it and see it, never past or over it, and no attempt is made; he stays at the gate', async () => {
    const g = live(17);
    const r = await say(g, '*i enter it*', GO(ROOM, 'i enter it'));
    assert.equal(r.action, 'context');
    const lines = linesOf(g);
    assert.match(lines, /BLOCKED — the way to Old Crown Catacombs, level 1 is barred by crumbled stair flight \(feat\.1\): going there does not get him past it\./);
    assert.match(lines, /He may come up to it and see it, but he does not get past or over it and makes no attempt on it: he stays on this side, where he is/);
    assert.equal(g.state().scene.at, CATA);
    // the same turn read again (a regenerate): the same record, no second resolution
    const before = JSON.stringify(rec(g.chat.at(-1)).events);
    await prepareGenerationAsync(g.chat, content, { type: 'regenerate', settings: { planner: true }, llm: g.llm });
    assert.equal(JSON.stringify(rec(g.chat.at(-1)).events), before);
});
