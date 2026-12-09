// Location architecture .190, stage 2 (docs/LOCATION_ARCHITECTURE_190.md): the movement proof. The GO handler decides a
// step once (mode, the Dungeon it goes into, the scope of a new place) and stores it with the step; the World allows an
// arrival only where that step may end (src/v4/movement.js allowedArrival) and makes a reported place only once the
// arrival is allowed. A scope is no destination; a step named for a Dungeon's way in ends at its gate; a stop short of
// the target stays a stop; a local hunt exploration stays in its habitat. B1: a way down leads to a level the Dungeon has.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { playerTurnV4, replyTurnV4 } from './adapted/turn.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { applyWorld } from './adapted/world.js';
// Arch-P3/4 (§13.4.1, §13.8): allowedArrival (the arrive endpoint check) is removed from movement.js; only stepOf is read
import { stepOf } from '../../src/v4/movement.js';
import { levelVia } from '../../src/v4/dungeon.js';
import { sealRefusal } from '../../src/v4/living.js';
import { contractValue } from '../../tools/replay/contract_c.mjs';
import { campaign, walk, say, linesOf, hero, delve, living, CATA, GO } from './patch8_lib.js';

const content = await loadProductContent();
const load = (f) => JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL(`./fixtures/${f}`, import.meta.url))));
const mage = load('batch186_mage_grotto.json.gz');
const GROTTO = 'loc.glimmerdeep_grotto';
const outside = () => foldChat(structuredClone(mage.chat), 63).state; // .186 Mage on the Grotto road, before its mouth
const turn = (s, text, commands) => playerTurnV4(s, content, text, { c: true, commands });
const gosOf = (t) => t.events.find((e) => e.t === 'outcome.recorded').d.outcome.auth.gos;
const room = (name) => ({ new: { name, kind: 'interior', parent: GROTTO } });
const arriveAt = (at, arrived = true) => ({ scene: at, expected: { 1: { arrived, at, with: null } }, deltas: [{ seq: 1, type: 'arrive', at, with: null, forced_by: null, scene: at }] });

test('.190 movement: a step stores what the GO decided (mode, Dungeon, scope); a record from before .190 gets the same from the same rules', () => {
    const s = outside();
    const t = turn(s, 'I walk the last quarter mile to the Grotto mouth', [{ seq: 1, type: 'go', to: { new: 'the Grotto mouth' }, quote: 'I walk the last quarter mile to the Grotto mouth' }]);
    const [g] = gosOf(t);
    assert.equal(g.to, GROTTO);
    assert.deepEqual([g.mode, g.enter, g.scope, g.relation], ['dungeon', { dungeon: GROTTO, root: GROTTO, gate: true }, GROTTO, 'approach']);
    const { mode, enter, scope, relation, ...old } = g;
    assert.deepEqual(stepOf(s, old), { ...old, mode, enter: { ...enter, gate: false }, scope }, 'an older step names no way in: the Dungeon itself');
});

test('.190 movement .186 Mage #76: a room of the Grotto told from the road, his step not set out for it, is refused and never made (no orphan)', () => {
    const s = outside();
    const t = turn(s, 'I edge toward the cold blue-green glow', [{ seq: 1, type: 'go', to: { new: 'toward the cold blue-green glow' }, quote: 'I edge toward the cold blue-green glow' }]);
    const r = replyTurnV4(t.state, content, arriveAt(room('hollow of the coiled glow')), { prose: 'He finds himself in a hollow of coiled glow.' });
    assert.equal(r.state.scene.at, s.scene.at);
    // Arch-P3/4 (§13.7.2, §13.8): old: the arrive was refused by its endpoint check (passage, "where he did not set out
    // for") → new: the arrive {new} is a place line; a part of a Living Dungeon told of is refused as the Dungeon's own
    // (dungeon_way: its parts are the engine's sections); he stays, no room is made
    assert.ok(r.rejected.some((x) => x.rule === 'dungeon_way' && /parts of Glimmerdeep Grotto are the engine's sections/.test(x.why)), JSON.stringify(r.rejected));
    assert.ok(!r.events.some((e) => e.t === 'place.created'), 'no room left behind');
});

test('.190 movement .186 Mage #63/#64: a step to the Grotto mouth ends at the gate; a room told past it is not entered (gate arrival is not being inside)', () => {
    const s = outside();
    const t = turn(s, 'I walk the last quarter mile to the Grotto mouth and look inside', [{ seq: 1, type: 'go', to: { new: 'the Grotto mouth' }, quote: 'I walk the last quarter mile to the Grotto mouth and look inside' }]);
    const r = replyTurnV4(t.state, content, arriveAt(room('mouth tunnel')), { prose: 'He walks into the mouth tunnel.' });
    assert.equal(r.state.scene.at, GROTTO, 'at the gate he did reach');
    assert.ok(!Object.values(r.state.places).some((p) => p.name === 'mouth tunnel'));
    // Arch-P3/4 (§13.4.1, §13.7.5, §13.8): old: the arrive's endpoint check refused the room with a correction ("he did not
    // go in"; rule passage, a D/V/S reason) → new: his way arrives at the gate by default; the room told past it (a place
    // line) is refused as a part of the Living Dungeon (dungeon_way); the gate holds, nothing is entered or made
    assert.ok(r.rejected.some((x) => x.rule === 'dungeon_way'), JSON.stringify(r.rejected));
});

test('.190 movement: a scope is no destination – "reached" at another place of the town is no arrival at the target (.286: the place the story has him at stands, diagnosis); a stop short of the target stays a stop', async () => {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    await walk(g, 'loc.ashbridge', { text: '*i walk to ashbridge*', prose: 'Ashbridge.' });
    const s = g.state();
    const hall = Object.values(s.places).find((p) => p.parent === 'loc.ashbridge' && /Guild hall/.test(p.name)).id;
    const lane = { new: { name: 'the cooper lane', kind: 'site', parent: 'loc.ashbridge' } };
    const t = turn(s, 'I go to the Guild hall', [{ seq: 1, type: 'go', to: hall, quote: 'I go to the Guild hall' }]);
    const claimed = replyTurnV4(t.state, content, arriveAt(lane, true), { prose: 'He reaches the cooper lane.' });
    // .286 (open movement authority): the lane the story has him reach stands, the receipt's "reached" for the hall is not his
    // place; until .285 refused as not where his step goes – the check is the diagnosis now
    assert.equal(claimed.state.places[claimed.state.scene.at].name, 'the cooper lane');
    assert.ok(!claimed.rejected.some((x) => x.type === 'arrive' && x.rule === 'passage'));
    // Arch-P3/4 (§13.4.1, §13.4.3, §13.8): old: the arrive endpoint diagnosis (cOpen "is not where his step goes") → new: no
    // endpoint check and no diagnosis; his way arrives at the hall by default, then the lane the reply has him go into (a
    // new place of the same town after his own way, place line alaric_here) is where he is
    assert.equal(claimed.cOpen, undefined);
    assert.deepEqual(claimed.events.filter((e) => e.t === 'scene.moved').map((e) => e.d.at), [hall, claimed.state.scene.at]);
    assert.notEqual(claimed.state.scene.at, hall);
    const stop = replyTurnV4(t.state, content, { scene: lane, expected: { 1: { arrived: false, at: null, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: lane, with: null, forced_by: null, scene: lane }] }, { prose: 'Halfway, a cart blocks the cooper lane.' });
    assert.equal(stop.state.places[stop.state.scene.at].name, 'the cooper lane', 'a stop on the way (.181 P2-2)');
});

test('.190 movement: back to where he set out from after a step elsewhere is a leg of its own (RETURNS), not a free arrival', () => {
    const s = outside();
    const start = s.scene.at;
    const t = turn(s, 'I walk to the Grotto mouth, then back to the pack frame', [
        { seq: 1, type: 'go', to: GROTTO, quote: 'I walk to the Grotto mouth' },
        { seq: 2, type: 'go', to: start, quote: 'then back to the pack frame' }]);
    const gos = gosOf(t);
    assert.deepEqual(gos.map((g) => g.to), [GROTTO, start]);
    assert.equal(gos[1].back, true);
    assert.match(t.events.find((e) => e.t === 'outcome.recorded').d.outcome.actions.join('\n'), /2\. RETURNS — to /);
    // alone, it is still nothing to do
    const alone = turn(s, 'I go back to the pack frame', [{ seq: 1, type: 'go', to: start, quote: 'I go back to the pack frame' }]);
    assert.deepEqual(gosOf(alone), []);
});

// Arch-P3/4 (§13.4.1, §13.8): '.190 movement: a local hunt exploration ends in its habitat or a part of it, never at a known
// place beside it' was a unit test of movement.allowedArrival (the arrive endpoint check, removed with `arrive`; old: an
// arrival outside the exploration's habitat was refused → new: there is no reported arrival to check). Deleted.

test('.190 B1: a way down leads to a level the Dungeon has: Glimmerdeep\'s slope stays level 1; the Catacombs\' stair leads to level 2 and its seal still holds', async () => {
    const g = await campaign(content);
    hero(g);
    await walk(g, CATA, { text: '*I go to the Old Crown Catacombs*', prose: 'The ruined chapel; a stair goes down.' });
    await delve(g, 'First Burial Gallery');
    const s = g.state();
    const part = s.scene.at;
    assert.equal(s.places[part].level, 1);
    assert.equal(levelVia(s, part, { a: part, dir: 'down' }), 2, 'the Catacombs have a level 2');
    const below = structuredClone(s);
    below.places[`${CATA}.stair_foot`] = { id: `${CATA}.stair_foot`, name: 'stair foot', kind: 'interior', parent: CATA, realm: s.places[CATA].realm, tags: [] };
    assert.match(sealRefusal(below, `${CATA}.stair_foot`, 2) || '', /sealed until the guardian of level 1 falls/, 'its seal still holds');
    assert.ok(living(g).floors[2]);
});

test('.190 movement: a reply applied twice gives the same events (the step is read from the record, never from the reply)', () => {
    const s = outside();
    const t = turn(s, 'I walk the last quarter mile to the Grotto mouth', [{ seq: 1, type: 'go', to: { new: 'the Grotto mouth' }, quote: 'I walk the last quarter mile to the Grotto mouth' }]);
    const a = applyWorld(t.state, content, contractValue(arriveAt(GROTTO), t.state, content), { prose: 'He reaches the Grotto mouth.', msg: 64 });
    const b = applyWorld(t.state, content, contractValue(arriveAt(GROTTO), t.state, content), { prose: 'He reaches the Grotto mouth.', msg: 64 });
    assert.equal(a.state.scene.at, GROTTO);
    assert.deepEqual(a.events, b.events);
});
