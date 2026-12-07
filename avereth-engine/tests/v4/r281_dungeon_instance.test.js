// .281 Etappe 3 Teil A – the Dungeon lifecycle: floor instance, reset expiry, survivors (Dungeonreview B1, B2, B5, R8,
// V5 and §7 Abnahmeschutz; ENT-346, ENT-347, ENT-348). Played through the product's host path (tests/v4/patch8_lib.js:
// scripted planner and extractor answers, Old Crown Catacombs, seed 7), no provider, no network.
//  - Survivors (ENT-346): a met encounter that is not resolved stays where its individuals are (where he left them after
//    a flight, the place a wandering minion met him): DUNGEON AHEAD and the extractor's catalog name its roster, a walk
//    there (forward or back) goes to it, and the story showing their kind there means them, the same individuals with
//    their HP; never new ones, no XP or loot for the return. The level stays clearable to its guardian.
//  - Reset (ENT-347): an individual of a renewed level instance gets one expiry note and nothing else (no death, flight,
//    surrender, loot, XP or clear); it is no danger on the way, no roster, no return by its kind. One before his eyes when
//    the level he stands on is renewed by force (R8) stays while he sees it and expires once he is apart from it; a
//    waiting companion is never touched.
//  - Instance (ENT-348): the calendar, the slot definition and the instance are apart: a level he stands on at its reset
//    keeps its instance ("l1c1") until it is really renewed; its individuals and its clear are of that instance; the
//    deferred and the forced renewal each bring a new one; no level instance is drawn twice.
// "until .280" marks a case red on 502b4c76; the others are protection cases.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, walk, delve, hero, fightAll, living, inject, linesOf, lastUser, slotDelta, GO, CATA } from './patch8_lib.js';
import { catalogLines, occupancy, applyLivingEvent } from '../../src/v4/living.js';
import { foldChat, messageEvents, rec } from '../../src/host.js';
import { availableActions, validateActionSelection } from '../../src/action_input.js';
import * as Validate from '../../src/validate.js';
import { engineAt } from '../../tools/replay/replay.mjs';
import * as Pruefer from '../../tools/replay/mechanical_invariants.mjs';

const content = await loadProductContent();
const E = await engineAt();
const { validateState } = Validate;
const S1 = `${CATA}.l1_s1`, S2 = `${CATA}.l1_s2`;
const QUIET = { open: false }, DANGER = { open: true, kind: 'danger' };
async function withForce(force, fn) { const was = content.rules.pulse.force; content.rules.pulse.force = force; try { return await fn(); } finally { content.rules.pulse.force = was; } }
const days = (g, n) => inject(g, [{ t: 'time.advanced', d: { minutes: n * 1440, why: 'test' } }]);
const floor = (g, n = 1) => living(g).run.floors[n];
const slotOf = (g, id, n = 1) => floor(g, n).slots.find((sl) => sl.id === id);
const of = (r, t) => (r?.record?.events || r?.events || []).filter((e) => e.t === t);
const since = (g, i) => g.chat.slice(i).flatMap((m) => rec(m)?.events || []);
/** The story shows the encounter by its kind only (as a natural extractor does without the engine's ref). */
const byKind = (sl, count, seq = 2) => ({ seq, type: 'creature.new', ref: 'the bones from before', species: sl.species, anchor: sl.anchor, desc: [sl.species], count, present: true, band: 'MEDIUM', cluster: null, stronger: null, threat: true, more: null });
const arrive = (g, at, prose, deltas = []) => g.reply(prose, { expected: { 1: { arrived: true, at, with: null } }, deltas });
/** Strike the first of these foes until it falls, then run; he gets away and stays in the room (src/engine.js). */
async function killOneAndFlee(g, ids) {
    let s = g.state();
    for (let i = 0; i < 8 && s.entities[ids[0]].status !== 'dead'; i++) {
        await say(g, '*I use mage.flame_lance on it*', { type: 'use_skill', skill: 'mage.flame_lance', target: ids[0], quote: 'I use mage.flame_lance on it' });
        await g.reply('The fight goes on.', { expected: {}, deltas: [] });
        s = g.state();
    }
    assert.equal(s.entities[ids[0]].status, 'dead');
    for (let i = 0; i < 8 && s.encounter; i++) {
        await say(g, '*I run away*', { type: 'flee', quote: 'I run away' });
        await g.reply('He runs.', { expected: {}, deltas: [] });
        s = g.state();
    }
    assert.equal(s.encounter, null, 'he got away');
    const survivors = ids.filter((id) => s.entities[id].status !== 'dead');
    assert.ok(survivors.length >= 1);
    return survivors;
}
/** Delve on and fight until the level is cleared (quiet parts between). */
async function clearLevel(g, n = 1, name = 'Part') {
    for (let i = 0; i < 8 && !floor(g, n).cleared; i++) {
        await delve(g, `${name} ${i + 1}`);
        await fightAll(g);
    }
    assert.ok(floor(g, n).cleared, `level ${n} cleared`);
}
/**
 * The whole chat: the log keys (src/validate.js scanChat), the linear Prüfer's event rules (expiry included) from the
 * first message after the test's own precondition (hero: a Level the Prüfer would not let pass as play), validateState
 * at every player boundary, and the fold of the chat equal to the state.
 */
function whole(g, label) {
    assert.deepEqual(Validate.scanChat(g.chat, { eventsOf: messageEvents, recordOf: rec }), []);
    const s = E.state.emptyState();
    for (const [i, m] of g.chat.entries()) {
        if (m.is_user && i > g.from) assert.deepEqual(validateState(s, content), [], `${label}#${i} state`);
        const events = messageEvents(m);
        if (i <= g.from) for (const e of events) E.state.applyEvent(s, e);
        else Pruefer.checkRecord(E, s, events, `${label}#${i}`);
    }
    assert.deepEqual(validateState(g.state(), content), []);
    assert.deepEqual(foldChat(structuredClone(g.chat)).state, g.state(), 'the fold of the chat is the state');
    assert.equal(JSON.stringify(s), JSON.stringify(g.state()), 'the linear pass is the state');
}
/** A campaign with Alaric strong enough for the Catacombs (the precondition ends at message g.from). */
async function delver() {
    const g = await campaign(content);
    hero(g);
    g.from = g.chat.length - 1;
    return g;
}

test('ENT-346 B1/V5: after a flight the survivor stays where he left it: named in the catalog there, the walk back in goes to it, its kind means it (same individual, same HP, no new creature, no XP or loot for the return); the level is cleared to its guardian', async () => {
    await withForce(QUIET, async () => {
        const g = await delver();
        await walk(g, CATA, { text: '*I go to the Old Crown Catacombs*', prose: 'The chapel; a stair goes down.' });
        await delve(g, 'First gallery');
        const bones = structuredClone(slotOf(g, 'bones'));
        assert.equal(bones.at, S1);
        const survivors = await killOneAndFlee(g, bones.entities);
        let s = g.state();
        const hp = Object.fromEntries(survivors.map((id) => [id, s.entities[id].profile.hp]));
        assert.equal(s.scene.at, S1, 'he stays in the room he got away in');
        for (const id of survivors) { assert.ok(!s.scene.present.includes(id)); assert.equal(s.entities[id].left.at, S1); }
        // the same room: the extractor's catalog names the roster here (until .280: only in the turn of a placement)
        const here = catalogLines(s, { extractor: true }).join('\n');
        assert.match(here, /enter.{0,90}existing ID/i);
        assert.match(here, /position.{0,90}distance/i);
        assert.ok(survivors.every((id) => here.includes(id)) && here.includes(`ENGINE ENCOUNTER ${bones.ref}`), `until .280: the survivor is not in the catalog where he left it\n${here}`);
        // out to the gate and back into that room: the walk goes to the encounter (until .280: "holds no foe")
        await walk(g, CATA, { text: '*I go back out to the chapel*', prose: 'The chapel.' });
        await say(g, '*I go back into the first gallery*', GO(S1, 'I go back into the first gallery'));
        const lines = linesOf(g);
        assert.match(lines, /DUNGEON AHEAD \(the engine's\) — known encounter in this section: /, `until .280: ${lines}`);
        assert.ok(survivors.every((id) => lines.includes(id)));
        assert.doesNotMatch(lines, /holds no foe/);
        assert.equal(living(g).ahead.slot, 'bones', 'the walk is bound to that encounter (one reference this turn)');
        assert.ok(catalogLines(g.state(), { extractor: true }).join('\n').includes(survivors[0]));
        // the story shows the bones by their kind: they are the survivors (until .280: dungeon_foe, nobody there)
        const r = await arrive(g, S1, 'He is back in the first gallery; the bones stand there.', [byKind(bones, survivors.length)]);
        s = g.state();
        assert.deepEqual(of(r, 'delta.rejected').map((e) => e.d.rule), [], `until .280: ${JSON.stringify(of(r, 'delta.rejected').map((e) => e.d.reason))}`);
        for (const id of survivors) { assert.ok(s.scene.present.includes(id), `${id} is back`); assert.equal(s.entities[id].profile.hp, hp[id], 'the same HP'); }
        assert.equal(of(r, 'entity.created').filter((e) => e.d.entity.kind === 'creature').length, 0, 'no new creature');
        assert.equal(of(r, 'xp.changed').length + of(r, 'object.created').length, 0, 'no XP or loot for the return');
        assert.deepEqual(slotOf(g, 'bones').entities, bones.entities, 'the roster is the same');
        // the fight goes on with them; then the level is cleared to its guardian (until .280 the guardian never came)
        await fightAll(g);
        assert.ok(survivors.every((id) => g.state().entities[id].status === 'dead'));
        await clearLevel(g);
        assert.equal(floor(g).cleared.credit, 'pc');
        assert.equal(slotOf(g, 'warden').entities.length, 1, 'the guardian was met');
        whole(g, 'r281_dungeon_b1');
    });
});

test('ENT-346 B1: a wandering minion he got away from stays at the place it met him: the line ahead says where, the walk back there goes to it, and its kind there means it', async () => {
    const g = await delver();
    await withForce(QUIET, async () => {
        await walk(g, CATA, { text: '*I go to the Old Crown Catacombs*', prose: 'The chapel; a stair goes down.' });
        await delve(g, 'First Burial Gallery');
        await fightAll(g);
    });
    // PULSE package B: the free minion of the level comes to him here (its own section lies further on)
    await withForce(DANGER, () => say(g, '*I look around the gallery*', { type: 'other', what: 'look around', quote: 'I look around the gallery' }));
    const wander = structuredClone(slotOf(g, 'gallery'));
    await g.reply('Restless skeletons shamble out of a side niche toward him.', { expected: {}, deltas: [slotDelta(wander, 1)] });
    assert.equal(slotOf(g, 'gallery').at, S1, 'met where it came to him');
    await withForce(QUIET, async () => {
        const survivors = await killOneAndFlee(g, slotOf(g, 'gallery').entities);
        const hp = survivors.map((id) => g.state().entities[id].profile.hp);
        // on into the next part: no further encounter while it stands, and the line says where it stands
        await say(g, '*I go on deeper*', GO({ new: 'deeper' }, 'I go on deeper'));
        assert.match(linesOf(g), /previously met foes of level 1 still stand \(\d+ restless skeletons? at First Burial Gallery\)/, `until .280: where they stand is not told\n${linesOf(g)}`);
        await g.reply('He goes on into a low passage.', { expected: { 1: { arrived: true, at: { new: { name: 'Low passage', kind: 'interior', parent: CATA } }, with: null } }, deltas: [] });
        assert.equal(g.state().scene.at, S2);
        // back to the place it met him: the walk goes to it (until .280 a walk back placed nothing)
        await say(g, '*I go back to the burial gallery*', GO(S1, 'I go back to the burial gallery'));
        assert.match(linesOf(g), /known encounter in this section: /, `until .280: ${linesOf(g)}`);
        assert.ok(survivors.every((id) => linesOf(g).includes(id)));
        const r = await arrive(g, S1, 'Back in the burial gallery a restless skeleton waits.', [byKind(wander, survivors.length)]);
        const s = g.state();
        assert.deepEqual(of(r, 'delta.rejected').map((e) => e.d.rule), [], `until .280: ${JSON.stringify(of(r, 'delta.rejected').map((e) => e.d.reason))}`);
        assert.deepEqual(survivors.map((id) => s.scene.present.includes(id) && s.entities[id].profile.hp), hp, 'the same individuals with their HP');
        assert.equal(of(r, 'entity.created').filter((e) => e.d.entity.kind === 'creature').length, 0);
        // a newcomer of another kind is still no foe of the level (Patch 8.4.1 stays)
        const ghoul = await (async () => { await say(g, '*I wait and listen*'); return g.reply('A ghoul lurches in.', { expected: {}, deltas: [{ ...byKind(wander, 1, 1), ref: 'ghoul', species: 'ghoul', anchor: 'ghoul', desc: ['ghoul'] }] }); })();
        assert.ok(of(ghoul, 'delta.rejected').some((e) => e.d.rule === 'dungeon_foe'));
        whole(g, 'r281_dungeon_wander');
    });
});

test('a confirmed return needs no new sighting of the known living roster; a refused trip, absence and another room do not restore targets', async () => {
    await withForce(QUIET, async () => {
        const g = await delver();
        await walk(g, CATA, { text: '*I go to the Old Crown Catacombs*', prose: 'The chapel.' });
        await delve(g, 'First gallery');
        const originals = [...slotOf(g, 'bones').entities];
        const survivors = await killOneAndFlee(g, originals);
        const observer = survivors[0];
        await walk(g, CATA, { text: '*I go back to the chapel*', prose: 'The chapel.' });
        const atGate = structuredClone(g.chat);
        const hp = g.state().entities[observer].profile.hp;
        const choice = { id: 'target', kind: 'attack', skill: 'mage.flame_lance', target: observer };
        for (const [label, change, expected] of [
            ['standing', null, true],
            ['departed', { left: { at: S1, standing: false } }, false],
            ['in a different room', { left: { at: CATA, standing: true } }, false],
            ['expired', { expired: { dungeon: CATA, instance: 'l1c1', cycle: 2 } }, false],
            ['surrendered', { surrendered_to: 'pc' }, false],
            ['fled', { fled: { encounter: 'earlier' } }, false],
            ['only seen across a threshold', { sight_at: CATA }, false],
        ]) {
            g.chat = structuredClone(atGate);
            if (change) inject(g, [{ t: 'entity.updated', d: { id: observer, set: change } }]);
            const before = g.state();
            assert.equal(availableActions(before, content).targets.some(t => t.id === observer), false, label);
            const back = await walk(g, S1, { text: '*I go back into the first gallery*', prose: 'He enters the first gallery.' });
            const state = foldChat(JSON.parse(JSON.stringify(g.chat))).state;
            assert.equal(state.scene.at, S1);
            assert.equal(state.scene.present.includes(observer), expected, label);
            assert.equal(availableActions(state, content).targets.some(t => t.id === observer), expected, label);
            assert.equal(validateActionSelection(choice, state, content).ok, expected, label);
            assert.equal(state.entities[observer].profile.hp, hp);
            assert.ok(!state.scene.present.includes(originals[0]), 'the killed skeleton stays dead');
            assert.deepEqual(['entity.created', 'xp.changed', 'object.created', 'encounter.started'].flatMap(type => of(back, type)), []);
            assert.equal(foldChat(g.chat, atGate.length).state.scene.at, CATA);
        }
        // A visible group can still receive its narrated range. Walking away or being hidden
        // when he leaves removes the authority for a later automatic return, without killing it.
        for (const hidden of [false, true]) {
            g.chat = structuredClone(atGate);
            const farther = { ...byKind(slotOf(g, 'bones'), survivors.length), band: 'LONG' };
            await walk(g, S1, { text: '*I go back into the first gallery*', deltas: [farther], prose: 'He enters the first gallery. Skeletons stand far away.' });
            assert.equal(g.state().scene.positions[observer].band, 'LONG');
            if (hidden) inject(g, [{ t: 'scene.concealed', d: { ids: [observer] } }]);
            else {
                await say(g, '*I watch the skeleton*');
                await g.reply('The skeleton leaves.', { expected: {}, deltas: [{ seq: 1, type: 'leave', who: observer }] });
            }
            await walk(g, CATA, { text: '*I go back to the chapel*', prose: 'The chapel.' });
            assert.equal(g.state().entities[observer].left.standing, false);
            await walk(g, S1, { text: '*I go back into the first gallery*', prose: 'He enters the first gallery.' });
            assert.ok(!g.state().scene.present.includes(observer));
        }
        g.chat = structuredClone(atGate);
        await walk(g, S1, { text: '*I go back into the first gallery*', arrived: false, prose: 'He stays at the chapel.' });
        assert.equal(g.state().scene.at, CATA);
        assert.ok(!g.state().scene.present.includes(observer));
    });
});

test('ENT-347 B2: the reset expires the survivor of the renewed level: one note, no death, flight, surrender, loot, XP or clear; no danger on the way through its room, no roster, no return by its kind', async () => {
    await withForce(QUIET, async () => {
        const g = await delver();
        await walk(g, CATA, { text: '*I go to the Old Crown Catacombs*', prose: 'The chapel; a stair goes down.' });
        await delve(g, 'First gallery');
        const bones = structuredClone(slotOf(g, 'bones'));
        const [survivor] = await killOneAndFlee(g, bones.entities);
        // Walk back past the witnessed survivors in the first gallery and out before the reset.
        await delve(g, 'Second gallery');
        await fightAll(g);
        assert.equal(g.state().scene.at, S2);
        await say(g, '*I go back to the first gallery*', GO(S1, 'I go back to the first gallery'));
        await arrive(g, S1, 'He crosses the first gallery quickly.');
        await walk(g, CATA, { text: '*I go out to the chapel*', prose: 'The chapel.' });
        await walk(g, 'loc.alderwatch', { text: '*I go back to Alderwatch*', prose: 'Alderwatch.' });
        const before = structuredClone(g.state().entities[survivor]);
        days(g, 4);
        const i = g.chat.length;
        await walk(g, CATA, { text: '*I go to the catacombs again*', prose: 'The chapel again.' });
        const events = since(g, i);
        assert.ok(living(g).cycle >= 2 && of({ events }, 'dungeon.reset').length === 1);
        // the way to the second part through the first gallery is free (until .280: CLARIFY, "where he left the risen bones")
        const go = await say(g, '*I go to the second gallery*', GO(S2, 'I go to the second gallery'));
        assert.notEqual(go?.action, 'panels', `until .280: ${(go?.panels || []).join(' ')}`);
        assert.deepEqual(lastUser(g).events.findLast((x) => x.t === 'outcome.recorded').d.outcome.resolutions.map((x) => [x.type, x.status]), [['go', 'authorized']]);
        await arrive(g, S2, 'He walks through to the second gallery.');
        const expiry = events.filter((e) => e.d?.id === survivor);
        assert.deepEqual(expiry.map((e) => [e.t, Object.keys(e.d.set || {})]), [['entity.updated', ['expired']]], 'one note, nothing else');
        assert.deepEqual([expiry[0].d.set.expired.dungeon, expiry[0].d.set.expired.instance], [CATA, 'l1c1']);
        const e = g.state().entities[survivor];
        assert.deepEqual([e.status, e.fled, e.surrendered_to, e.looted, e.party_resolution, e.left], [before.status, before.fled, before.surrendered_to, before.looted, before.party_resolution, before.left], 'history stays');
        assert.equal(of({ events }, 'xp.changed').length, 0);
        assert.ok(!of({ events }, 'dungeon.cleared').some((c) => c.d.instance === 'l1c1'));
        assert.ok(!of({ events }, 'object.created').some((o) => o.d.object.source?.foe === survivor));
        // back in its room: no roster, and the bones by their kind are not the expired one
        await say(g, '*I go back to the first gallery*', GO(S1, 'I go back to the first gallery'));
        assert.ok(!linesOf(g).includes(survivor));
        assert.ok(!catalogLines(g.state(), { extractor: true }).join('\n').includes(survivor));
        await arrive(g, S1, 'Bones lie about the first gallery.', [byKind(bones, 1)]);
        assert.ok(!g.state().scene.present.includes(survivor), 'an expired individual does not come back');
        whole(g, 'r281_dungeon_b2');
    });
});

test('ENT-348 B5: the level he stands on at its reset keeps its instance: what is met and cleared there is of that instance; leaving it renews it as a new instance, and its second clear is a clear of another instance', async () => {
    await withForce(QUIET, async () => {
        const g = await delver();
        await walk(g, CATA, { text: '*I go to the Old Crown Catacombs*', prose: 'The chapel; a stair goes down.' });
        await delve(g, 'First gallery');
        await fightAll(g);
        days(g, 4);
        await say(g, '*I wait*');
        await g.reply('He waits.', { expected: {}, deltas: [] });
        const C2 = living(g).cycle;
        assert.ok(C2 >= 2);
        assert.deepEqual(living(g).deferred, [1]);
        // the next encounter of the kept level belongs to its instance (until .280: stamped with the calendar's new cycle)
        const r = await delve(g, 'Second gallery');
        const met = slotOf(g, 'gallery').entities;
        assert.ok(met.length > 0);
        for (const id of met) assert.equal(g.state().entities[id].slot.cycle, 1, `until .280: ${JSON.stringify(g.state().entities[id].slot)}`);
        assert.deepEqual([floor(g).instance, floor(g).cycle, floor(g, 2).instance], ['l1c1', 1, `l2c${C2}`], 'the calendar moved on; his level keeps its instance');
        for (const id of met) assert.equal(g.state().entities[id].slot.instance, 'l1c1');
        assert.ok(of(r, 'dungeon.slot').every((e) => e.d.instance === 'l1c1'));
        await fightAll(g);
        await clearLevel(g, 1, 'Kept part');
        const first = since(g, 0).filter((e) => e.t === 'dungeon.cleared' && e.d.floor === 1);
        assert.deepEqual(first.map((e) => [e.d.instance, e.d.cycle, e.d.credit]), [['l1c1', 1, 'pc']], 'until .280: the clear of the kept level carried the new cycle');
        // out: the kept level is renewed now, as a new instance of its own
        await walk(g, CATA, { text: '*I walk back to the chapel*', prose: 'Back at the chapel.' });
        assert.deepEqual(living(g).deferred, []);
        assert.deepEqual([floor(g).instance, floor(g).cycle, floor(g).cleared], [`l1c${C2}`, C2, null]);
        // its second clear is another instance's (until .280: two clears of level 1 with the same cycle, Fable P6)
        await clearLevel(g, 1, 'New part');
        const clears = since(g, 0).filter((e) => e.t === 'dungeon.cleared' && e.d.floor === 1);
        assert.deepEqual(clears.map((e) => e.d.instance), ['l1c1', `l1c${C2}`]);
        assert.equal(new Set(clears.map((e) => `${e.d.floor}/${e.d.cycle}`)).size, 2);
        whole(g, 'r281_dungeon_b5');
        // the state region (src/validate.js STATE_REGIONS.dungeons) names each broken form of it
        const state = g.state();
        const now = floor(g).slots.find((sl) => sl.entities.length);
        const broken = (change) => { const t = structuredClone(state); change(t, t.dungeons[CATA].run.floors[1]); return validateState(t, content); };
        const cases = [
            ['an individual of the old instance on the roster', (t, run) => run.slots.find((sl) => sl.id === 'gallery').entities.push(met[0]), `${met[0]} on the roster of ${CATA}/l1c${C2}/gallery belongs to ${CATA}/l1c1/gallery`],
            ['an expired individual on the roster', (t) => { t.entities[now.entities[0]].expired = { dungeon: CATA, instance: `l1c${C2}` }; }, `${now.entities[0]} on the standing roster ${CATA}/l1c${C2}/${now.id} is expired`],
            ['an expiry that is a death', (t) => { t.entities[met[0]].expired = { dungeon: CATA, instance: 'l1c1' }; }, `${met[0]} is expired and also dead`],
            ['an instance that is not its own draw', (t, run) => { run.instance = 'l1c9'; }, `dungeon ${CATA} level 1: instance l1c9 is not its own draw`],
        ];
        for (const [what, change, message] of cases) {
            const found = broken(change);
            assert.ok(found.some((p) => p.startsWith(message)), `${what}: ${found.join(' | ') || 'no problem'}`);
        }
    });
});

test('ENT-347/348 R8: the forced renewal of the level he stands on brings a new instance; a foe before his eyes stays while he sees it and expires once he is apart from it; a waiting companion stays as she is', async () => {
    await withForce(QUIET, async () => {
        const g = await delver();
        await walk(g, CATA, { text: '*I go to the Old Crown Catacombs*', prose: 'The chapel; a stair goes down.' });
        await delve(g, 'First gallery');
        await fightAll(g);
        days(g, 4);
        await say(g, '*I wait*');
        await g.reply('He waits.', { expected: {}, deltas: [] });
        assert.deepEqual(living(g).deferred, [1]);
        // a companion waits for him in the first gallery (a member of his party, not of an encounter)
        inject(g, [
            { t: 'entity.created', d: { entity: { id: 'npc.mara', kind: 'npc', name: 'Mara', descriptors: ['lantern-bearer'], traits: '', status: 'alive', at: S1, created: { turn: 1, minute: 0 }, card: {} } } },
            { t: 'party.member', d: { who: 'npc.mara', mode: 'wait', standard: true, combat: false, watch: false, at: S1, previous: 0 } }]);
        await delve(g, 'Second gallery');
        const foes = slotOf(g, 'gallery').entities;
        assert.ok(foes.length > 0 && foes.every((id) => g.state().scene.present.includes(id)) && !g.state().encounter, 'they stand before him; no fight');
        const held = occupancy(g.state(), living(g)).pc;
        // the next reset falls due while he still stands on the kept level: it is renewed now in any case
        days(g, 4);
        const i = g.chat.length;
        await say(g, '*I hold still*');
        await g.reply('He holds still.', { expected: {}, deltas: [] });
        const x = living(g);
        assert.ok(x.cycle > 2 && !x.deferred.length, 'his level renewed by force');
        let s = g.state();
        for (const id of foes) assert.ok(s.scene.present.includes(id) && !s.entities[id].expired && s.entities[id].status !== 'dead', 'nothing changes before his eyes');
        assert.ok(!since(g, i).some((e) => e.t === 'entity.status' || e.t === 'xp.changed' || e.t === 'dungeon.cleared'), 'the renewal is no death, XP or clear');
        const mara = s.entities['npc.mara'];
        assert.deepEqual([mara.status, mara.expired, s.party.members['npc.mara'].mode, s.party.members['npc.mara'].at], ['alive', undefined, 'wait', S1], 'the waiting companion stays as she is');
        assert.equal(occupancy(s, x).pc, held, 'she still holds her place inside');
        // he walks away: now they are apart from him and expire (instance l1c1), standing where he left them
        const j = g.chat.length;
        await say(g, '*I go back to the first gallery*', GO(S1, 'I go back to the first gallery'));
        const one = await arrive(g, S1, 'He goes back; Mara is waiting with her lantern.');
        s = g.state();
        const notes = since(g, j).filter((e) => e.t === 'entity.updated' && e.d.set?.expired);
        assert.deepEqual(notes.map((e) => e.d.id).sort(), [...foes].sort());
        assert.ok(notes.every((e) => e.d.set.expired.instance === 'l1c1' && Object.keys(e.d.set).length === 1));
        for (const id of foes) assert.deepEqual([s.entities[id].status, s.entities[id].left?.at], ['alive', S2]);
        assert.ok(!s.entities['npc.mara'].expired);
        assert.ok(!catalogLines(s, { extractor: true }).join('\n').includes(foes[0]));
        assert.equal(floor(g).instance, `l1c${x.cycle}`, 'the forced renewal brought a new instance of his level');
        // a swipe of that reply books the same expiry and gives the same Dungeon and individuals (patch 8 (8) pattern)
        const before = JSON.stringify([s.dungeons, s.entities]);
        g.chat.pop();
        const two = await arrive(g, S1, 'He walks back; Mara waits there with her lantern.');
        const expiries = (r) => of(r, 'entity.updated').filter((e) => e.d.set?.expired);
        assert.deepEqual(expiries(two), expiries(one));
        assert.equal(JSON.stringify([g.state().dungeons, g.state().entities]), before);
        whole(g, 'r281_dungeon_r8');
    });
});

test('ENT-348: every level instance is drawn once; the reducer reads an older save\'s run and event from the calendar cycle (nothing rewritten)', () => {
    const scan = Validate.createLogScan();
    const run = { parts: 0, pace: [0], slots: [], cleared: null };
    scan.events([{ t: 'dungeon.reset', d: { id: CATA, cycle: 2, floors: { 1: run } } }], 'message 3');
    scan.events([{ t: 'dungeon.reset', d: { id: CATA, cycle: 2, floors: { 1: run } } }], 'message 7');
    assert.deepEqual(scan.problems, [`message 7: level instance l1c2 of ${CATA} drawn twice (first at message 3)`]);
    const expiry = Validate.createLogScan();
    expiry.events([{ t: 'entity.updated', d: { id: 'mon.a', set: { expired: { dungeon: CATA, instance: 'l1c1' }, status: 'dead' } } }, { t: 'dungeon.cleared', d: { id: CATA, instance: 'l1c1', floor: 1 } }], 'message 4');
    assert.deepEqual(expiry.problems, ['message 4: the expiry of mon.a also sets status', `message 4: level instance ${CATA}/l1c1 cleared in the message its individuals expired`]);
    expiry.events([{ t: 'entity.updated', d: { id: 'mon.a', set: { expired: { dungeon: CATA, instance: 'l1c1' } } } }], 'message 5');
    assert.match(expiry.problems.at(-1), /mon\.a expired twice/);
    // an older save: its established run and its events carry no instance; the fold reads them as before
    const state = {};
    const fresh = () => ({ parts: 0, pace: [0], slots: [{ id: 'bones', entities: [] }], cleared: null });
    applyLivingEvent(state, { t: 'dungeon.established', d: { dungeon: { id: CATA, cycle: 1, run: { floors: { 1: fresh(), 2: fresh() } } } } });
    const x = state.dungeons[CATA];
    assert.deepEqual([x.run.floors[1].instance, x.run.floors[1].cycle], ['l1c1', 1]);
    // the regular reset keeps level 1 for him (deferred); an old event stamped with the calendar still reaches it
    applyLivingEvent(state, { t: 'dungeon.reset', d: { id: CATA, cycle: 2, cycle_start: 0, floors: { 2: fresh() }, deferred: [1] } });
    applyLivingEvent(state, { t: 'dungeon.slot', d: { id: CATA, cycle: 2, floor: 1, slot: 'bones', set: { entities: ['mon.old'] } } });
    assert.deepEqual(x.run.floors[1].slots[0].entities, ['mon.old']);
    // a current event reaches only its own instance
    applyLivingEvent(state, { t: 'dungeon.slot', d: { id: CATA, cycle: 2, instance: 'l1c2', floor: 1, slot: 'bones', set: { entities: ['mon.other'] } } });
    assert.deepEqual(x.run.floors[1].slots[0].entities, ['mon.old']);
    applyLivingEvent(state, { t: 'dungeon.slot', d: { id: CATA, cycle: 1, instance: 'l1c1', floor: 1, slot: 'bones', set: { at: 'room' } } });
    assert.equal(x.run.floors[1].slots[0].at, 'room');
    // the deferred renewal (cycle unchanged) brings level 1 as a new instance; the reset's own cycle names it
    applyLivingEvent(state, { t: 'dungeon.reset', d: { id: CATA, cycle: 2, cycle_start: 0, floors: { 1: { ...fresh(), instance: 'l1c1', cycle: 1 } }, deferred: [] } });
    assert.deepEqual([x.run.floors[1].instance, x.run.floors[2].instance], ['l1c2', 'l2c2']);
});
