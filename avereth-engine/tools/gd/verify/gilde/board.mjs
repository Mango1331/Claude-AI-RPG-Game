// Gegenprobe P1/P6/P7/P9 auf dem Produktstand des Experimentbranches.
// Aus dem Engineordner: node tools/gd/verify/gilde/board.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { registered } from '../../../../tests/v4/chain_lib.js';
import { applyEvent } from '../../../../src/state.js';
import { today, listedToday, listingsOf } from '../../../../src/v4/domain.js';
import { familiesOf, worldView, planBoard, boundKeys, offerWhy, contractReward } from '../../../../src/v4/quests/index.js';
import { postBoard } from '../../../../src/v4/guild.js';
import { regionalProfiles } from '../../../../src/v4/habitats.js';
import { atlasPlaces } from '../../../../src/v4/geography.js';
import { establishEvents } from '../../../../src/v4/living.js';
import { designs } from '../../../../src/v4/regional_dungeons.js';
import { rankOf } from '../../../../src/derived.js';

const { g } = await registered({ board: null, seed: 7 });
const c = g.content, s = g.state();
const halls = Object.values(s.places).filter(p => p.kind === 'settlement').map(p => p.id);
const families = familiesOf(c);
const old = JSON.parse(readFileSync(new URL('../../probes/gd1/gilde/p1_boards.json', import.meta.url)));

// Reproduce P1 as written, including the artificial earlier abandonment and direct day changes.
// This specifically tests production of notices, not a played campaign.
function turnover() {
    const base = structuredClone(s);
    const earlier = Object.values(base.quests).find(q => q.status === 'listed');
    earlier.history.push({ turn: 1, minute: 0, status: 'active' });
    earlier.status = 'abandoned';
    const boards = {}, counts = {}, windows = new Set();
    let partial = 0, paths = 0, noDeadline = 0, total = 0;
    for (const branch of halls) for (const rank of ['Novice', 'Proven', 'Veteran']) {
        const sim = structuredClone(base);
        const key = branch + '|' + rank;
        const rows = [], titles = new Set();
        let beyondTwo = 0, empty = 0;
        for (let d = 0; d < 30; d++) {
            sim.clock.minute = 600 + d * 1440;
            const onBoard = () => listingsOf(sim, branch, rank).filter(q => listedToday(sim, q));
            const have = onBoard().map(q => q.id);
            const need = { branch, rank, day: today(sim), missing: Math.max(0, 5 - have.length), have };
            const plan = planBoard(sim, c, need, families);
            assert.deepEqual(plan.refused, []);
            const before = new Set(Object.keys(sim.quests));
            postBoard(sim, c, { ...need, offers: plan.offers }, e => applyEvent(sim, e));
            const current = onBoard();
            if (!current.length) empty++;
            if (current.some(q => current.filter(x => x.family === q.family).length > 2)) beyondTwo++;
            for (const q of current.filter(q => !before.has(q.id))) {
                const window = q.objectives.some(o => o.window);
                if (window) windows.add(q.family);
                if (!window && !q.schedule.deadline) noDeadline++;
                if (q.tiers.partial) partial++;
                if (q.tiers.full.length > 1) paths++;
                titles.add(q.title);
                total++;
                counts[q.family] = (counts[q.family] || 0) + 1;
                rows.push({ day: d + 1, family: q.family, title: q.title, level: q.level, qtype: q.qtype,
                    gold: q.payout_gold, xp: q.settle.full.xp, partial: !!q.tiers.partial, window,
                    blocks: q.objectives.map(o => o.block).join('+'), pool: plan.pool });
            }
        }
        assert.deepEqual(rows, old[key].rows, key);
        assert.equal(empty, old[key].empty);
        boards[key] = { notices: rows.length, titles: titles.size, empty, beyondTwo,
            supply: rows.filter(q => q.family === 'supply').length,
            hunts: rows.filter(q => q.family === 'hunt').length };
    }
    assert.equal(Object.keys(old).length, Object.keys(boards).length);
    return { total, partial, paths, noDeadline, windows: [...windows], counts, boards };
}

const avg = values => values.length ? +(values.reduce((a, b) => a + b, 0) / values.length).toFixed(2) : null;
const area = a => a.place || a.atlas;

// P9 counted a shared name alone. Require the same hunting area, species, anchor and level range.
// These remain candidates in the pool, not simultaneous postings or the same individual.
function pairs(rank) {
    let hunts = 0, nameOnly = 0, matched = 0;
    const comparison = [], rows = {};
    for (const branch of halls) {
        const w = worldView(s, c, { branch, rank });
        const by = {}, bound = boundKeys(s);
        for (const f of families) {
            if (f.ranks && !f.ranks.includes(rank)) continue;
            by[f.id] = f.offers(w).filter(o => !offerWhy(w, o, bound));
            if (!['loc.alderwatch', 'loc.glassmere', 'loc.blackgate'].includes(branch)) continue;
            for (const o of by[f.id]) (rows[f.id] ||= []).push(contractReward(c, o, s));
        }
        for (const h of by.hunt) {
            hunts++;
            const p = h.parts[0].pop;
            const same = o => o.parts.find(x => x.animal?.species === p.species);
            const match = o => {
                const x = same(o);
                return x && area(x.site.area) === area(p.area) && x.animal.anchor === p.anchor
                    && x.animal.levels.join(',') === p.levels.join(',');
            };
            const twins = [...by.capture, ...by.drive];
            if (twins.some(same)) nameOnly++;
            if (twins.some(match)) matched++;
            for (const o of by.capture.filter(match)) comparison.push([contractReward(c, h, s), contractReward(c, o, s)]);
        }
    }
    const rewards = {};
    for (const [k, list] of Object.entries(rows)) rewards[k] = {
        n: list.length, gold: avg(list.map(x => x.pay_gold)), xp: avg(list.map(x => x.xp)),
    };
    return { hunts, nameOnly, matched, capturePairs: comparison.length,
        higherGold: comparison.filter(([h, x]) => x.pay_gold > h.pay_gold).length,
        higherXP: comparison.filter(([h, x]) => x.xp > h.xp).length,
        rewards };
}

const wild = [...atlasPlaces.values()].filter(p => p.type === 'wild').flatMap(p => regionalProfiles(p.id));
const high = Object.values(s.places).flatMap(p => (p.populations || []).filter(a => a.levels[1] > 25)
    .map(a => [p.id, a.species, a.levels]));
const dungeons = {};
for (const id of c.dungeons.keys()) {
    const d = establishEvents(s, c, id)[0].d.dungeon;
    dungeons[id] = { slots: Object.values(d.floors).map(f => f.slots.length), days: d.reset_min / 1440 };
}
const scale = [14, 15, 29, 30, 45, 104].map(level => {
    const parts = [{ block: 'DEFEAT', qty: 1, pop: { site: { ring: 1 }, group: [1, 1] } }];
    return [level, ...[0, 1].map(scope => contractReward(c, { level, scope, parts, qtype: scope ? 'standard' : 'minor' }, s))];
});
console.log(JSON.stringify({ halls: halls.length, turnover: turnover(), novice: pairs('Novice'), proven: pairs('Proven'),
    scale, wild: wild.length, f: wild.filter(x => rankOf(x.levels[1], c) === 'F').length,
    maxWild: Math.max(...wild.map(x => x.levels[1])), high, dungeons,
    regional: Object.fromEntries(Object.entries(designs).map(([id, d]) => [id, Object.values(d.floors).map(f => f.slots.length)])),
    special: c.monsters.loot.special.tiers,
}, null, 2));
