// AP-06 Brettmischung (Abschließende Problemliste .298; U I.1 M5 "4 Hunt und 1 Clear", O drei erste Bretter 5/5 Kampf,
// C1-09 59,5 % der Novice-Bretter nur Kampf). Zwei Regeln in planBoard (quests/core.js):
// - ein Familiengewicht ist der Anteil der Familie am Pool, wie viele Angebote sie auch macht (die Jagd macht eins je
//   Population; vorher wirkte ihr Gewicht je Angebot);
// - ein Platz für einen Auftrag ohne Kampf, wenn der Pool einen hat; die Kampfregel (5) ersetzt nie diesen.
// Die Startjagd des ersten Bretts bleibt. Offline, ohne Modell; Hallen × Seeds × Tage wie werkzeuge/board_mix.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import { registered, content } from './chain_lib.js';
import { today, hallOfSettlement } from '../../src/v4/domain.js';
import { planBoard, familiesOf, worldView, offerWhy, boundKeys, blockOf } from '../../src/v4/quests/index.js';

const { g } = await registered({ board: null });
const base = structuredClone(g.state());
for (const [id, q] of Object.entries(base.quests)) if (q.status === 'listed') delete base.quests[id];
const halls = Object.values(base.places).filter((p) => p.kind !== 'realm' && hallOfSettlement(base, p.id)).map((p) => p.id);
const fams = familiesOf(content);
const later = { ...content, rules: { ...content.rules, guild: { ...content.rules.guild, board: { ...content.rules.guild.board, start_level: 0 } } } };
const fighting = (o) => o.parts.some((p) => blockOf(p.block)?.combat);
const on = (seed, day = 0) => { const s = structuredClone(base); s.rng = { ...s.rng, seed }; s.clock = { ...s.clock, minute: (s.clock.minute || 0) + day * 1440 }; return s; };
const needOf = (s, branch, rank, missing = 5) => ({ branch, rank, day: today(s), missing, have: [] });
/** Whether the pool of this board holds a contract without a fight (the families' own offers, as planBoard checks them). */
function calmInPool(s, c, need) {
    const w = worldView(s, c, need), bound = boundKeys(s);
    return fams.some((f) => (!f.ranks || f.ranks.includes(need.rank)) && (c.rules.guild.board.weights[f.id] ?? f.weight ?? 1) > 0
        && f.offers(w).some((o) => !fighting(o) && !offerWhy(w, o, bound)));
}

test('AP-06 every hall, seed and day: a board whose pool has a contract without a fight shows one; the first F board keeps its start hunt; same seed, same board', () => {
    assert.ok(halls.length >= 6, `halls ${halls}`);
    let boards = 0, calm = 0, combat = 0, notices = 0;
    for (const rank of ['Novice', 'Proven']) for (const branch of halls) for (let seed = 1; seed <= 6; seed++) for (const day of [0, 3]) for (const c of [content, later]) {
        const s = on(seed, day), need = needOf(s, branch, rank);
        const plan = planBoard(s, c, need, fams);
        const label = `${rank} ${branch} seed ${seed} day ${day} ${c === later ? 'later' : 'first'}`;
        assert.equal(plan.offers.length, 5, label);
        boards++; notices += plan.offers.length; combat += plan.offers.filter((o) => o.combat).length;
        if (calmInPool(s, c, need)) { calm++; assert.ok(plan.offers.some((o) => !o.combat), `${label}: a contract without a fight`); }
        const start = plan.offers.filter((o) => o.start);
        if (rank === 'Novice' && c === content) {
            assert.equal(start.length, 1, `${label}: the start hunt`);
            assert.equal(start[0].parts.length, 1); assert.equal(start[0].parts[0].block, 'DEFEAT'); assert.equal(start[0].parts[0].qty, 1);
        } else assert.equal(start.length, 0, label);
        assert.ok(plan.offers.some((o) => o.combat && !o.parts.some((p) => blockOf(p.block)?.dungeon)), `${label}: a fight besides the Dungeon job`);
        const again = planBoard(on(seed, day), c, needOf(on(seed, day), branch, rank), fams);
        assert.deepEqual(again.offers.map((o) => [o.family, o.keys]), plan.offers.map((o) => [o.family, o.keys]), `${label}: deterministic`);
    }
    assert.equal(calm, boards, 'every pool measured had a contract without a fight');
    assert.ok(combat / notices < 0.6, `combat share ${(combat / notices).toFixed(2)} (before .300: 0.77 Novice, 0.69 Proven)`);
});

test('AP-06 a family\'s weight is its share: one offer against twenty-odd of another family of the same weight is drawn about half the time', () => {
    const hunt = fams.find((f) => f.id === 'hunt');
    const many = { id: 'many', weight: 1, offers: (w) => hunt.offers(w) };
    const one = { id: 'one', weight: 1, offers: (w) => hunt.offers(w).slice(0, 1) };
    let ones = 0, size = 0;
    const N = 200;
    for (let seed = 1; seed <= N; seed++) {
        const s = on(seed), need = needOf(s, 'loc.alderwatch', 'Novice', 1);
        size = hunt.offers(worldView(s, later, need)).length;
        const plan = planBoard(s, later, need, [many, one]);
        assert.equal(plan.offers.length, 1);
        if (plan.offers[0].family === 'one') ones++;
    }
    assert.ok(size >= 10, `the hunt makes many offers here (${size})`);
    // weight per offer (before .300): about 1/(size+1) ≈ 4 %; as a family share: about 1/2
    assert.ok(ones / N > 0.35 && ones / N < 0.65, `the single offer drawn ${ones}/${N}`);
});

test('AP-06 rule 5 brings a fight in place of another quiet contract, never in place of the one kept for a board without fights', () => {
    const field = fams.filter((f) => ['guard', 'escort', 'rescue', 'open'].includes(f.id));
    const hunt = fams.find((f) => f.id === 'hunt');
    const rare = { ...hunt, id: 'rarehunt', weight: 1e-9 };   // in the pool, almost never drawn: rule 5 has to bring it
    let checked = 0;
    for (let seed = 1; seed <= 20; seed++) {
        const s = on(seed), plan = planBoard(s, later, needOf(s, 'loc.alderwatch', 'Novice', 3), [...field, rare]);
        const kept = plan.offers.filter((o) => o.calm);
        assert.equal(kept.length, 1, `seed ${seed}: the quiet place`);
        assert.ok(!kept[0].combat);
        assert.equal(plan.offers.filter((o) => o.combat).length, 1, `seed ${seed}: one fight by rule 5`);
        assert.equal(plan.offers.length, 3);
        checked++;
    }
    assert.equal(checked, 20);
    // counter-case: a pool without any quiet contract keeps a board of fights (no quiet place is made up)
    const s = on(1), plan = planBoard(s, later, needOf(s, 'loc.alderwatch', 'Novice', 3), [hunt]);
    assert.equal(plan.offers.length, 3);
    assert.ok(plan.offers.every((o) => o.combat && !o.calm));
});

test('AP-06 a quiet notice still hanging from an earlier day counts: no second quiet place is forced', () => {
    const s = on(4), need = needOf(s, 'loc.alderwatch', 'Novice', 5);
    const first = planBoard(s, later, need, fams);
    const quiet = first.offers.find((o) => o.calm);
    assert.ok(quiet);
    // the same board, but a hanging guard notice without a fight: the quiet place is not reserved again
    const t = on(4);
    t.quests['quest.hanging'] = { id: 'quest.hanging', kind: 'guild_contract', status: 'listed', objectives: quiet.parts.map((p) => ({ block: p.block })), history: [] };
    const again = planBoard(t, later, { ...needOf(t, 'loc.alderwatch', 'Novice', 4), have: ['quest.hanging'] }, fams);
    assert.equal(again.offers.filter((o) => o.calm).length, 0);
    assert.equal(again.offers.length, 4);
});
