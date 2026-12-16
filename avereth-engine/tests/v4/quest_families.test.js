// Questarchitektur (research 09/10): the few targeted tests of the engine's board and its quest families. What the
// historic board tests checked of the removed generator (prompt, parse, repair, profiles, quotas) has no subject any more;
// what they protected is checked here once, on the engine's own board:
//   the board without a model call · the binding rules (the first board's manageable fight, a clearance where one is
//   available, a further fight besides it) over many seeds · no identity twice · the same state gives the same board ·
//   a family registered by content, booked and settled like the reference families · a family's weight 0 pauses it ·
//   the terms fixed at publication · the single target (TARGET): only that individual, only his own fight after he took it.
// The rest of the chain keeps its standing tests: progress and counting (mech_hunt), READY and the turn-in with one payout
// over swipe and reload (campaign_current, r281_contract_settle), a foreign clear and the renewal (r281_dungeon_lifecycle).
import test from 'node:test';
import assert from 'node:assert/strict';
import { registered, listed, content, huntDone, act, answer, gold, settled, whole, withForce, QUIET, HALL, stepLines } from './chain_lib.js';
import { GO } from './patch8_lib.js';
import { applyEvent } from '../../src/state.js';
import { setFactEvents } from '../../src/knowledge.js';
import { today } from '../../src/v4/domain.js';
import { FAMILIES, familiesOf, familyWhy, planBoard, bookOffer, worldView, contractKeys, contractReward } from '../../src/v4/quests/index.js';
import { goalState } from '../../src/v4/objectives.js';
import { contractSettlement, contractReady } from '../../src/v4/guild.js';

/** content with other board weights (and families), the product content untouched */
function withBoard(base, { weights, families } = {}) {
    const board = Object.create(base.rules.guild.board, { weights: { value: { ...base.rules.guild.board.weights, ...weights }, enumerable: true } });
    const guild = Object.create(base.rules.guild, { board: { value: board, enumerable: true } });
    const rules = Object.create(base.rules, { guild: { value: guild, enumerable: true } });
    return Object.create(base, { rules: { value: rules, enumerable: true }, ...(families ? { quest_families: { value: families, enumerable: true } } : {}) });
}
const ZERO = Object.fromEntries(FAMILIES.map((f) => [f.id, 0]));

// one campaign: registered at the Alderwatch hall, his first board read (the engine's families, no fixture)
const start = await registered({ board: null });
const first = listed(start.g);
const BRANCH = first[0]?.source.branch;
/** the world before any notice: the start state without its listings (the board's input, any seed) */
function blank(seed) {
    const s = structuredClone(start.g.state());
    for (const [id, q] of Object.entries(s.quests)) if (q.status === 'listed') delete s.quests[id];
    s.rng = { ...s.rng, seed };
    return s;
}
const need = (s, missing = content.rules.guild.board.size) => ({ branch: BRANCH, rank: 'Novice', day: today(s), missing, have: [] });
const fold = (s) => (e) => applyEvent(s, e);
const book = (s, c, o, id) => { assert.deepEqual(bookOffer(s, c, need(s), o, id, fold(s)), { id }); return s.quests[id]; };

test('the first board: engine notices only, no model call; its binding rules hold; every notice a contract v2 of a registered family', () => {
    assert.ok(!start.g.log.includes('board'), `model calls: ${start.g.log.join(', ')}`);
    assert.equal(first.length, content.rules.guild.board.size);
    const ids = new Set(FAMILIES.map((f) => f.id));
    for (const q of first) {
        assert.equal(q.terms_v, 2, q.title);
        assert.ok(ids.has(q.family), `${q.title}: family ${q.family}`);
        assert.equal(q.source.profile, 'engine');
        assert.ok(q.payout_gold > 0 && q.settle.full.pay_gold === q.payout_gold, q.title);
    }
    const startFight = first.filter((q) => q.source.start);
    assert.equal(startFight.length, 1, 'one manageable fight on his first board');
    assert.ok(startFight[0].hunt.levels[1] <= content.rules.guild.board.start_level && startFight[0].objectives[0].qty === 1);
    assert.equal(first.filter((q) => q.clear).length, 1, 'one clearance (a level is available)');
    assert.ok(first.some((q) => !q.clear && (q.hunt || q.target)), 'a fight besides the clearance');
    const keys = first.flatMap((q) => contractKeys(start.g.state(), q));
    assert.equal(new Set(keys).size, keys.length, 'no identity twice');
});

test('the binding rules over 60 seeds; the same state and seed give the same board', () => {
    const fams = familiesOf(content);
    for (let seed = 1; seed <= 60; seed++) {
        const s = blank(seed);
        const a = planBoard(s, content, need(s), fams);
        const b = planBoard(blank(seed), content, need(s), fams);
        assert.deepEqual(a.offers.map((o) => o.keys), b.offers.map((o) => o.keys), `seed ${seed}: deterministic`);
        assert.equal(a.offers.length, content.rules.guild.board.size, `seed ${seed}`);
        assert.equal(a.offers.filter((o) => o.start).length, 1, `seed ${seed}: the first board's fight`);
        assert.ok(a.offers.find((o) => o.start).level <= content.rules.guild.board.start_level, `seed ${seed}`);
        assert.equal(a.offers.filter((o) => o.parts.some((p) => p.block === 'CLEAR')).length, 1, `seed ${seed}: one clearance`);
        assert.ok(a.offers.some((o) => o.combat && !o.parts.some((p) => p.block === 'CLEAR')), `seed ${seed}: a fight besides it`);
        const keys = a.offers.flatMap((o) => o.keys);
        assert.equal(new Set(keys).size, keys.length, `seed ${seed}: no identity twice`);
        const [lo, hi] = content.rules.guild.rank_levels.Novice;
        assert.ok(a.offers.every((o) => o.level >= lo && o.level <= hi), `seed ${seed}: Novice work only (rules guild.rank_levels)`);
    }
});

test('a family registered by content is drawn, booked and settled like the reference families; a bad one is named', () => {
    const bounty = {
        id: 'bounty', weight: 1,
        offers: (w) => w.populations().filter((p) => p.group[1] >= 2).map((p) => ({ ...w.hunt(p, { qty: 2 }), frame: { title: `A bounty on the ${p.species} of ${p.site.name}`, client: 'the reeve', why: 'they took a calf' } })),
    };
    assert.equal(familyWhy(bounty), null);
    assert.match(familyWhy({ id: 'Bad Id', offers: () => [] }), /id/);
    assert.match(familyWhy({ id: 'x', weight: -1, offers: () => [] }), /weight/);
    const c = withBoard(content, { weights: { ...ZERO, bounty: 1 }, families: [bounty] });
    assert.ok(familiesOf(c).some((f) => f.id === 'bounty'));
    const s = blank(7);
    const plan = planBoard(s, c, need(s), familiesOf(c));
    const own = plan.offers.filter((o) => o.family === 'bounty');
    assert.ok(own.length >= 1, 'its offers hang');
    assert.ok(plan.offers.every((o) => o.family === 'bounty' || o.start), 'the other families weigh 0; the first board\'s fight stays');
    // booking binds the world as it is: no being made or moved, a population already there unchanged
    const area = own[0].parts[0].pop.area?.place || own[0].parts[0].pop.site.place;
    const before = structuredClone(s.places[area]?.populations || null);
    const events = [];
    assert.deepEqual(bookOffer(s, c, need(s), own[0], 'quest.bounty_probe', (e) => { events.push(e); applyEvent(s, e); }), { id: 'quest.bounty_probe' });
    assert.ok(!events.some((e) => e.t.startsWith('entity.')), events.map((e) => e.t).join(', '));
    const q = s.quests['quest.bounty_probe'];
    if (before?.some((x) => x.species === q.hunt.species)) assert.deepEqual(s.places[area].populations, before, 'an existing population is not overwritten');
    assert.ok((s.places[q.hunt.area]?.populations || []).some((x) => x.species === q.hunt.species), 'the hunt\'s population is on its area');
    assert.deepEqual([q.family, q.terms_v, q.objectives.map((o) => [o.block, o.qty]), q.status], ['bounty', 2, [['DEFEAT', 2]], 'listed']);
    assert.match(q.title, /^A bounty on the /);
    assert.equal(q.settle.full.pay_gold, contractReward(c, own[0]).pay_gold, 'the one reward rule');
});

test('a family weight 0 pauses it on new boards; its offers come back at weight > 0', () => {
    const only = (id) => withBoard(content, { weights: { ...ZERO, [id]: 1 } });
    const paused = withBoard(content, { weights: { recover: 0 } });
    for (let seed = 1; seed <= 20; seed++) {
        const s = blank(seed);
        assert.ok(!planBoard(s, paused, need(s), familiesOf(paused)).offers.some((o) => o.family === 'recover'), `seed ${seed}`);
    }
    const s = blank(3);
    assert.ok(planBoard(s, only('recover'), need(s), familiesOf(content)).offers.some((o) => o.family === 'recover'), 'recover at weight 1');
});

test('the terms are fixed at publication: a later pay band changes new offers, never a booked contract', () => {
    const s = blank(11);
    const plan = planBoard(s, content, need(s), familiesOf(content));
    const o = plan.offers.find((x) => x.family === 'hunt' && !x.start) || plan.offers.find((x) => x.combat);
    const q = book(s, content, o, 'quest.terms_probe');
    applyEvent(s, { t: 'quest.status', d: { id: q.id, to: 'active', taker: 'pc' } });
    const paid = q.settle.full.pay_gold;
    const bands = content.rules.guild.reward.pay_bands.map((b) => [b[0], b[1] * 3, b[2] * 3]);
    const later = Object.create(content, { rules: { value: Object.create(content.rules, { guild: { value: Object.create(content.rules.guild, { reward: { value: { ...content.rules.guild.reward, pay_bands: bands } } }) } }) } });
    assert.ok(contractReward(later, o).pay_gold > paid, 'a new offer pays by the new band');
    // its goal met by his own kills after he took it: the settlement pays its own terms
    s.turn += 1; s.clock.minute += 5;
    const h = q.hunt;
    for (let i = 0; i < q.objectives[0].qty; i++) {
        const id = `mon.terms_probe_${i}`;
        applyEvent(s, { t: 'entity.created', d: { entity: { id, kind: 'creature', name: null, species: h.species, anchor: h.anchor, status: 'alive', habitat: h.area, at: h.area,
            profile: { level: h.levels[0], hp: 10, max_hp: 10 }, created: { turn: s.turn, minute: s.clock.minute } } } });
        applyEvent(s, { t: 'entity.status', d: { id, status: 'dead' } });
        setFactEvents(s, { s: id, p: 'status', o: 'dead', hard: true, source: { kind: 'engine', encounter: 'enc.terms_probe' } }).forEach(fold(s));
    }
    const settled = contractSettlement(s, later, s.quests[q.id]);
    assert.deepEqual([settled.ok, settled.mode, settled.amounts.pay_gold], [true, 'v2_full', paid], 'its settlement reads its own terms');
});

test('TARGET: the head of a level only, his own fight after he took the contract; another of the level, an earlier end, a told death do not', () => {
    const c = withBoard(content, { weights: { ...ZERO, head: 1 } });
    const s = blank(5);
    const w = worldView(s, c, need(s));
    const lv = w.levels().find((x) => x.head && !x.head.gone);
    assert.ok(lv, 'a level of the hall\'s reach has a head');
    const q = book(s, c, w.head(lv), 'quest.head_probe');
    assert.deepEqual([q.objectives.map((o) => o.block), q.target.slot], [['TARGET'], lv.head.slot]);
    let n = 0;
    const being = (slot, { by = 'engine' } = {}) => {
        const id = `mon.head_probe_${++n}`;
        applyEvent(s, { t: 'entity.created', d: { entity: { id, kind: 'creature', name: null, species: 'skeleton', anchor: 'skeleton', status: 'alive', at: lv.dungeon,
            ...(slot ? { slot } : {}), profile: { level: q.level, hp: 10, max_hp: 10 }, created: { turn: s.turn, minute: s.clock.minute } } } });
        applyEvent(s, { t: 'entity.status', d: { id, status: 'dead' } });
        setFactEvents(s, { s: id, p: 'status', o: 'dead', hard: true, source: by === 'engine' ? { kind: 'engine', encounter: 'enc.head_probe' } : { kind: 'narration' } }).forEach(fold(s));
        return id;
    };
    const slot = { dungeon: q.target.dungeon, floor: q.target.floor, id: q.target.slot, role: q.target.role, instance: 'probe' };
    const met = () => goalState(s, c, s.quests[q.id]).ready;
    being(slot); // its end before he took the contract
    s.turn += 1; s.clock.minute += 5;
    applyEvent(s, { t: 'quest.status', d: { id: q.id, to: 'active', taker: 'pc' } });
    assert.equal(met(), false, 'an end before the contract');
    s.turn += 1; s.clock.minute += 5;
    being(null);
    assert.equal(met(), false, 'another being of the level');
    being({ ...slot, id: `${slot.id}_other` });
    assert.equal(met(), false, 'another slot');
    being(slot, { by: 'story' });
    assert.equal(met(), false, 'a death the story only tells');
    being(slot);
    assert.equal(met(), true, 'the head in his own fight after he took it');
});

test('READY is no turn-in: the engine hunt of his first board, done, is READY and unpaid; away from a hall the turn-in is refused; at the hall it pays once, a second turn-in nothing', async () => {
    await withForce(QUIET, async () => {
        const { g, hunt } = await huntDone({ board: null });
        assert.ok(hunt.source.start && hunt.family === 'hunt');
        let s = g.state();
        assert.deepEqual([s.quests[hunt.id].status, contractReady(s, content, s.quests[hunt.id], { c: true }).ok, settled(g, hunt)], ['active', true, []]);
        const coin = gold(g);
        const TURN_IN = { type: 'quest.turn_in', quest: hunt.id, quote: 'turn in the hunt' };
        const away = await act(g, 'I turn in the hunt right here.', TURN_IN);
        assert.match(stepLines(away).join('\n'), /CANNOT TURN IN — .*turned in at a Guild hall/);
        await answer(g, 'There is no Guild desk out here.');
        assert.deepEqual([g.state().quests[hunt.id].status, gold(g)], ['active', coin]);
        await act(g, 'I walk back to the Guild hall and turn in the hunt.', GO(HALL, 'I walk back to the Guild hall'), TURN_IN);
        await answer(g, 'Maren checks the slip and pays him.');
        s = g.state();
        assert.deepEqual([s.quests[hunt.id].status, settled(g, hunt)], ['completed', [s.quests[hunt.id].settle.full.pay_gold]]);
        await act(g, 'I turn in the hunt again.', TURN_IN);
        await answer(g, 'Maren shakes her head.');
        assert.deepEqual(settled(g, hunt), [s.quests[hunt.id].settle.full.pay_gold], 'never twice');
        whole(g, 'engine hunt');
    });
});
