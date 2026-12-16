// Build .181 – Patch 2 of the natural NPC/PULSE batch 12./13.11.2026 (testrun_10b/npc-20261112-220625Z/REVIEW.md on
// main: GPT §§3–4, Fable §8.3 H and §8.4 P2-2, GPT §9.3). An OPEN PULSE window on an authorized leg tells the story
// "It is a real stop short of <there>"; when the reply then reports no arrive and no arrival, the engine books him on
// the road of the land he set out in (its realm) before the reply's deltas. .101's rule stays: a missing arrive alone
// moves nobody (closed window, scene window, no GO, a reported arrive: .180's handling).
// The original ZIP is not in the repository (SOURCE_MANIFEST.md): the turns are rebuilt from the review's account of
// them (the GO, the open window and its kind, expected.1.arrived=false, no arrive, scene here, the people/creatures).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadProductContent } from '../helpers.js';
import { campaign, say, walk, outcomeOf } from './patch8_lib.js';
import { applyEvent } from '../../src/state.js';
import { resolveCommands } from '../../src/v4/commands.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { playerTurnV4 } from '../../src/v4/turn.js';
import { buildCatalog } from '../../src/v4/catalog.js';
import { foldChat, rec } from '../../src/host.js';
import { validateState } from '../../src/validate.js';
import { Dice } from '../../src/rng.js';
import { toJsonLines } from '../../tools/extract_adapter.mjs';

const content = await loadProductContent();
const ASHBRIDGE = 'SYSTEM INITIALIZATION COMPLETE\n`Location: Public roadside verge outside Ashbridge, Duskreach`';
const DUSK = 'realm.duskreach', AHALL = 'loc.ashbridge.guild_hall', WARRENS = 'loc.mossback_warrens';
const VC = 'realm.valedorn_crown', HALL = 'loc.alderwatch.guild_hall', ALLOT = 'loc.millbrook_allotments';
// Mechanikrunde T5 (ENT-424): the halt on the way lies in the open area he set out in (here the town's Umland), no longer
// on the realm; the realm stays his place only where no area is around the way
const DUSK_LAND = 'loc.ashbridge.umland', VC_LAND = 'loc.alderwatch.umland';
const NOT_THERE = { 1: { arrived: false, at: null, with: null } };
const OPEN = (kind, when) => ({ open: true, kind, when });
const CLOSED = (when) => ({ open: false, when });
async function withForce(force, fn) {
    const was = content.rules.pulse.force;
    content.rules.pulse.force = force;
    try { return await fn(); } finally { content.rules.pulse.force = was; }
}
const moves = (events) => events.filter((e) => e.t === 'scene.moved' && e.d.at !== undefined).map((e) => e.d.at);
const labels = (events) => events.filter((e) => e.t === 'scene.moved' && e.d.at === undefined).map((e) => e.d.place);
const minutes = (events) => events.filter((e) => e.t === 'time.advanced').map((e) => `${e.d.minutes} ${e.d.why}`);
const created = (events, kind) => events.filter((e) => e.t === 'entity.created' && e.d.entity.kind === kind).map((e) => e.d.entity.id);

// ------------------------------------------------------------------------------------------------ host path: Mage T44
const LEADER = { type: 'person.new', ref: 'leader', name: null, role: 'bandit leader', desc: ['armed man with a notched axe'], present: true, relevant: true, threat: true, at: null, band: 'SHORT' };
const T44_PROSE = 'Half a day out, five armed men step out of the bracken ahead of the Warrens track and bar his way. Their leader rests a notched axe on his shoulder.';
async function mageT44(force = OPEN('danger', 'Mossback')) {
    const g = await campaign(content, { greeting: ASHBRIDGE });
    await walk(g, AHALL, { text: '*I go into the Guild hall*' });
    assert.equal(g.state().scene.at, AHALL);
    await withForce(force, () => say(g, '*I set out for the Mossback Warrens*', { type: 'go', to: WARRENS, quote: 'I set out for the Mossback Warrens' }));
    const r = await g.reply(T44_PROSE, { expected: NOT_THERE, deltas: [{ seq: 1, type: 'time', minutes: 180 }, { seq: 2, ...LEADER }] });
    return { g, r, events: r.record.events };
}

test('.181 P2-2 Mage T44: the open danger window on the leg to the Warrens stops him on the Duskreach road; the armed men are there, not in the Ashbridge Guild hall (.180: leader at the hall)', async () => {
    const { g, events } = await mageT44();
    const pulse = outcomeOf(g).auth.pulse;
    assert.deepEqual([pulse.exposure, pulse.open, pulse.kind], ['travel', true, 'danger']);
    assert.equal(rec(g.chat.findLast((m) => m.is_user)).events.filter((e) => e.t === 'pulse.rolled').length, 1, 'one decision, in the player turn');
    assert.ok(!events.some((e) => e.t === 'pulse.rolled'), 'none in the reply');
    const s = g.state();
    assert.equal(s.scene.at, DUSK_LAND);
    assert.equal(s.scene.place, 'On the way to Mossback Warrens');
    const [leader] = created(events, 'npc');
    assert.ok(leader && s.scene.present.includes(leader), 'the leader is with him on the road');
    assert.deepEqual(moves(events), [DUSK_LAND], 'one move, before the deltas');
    assert.deepEqual(labels(events), ['On the way to Mossback Warrens']);
    assert.ok(events.findIndex((e) => e.t === 'scene.moved') < events.findIndex((e) => e.t === 'entity.created'), 'the stop is booked before the people of the reply');
    assert.ok(events.some((e) => e.t === 'memory.recorded' && /first saw \{pc\} at On the way to Mossback Warrens/.test(e.d.memory.text)));
    assert.ok(!events.some((e) => e.t === 'memory.recorded' && /Guild hall/.test(e.d.memory.text)));
    // Korrekturrunde 1 (K1-04, CLAUDE-ARCH-R04, GPT-P5-02; §13.4.4 "höchstens die gebuchte Strecke"): ['180 travel'] → the travel
    // time up to the stop is at most the way's authorized duration (Ashbridge → Warrens: elsewhere, 60); the rest of the reply's
    // untagged span is its narrated time, as at an arrival (Arch-P3/4 wayPath) – once, nothing booked twice (180 in all)
    // Mechanikrunde T5 (ENT-424): ['60 travel', '120 narration'] → PULSE's stop books the share of the way up to it (half of 60),
    // the rest of the told span stays narrated time: still 180 in all, nothing booked twice
    assert.equal(s.scene.passage.total,20); // Guild hall access and Alter Steinbruchpfad
    assert.deepEqual(minutes(events), ['10 travel', '170 narration'], 'the narrated time only once: travel up to the way\'s share, no second booking');
    assert.notEqual(s.scene.at, WARRENS, 'never the destination');
    assert.deepEqual(buildCatalog(s, content).here, { id: DUSK_LAND, path: 'Duskreach › Ashbridge countryside' }, 'the planner of the next turn reads where he stopped (T5)');
    // save/reload: the folded chat is the same state, valid
    const folded = foldChat(structuredClone(g.chat)).state;
    assert.deepEqual(folded, s);
    assert.deepEqual(validateState(folded, content), []);
});

test('.181 P2-2 Mage T44 → on: from the stop he goes on to the Warrens; the men he leaves stay on the road; going back to the hall is possible too', async () => {
    const { g, events } = await mageT44();
    const [leader] = created(events, 'npc');
    await withForce(CLOSED('Warrens'), () => say(g, '*I walk on to the Warrens*', { type: 'go', to: WARRENS, quote: 'I walk on to the Warrens' }));
    const o = outcomeOf(g);
    assert.equal(o.resolutions.find((x) => x.type === 'go')?.status, 'authorized', 'not "already here", the way on is open');
    await g.reply('He leaves them on the track and reaches the mouth of the Warrens.', { expected: { 1: { arrived: true, at: WARRENS, with: null } }, deltas: [] });
    const s = g.state();
    assert.equal(s.scene.at, WARRENS);
    assert.ok(!s.scene.present.includes(leader));
    assert.equal(s.entities[leader].at, DUSK_LAND, 'left where he was met');
    // and from a fresh stop: back to the hall he came from
    const h = (await mageT44()).g;
    await withForce(CLOSED('back'), () => say(h, '*I turn back to the Guild hall*', { type: 'go', to: AHALL, quote: 'I turn back to the Guild hall' }));
    assert.equal(outcomeOf(h).resolutions.find((x) => x.type === 'go')?.status, 'authorized');
});

// Arch-P3/4 (§13.4.1): closed window + no arrive = no move (.101/.180) → the report's halt (expected.1.arrived=false is a
// halt line) puts him on the way: one move onto the Duskreach road, the newcomer with him there; no PULSE stop was decided
test('.181 P2-2 against: a closed window on the same leg keeps .180 – no arrive, no move; the newcomer stays where he is', async () => {
    const { g, events } = await mageT44(CLOSED('Mossback'));
    assert.equal(outcomeOf(g).auth.pulse.open, false);
    assert.equal(outcomeOf(g).auth.gos[0].halt, undefined, 'no engine stop decided');
    const s = g.state();
    assert.equal(s.scene.at, DUSK_LAND);
    assert.deepEqual(moves(events), [DUSK_LAND]);
    assert.deepEqual(labels(events), ['On the way to Mossback Warrens']);
    assert.equal(events.find((e) => e.t === 'extract.applied').d.moves.halt, 1, "the report's halt");
    const [leader] = created(events, 'npc');
    assert.ok(leader && s.scene.present.includes(leader), 'the newcomer is where he is: on the road');
});

test('.181 P2-2 Warrior T27 against: an intermediate place the extractor reports wins; one move there, no engine stop beside it', async () => {
    const g = await campaign(content, { greeting: ASHBRIDGE });
    await walk(g, AHALL, { text: '*I go into the Guild hall*' });
    await withForce(OPEN('meeting', 'Mossback'), () => say(g, '*I set out for the Mossback Warrens*', { type: 'go', to: WARRENS, quote: 'I set out for the Mossback Warrens' }));
    const dip = { new: { name: 'Alder dip on the Bricklane road', kind: 'site', parent: DUSK } };
    const original = { expected: NOT_THERE, deltas: [
        { seq: 1, type: 'arrive', at: dip, with: null, forced_by: null },
        { seq: 2, type: 'person.new', ref: 'carter', name: null, role: 'carter', desc: ['carter with a mule'], present: true, relevant: true, threat: false, at: null, band: 'SHORT' }] };
    // ADAPTED MOCK (Arch-P3/4): the old arrive at an intermediate place beside expected.1.arrived=false is, in the line
    // contract, the place he stopped at (place, alaric_here) and the halt of step 1; the adapter maps the arrive to the place
    // line and drops arrived:false beside it, so the halt line is added to the converted original
    const answer = `${toJsonLines(original)}\n${JSON.stringify({ type: 'halt', step: 1, reason: 'a carter waves him down at the Alder dip' })}`;
    const r = await g.reply('At the Alder dip on the Bricklane road a carter waves him down.', answer);
    const s = g.state();
    // Arch-P3/4 (§13.4.1, §13.7.3): he stood at the intermediate place (arrive) → the halt puts him on the way (one move);
    // the place he stopped at is known and snaps to the halt point; the carter is with him there
    assert.equal(s.scene.at, DUSK_LAND);
    assert.deepEqual(moves(r.record.events), [DUSK_LAND]);
    assert.deepEqual(labels(r.record.events), ['On the way to Mossback Warrens']);
    assert.ok(Object.values(s.places).some((p) => p.name === 'Alder dip on the Bricklane road'), 'the place is known');
    assert.ok(r.record.events.find((e) => e.t === 'extract.applied').d.snaps.some((x) => x.rule === 'halt'));
    assert.ok(created(r.record.events, 'npc').every((id) => s.scene.present.includes(id)));
});

// ------------------------------------------------------------------------------------------------ product steps: Rogue
// The planner's commands through the command handlers and PULSE (resolveCommands), the extractor's answer through the
// world applier (applyWorld): the two steps the host runs for a player turn and its reply.
async function alderwatch() {
    const s = structuredClone((await campaign(content)).state());
    // ADAPTED (Arch-P3, area model): the population hangs on its area; the hunt names its area and species
    s.places[ALLOT] = { id: ALLOT, name: 'Millbrook allotments', kind: 'wilderness', parent: VC, realm: VC, tags: [], populations: [{ species: 'feral tomcat', anchor: 'feline', levels: [1, 3] }] };
    s.quests['quest.tomcat'] = { id: 'quest.tomcat', status: 'active', taker: 'pc', title: 'Cull the feral tomcat of Millbrook', hunt: { at: ALLOT, area: ALLOT, species: 'feral tomcat', anchor: 'feline', age: 'adult', levels: [1, 3] }, objectives: [{ verb: 'DEFEAT', what: 'feral tomcat', qty: 1 }] };
    s.scene.at = HALL; s.scene.present = ['pc'];
    return s;
}
function playerTurn(s, commands, input) {
    const events = [], emit = (e) => { applyEvent(s, e); events.push(e); };
    emit({ t: 'turn.begun', d: { turn: s.turn + 1, input_hash: `r181.${s.turn}`, input } });
    const ctx = resolveCommands(s, content, commands.map((c, i) => ({ seq: i + 1, ...c })), emit, { c: true, msg: s.turn * 2, dice: Dice.from(s) });
    s.last.outcome = { c: true, kind: 'v4', actions: ctx.actions, extra: ctx.extra, resolutions: ctx.resolutions, auth: ctx.auth, expected_keys: ctx.expectedKeys };
    return { ctx, events, pulse: ctx.auth.pulse };
}
function reply(s, deltas, prose, expected = NOT_THERE) {
    const r = applyWorld(s, content, { scene: 'here', expected, deltas: deltas.map((d, i) => ({ seq: i + 1, ...d })) }, { msg: s.turn * 2 + 1, prose });
    for (const e of r.events) applyEvent(s, e);
    return r;
}
// ADAPTED (Arch-P3, area model): the reply names no population; the engine places a creature in the area it is met in
const DOGS = { type: 'creature.new', ref: 'dogs', species: 'feral dog', anchor: 'wolf', desc: ['lean feral dog'], count: 2, present: true, band: 'SHORT', cluster: null, stronger: null, threat: true, more: true, life_stage: 'adult' };
const TOMCAT = { type: 'creature.new', ref: 'tomcat', species: 'feral tomcat', anchor: 'feline', desc: ['scarred tomcat'], count: 1, present: true, band: 'SHORT', cluster: null, stronger: null, threat: true, more: true, life_stage: 'adult' };
const GO_ALLOT = { type: 'go', to: ALLOT, quote: 'I head out to the Millbrook allotments' };

test('.181 P2-2 Rogue T36: two feral dogs of the open danger window meet him on the Valedorn road, not in the Alderwatch Guild hall; the hunt and its population stay as they are', async () => {
    const s = await alderwatch();
    const t = await withForce(OPEN('danger', 'allotments'), () => playerTurn(s, [GO_ALLOT], 'I head out to the Millbrook allotments.'));
    assert.deepEqual([t.pulse.exposure, t.pulse.open, t.pulse.kind], ['travel', true, 'danger']);
    assert.ok(t.ctx.extra.some((x) => /It is a real stop short of Millbrook allotments/.test(x)));
    const r = reply(s, [DOGS, { type: 'hostile', by: ['dogs'], scope: 'all', evidence: 'two lean feral dogs slink from the hedge and come at him' }, { type: 'time', minutes: 40 }], 'On the lane out of Alderwatch two lean feral dogs slink from the hedge and come at him.');
    assert.equal(s.scene.at, VC_LAND);
    const dogs = created(r.events, 'creature');
    assert.equal(dogs.length, 2, JSON.stringify(r.rejected));
    assert.ok(dogs.every((id) => s.scene.present.includes(id)), JSON.stringify(r.rejected));
    // Mechanikrunde T5 (ENT-424): the stop lies in the Umland now, so the dogs met there belong to that area, never to the allotments
    assert.ok(dogs.every((id) => s.entities[id].habitat !== ALLOT), 'no population of the hunted habitat on the road'); // ADAPTED (Arch-P3, area model): habitat
    assert.ok(s.encounter || (s.pending_combat || []).length, `the danger group may attack, where he is: ${s.mode} ${JSON.stringify(r.rejected)} ${JSON.stringify(r.corrections)}`);
    assert.deepEqual(moves(r.events), [VC_LAND]);
    assert.equal(s.quests['quest.tomcat'].status, 'active');
});

test('.181 P2-2 Rogue T36 → T44/T47: on the road a tomcat claiming the habitat is no member of it; once he reaches the allotments it is', async () => {
    const s = await alderwatch();
    await withForce(OPEN('meeting', 'allotments'), () => playerTurn(s, [GO_ALLOT], 'I head out to the Millbrook allotments.'));
    reply(s, [TOMCAT], 'By a gate on the lane a scarred tomcat watches him.');
    assert.equal(s.scene.at, VC_LAND);
    assert.ok(!Object.values(s.entities).some((e) => e.habitat === ALLOT), 'credit stays with the habitat (by where he is)'); // ADAPTED (Arch-P3, area model): habitat
    // .180 T48 "already at the Guild hall": he goes on from the road
    const on = await withForce(CLOSED('allotments'), () => playerTurn(s, [{ ...GO_ALLOT, quote: 'I go on to the allotments' }], 'I go on to the allotments.'));
    assert.equal(on.ctx.resolutions[0].status, 'authorized');
    const r = reply(s, [{ type: 'arrive', at: ALLOT, with: null, forced_by: null }, { ...TOMCAT, ref: 'tomcat2', desc: ['big ginger tomcat'] }], 'Among the bean rows a big ginger tomcat hisses at him.', { 1: { arrived: true, at: ALLOT, with: null } });
    assert.equal(s.scene.at, ALLOT);
    const cat = created(r.events, 'creature').at(-1);
    assert.equal(s.entities[cat].habitat, ALLOT, JSON.stringify(r.rejected)); // ADAPTED (Arch-P3, area model): habitat
});

test('.181 P2-2 Rogue T32: the person of an open meeting window on the way to Ashbridge is met on the road, not at the hall; arriving later leaves them there', async () => {
    const s = await alderwatch();
    const t = await withForce(OPEN('meeting', 'Ashbridge'), () => playerTurn(s, [{ type: 'go', to: 'loc.ashbridge', quote: 'I set out for Ashbridge' }], 'I set out for Ashbridge.'));
    assert.deepEqual([t.pulse.exposure, t.pulse.open], ['travel', true]);
    const r = reply(s, [{ type: 'person.new', ref: 'drover', name: 'Hob', role: 'drover', desc: ['drover with three goats'], present: true, relevant: true, threat: false, at: null, band: 'SHORT' }],
        'A drover with three goats falls in beside him on the road and asks for news.');
    const [hob] = created(r.events, 'npc');
    assert.equal(s.scene.at, VC_LAND);
    assert.ok(s.scene.present.includes(hob));
    assert.equal(s.scene.place, 'On the way to Ashbridge');
    await withForce(CLOSED('Ashbridge'), () => playerTurn(s, [{ type: 'go', to: 'loc.ashbridge', quote: 'I walk on to Ashbridge' }], 'I walk on to Ashbridge.'));
    reply(s, [{ type: 'arrive', at: 'loc.ashbridge', with: null, forced_by: null }], 'He reaches Ashbridge.', { 1: { arrived: true, at: 'loc.ashbridge', with: null } });
    assert.equal(s.scene.at, 'loc.ashbridge');
    assert.equal(s.entities[hob].at, VC_LAND);
    assert.ok(!s.scene.present.includes(hob));
});

test('.181 P2-2 companions: whoever the extractor says travels with him comes along to the stop; whoever stays keeps the hall', async () => {
    const s = await alderwatch();
    playerTurn(s, [], 'I look around the hall.');
    const intro = reply(s, [
        { type: 'person.new', ref: 'bren', name: 'Bren', role: 'porter', desc: ['porter with a pack frame'], present: true, relevant: true, threat: false, at: null, band: 'SHORT' },
        { type: 'person.new', ref: 'ilse', name: 'Ilse', role: 'clerk', desc: ['clerk at the long counter'], present: true, relevant: true, threat: false, at: null, band: 'SHORT' }],
        'Bren the porter shoulders his frame; Ilse the clerk stays at the long counter.', {});
    const [bren, ilse] = created(intro.events, 'npc');
    // .278 B1 (1A, GPT-B-02): only an obstacle that blocks the way stops him (the fallen elm across the lane): its cue
    await withForce({ ...OPEN('obstacle', 'allotments'), cue: 'crossing' }, () => playerTurn(s, [GO_ALLOT], 'I head out to the Millbrook allotments with Bren.'));
    const r = reply(s, [{ type: 'time', minutes: 30 }], 'A fallen elm blocks the lane; Bren sets down his frame beside him.', { 1: { arrived: false, at: null, with: ['Bren'] } });
    assert.equal(s.scene.at, VC_LAND);
    assert.ok(s.scene.present.includes(bren), JSON.stringify(r.rejected));
    assert.ok(!s.scene.present.includes(ilse));
    assert.equal(s.entities[ilse].at, HALL);
    assert.ok(r.events.some((e) => e.t === 'scene.entered' && e.d.id === bren));
});

test('.181 P2-2 held threats: with the dogs still around him there is no new window, so no second stop; he stays where the first one put him', async () => {
    const s = await alderwatch();
    await withForce(OPEN('danger', 'allotments'), () => playerTurn(s, [GO_ALLOT], 'I head out to the Millbrook allotments.'));
    reply(s, [{ ...DOGS, threat: true }], 'Two feral dogs circle him on the lane.');
    assert.equal(s.scene.at, VC_LAND);
    s.encounter = null; s.pending_combat = [];
    const t = await withForce(OPEN('danger', 'back'), () => playerTurn(s, [{ type: 'go', to: HALL, quote: 'I back away toward the Guild hall' }], 'I back away toward the Guild hall, back to town.'));
    assert.deepEqual([t.pulse.exposure, t.pulse.reason], ['travel', 'held']);
    const r = reply(s, [], 'The dogs follow at a distance.');
    assert.deepEqual(moves(r.events), []);
    assert.equal(s.scene.at, VC_LAND);
});

// ------------------------------------------------------------------------------------------------ the exception's bounds
// The world applier with the outcome as the engine would have recorded it: only the travel window that opened on an
// authorized leg moves him, and only with no arrive and no arrival reported
function bound(auth, { at = HALL, expected = NOT_THERE, deltas = [], keys = { 1: 'go' } } = {}) {
    return alderwatch().then((s) => {
        s.scene.at = at;
        s.last.outcome = { c: true, kind: 'v4', actions: [], extra: [], resolutions: [], auth: { c: true, timeCap: 480, gos: [], ...auth }, expected_keys: keys };
        const r = applyWorld(s, content, { scene: 'here', expected, deltas }, { msg: 90, prose: 'He walks on.' });
        return r;
    });
}
const GO1 = { seq: 1, to: ALLOT, name: 'Millbrook allotments', hall: false, newName: null };
const TRAVEL = { v: 1, governs: true, rolled: true, eligible: true, exposure: 'travel', frame: 'travel', open: true, kind: 'danger' };

test('.181 P2-2 bounds: the open travel window of an authorized GO, with no arrive and no arrival reported, is the stop', async () => {
    const stop = await bound({ gos: [GO1], pulse: TRAVEL });
    assert.equal(stop.state.scene.at, VC_LAND);
    assert.deepEqual(moves(stop.events), [VC_LAND]);
});

// Arch-P3/4 (§13.4.1): with expected.1.arrived=false and no arrive nothing moved him (.101) → arrived:false is the report's
// halt: whatever the window (closed, scene, pause, none) his authorized way puts him on it (one move onto the realm's
// road); without a GO, with the realm itself as goal or already on the road nothing moves him
test('.181 P2-2 bounds against: nothing else moves him (.101) – no GO, closed, scene or pause window, no decision, the realm as goal, already on the road', async () => {
    for (const [why, auth, more, to] of [
        ['no authorized GO', { gos: [], pulse: TRAVEL }, { keys: {} }, null],
        ['closed travel window', { gos: [GO1], pulse: { ...TRAVEL, open: false, kind: null } }, undefined, VC_LAND],
        ['an open scene window', { gos: [GO1], pulse: { ...TRAVEL, exposure: 'scene', frame: 'street' } }, undefined, VC_LAND],
        ['an open pause window', { gos: [GO1], pulse: { ...TRAVEL, exposure: 'pause', frame: 'street' } }, undefined, VC_LAND],
        ['no PULSE decision', { gos: [GO1] }, undefined, VC_LAND],
        ['the realm is his destination', { gos: [{ ...GO1, to: VC, name: 'Valedorn Crown' }], pulse: TRAVEL }, undefined, null],
        ['already on the realm\'s road', { gos: [GO1], pulse: TRAVEL }, { at: VC }, null],
    ]) {
        const r = await bound(auth, more);
        assert.equal(r.state.scene.at, to ?? more?.at ?? HALL, why);
        assert.deepEqual(moves(r.events), to ? [to] : [], why);
        if (to) assert.equal(r.state.scene.place, 'On the way to Millbrook allotments', why);
    }
});

test('.181 P2-2 bounds: a reported arrival keeps its own rules – an arrive moves him as reported; an arrival without its arrive is refused and books no stop', async () => {
    const reported = await bound({ gos: [GO1], pulse: TRAVEL }, { expected: { 1: { arrived: true, at: ALLOT, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: ALLOT, with: null, forced_by: null }] });
    assert.equal(reported.state.scene.at, ALLOT);
    assert.deepEqual(moves(reported.events), [ALLOT]);
    // Arch-P3/4 (§13.4.1, §13.8): an arrival without its arrive was refused (arrival_evidence) → the arrive line and its
    // evidence check are gone: his authorized way arrives by default, one move, no engine stop beside it
    const bare = await bound({ gos: [GO1], pulse: TRAVEL }, { expected: { 1: { arrived: true, at: ALLOT, with: null } } });
    assert.equal(bare.state.scene.at, ALLOT);
    assert.deepEqual(moves(bare.events), [ALLOT]);
    assert.ok(!bare.rejected.some((x) => x.rule === 'arrival_evidence'));
    const refused = await bound({ gos: [GO1], pulse: TRAVEL }, { deltas: [{ seq: 1, type: 'arrive', at: 'loc.nowhere_known', with: null, forced_by: null }] });
    assert.deepEqual(moves(refused.events).filter((x) => x === VC_LAND), [], 'a reported arrive, even a refused one, is the extractor\'s report: no engine stop beside it');
});

// ------------------------------------------------------------------------------------------------ story order
// The .101 fixture (run 22, Alderwatch Guild hall → Glassmere) whose own PULSE draw opens a travel window ("strange"):
// what the reply puts expressly at the place he set out from happened before he left; the stop follows it
const F22 = JSON.parse(fs.readFileSync(new URL('./fixtures/run22_prebatch.json', import.meta.url)));
// .269: the fixture's road window was its own draw under the former chance (50.75%); the additive chance keeps that
// roll closed, so the open STRANGE window this story-order case needs is forced (rules.pulse.force, tests only).
// .278 B1 (1A, U1): a strange thing on the road is a passing event now, no stop; the stop this case is about is forced as
// a blocking obstacle (the passing event of the same fixture: tests/v4/b278_travel.test.js)
const run22 = (force = { open: true, kind: 'obstacle', cue: 'crossing' }) => {
    const was = content.rules.pulse.force;
    content.rules.pulse.force = force;
    try {
        return playerTurnV4(applyWorld(structuredClone(F22.purchase.state), content, structuredClone(F22.purchase.answers[0]), { msg: F22.purchase.i, prose: F22.purchase.prose }).state,
            content, 'I go there.', { c: true, msg: 500, commands: [{ seq: 1, type: 'go', to: 'loc.glassmere', quote: 'I go there.' }] }).state;
    } finally { content.rules.pulse.force = was; }
};

test('.181 P2-2 story order: a gift the reply puts expressly at the hall he leaves is booked there; the engine stop follows it', () => {
    const s = run22(), at = s.scene.at;
    assert.deepEqual([s.last.outcome.auth.pulse.exposure, s.last.outcome.auth.pulse.open, s.last.outcome.auth.pulse.kind, s.last.outcome.auth.pulse.halt], ['travel', true, 'obstacle', true], 'the forced blocking obstacle');
    const gift = [
        { seq: 1, type: 'object.new', name: 'Fresh travel apple', kind: 'item', qty: 1, holder: 'npc.npclodging_clerk', scene: at },
        { seq: 2, type: 'object.move', object: { new: 'Fresh travel apple' }, to: 'pc', qty: 1, scene: at },
        { seq: 3, type: 'time', minutes: 60 }];
    const r = applyWorld(s, content, { scene: at, expected: { 1: { arrived: false, at: null, with: [] } }, deltas: gift }, { msg: 501, prose: 'The clerk hands him an apple for the road; an hour out a pale light hangs over the ditch.' });
    assert.ok(Object.values(r.state.objects).some((o) => o.name === 'Fresh travel apple' && o.holder?.entity === 'pc'), JSON.stringify(r.rejected));
    // (the run 22 state knows no Umland of Alderwatch: the stop stays on the realm's road, Mechanikrunde T5)
    assert.equal(r.state.scene.at, VC);
    assert.deepEqual(moves(r.events), [VC]);
    // Arch-P3/4 (§13.7.3, §13.8 no place order within a reply): the gift booked at the hall before the stop, and the same
    // gift told "here" refused as the clerk's left behind → the stop is booked before the lines; a hand-over by one who was
    // with him at the START of the turn (the clerk) applies after it, once, wherever the story tells it; someone who was
    // not with him (Hetta, at the hall) hands over nothing (open_p_identity)
    assert.ok(r.events.findIndex((e) => e.t === 'scene.moved') < r.events.findIndex((e) => e.t === 'object.moved'), 'the stop first, the gift of one with him at the start after it');
    assert.equal(r.events.filter((e) => e.t === 'object.moved').length, 1);
    assert.ok(s.last.outcome.present_at_start.includes('npc.npclodging_clerk'));
    const t = run22();
    const here = applyWorld(t, content, { scene: 'here', expected: { 1: { arrived: false, at: null, with: [] } }, deltas: gift.map((d) => ({ ...d, scene: d.type === 'time' ? undefined : 'here' })) }, { msg: 501, prose: 'On the road the clerk hands him an apple.' });
    assert.equal(here.state.scene.at, VC);
    assert.equal(Object.values(here.state.objects).filter((o) => o.name === 'Fresh travel apple' && o.holder?.entity === 'pc').length, 1, 'the same one hand-over');
    const u = run22();
    assert.ok(!u.last.outcome.present_at_start.includes('npc.hetta'));
    const other = applyWorld(u, content, { scene: 'here', expected: { 1: { arrived: false, at: null, with: [] } }, deltas: gift.map((d) => (d.type === 'object.new' ? { ...d, holder: 'npc.hetta', scene: undefined } : { ...d, scene: undefined })) }, { msg: 501, prose: 'Hetta hands him an apple for the road.' });
    assert.ok(!Object.values(other.state.objects).some((o) => o.name === 'Fresh travel apple' && o.holder?.entity === 'pc'), 'no hand-over by someone who was not with him');
});
