// The seam to the Tactical Simulation Lab (corrected after WIRT-GPT-01/02/07).
//
// The economy lab asks ONE question of combat, per activity:
//   outcome(activity, ctx, rng) -> {
//     encounters: [{ kind, foes: [{level, type, tier?}], result: 'won'|'fled'|'dead', source: 'measured'|'provisional',
//                    booked: {xp?, loot_gold?, coins?, items_used?} | null, rounds, potions, synthetic: [field, ...] }],
//     result: 'won' | 'fled' | 'dead',  // the first encounter that is not won ends the activity
//     killed: [foe, ...],               // foes of WON encounters only (a fled or fatal encounter credits nothing)
//     coverage: {encounters, measured, share},
//     inputs, minutes, potions, healing, lootGuide, coins, special, failed, died }
//
// Every encounter is its own group (its own foes, levels and type); a dungeon's guardian and boss are separate
// encounters. Each encounter is matched against the ENCOUNTER rows (array "encounters", the metrics the Tactical Lab
// delivers per encounter type, class, level, gap, foe count, profile, gear and party size). A matching row decides that
// encounter; an encounter without a row gets the provisional per-encounter risk, derived from the activity risk so that
// the activity as a whole keeps its provisional failure rate. The share of encounters decided by measured rows is
// reported, never hidden: a measured row does not make the unmatched encounters of the same activity measured.
// Booked values of a row (xp, loot_gold, coins, items_used: what the engine actually booked for the PC, TSL-GPT-05) take
// precedence over the lab's own computation; values the row does not carry are marked synthetic.
//
// Death and reload are NOT decided here: the adventurer applies its death policy (reload restores the state before
// the activity, ENT-470; 'end' ends the campaign). Party shares are not decided here either: the adventurer splits the
// pool like the engine (splitPool), unless the row carries booked per-PC values (then party size must match the row).
// Nothing here balances anything: it carries numbers.
import { readFileSync } from 'node:fs';

const logistic = (x) => 1 / (1 + Math.exp(-x));
const logit = (p) => Math.log(p / (1 - p));

export function loadCombat(file, extraMeasuredFile = null) {
    const spec = JSON.parse(readFileSync(file, 'utf8'));
    if (spec.schema !== 'avereth-econ-combat-v1') throw new Error(`unknown combat schema ${spec.schema}`);
    if (extraMeasuredFile) {
        const m = JSON.parse(readFileSync(extraMeasuredFile, 'utf8'));
        if (m.schema !== 'avereth-econ-combat-v1') throw new Error(`unknown combat schema ${m.schema}`);
        spec.measured = [...(m.measured || []), ...(spec.measured || [])];
        spec.encounters = [...(m.encounters || []), ...(spec.encounters || [])];
        spec.effect_condition_share = [...(m.effect_condition_share || []), ...(spec.effect_condition_share || [])];
        spec.status = m.status === 'example' ? 'example+provisional' : 'measured+provisional'; // an example file is never reported as measured
        spec.import_source = m.source || extraMeasuredFile;
    }
    return spec;
}

/** Pin every band to one end for a sensitivity scenario ('low' | 'mid' | 'high' | null = draw). */
const pin = (b, mode) => (Array.isArray(b) && mode ? b[{ low: 0, mid: 1, high: 2 }[mode]] : b);
const inRange = (v, r) => !r || (v >= r[0] && v <= r[1]);

// GPT-Gegenreview ASL-06: every matching row, never the first by file order. The fast mode's encounters name no foe
// kind, so rows of several kinds (wolf, boar, bandit) can match alike: they form a declared pool, weighted by their
// fights (n), and the encounter is marked 'measured-pool' with the kinds; reordering the export changes nothing
export function matchEncounter(list, enc, ctx) {
    const g = enc.level - ctx.level;
    const all = list.filter((x) => (!x.type || x.type === enc.kind) && (!x.cls || x.cls === ctx.cls)
        && inRange(ctx.level, x.level) && inRange(g, x.gap) && inRange(enc.foes.length, x.foes)
        && (!x.profile || x.profile === (ctx.profile || 'natürlich')) && inRange(ctx.gearLE || 0, x.gear_le)
        && (x.party == null || x.party === (ctx.companions || 0))
        && (!enc.anchor || !x.foe || String(x.foe).split('×').pop() === enc.anchor));
    if (all.length <= 1) return all[0] || null;
    const rows = [...all].sort((a, b) => String(a.foe ?? '').localeCompare(String(b.foe ?? '')) || (b.n || 0) - (a.n || 0));
    const N = rows.reduce((s, x) => s + (x.n || 1), 0), w = (f) => rows.reduce((s, x) => s + (x.n || 1) * (x[f] ?? 0), 0) / N;
    const big = rows.reduce((a, b) => ((b.n || 1) > (a.n || 1) ? b : a));
    return { p_win: w('p_win'), p_death: w('p_death'), p_flee: w('p_flee'), potions: rows.every((x) => x.potions != null) ? w('potions') : null,
        rounds: big.rounds ?? null, n: N, pool: rows.map((x) => x.foe ?? '?') };
}

export function makeCombat(P, spec, { mode = null } = {}) {
    const A = spec.activities, R = spec.risk, C = spec.consumables, L = spec.loot;
    // activity-level rows (coarse, older layer): they may set the activity's provisional risk and bands
    const findActivity = (activity, rank, level, gearLE, gap) => (spec.measured || []).find((m) => m.activity === activity && m.rank === rank
        && inRange(level, m.level) && inRange(gearLE, m.gear_le) && inRange(gap, m.gap));
    const findEncounter = (enc, ctx) => matchEncounter(spec.encounters || [], enc, ctx);
    const draw = (rng, b) => rng.band(pin(b, mode));
    const weight = pin(spec.gear_utility.weight, mode) ?? 1;
    const W = Array.isArray(weight) ? weight[1] : weight;

    function special(rng, tier, rank, first = true) {
        const t = P.specialLoot.tiers[tier]?.[first ? 'first' : 'repeat'];
        if (!t || !rng.chance(t.chance)) return [];
        const kind = rng.weighted(t.types);
        if (kind !== 'gear') return [{ kind, rank }];
        return [{ kind: 'gear', rank, quality: rng.weighted(t.quality) }];
    }

    /** ctx: {level, rank, cls, gearLE, workLevel, profile?, companions?, firstClear?, family?: work-board family row} */
    function outcome(activity, ctx, rng) {
        const a = { ...A[activity], ...(ctx.family || {}) };
        const gap = ctx.workLevel - (ctx.level + W * (ctx.gearLE || 0));
        const m = findActivity(activity, ctx.rank, ctx.level, ctx.gearLE || 0, gap) || {};
        // ---- the encounters: every fight its own group; guardian and boss are separate encounters
        const nFights = Math.max(0, Math.round(m.fights ? draw(rng, m.fights) : a.fights ? draw(rng, a.fights) : 0));
        const road = a.road_encounter ? (rng.chance(draw(rng, a.road_encounter)) ? 1 : 0) : 0;
        const encounters = [];
        for (let i = 0; i < nFights + road; i++) {
            const n = Math.max(1, Math.round(m.foes_per_fight ? draw(rng, m.foes_per_fight) : draw(rng, a.foes_per_fight || A.hunt.foes_per_fight)));
            const eliteShare = m.elite_share ?? draw(rng, a.elite_share || A.hunt.elite_share);
            const foes = [];
            for (let j = 0; j < n; j++) foes.push({ level: Math.max(1, ctx.workLevel + rng.int(-1, 1)), type: rng.chance(eliteShare) ? 'elite' : 'normal' });
            encounters.push({ kind: foes.some((f) => f.type === 'elite') ? 'elite' : 'normal', foes, road: i >= nFights });
        }
        if (a.guardian) {
            encounters.push({ kind: 'guardian', foes: [{ level: ctx.workLevel + 1, type: 'elite', tier: 'guardian' }] });
            if (rng.chance(draw(rng, a.boss_share))) encounters.push({ kind: 'boss', foes: [{ level: ctx.workLevel + 2, type: 'boss', tier: 'boss' }] });
        }
        for (const e of encounters) e.level = Math.round(e.foes.reduce((s, f) => s + f.level, 0) / e.foes.length);
        // ---- provisional per-encounter risk: the activity's provisional failure rate spread over its encounters
        const pAct = m.p_fail ?? logistic(logit(draw(rng, R.fail_at_parity)) + draw(rng, R.fail_logit_per_level_gap) * gap);
        const deathShare = m.p_death != null && m.p_fail ? m.p_death / m.p_fail : draw(rng, R.death_share_of_failures);
        const pEnc = encounters.length ? 1 - Math.pow(1 - pAct, 1 / encounters.length) : 0;
        const ppBase = m.potions_per_fight ?? draw(rng, C.potions_per_fight_at_parity) * Math.exp(C.potion_logit_per_level_gap * gap);
        // ---- play the encounters in order; the first one not won ends the activity
        let result = 'won', measured = 0, potions = 0;
        const done = [];
        for (const e of encounters) {
            const row = findEncounter(e, ctx);
            const u = rng.next();
            if (row) {
                measured++;
                e.source = row.pool ? 'measured-pool' : 'measured';
                if (row.pool) e.pool = row.pool;
                e.result = u < row.p_death ? 'dead' : u < Math.max(row.p_death, 1 - row.p_win) ? 'fled' : 'won'; // not won and alive = retreat
                e.rounds = row.rounds != null ? draw(rng, row.rounds) : null;
                e.potions = row.potions ?? null;
                const booked = {};
                for (const k of ['xp', 'loot_gold', 'coins', 'items_used']) if (row[k] != null) booked[k] = typeof row[k] === 'number' ? row[k] : draw(rng, row[k]);
                e.booked = Object.keys(booked).length ? booked : null;
                e.synthetic = ['rounds', 'potions', 'xp', 'loot_gold', 'coins'].filter((k) => row[k] == null);
            } else {
                e.source = 'provisional';
                e.result = u < pEnc * deathShare ? 'dead' : u < pEnc ? 'fled' : 'won';
                e.rounds = null;
                e.potions = null;
                e.booked = null;
                e.synthetic = ['result', 'rounds', 'potions', 'xp', 'loot_gold', 'coins'];
            }
            if (e.potions == null) e.potions = rng.poisson(Math.min(3, ppBase));
            potions += e.booked?.items_used ?? e.potions;
            done.push(e);
            if (e.result !== 'won') { result = e.result; break; }
        }
        const won = done.filter((e) => e.result === 'won');
        const killed = won.flatMap((e) => e.foes);
        const out = { activity, gap, encounters: done, planned: encounters.length, result, killed,
            failed: result !== 'won', died: result === 'dead',
            coverage: { encounters: done.length, measured, share: done.length ? +(measured / done.length).toFixed(3) : null } };
        // ---- time: the core inputs scale with the encounters actually played (a retreat or a death ends early)
        const core = m.core_inputs ? draw(rng, m.core_inputs) : draw(rng, a.core_inputs);
        const frac = encounters.length ? done.length / encounters.length : 1;
        out.inputs = Math.round(core * (result === 'won' ? 1 : Math.max(0.3, frac)) + draw(rng, a.overhead_inputs) + (a.extra_inputs ? draw(rng, a.extra_inputs) : 0));
        out.minutes = Math.round(out.inputs * draw(rng, a.game_minutes_per_input));
        out.potions = potions;
        out.healing = result !== 'dead' && rng.chance(draw(rng, C.healing_service_per_quest)) ? 1 : 0;
        // ---- loot: booked where the row has it, else guide value of the killed foes; coins per won encounter
        const rf = P.lootRankFactor(P.rankOf(ctx.workLevel));
        const perFoe = m.loot_value_per_foe ?? draw(rng, L.guide_value_per_foe_F);
        const cpf = draw(rng, L.coins_per_fight_F);
        out.lootGuide = 0; out.coins = 0; out.bookedXp = null;
        for (const e of won) {
            out.lootGuide += e.booked?.loot_gold ?? Math.round(e.foes.length * perFoe * rf);
            out.coins += e.booked?.coins ?? Math.round(cpf * Math.sqrt(rf));
            if (e.booked?.xp != null) out.bookedXp = (out.bookedXp || 0) + e.booked.xp;
        }
        // xp of won encounters WITHOUT a booked value is computed by the adventurer from out.killedUnbooked
        out.killedUnbooked = won.filter((e) => e.booked?.xp == null).flatMap((e) => e.foes);
        // ---- special loot only from foes actually defeated
        out.special = [];
        for (const f of killed) {
            if (f.tier) out.special.push(...special(rng, f.tier, ctx.rank, ctx.firstClear));
            else if (f.type === 'elite') out.special.push(...special(rng, 'elite', ctx.rank));
        }
        return out;
    }
    return { outcome, status: spec.status, source: spec.source, gearWeight: W, conditionShares: spec.effect_condition_share || [] };
}
