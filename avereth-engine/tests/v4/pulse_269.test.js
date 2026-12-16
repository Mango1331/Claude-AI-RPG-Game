// .269 (User19, testrun_10b/user-20261129-004725-268/CODEX_GEGENREVIEW.md §3, design decision A2): the PULSE chance
// outside a Dungeon is additive and capped, and each count region (outdoor: travel+wild, settlement: street+inside,
// dungeon) keeps its own count of closed rolls. A Dungeon keeps the multiplied streak rule with its own count.
// Stored rolls are never recomputed: older campaigns get their region counts by folding their stored pulse.rolled.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign } from './patch8_lib.js';
import { resolveCommands } from '../../src/v4/commands.js';
import { pulseChance, pulseWindow } from '../../src/v4/pulse.js';
import { applyEvent } from '../../src/state.js';
import { clone } from '../../src/util.js';
import { Dice } from '../../src/rng.js';

const content = await loadProductContent();
const TOWN = 'loc.alderwatch', HALL = 'loc.alderwatch.guild_hall', REALM = 'realm.valedorn_crown';
const GO = (to, quote = 'I go') => ({ type: 'go', to, quote });

function turn(s0, commands, { at = null, counts = null, clock = 600 } = {}) {
    const s = clone(s0);
    const events = [];
    const emit = (e) => { applyEvent(s, e); events.push(e); };
    emit({ t: 'turn.begun', d: { turn: s.turn + 1, input_hash: 'x', input: 'I look around' } });
    s.clock.minute = Math.floor(s.clock.minute / 1440) * 1440 + clock;
    if (at) s.scene.at = at;
    if (counts) s.pulse = { v: 1, misses: 99, recent: [], pause: null, counts: { ...counts } };
    const ctx = resolveCommands(s, content, commands.map((c, i) => ({ seq: i + 1, ...c })), emit, { c: true, msg: 1, dice: Dice.from(s) });
    return { s, pulse: ctx.auth.pulse, rolled: events.find((e) => e.t === 'pulse.rolled')?.d };
}
const rolled = (frame, open, extra = {}) => ({ t: 'pulse.rolled', d: { v: 1, turn: 1, at: 'x', exposure: 'scene', frame, phase: 'day', base: 0, misses_before: 0, p: 0, roll: 0, open, kind: open ? 'trace' : null, leg: null, ...extra } });

test('.269 A2: chance = 3 + environment + evening/night outdoors + count (1 per closed roll, max 10), absolute cap 40', () => {
    const p = (frame, phase, count) => pulseWindow(content, frame, phase, 0, count).p;
    assert.deepEqual(['inside', 'street', 'travel', 'wild'].map((f) => p(f, 'day', 0)), [3, 5, 10, 15]);
    assert.deepEqual([p('travel', 'evening', 0), p('travel', 'night', 0), p('wild', 'night', 0)], [12, 15, 20]);
    assert.deepEqual([p('street', 'night', 0), p('inside', 'evening', 0)], [5, 3], 'no day-part supplement in town or indoors');
    assert.deepEqual([0, 1, 3, 10, 11, 40].map((n) => p('travel', 'day', n)), [10, 11, 13, 20, 20, 20], 'the count adds at most 10 points');
    assert.equal(p('wild', 'night', 50), 30);
    const capped = { ...content, rules: { ...content.rules, pulse: { ...content.rules.pulse, additive: { ...content.rules.pulse.additive, env: { ...content.rules.pulse.additive.env, wild: 40 } } } } };
    assert.equal(pulseWindow(capped, 'wild', 'night', 0, 10).p, 40, 'absolute cap');
});

test('.269 A2: a Dungeon keeps the multiplied streak rule of base.dungeon with its own count', () => {
    const b = content.rules.pulse.base.dungeon.day;
    for (const n of [0, 2, 5, 12]) assert.equal(pulseWindow(content, 'dungeon', 'day', b, n).p, pulseChance(content, b, n));
});

test('.269 regions: a closed roll raises only its region, an open window resets only its region; the fold derives counts from stored rolls', async () => {
    const g = await campaign(content);
    const x = clone(g.state());
    for (const e of [rolled('inside', false), rolled('inside', false), rolled('street', false), rolled('travel', false), rolled('wild', false), rolled('dungeon', false)]) applyEvent(x, e);
    assert.deepEqual(x.pulse.counts, { outdoor: 2, settlement: 3, dungeon: 1 });
    assert.equal(x.pulse.misses, 6, 'the former shared streak is still kept for older readers');
    applyEvent(x, rolled('wild', true));
    assert.deepEqual(x.pulse.counts, { outdoor: 0, settlement: 3, dungeon: 1 }, 'an outdoor window resets only outdoor');
    applyEvent(x, rolled('inside', true));
    assert.deepEqual(x.pulse.counts, { outdoor: 0, settlement: 0, dungeon: 1 });
});

test('.269 User19 opening: three closed indoor rolls do not raise the first travel window', async () => {
    const g = await campaign(content, { greeting: 'SYSTEM INITIALIZATION COMPLETE\n`Location: Public roadside verge outside Ashbridge, Duskreach`' });
    const s = clone(g.state());
    for (let i = 0; i < 3; i++) applyEvent(s, rolled('inside', false));
    const t = turn(s, [GO('loc.blackgate', 'I set out for Blackgate')]);
    assert.equal(t.pulse.exposure, 'travel');
    assert.equal(t.rolled.region, 'outdoor');
    assert.equal(t.rolled.misses_before, 0);
    assert.equal(t.rolled.base, 10);
    assert.equal(t.rolled.p, 11); // Atlas III · first section of the Königsstraße, +1 geographic modifier
    assert.equal(t.rolled.v, 2);
    // the same journey after three closed outdoor rolls
    const u = clone(g.state());
    for (let i = 0; i < 3; i++) applyEvent(u, rolled('wild', false));
    assert.equal(turn(u, [GO('loc.blackgate', 'I set out for Blackgate')]).rolled.p, t.rolled.p + 3);
});

test('.269 scene frames use their region count: town street and Guild hall share settlement, the realm uses outdoor', async () => {
    const g = await campaign(content);
    const s = g.state();
    const counts = { outdoor: 4, settlement: 2, dungeon: 7 };
    assert.equal(turn(s, [], { at: HALL, counts }).rolled.p, 3 + 2);
    assert.equal(turn(s, [], { at: TOWN, counts }).rolled.p, 5 + 2);
    assert.equal(turn(s, [], { at: REALM, counts }).rolled.p, 15 + 4);
    const night = turn(s, [], { at: REALM, counts, clock: 23 * 60 });
    assert.deepEqual([night.rolled.phase, night.rolled.p], ['night', 20 + 4]);
});
