// The seam to the Tactical Simulation Lab. The economy lab asks ONE question of combat:
//   outcome(activity, {level, rank, effLevel, gearLE, workLevel, cls}, rng) ->
//     {inputs, minutes, fights, foes: [{level, type}], failed, died, potions, healing, lootGuide, coins, special: [...]}
// Until the lab delivers measurements, the provisional bands of data/combat_provisional.json answer it. A measured row
// (same file, array "measured", or a second file passed with --combat) takes precedence where it matches:
//   {activity, rank, level: [lo, hi], gear_le: [lo, hi] | null, gap: [lo, hi] | null,
//    p_fail, p_death, fights, foes_per_fight, elite_share, potions_per_fight, core_inputs, loot_value_per_foe?, special?}
// Fields left out fall back to the provisional value. A second, finer layer are ENCOUNTER rows (array "encounters"),
// the metrics the Tactical Lab plans to deliver per encounter type, class, level and player profile (its 05_FACHPLAN
// S5): p_win, p_death, p_flee, rounds, potions, MP/STA. When a row matches a fight, it decides that fight; the activity
// fails when a fight is not won. "effect_condition_share" rows replace the assumed condition shares of power.mjs.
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
        spec.status = 'measured+provisional';
    }
    return spec;
}

/** Pin every band to one end for a sensitivity scenario ('low' | 'mid' | 'high' | null = draw). */
const pin = (b, mode) => (Array.isArray(b) && mode ? b[{ low: 0, mid: 1, high: 2 }[mode]] : b);

export function makeCombat(P, spec, { mode = null } = {}) {
    const A = spec.activities, R = spec.risk, C = spec.consumables, L = spec.loot;
    const find = (activity, rank, level, gearLE, gap) => (spec.measured || []).find((m) => m.activity === activity && m.rank === rank
        && (!m.level || (level >= m.level[0] && level <= m.level[1]))
        && (!m.gear_le || (gearLE >= m.gear_le[0] && gearLE <= m.gear_le[1]))
        && (!m.gap || (gap >= m.gap[0] && gap <= m.gap[1])));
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

    function outcome(activity, ctx, rng) {
        const a = A[activity];
        const gap = ctx.workLevel - (ctx.level + W * (ctx.gearLE || 0));
        const m = find(activity, ctx.rank, ctx.level, ctx.gearLE || 0, gap) || {};
        const fights = Math.max(0, Math.round(m.fights ? draw(rng, m.fights) : draw(rng, a.fights)));
        const foes = [];
        for (let i = 0; i < fights; i++) {
            const n = Math.max(1, Math.round(m.foes_per_fight ? draw(rng, m.foes_per_fight) : draw(rng, a.foes_per_fight)));
            for (let j = 0; j < n; j++) foes.push({ level: Math.max(1, ctx.workLevel + rng.int(-1, 1)), type: rng.chance(m.elite_share ?? draw(rng, a.elite_share)) ? 'elite' : 'normal' });
        }
        const out = { activity, gap, fights, foes, special: [] };
        if (a.guardian) {
            foes.push({ level: ctx.workLevel + 1, type: 'elite', tier: 'guardian' });
            out.special.push(...special(rng, 'guardian', ctx.rank, ctx.firstClear));
            if (rng.chance(draw(rng, a.boss_share))) { foes.push({ level: ctx.workLevel + 2, type: 'boss', tier: 'boss' }); out.special.push(...special(rng, 'boss', ctx.rank, ctx.firstClear)); }
        }
        for (const f of foes) if (f.type === 'elite' && !f.tier) out.special.push(...special(rng, 'elite', ctx.rank));
        // Encounter rows of the Tactical Lab (per fight) take precedence over the activity-level risk model.
        const encRows = spec.encounters || [];
        let encUsed = false;
        if (encRows.length && fights) {
            let lost = false, dead = false, extraRounds = 0, potions = 0;
            for (let i = 0; i < fights; i++) {
                const grp = foes.slice(0, Math.max(1, Math.round(foes.length / fights)));
                const type = grp.some((f) => f.type === 'boss') ? 'boss' : grp.some((f) => f.type === 'elite') ? 'elite' : 'normal';
                const g = (grp[0]?.level ?? ctx.workLevel) - ctx.level;
                const e = encRows.find((x) => (!x.type || x.type === type) && (!x.cls || x.cls === ctx.cls) && (!x.level || (ctx.level >= x.level[0] && ctx.level <= x.level[1]))
                    && (!x.gap || (g >= x.gap[0] && g <= x.gap[1])) && (!x.foes || (grp.length >= x.foes[0] && grp.length <= x.foes[1]))
                    && (!x.profile || x.profile === (ctx.profile || 'natürlich')) && (!x.gear_le || ((ctx.gearLE || 0) >= x.gear_le[0] && (ctx.gearLE || 0) <= x.gear_le[1])));
                if (!e) continue;
                encUsed = true;
                const u = rng.next();
                if (u < e.p_death) { lost = dead = true; break; }
                if (u < e.p_death + (1 - e.p_win - e.p_death)) { lost = true; break; } // fled or otherwise not won
                if (e.rounds) extraRounds += draw(rng, e.rounds);
                potions += e.potions || 0;
            }
            if (encUsed) { out.failed = lost; out.died = dead; out.encounter_rounds = extraRounds; out.encounter_potions = potions; }
        }
        const pFail = m.p_fail ?? logistic(logit(draw(rng, R.fail_at_parity)) + draw(rng, R.fail_logit_per_level_gap) * gap);
        if (!encUsed) {
            out.failed = rng.chance(pFail);
            out.died = out.failed && rng.chance(m.p_death != null && pFail ? m.p_death / pFail : draw(rng, R.death_share_of_failures));
        }
        const core = m.core_inputs ? draw(rng, m.core_inputs) : draw(rng, a.core_inputs);
        out.inputs = Math.round(core + draw(rng, a.overhead_inputs) + (out.died ? draw(rng, R.death_reload_inputs) : 0));
        out.minutes = Math.round(out.inputs * draw(rng, a.game_minutes_per_input));
        const pp = m.potions_per_fight ?? draw(rng, C.potions_per_fight_at_parity) * Math.exp(C.potion_logit_per_level_gap * gap);
        out.potions = encUsed ? Math.round(out.encounter_potions) : fights ? rng.poisson(Math.min(3, pp) * fights) : 0;
        out.healing = rng.chance(draw(rng, C.healing_service_per_quest)) ? 1 : 0;
        const rf = P.lootRankFactor(P.rankOf(ctx.workLevel));
        const killed = out.failed ? Math.floor(foes.length / 2) : foes.length;
        out.lootGuide = Math.round(killed * (m.loot_value_per_foe ?? draw(rng, L.guide_value_per_foe_F)) * rf);
        out.coins = Math.round(fights * draw(rng, L.coins_per_fight_F) * Math.sqrt(rf));
        if (out.failed) out.special = [];
        return out;
    }
    return { outcome, status: spec.status, source: spec.source, gearWeight: W, conditionShares: spec.effect_condition_share || [] };
}
