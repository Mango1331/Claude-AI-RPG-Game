// .281 Gegenreview 1, group 1 (state, events, travel, Dungeon): three findings of the independent review after Etappe 9,
// each a cause of its own, played through the product's host path (tests/v4/patch8_lib.js: scripted planner and extractor
// answers), no provider, no network. Red on HEAD 091d9cf9 (before the correction) by the reviewer's probes and the same
// cases here ("until GR1"); the rest are protection cases.
//  - Party work (ENT-350; Etappe 3 B4): what his party did on a level counts for a contract to clear it only as far as it
//    was done while the contract was his active one, in the order of the log, as its credit (creditContracts): an
//    encounter resolved before he took it adds nobody's work, no share and no XP to it (src/v4/living.js clearEvents).
//  - The leg (ENT-311, Etappe 2): the one leg of a reply is the step whose window PULSE decided (auth.pulse.leg, its
//    seq), not the message's first step out on the land: a step to a wild place before it claims no window. A record
//    without that field (before .281) keeps the rule before it (src/v4/pulse.js pulseFinish, src/v4/world.js leg).
//  - Expiry (ENT-347): an individual of a renewed Dungeon level instance (entity.expired) is brought into no scene by
//    any report, by its id or its name (src/delta.js bringIn), as a dead one is not.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, walk, delve, hero, fightAll, living, inject, lastUser, outcomeOf, GO, CATA } from './patch8_lib.js';
import { foldChat, messageEvents, rec } from '../../src/host.js';
import * as Validate from '../../src/validate.js';
import { engineAt } from '../../tools/replay/replay.mjs';
import * as Pruefer from '../../tools/replay/mechanical_invariants.mjs';
import { toJsonLines } from '../../tools/extract_adapter.mjs';

const content = await loadProductContent();
const E = await engineAt();
async function withForce(force, fn) { const was = content.rules.pulse.force; content.rules.pulse.force = force; try { return await fn(); } finally { content.rules.pulse.force = was; } }
const QUIET = { open: false };
const OPEN = (kind) => ({ open: true, kind });
const rejectedOf = (r) => r.record.events.filter((e) => e.t === 'delta.rejected').map((e) => `${e.d.rule}#${e.d.item?.seq}`);
/** The whole chat: log keys (scanChat), the Prüfer from the end of the precondition, validateState at every player boundary, the fold. */
function whole(g, label) {
    assert.deepEqual(Validate.scanChat(g.chat, { eventsOf: messageEvents, recordOf: rec }), []);
    const s = E.state.emptyState();
    for (const [i, m] of g.chat.entries()) {
        if (m.is_user && i > g.from) assert.deepEqual(Validate.validateState(s, content), [], `${label}#${i} state`);
        const events = messageEvents(m);
        if (i <= g.from) for (const e of events) E.state.applyEvent(s, e);
        else Pruefer.checkRecord(E, s, events, `${label}#${i}`);
    }
    assert.deepEqual(Validate.validateState(g.state(), content), []);
    assert.deepEqual(foldChat(structuredClone(g.chat)).state, g.state(), 'the fold of the chat is the state');
}

// ------------------------------------------------------------------------------------------------ ENT-350 party work
const HALL = 'loc.alderwatch.guild_hall';
const Q = 'quest.skeletons_in_the_upper_galleries';
const CLEAR = { title: 'Skeletons in the Upper Galleries', client: 'Temple Wardens of Alderwatch', rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 60, task: 'Clear level 1 of the Old Crown Catacombs.', desired_end_state: 'Level 1 of the Old Crown Catacombs is clear.', objectives: [{ verb: 'DEFEAT', what: 'restless skeletons', qty: null, unit: null, where: 'Old Crown Catacombs, level 1' }], proof: [] };
const hunt = (i) => ({ title: `Cull the wolf at Farm ${i}`, client: `Farmer ${i}`, rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 30, task: `Cull one wolf at Farm ${i}.`, desired_end_state: `The wolf at Farm ${i} is defeated.`, objectives: [{ verb: 'DEFEAT', what: 'wolf', qty: 1, unit: null, where: `Farm ${i}` }], proof: [], habitat: { species: 'wolf', anchor: 'wolf', min_level: 1, max_level: 1 } });

test('ENT-350 party work: an encounter his party resolved before he took the contract adds nobody\'s work to it; what they resolve while it is his counts, the clear\'s credit with it; one share at the turn-in', async () => {
    await withForce(QUIET, async () => {
        const g = await campaign(content);
        inject(g, [{ t: 'guild.registered', d: { rank: 'Novice', branch: 'loc.alderwatch', power_rank: 'F' } }]);
        hero(g);
        // Mara is of his party (a test's precondition); what she does in his fights is the combat's record of it
        // (entity.updated party_resolution, src/engine.js), stated here after each fight
        inject(g, [
            { t: 'entity.created', d: { entity: { id: 'npc.mara', kind: 'npc', name: 'Mara', descriptors: ['lantern-bearer'], traits: '', status: 'alive', at: g.state().scene.at, created: { turn: 1, minute: 0 }, card: {} } } },
            { t: 'party.member', d: { who: 'npc.mara', mode: 'wait', standard: true, combat: false, watch: false, at: HALL, previous: 0 } }]);
        g.from = g.chat.length - 1;
        const floor = () => living(g).run.floors[1];
        const keys = (ids) => ids.map((id) => `${CATA}/1/1/${id}`).sort();
        const resolvedSlots = () => floor().slots.filter((sl) => sl.entities.length && sl.entities.every((id) => g.state().entities[id].status === 'dead')).map((sl) => sl.id);
        const withMara = () => {
            const s = g.state();
            const dead = floor().slots.flatMap((sl) => sl.entities).filter((id) => s.entities[id].status === 'dead' && !s.entities[id].party_resolution);
            inject(g, dead.map((id) => ({ t: 'entity.updated', d: { id, set: { party_resolution: { encounter: 'enc.test', actor: 'pc', members: ['pc', 'npc.mara'] } } } })));
        };
        // before any contract: the first gallery's encounter, resolved with Mara
        await walk(g, CATA, { text: '*I go to the Old Crown Catacombs*', prose: 'The chapel; a stair goes down.' });
        await delve(g, 'First gallery');
        await fightAll(g);
        withMara();
        const before = resolvedSlots();
        assert.ok(before.length >= 1 && !floor().cleared, 'part of the level, before the contract');
        await walk(g, CATA, { text: '*I go back out*', prose: 'The chapel.' });
        await walk(g, HALL, { text: '*I go to the Guild hall*', prose: 'The Guild hall.' });
        g.listings = [hunt(1), hunt(2), hunt(3), hunt(4), CLEAR];
        await say(g, '*I read the board*', { type: 'board.read', rank: null, quote: 'I read the board' });
        await g.reply('The board hangs by the desk.', { expected: {}, deltas: [] });
        await say(g, '*I take the skeletons contract*', { type: 'quest.accept', quest: Q, quote: 'I take the skeletons contract' });
        await g.reply('The clerk logs it and hands him the slip.', { expected: {}, deltas: [] });
        assert.equal(g.state().quests[Q].status, 'active');
        assert.deepEqual(Object.keys(g.state().quests[Q].party_work || {}), [], `until GR1: ${JSON.stringify(Object.keys(g.state().quests[Q].party_work || {}))} (work done before he took it)`);
        // while it is his: the rest of the level, with Mara; the clear earns the credit (same instance)
        await walk(g, CATA, { text: '*I go to the Old Crown Catacombs*', prose: 'The chapel; a stair goes down.' });
        for (let i = 0; i < 8 && !floor().cleared; i++) { await delve(g, `Part ${i + 1}`); await fightAll(g); withMara(); }
        await say(g, '*I wait*');
        await g.reply('Time passes.', { expected: {}, deltas: [] });
        const s = g.state();
        assert.deepEqual([floor().cleared?.credit, s.quests[Q].clear_credit?.instance], ['pc', 'l1c1']);
        const after = resolvedSlots().filter((id) => !before.includes(id));
        assert.ok(after.length >= 1);
        assert.deepEqual(Object.keys(s.quests[Q].party_work).sort(), keys(after), 'only the work done while the contract was his');
        assert.deepEqual(s.quests[Q].standard_workers, ['npc.mara']);
        // turned in: her one ordinary share of the work she did for it
        await walk(g, CATA, { text: '*I go back up to the chapel*', prose: 'The chapel.' });
        await walk(g, HALL, { text: '*I go back to the Guild hall*', prose: 'The Guild hall; Mara waits there.' });
        await say(g, '*I turn in the contract*', { type: 'quest.turn_in', quest: Q, quote: 'I turn in the contract' });
        await g.reply('The clerk checks the slip.', { expected: {}, deltas: [] });
        const t = g.state();
        assert.equal(t.quests[Q].status, 'completed');
        assert.equal(Object.values(t.party.claims).filter((c) => c.who === 'npc.mara' && c.source === Q).length, 1, 'her share once');
        whole(g, 'gr1_party_work');
    });
});

// ------------------------------------------------------------------------------------------------ ENT-311 the leg
const ASH = 'SYSTEM INITIALIZATION COMPLETE\n`Location: Public roadside verge outside Ashbridge, Duskreach`';
const DUSK = 'realm.duskreach', BG = 'loc.blackgate';
const W1 = 'loc.r281_ford', W2 = 'loc.r281_tower';
const wild = (id, name) => ({ t: 'place.created', d: { place: { id, name, kind: 'wilderness', parent: DUSK, realm: DUSK, tags: [], by: 'story' } } });
const PEDDLER = { type: 'person.new', ref: 'peddler', name: null, role: 'peddler', desc: ['peddler with a handcart'], present: true, relevant: true, threat: false, at: null, band: 'SHORT' };
const moves = (r) => r.record.events.filter((e) => e.t === 'scene.moved').map((e) => e.d.at ?? e.d.place);
const pulseOutcome = (r) => r.record.events.find((e) => e.t === 'pulse.outcome')?.d || {};
/** At a wild ford with no settlement; one message: to the old watchtower (a wild place: no window), then on to Blackgate (the road: PULSE's leg). */
async function fromFord(kind, { legacy = false } = {}) {
    const g = await campaign(content, { greeting: ASH });
    inject(g, [wild(W1, 'Greywater ford'), wild(W2, 'Old watchtower')]);
    await withForce(QUIET, () => walk(g, W1, { text: '*I go to the Greywater ford*', prose: 'He walks to the ford.' }));
    await withForce(OPEN(kind), () => say(g, '*I go to the old watchtower, then on to Blackgate*', GO(W2, 'I go to the old watchtower'), GO(BG, 'then on to Blackgate')));
    const o = outcomeOf(g);
    assert.deepEqual(o.auth.gos.map((x) => [x.seq, x.to]), [[1, W2], [2, BG]]);
    assert.deepEqual([o.auth.pulse.exposure, o.auth.pulse.leg, o.auth.pulse.passing], ['travel', 2, true], 'the window is the leg to Blackgate\'s');
    // a record of an older build: the outcome without the field
    if (legacy) delete o.auth.pulse.leg;
    return g;
}

test('ENT-311 the leg is the step PULSE decided: a passing event after the arrival at a wild place on the way is on the way to Blackgate, its person there; with no arrival nobody is put on the way to the watchtower; an older record keeps the rule before', async () => {
    // arrival at the watchtower, then the peddler on the road on: the point on the way to Blackgate, the peddler there
    const g = await fromFord('meeting');
    const meeting = { expected: { 1: { arrived: true, at: W2, with: null }, 2: { arrived: false, at: null, with: null } },
        deltas: [{ seq: 1, type: 'arrive', at: W2, with: null, forced_by: null }, { seq: 2, ...PEDDLER }] };
    // ADAPTED MOCK (Arch-P3/4): arrived false of step 2 beside the arrive of step 1 is, in the line contract, step 2's halt
    // (tools/extract_adapter.mjs emits a halt only for an answer without any arrive, so the converted answer alone would
    // arrive at Blackgate by default): the original answer converted, plus that halt line
    const r = await g.reply('He reaches the old watchtower. Further on, toward Blackgate, a peddler hails him.', `${toJsonLines(JSON.stringify(meeting))}\n${JSON.stringify({ type: 'halt', step: 2 })}`);
    assert.deepEqual(moves(r), [W2, DUSK, 'On the way to Blackgate'], `until GR1: ${JSON.stringify(moves(r))} (the peddler met at the watchtower)`);
    // Arch-P3/4 (§13.4.1, §13.8): passing_point realm.duskreach → null (a passing event books no point on the way any more;
    // where he stops is the halt line's)
    assert.equal(pulseOutcome(r).passing_point, null);
    const peddler = r.record.events.find((e) => e.t === 'entity.created' && e.d.entity.kind === 'npc')?.d.entity.id;
    assert.ok(peddler && g.state().scene.present.includes(peddler) && g.state().scene.at === DUSK);
    assert.ok(Object.values(g.state().intents || {}).some((i) => i.status === 'active' && i.place === BG), 'Blackgate stays his goal');
    assert.deepEqual(rejectedOf(r), []);
    // no arrival at the watchtower reported: the leg to Blackgate never began; nobody is put "on the way to" the watchtower
    const quiet = await fromFord('trace');
    const q = await quiet.reply('On the road fresh tracks cross the way; he goes on.', { expected: { 1: { arrived: false, at: null, with: null }, 2: { arrived: false, at: null, with: null } }, deltas: [{ seq: 1, type: 'time', minutes: 60 }] });
    // Arch-P3/4 (§13.4.1, §13.8): nobody on the way to the watchtower → the answer's no-arrival of step 1 is its halt line
    // (tools/extract_adapter.mjs): he stopped on the way to the watchtower, as in the older record below; PULSE's leg places
    // nothing at the reply any more (no passing point)
    // Mechanikrunde T5 (ENT-424): [DUSK, …] → the stop lies in the area he set out in: the ford is itself an area, so he
    // stays at it, labelled on his way (as K14-M #29 at the willow dam)
    assert.deepEqual(moves(q), [W1, 'On the way to Old watchtower'], JSON.stringify(moves(q)));
    assert.equal(pulseOutcome(q).passing_point, null);
    // protection: an older record (no auth.pulse.leg) keeps the rule before: the first step out on the land
    const old = await fromFord('trace', { legacy: true });
    const o = await old.reply('On the road fresh tracks cross the way; he goes on.', { expected: { 1: { arrived: false, at: null, with: null }, 2: { arrived: false, at: null, with: null } }, deltas: [{ seq: 1, type: 'time', minutes: 60 }] });
    assert.deepEqual(moves(o), [W1, 'On the way to Old watchtower']);
});

// ------------------------------------------------------------------------------------------------ ENT-347 expiry
test('ENT-347 an expired individual is brought into no scene: enter or aware naming it by id is refused, it stays out; the Prüfer passes the chat', async () => {
    await withForce(QUIET, async () => {
        const g = await campaign(content);
        hero(g);
        g.from = g.chat.length - 1;
        const S1 = `${CATA}.l1_s1`;
        await walk(g, CATA, { text: '*I go to the Old Crown Catacombs*', prose: 'The chapel; a stair goes down.' });
        await delve(g, 'First gallery');
        const ids = living(g).run.floors[1].slots.find((sl) => sl.id === 'bones').entities;
        // one falls, he runs: the other stays in the gallery
        let s = g.state();
        for (let i = 0; i < 8 && s.entities[ids[0]].status !== 'dead'; i++) {
            await say(g, '*I use mage.flame_lance on it*', { type: 'use_skill', skill: 'mage.flame_lance', target: ids[0], quote: 'I use mage.flame_lance on it' });
            await g.reply('The fight goes on.', { expected: {}, deltas: [] });
            s = g.state();
        }
        for (let i = 0; i < 8 && s.encounter; i++) { await say(g, '*I run away*', { type: 'flee', quote: 'I run away' }); await g.reply('He runs.', { expected: {}, deltas: [] }); s = g.state(); }
        const survivor = ids.find((id) => g.state().entities[id].status !== 'dead');
        assert.ok(survivor);
        await walk(g, CATA, { text: '*I go out to the chapel*', prose: 'The chapel.' });
        await walk(g, 'loc.alderwatch', { text: '*I go back to Alderwatch*', prose: 'Alderwatch.' });
        inject(g, [{ t: 'time.advanced', d: { minutes: 4 * 1440, why: 'test' } }]);
        await walk(g, CATA, { text: '*I go to the catacombs again*', prose: 'The chapel again.' });
        assert.ok(g.state().entities[survivor].expired, 'the renewal expired it');
        const hp = structuredClone(g.state().entities[survivor].profile);
        await say(g, '*I go down to the first gallery*', GO(S1, 'I go down to the first gallery'));
        const recorded = { expected: { 1: { arrived: true, at: S1, with: null } },
            deltas: [{ seq: 1, type: 'arrive', at: S1, with: null, forced_by: null }, { seq: 2, type: 'enter', who: survivor, evidence: 'The risen bones step out of the dark.' }, { seq: 3, type: 'aware', who: survivor, level: 'aware' }] };
        // ADAPTED MOCK (Arch-P3/4): tools/extract_adapter.mjs makes the old enter a person line, which names people only (the
        // risen bones would be an unnamed newcomer, ambient); in the line contract a known creature is named by a creature line
        // with its id: that line, derived from the original enter, then the rest of the answer converted
        const enter = recorded.deltas.find((d) => d.type === 'enter');
        const lines = [JSON.stringify({ type: 'creature', id: enter.who, species: g.state().entities[enter.who].species, here: true }),
            toJsonLines(JSON.stringify({ ...recorded, deltas: recorded.deltas.filter((d) => d !== enter) }))].join('\n');
        const r = await g.reply('He comes into the first gallery. The risen bones step out of the dark and watch him.', lines);
        s = g.state();
        assert.equal(s.scene.at, S1);
        assert.ok(!s.scene.present.includes(survivor), 'until GR1: the expired individual entered the scene again');
        assert.deepEqual(r.record.events.filter((e) => e.t === 'scene.entered' && e.d.id === survivor), []);
        // Arch-Paket 2 (§13.4.6, contract revision): aware describes someone present; for the absent expired individual it
        // books nothing and needs no refusal of its own (until then world_rule#3 refused the entry it implied)
        // Arch-P3/4 (§13.7.3): the entry refused world_rule#2 → no refusal: the creature line by its id snaps to where the
        // Dungeon has it (presence), the aware of the absent one snaps too; it stays out either way
        assert.deepEqual(rejectedOf(r), []);
        const snaps = r.record.events.find((e) => e.t === 'extract.applied')?.d.snaps || [];
        assert.deepEqual(snaps.map((x) => `${x.type}:${x.rule}`), ['creature.new:presence', 'aware:presence']);
        assert.equal(s.scene.awareness[survivor], undefined);
        assert.deepEqual(s.entities[survivor].profile, hp, 'its history stays as it was');
        whole(g, 'gr1_expired');
    });
});
