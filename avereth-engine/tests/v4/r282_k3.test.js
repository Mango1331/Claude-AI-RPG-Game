// .282 K3 – Questanker, Zielerfüllung, Partyarbeit, Abrechnung und Startbrett (Patchplan .282 §4 K3; GPT-281-E12-02,
// E12-03, E12-04, E12-06/C.5, E12-07; S14 with GPT-282-04, ENT-377, ENT-384). "until .281" marks a case red on 8d49ec3a.
//   (1) E12-02: a listing whose thing went to the Guild (or is gone for good) since it was listed is not taken: the notice
//       is withdrawn, nothing is his; a thing lying somewhere is still taken.
//   (2) E12-03: a thing of the world of another description at the same place is never merged into a contract's anchor.
//   (3) E12-04: the work of a REACH is of those who reached it with him, not of a group that is with him later.
//   (4) E12-06/C.5: a partial settlement he chose is made on arriving at the hall, also when the reply takes him on.
//   (5) E12-07: the seal shows the contract as it stands: READY, then (sold) the partial tier it still holds.
//   (6) S14/GPT-282-04: the start board carries an introductory hunt even where the answer and its fallback have none, in
//       one call; a later board stays as the generator made it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent, offeringRecover } from '../helpers.js';
import { campaign, say, hero, inject, GO } from './patch8_lib.js';
import { rec } from '../../src/host.js';
import * as Guild from '../../src/v4/guild.js';
import * as Anchors from '../../src/v4/anchors.js';
import { generateBoard } from '../../src/v4/runtime.js';
import { today } from '../../src/v4/domain.js';

// N9-04: recover is paused on new boards; this file tests its mechanics (tests/helpers.js offeringRecover)
const content = offeringRecover(await loadProductContent());
const HALL = 'loc.alderwatch.guild_hall';
const QUIET = { open: false };
async function withForce(force, fn) { const was = content.rules.pulse.force; content.rules.pulse.force = force; try { return await fn(); } finally { content.rules.pulse.force = was; } }
const hunt = (i, more = {}) => ({ title: `Cull the wolf at Farm ${i}`, client: `Farmer ${i}`, rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 30, task: `Cull one wolf at Farm ${i}.`, desired_end_state: `The wolf at Farm ${i} is defeated.`, objectives: [{ verb: 'DEFEAT', what: 'wolf', qty: 1, unit: null, where: `Farm ${i}` }], proof: [], habitat: { species: 'wolf', anchor: 'wolf', min_level: 1, max_level: 1 }, ...more });
const CLEAR = { title: 'Skeletons in the Upper Galleries', client: 'Temple Wardens of Alderwatch', rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 60, task: 'Clear level 1 of the Old Crown Catacombs.', desired_end_state: 'Level 1 of the Old Crown Catacombs is clear.', objectives: [{ verb: 'DEFEAT', what: 'restless skeletons', qty: null, unit: null, where: 'Old Crown Catacombs, level 1' }], proof: [] };
const SEAL = { family: 'recover', title: 'The Lost Survey Seal', client: 'The Miller of Alderwatch', rank: 'Novice', level: 3, qtype: 'standard', payout_gold: 90,
    task: 'Recover brass survey seal from the collapsed tally hut.', desired_end_state: 'brass survey seal is back with its owner.',
    anchors: [{ key: 'a1', kind: 'site', name: 'the collapsed tally hut', parent: null, desc: null, scope: null }, { key: 'a2', kind: 'object', name: 'brass survey seal', desc: 'an heirloom of the family', parent: null, scope: ['a1'] }],
    objectives: [{ id: 'o1', block: 'REACH', anchor: 'a1' }, { id: 'o2', block: 'RECOVER', anchor: 'a2' }], partial: { name: 'the hut reached', needs: ['o1'] } };
const STONE = { family: 'reach', title: 'The Boundary Stone', client: 'Alderwatch Survey Office', rank: 'Novice', level: 2, qtype: 'minor', payout_gold: 40,
    task: 'Go to the boundary stone.', desired_end_state: 'Someone of the Guild has been at the boundary stone.',
    anchors: [{ key: 'a1', kind: 'site', name: 'the boundary stone', parent: null, desc: null, scope: null }], objectives: [{ id: 'o1', block: 'REACH', anchor: 'a1' }], partial: null };
const OBJ = (name, holder, more = {}) => ({ seq: 1, type: 'object.new', name, kind: 'item', qty: 1, unit: null, holder, for_quest: null, in: null, effect: null, equipment: null, teaches: null, ...more });

async function member(variable) {
    const g = await campaign(content);
    inject(g, [{ t: 'guild.registered', d: { rank: 'Novice', branch: 'loc.alderwatch', power_rank: 'F' } }]);
    hero(g);
    const ask = g.llm;
    g.llm = async (req) => (req.purpose === 'board' ? JSON.stringify({ listings: [hunt(1), hunt(2), hunt(3), CLEAR], variable, fallback_hunt: hunt(4) }) : ask(req));
    await say(g, '*I go to the Guild hall and read the board*', GO(HALL, 'I go to the Guild hall'), { type: 'board.read', rank: null, quote: 'read the board' });
    await g.reply('He reads the board.', { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [] });
    return { g, q: Object.values(g.state().quests).find((x) => x.terms_v === 2) };
}
const take = async (g, q) => { await say(g, '*I take that contract*', { type: 'quest.accept', quest: q.id, quote: 'I take that contract' }); return g.reply('The clerk logs it.'); };

test('(1) E12-02: a listed contract whose thing the Guild has since received is not taken; the notice is withdrawn', async () => {
    await withForce(QUIET, async () => {
        const { g, q } = await member(SEAL);
        const a2 = q.anchors.a2, ref = g.state().anchors[a2].reserved;
        // the thing came to the Guild by another contract meanwhile (a test's precondition: its bound identity, handed over)
        inject(g, [{ t: 'object.created', d: { object: { id: ref, name: 'brass survey seal', kind: 'item', stack: false, qty: 1, unit: null, holder: { consumed: 'guild' }, marks: [], for_quests: [], source: { turn: 1, how: 'anchor', anchor: a2 } } } },
            { t: 'anchor.bound', d: { id: a2, key: 'self', ref, at: null, turn: 1, seq: null, how: 'existing' } }]);
        await take(g, q);
        const s = g.state();
        assert.notEqual(s.quests[q.id].status, 'active', 'until .281: he took a contract that can never be met');
        assert.equal(s.quests[q.id].status, 'withdrawn');
        assert.ok(!Object.values(s.objects).some((o) => o.id.startsWith('obj.slip.') && o.for_quests.includes(q.id)), 'no slip');
        // protection: a thing lying somewhere is still recoverable: the contract is taken
        const other = await member(SEAL);
        const ref2 = other.g.state().anchors[other.q.anchors.a2].reserved;
        inject(other.g, [{ t: 'object.created', d: { object: { id: ref2, name: 'brass survey seal', kind: 'item', stack: false, qty: 1, unit: null, holder: { loc: 'loc.alderwatch' }, marks: [], for_quests: [], source: { turn: 1, how: 'anchor', anchor: other.q.anchors.a2 } } } },
            { t: 'anchor.bound', d: { id: other.q.anchors.a2, key: 'self', ref: ref2, at: null, turn: 1, seq: null, how: 'existing' } }]);
        await take(other.g, other.q);
        assert.equal(other.g.state().quests[other.q.id].status, 'active');
    });
});

test('(2) E12-03: a thing of the world of another description at the place is no contract anchor; the same thing still is', async () => {
    await withForce(QUIET, async () => {
        const { g, q } = await member(SEAL);
        const s = g.state();
        const a = s.anchors[q.anchors.a2];
        const world = { id: 'anchor.world_seal', kind: 'object', place: a.place, owner: { kind: 'world' }, spec: { name: 'brass survey seal', desc: 'a forged seal of the smugglers', kind: 'item' } };
        const r = Anchors.establishAnchorEvents(s, world);
        assert.ok(!r.reused, `until .281: reused ${r.id} (the contract's seal) for another thing`);
        assert.match(r.error || '', /already another thing/);
        // protection: a notice of the same thing (no other description) refers to its anchor
        const again = Anchors.establishAnchorEvents(s, { ...world, id: 'anchor.again', owner: { kind: 'quest', quest: 'quest.other' }, spec: { name: 'brass survey seal', desc: null, kind: 'item' } });
        assert.deepEqual([again.reused, again.id], [true, a.id]);
    });
});

test('(3) E12-04: the work of a REACH is of the member who reached it with him, even where the member goes off later in the reply', async () => {
    await withForce(QUIET, async () => {
        const { g, q } = await member(STONE);
        const s0 = g.state();
        inject(g, [{ t: 'entity.created', d: { entity: { id: 'npc.brenna', kind: 'npc', name: 'Brenna', known_name: 'Brenna', descriptors: ['scout'], traits: '', status: 'alive', location: s0.scene.location, at: HALL, created: { turn: 0, minute: 0 }, source: { kind: 'narration', msg: 1 }, card: {}, template: 'scout' } } },
            { t: 'scene.entered', d: { id: 'npc.brenna', band: 'SHORT' } },
            { t: 'party.member', d: { who: 'npc.brenna', mode: 'follow', at: HALL, source: { actor: 'pc', quote: 'join me', turn: s0.turn, at: HALL }, previous: 0, combat: true } }]);
        await take(g, q);
        const at = g.state().anchors[q.anchors.a1].place;
        await say(g, '*Brenna and I go to the boundary stone*', GO(at, 'Brenna and I go to the boundary stone'));
        await g.reply('They reach the stone. Brenna wanders off into the trees.', { expected: { 1: { arrived: true, at, with: ['npc.brenna'] } }, deltas: [{ seq: 1, type: 'leave', who: 'npc.brenna', evidence: 'Brenna wanders off into the trees' }] });
        const work = Object.values(g.state().quests[q.id].party_work || {});
        assert.ok(g.state().quests[q.id].latched?.o1, 'the REACH latched');
        assert.ok(work.some((m) => m.includes('npc.brenna')), `until .281: the work was of the group at the end of the reply (${JSON.stringify(work)})`);
    });
});

test('(4) E12-06/C.5: the partial tier he chose is settled on arriving at the hall, also when the reply takes him on; a later deed legitimises no earlier hand-over', async () => {
    await withForce(QUIET, async () => {
        const { g, q } = await member(SEAL);
        await take(g, q);
        const at = g.state().anchors[q.anchors.a1].place;
        await say(g, '*I go to the hut*', GO(at, 'I go to the hut'));
        await g.reply('He reaches the hut.', { expected: { 1: { arrived: true, at, with: null } }, deltas: [] });
        assert.ok(g.state().quests[q.id].latched?.o1);
        const coin = g.state().entities.pc.sheet.gold;
        await say(g, '*I go to the Guild hall, settle the part I did, then walk on to the town square*', GO(HALL, 'I go to the Guild hall'),
            { type: 'quest.turn_in', quest: q.id, partial: true, quote: 'settle the part I did' }, GO('loc.alderwatch', 'walk on to the town square'));
        await g.reply('He settles at the desk and walks on to the square.', { expected: { 1: { arrived: true, at: HALL, with: null }, 3: { arrived: true, at: 'loc.alderwatch', with: null } }, deltas: [] });
        const s = g.state();
        assert.equal(s.quests[q.id].status, 'completed', `until .281: the settlement waited for the end of the reply in the hall and lapsed (${s.quests[q.id].status})`);
        assert.equal(s.quests[q.id].result, 'partial');
        assert.ok(s.entities.pc.sheet.gold > coin);
    });
});

test('(5) E12-07: the seal shows READY while the goal is met, and the state it holds once he sold the thing (its history kept)', async () => {
    await withForce(QUIET, async () => {
        const { g, q } = await member(SEAL);
        await take(g, q);
        const at = g.state().anchors[q.anchors.a1].place;
        const ref = g.state().anchors[q.anchors.a2].reserved;
        await say(g, '*I go to the hut*', GO(at, 'I go to the hut'));
        await g.reply('He reaches the hut. Under a beam lies the brass survey seal.', { expected: { 1: { arrived: true, at, with: null } }, deltas: [OBJ('brass survey seal', 'here', { anchor: ref })] });
        await say(g, '*I pick up the seal*', { type: 'take', object: ref, quote: 'I pick up the seal' });
        await g.reply('He pockets it.', { expected: { 1: { taken: true } }, deltas: [] });
        const slip = (st) => st.objects[`obj.slip.${q.id.replace(/^quest\./, '')}`];
        const marks = (st) => (slip(st).marks || []).filter((m) => m.by === 'guild').map((m) => m.text);
        assert.equal(marks(g.state()).at(-1), Guild.SLIP_READY);
        // he sells the seal to a pedlar (a test's precondition: the thing is someone else's now, still recoverable)
        const s0 = g.state();
        inject(g, [{ t: 'entity.created', d: { entity: { id: 'npc.pedlar', kind: 'npc', name: 'Pedlar', descriptors: ['pedlar'], traits: '', status: 'alive', location: s0.scene.location, at: s0.scene.at, created: { turn: 0, minute: 0 }, source: { kind: 'narration', msg: 1 }, card: {}, template: 'commoner' } } },
            { t: 'object.moved', d: { id: ref, to: { entity: 'npc.pedlar' } } }]);
        await say(g, '*I look around*');
        await g.reply('The river runs on.', { expected: {}, deltas: [] });
        const now = marks(g.state());
        // the full goal is no longer met; the partial tier (the hut reached) still is: the seal shows that, not READY
        assert.equal(now.at(-1), Guild.SLIP_PARTIAL('the hut reached'), 'until .281: the seal still showed READY');
        assert.ok(now.includes(Guild.SLIP_READY), 'the earlier mark stays its history');
    });
});

// ------------------------------------------------------------------------------------------------ (6) S14 start board
const BOAR = (i) => ({ title: `Thin the boar sounder ${i}`, client: `Farmer ${i}`, rank: 'Novice', level: 5, qtype: 'standard', payout_gold: 120, task: `Cull three boars at Oak Wood ${i}.`, desired_end_state: `Three boars at Oak Wood ${i} are defeated.`, objectives: [{ verb: 'DEFEAT', what: 'boar', qty: 3, unit: null, where: `Oak Wood ${i}` }], proof: [], habitat: { species: 'boar', anchor: 'boar', min_level: 4, max_level: 7 } });

test('(6) S14/GPT-282-04: the start board carries an introductory hunt where the answer and its fallback have none, in one call; a later board is the generator\'s', async () => {
    const g = await campaign(content);
    inject(g, [{ t: 'guild.registered', d: { rank: 'Novice', branch: 'loc.alderwatch', power_rank: 'F' } }]);
    await say(g, '*I go to the Guild hall*', GO(HALL, 'I go to the Guild hall'));
    await g.reply('He reaches the hall.', { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [] });
    const s = g.state();
    const need = { branch: 'loc.alderwatch', rank: 'Novice', missing: 5, day: today(s), have: [], c: true, profile: 'count_hunt_clear_v', progression: true, minimum: 4 };
    const answer = { listings: [BOAR(1), BOAR(2), BOAR(3), CLEAR], variable: null, fallback_hunt: BOAR(4) };
    let calls = 0;
    const board = await generateBoard(async () => { calls++; return JSON.stringify(answer); }, s, content, need);
    assert.equal(calls, 1, 'no further call');
    const intro = board.listings.filter((l) => l.level === 1 && l.qtype === 'minor' && l.objectives.some((o) => o.verb === 'DEFEAT' && o.qty === 1));
    assert.equal(intro.length, 1, `until .281: no introductory hunt on the start board (${board.listings.map((l) => l.title).join('; ') || board.failed})`);
    assert.ok(board.listings.length >= 4);
    assert.match(board.notes?.[0] || '', /introductory hunt of the start board/);
    // the start board's prompt asks for it; a later board's does not, and a later board is the generator's
    assert.match(Guild.boardRequest(s, content, need).messages[0].content, /Start board: one hunt is an introductory single-foe job/);
    const later = structuredClone(s);
    later.guild.boards = { 'loc.alderwatch|Novice': { branch: 'loc.alderwatch', rank: 'Novice', day: 0, listings: [] } };
    assert.doesNotMatch(Guild.boardRequest(later, content, need).messages[0].content, /Start board: one hunt is an introductory/);
    const next = await generateBoard(async () => JSON.stringify(answer), later, content, need);
    assert.ok(!next.listings.some((l) => l.level === 1 && l.objectives.some((o) => o.verb === 'DEFEAT' && o.qty === 1)), 'no engine hunt on a later board');
    assert.ok(!next.notes);
});
