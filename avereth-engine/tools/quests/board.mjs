// Questarchitektur: local measurement of the engine's board (research 10_UMSETZUNG_QUESTARCHITEKTUR). Read-only.
//   node tools/quests/board.mjs [--seeds 300] [--json]
// Start: the shared test start (tests/v4/chain_lib.js registered: Alaric registered at the Alderwatch hall, his first
// board read), its listings removed and the campaign seed varied. Per seed and rank it plans a board (planBoard) and
// books it into a copy of the state (bookOffer, as guild.js bookBoard does); it reports the local time of both, the pool,
// the families drawn and the binding rules (start fight, Dungeon job, a fight besides it, no identity twice).
// No model is asked; the time is that of this machine and says nothing about a whole turn's latency.
import { registered } from '../../tests/v4/chain_lib.js';
import { applyEvent } from '../../src/state.js';
import { today } from '../../src/v4/domain.js';
import { planBoard, bookOffer, contractId, contractKeys, familiesOf } from '../../src/v4/quests/index.js';

const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? Number(process.argv[i + 1]) : d; };
const SEEDS = arg('--seeds', 300);
const { g } = await registered({ board: null });
const content = g.content;
const base = structuredClone(g.state());
for (const [id, q] of Object.entries(base.quests)) if (q.status === 'listed') delete base.quests[id];
const branch = Object.values(g.state().quests).find((q) => q.kind === 'guild_contract')?.source.branch;
const ranks = Object.keys(content.rules.guild.rank_levels);
const families = familiesOf(content);

const q = (xs, p) => { const s = [...xs].sort((a, b) => a - b); return s[Math.min(s.length - 1, Math.floor(p * s.length))]; };
const out = { seeds: SEEDS, branch, ranks: {} };
for (const rank of ranks) {
    const plan = [], book = [], pool = [], fam = {}, rules = { start: 0, clear: 0, head: 0, fight: 0, twice: 0, short: 0 };
    for (let seed = 1; seed <= SEEDS; seed++) {
        const s = structuredClone(base);
        s.rng = { ...s.rng, seed };
        const need = { branch, rank, day: today(s), missing: content.rules.guild.board.size, have: [] };
        const p = planBoard(s, content, need, families);
        plan.push(p.ms);
        pool.push(p.pool);
        const t0 = performance.now();
        const ids = [];
        const booked = new Map();
        for (const o of p.offers) { const id = contractId(s, o.frame?.title, ids); if (!bookOffer(s, content, need, o, id, (e) => applyEvent(s, e), booked).error) ids.push(id); }
        book.push(performance.now() - t0);
        const qs = ids.map((id) => s.quests[id]);
        for (const x of qs) fam[x.family] = (fam[x.family] || 0) + 1;
        if (qs.some((x) => x.source.start)) rules.start++;
        if (qs.some((x) => x.clear)) rules.clear++;
        if (qs.some((x) => x.target)) rules.head++;
        if (qs.some((x) => x.hunt)) rules.fight++;
        const keys = qs.flatMap((x) => contractKeys(s, x));
        if (new Set(keys).size !== keys.length) rules.twice++;
        if (qs.length < need.missing) rules.short++;
    }
    const ms = (xs) => ({ median: +q(xs, 0.5).toFixed(2), p95: +q(xs, 0.95).toFixed(2), max: +Math.max(...xs).toFixed(2) });
    out.ranks[rank] = { plan_ms: ms(plan), book_ms: ms(book), pool: { min: Math.min(...pool), median: q(pool, 0.5), max: Math.max(...pool) }, families: fam, boards_with: rules };
}
if (process.argv.includes('--json')) console.log(JSON.stringify(out, null, 1));
else {
    console.log(`engine board, ${SEEDS} seeds per rank, hall ${branch} (local time of this machine; no model call)`);
    for (const [rank, r] of Object.entries(out.ranks)) {
        if (!r.pool.max) { console.log(`${rank.padEnd(8)} no offer in reach of this hall (plan ms median ${r.plan_ms.median})`); continue; }
        console.log(`${rank.padEnd(8)} plan ms median ${r.plan_ms.median} p95 ${r.plan_ms.p95} max ${r.plan_ms.max} · book ms median ${r.book_ms.median} p95 ${r.book_ms.p95} · pool ${r.pool.min}–${r.pool.max}`);
        console.log(`         families ${JSON.stringify(r.families)} · boards with start fight ${r.boards_with.start}, clearance ${r.boards_with.clear}, head ${r.boards_with.head}, other fight ${r.boards_with.fight}, an identity twice ${r.boards_with.twice}, short ${r.boards_with.short}`);
    }
}
