// Tactical Simulation Lab · research prototype: player decision policies on top of gateway.mjs.
//   novice     a beginner: best-looking single attack on the first foe, sometimes a random legal action, potion late
//   greedy     "A": highest expected single-target damage on the weakest foe, area attack into 2+, never drinks/flees
//   klite      "K"-like heuristic: sure kill first, then the foe that hurt him most; area into 2+; defensive skill in
//              real danger; emergency potion; flee when hopeless (V2 class strategy, simplified, all classes)
//   kplus      klite plus a tempo check: finishing blow first, potion/guard only if it changes the next enemy round
//   utility    one-ply expectimax: every legal action is stepped in N forks with NEW dice (foe Turns included up to his
//              next Turn), the resulting state is scored by a race value; risk profile weights death
//   rollout    policy rollout (Monte Carlo): the best k one-ply candidates plus flee and potion are each continued to
//              the end of the fight with kplus in N forks with new dice; terminal outcomes valued by the risk profile
// The lookahead uses the engine with the foes' true profiles ("bestiary knowledge", information level L2) but never
// the real future dice. Perfect information (same dice) is available only as a separate theoretical upper bound.
import { fork, step, candidates, outcome, view, preview, hostiles, pcC, play, potions, bandOf, content as c } from './gateway.mjs';
import { skillOf } from '../../../src/content.js';
import { mixedUnit } from '../../../src/rng.js';

const avg = (p) => ((p.min + p.max) / 2) * (p.strikes || 1);
const isArea = (id, ctx) => !!skillOf(c, id, ctx.state)?.effects?.some((e) => e.kind === 'area');
const DEF = new Set(['warrior.guard', 'warrior.deflect', 'mage.arcane_ward', 'mage.focused_ward', 'rogue.evasive_step']);

function bestSingle(ctx, f) {
  const p = preview(ctx, f.id).sort((a, b) => avg(b) - avg(a))[0];
  return p ? { act: { kind: 'attack', skill: p.skill, target: f.id, move: 'closer', move_target: f.id }, p } : null;
}
function areaAct(ctx, v, min) {
  const pc = pcC(ctx); const area = Object.keys(pc.fixed.actions).find((id) => isArea(id, ctx)); if (!area || v.foes.length < min) return null;
  const k = skillOf(c, area, ctx.state); if (k.cost && pc.current[k.cost.resource] < k.cost.amount) return null;
  const byBand = {}; for (const f of v.foes) (byBand[f.band] ||= []).push(f);
  const g = Object.values(byBand).sort((a, b) => b.length - a.length)[0];
  return g && g.length >= min ? { kind: 'attack', skill: area, target: g[0].id, move: 'closer', move_target: g[0].id } : null;
}

export function greedy() {
  return (ctx) => {
    const v = view(ctx);
    const a = areaAct(ctx, v, 2); if (a) return a;
    for (const f of [...v.foes].sort((x, y) => x.hp - y.hp)) { const b = bestSingle(ctx, f); if (b) return b.act; }
    return { kind: 'move', dir: 'closer', target: v.foes[0]?.id };
  };
}

export function novice({ epsilon = 0.15, potionAt = 0.2, seed = 1 } = {}) {
  let n = 0;
  return (ctx) => {
    const v = view(ctx); n++;
    if (v.me.hp / v.me.maxHp < potionAt && v.potions.hp) return { kind: 'item', item: 'obj.lab.hp' };
    if (mixedUnit(`novice|${seed}|${ctx.dice.seed}|${n}`) < epsilon) { const cand = candidates(ctx).filter((a) => a.kind !== 'flee'); return cand[Math.floor(mixedUnit(`nov2|${seed}|${ctx.dice.seed}|${n}`) * cand.length)]; }
    const f = v.foes[0]; const b = f && bestSingle(ctx, f);
    return b ? b.act : { kind: 'move', dir: 'closer', target: f?.id };
  };
}

export function klite({ flee = true, emergency = true, fleeAt = 0.15, multikill = true } = {}) {
  let last = null;
  return (ctx) => {
    const v = view(ctx); const pc = pcC(ctx); const hp = v.me.hp / v.me.maxHp;
    const choose = (a, why) => { last = a?.skill || a?.kind; return { ...a, why }; };
    const best = v.foes.map((f) => ({ f, b: bestSingle(ctx, f) })).filter((x) => x.b);
    const bestHit = Math.max(1, ...best.map((x) => avg(x.b.p)));
    if (flee && hp < fleeAt && !v.potions.hp && v.foes.reduce((n, f) => n + f.hp, 0) > 3 * bestHit) return choose({ kind: 'flee' }, 'hopeless');
    if (emergency && v.potions.hp && hp < 0.3 && v.maxHitTaken > 0 && v.me.hp <= v.maxHitTaken * 1.2) return choose({ kind: 'item', item: 'obj.lab.hp' }, 'emergency');
    // several sure kills with one area attack (seen area damage) before one sure single kill (.277 K order lacked this)
    const area2 = multikill && ctx.lab.seen.areaMin ? areaAct(ctx, v, 2) : null;
    if (area2 && v.foes.filter((f) => f.band === v.foes.find((x) => x.id === area2.target).band && f.hp <= ctx.lab.seen.areaMin).length >= 2) return choose(area2, 'area multi-kill');
    const kill = best.filter((x) => x.b.p.min * (x.b.p.strikes || 1) >= x.f.hp).sort((a, b) => b.f.dealt - a.f.dealt || a.f.hp - b.f.hp)[0];
    if (kill) return choose(kill.b.act, 'sure kill');
    const danger = hp < 0.45 && v.foes.filter((f) => f.struckLastRound).length >= 2;
    if (danger && !DEF.has(last)) for (const id of Object.keys(pc.fixed.actions).filter((id) => DEF.has(id))) return choose({ kind: 'skill', skill: id, ...(id === 'rogue.evasive_step' ? { dir: 'away' } : {}) }, 'danger');
    const a = areaAct(ctx, v, 2); if (a) return choose(a, 'area');
    const t = [...best].sort((x, y) => y.f.dealt - x.f.dealt || x.f.hp - y.f.hp)[0];
    if (t) return choose(t.b.act, 'threat');
    return choose({ kind: 'move', dir: 'closer', target: v.foes[0]?.id }, 'approach');
  };
}

/** potion strength as printed on the item (nominal amount; read once per fight from a throwaway fork) */
function potionHeal(ctx) {
  if (ctx.lab.seen.potionHeal) return ctx.lab.seen.potionHeal;
  if (!potions(ctx, 'hp')) return 0;
  const f = fork(ctx, 1); const r = step(f, { kind: 'item', item: 'obj.lab.hp' });
  const rec = r.records?.find((x) => x.actor === 'pc' && x.restore); ctx.lab.seen.potionHeal = rec?.restore?.of || 0;
  return ctx.lab.seen.potionHeal;
}

/**
 * kplus: klite with a tempo check (the fix the traces asked for). Safety actions (potion, guard) cost the Major action,
 * so they are taken only when they change the next enemy round: a finishing blow comes first, a potion only if he would
 * fall without it and stands with it, a defensive skill only when no kill is on the table.
 */
/** one engine step in a few forks with new dice: his HP share minus the foes' HP share (death = -10) */
function oneStepScore(ctx, act, samples = 2) {
  let sum = 0;
  for (let k = 0; k < samples; k++) {
    const f = fork(ctx, sampleSeed(ctx, k, 53)); const r = step(f, act); if (!r.ok) return -Infinity;
    const pc = pcC(f); const foes = Object.values(f.enc.combatants).filter((x) => x.side === 'hostile');
    sum += pc.current.defeated ? -10 : pc.current.hp / pc.fixed.max_hp - foes.reduce((n, x) => n + (x.current.defeated || x.current.escaped ? 0 : x.current.hp), 0) / foes.reduce((n, x) => n + x.fixed.max_hp, 0);
  }
  return sum / samples;
}

export function kplus({ flee = true, fleeAt = 0.15, verify = true } = {}) {
  let last = null;
  return (ctx) => {
    const v = view(ctx); const pc = pcC(ctx); const hp = v.me.hp / v.me.maxHp;
    const choose = (a, why) => { last = a?.skill || a?.kind; return { ...a, why }; };
    const best = v.foes.map((f) => ({ f, b: bestSingle(ctx, f) })).filter((x) => x.b);
    const bestHit = Math.max(1, ...best.map((x) => avg(x.b.p)));
    const areaMin = ctx.lab.seen.areaMin; const area = areaAct(ctx, v, 2);
    const areaKills = area && areaMin ? v.foes.filter((f) => f.band === v.foes.find((x) => x.id === area.target).band && f.hp <= areaMin) : [];
    const kills = best.filter((x) => x.b.p.min * (x.b.p.strikes || 1) >= x.f.hp);
    // 1. finishing blow: the action now ends the fight
    if (v.foes.length === 1 && kills.length) return choose(kills[0].b.act, 'finish');
    if (area && areaKills.length === v.foes.length) return choose(area, 'finish (area)');
    // expected incoming before his next Turn: seen hits, else a prior of 10 % max HP per foe
    const hitOf = (f) => (f.maxHit ? f.maxHit : 0.1 * v.me.maxHp);
    const incoming = v.foes.reduce((n, f) => n + hitOf(f), 0);
    if (flee && hp < fleeAt && !v.potions.hp && v.foes.reduce((n, f) => n + f.hp, 0) > 3 * bestHit) return choose({ kind: 'flee' }, 'hopeless');
    // 2. kill that removes enough incoming damage to survive the round
    const opts = kills.map((x) => ({ act: x.b.act, removed: hitOf(x.f), n: 1, why: 'sure kill' }));
    if (areaKills.length) opts.push({ act: area, removed: areaKills.reduce((n, f) => n + hitOf(f), 0) + 0.01, n: areaKills.length, why: areaKills.length > 1 ? 'area multi-kill' : 'area kill' });
    const killNow = opts.sort((a, b) => b.n - a.n || b.removed - a.removed)[0] || null;
    const fallsAnyway = v.me.hp <= incoming;
    if (killNow && (!fallsAnyway || v.me.hp > incoming - killNow.removed)) return choose(killNow.act, killNow.why);
    // 3. potion only if it turns "falls this round" into "stands"
    if (fallsAnyway && v.potions.hp && v.me.hp + potionHeal(ctx) > incoming) return choose({ kind: 'item', item: 'obj.lab.hp' }, 'potion (tempo)');
    if (killNow) return choose(killNow.act, killNow.why + ' (no better option)');
    // 4. defensive skill in danger, only when no kill is available
    const danger = hp < 0.45 && v.foes.filter((f) => f.struckLastRound).length >= 2;
    const t = [...best].sort((x, y) => y.f.dealt - x.f.dealt || x.f.hp - y.f.hp)[0];
    const offence = area || t?.b.act || null;
    if (danger && !DEF.has(last)) for (const id of Object.keys(pc.fixed.actions).filter((id) => DEF.has(id))) {
      const def = { kind: 'skill', skill: id, ...(id === 'rogue.evasive_step' ? { dir: 'away' } : {}) };
      // verify: the engine decides whether the defence actually beats hitting back (damage types, wards, passives)
      if (!verify || !offence || oneStepScore(ctx, def) > oneStepScore(ctx, offence)) return choose(def, verify ? 'danger (verified)' : 'danger');
    }
    if (area) return choose(area, 'area');
    if (t) return choose(t.b.act, 'threat');
    return choose({ kind: 'move', dir: 'closer', target: v.foes[0]?.id }, 'approach');
  };
}

/** risk profiles: value of outcomes (win = 1 + 0.3·HP fraction + small potion bonus) */
export const PROFILES = {
  aggressive: { death: -1, fled: 0.05, potion: 0.01 },
  balanced: { death: -2, fled: 0.3, potion: 0.03 },
  cautious: { death: -5, fled: 0.45, potion: 0.05 },
};
function terminalValue(ctx, o, prof) {
  const pc = pcC(ctx); const hp = pc.current.hp / pc.fixed.max_hp; const pots = potions(ctx, 'hp') + potions(ctx, 'res');
  if (o === 'win') return 1 + 0.3 * hp + prof.potion * pots;
  if (o === 'fled') return prof.fled + 0.1 * hp;
  if (o === 'death') return prof.death;
  return 0;
}
/** race value of a running fight: his turns to kill all vs. their turns to kill him (Lanchester-like) */
export function raceValue(ctx, prof) {
  const o = outcome(ctx); if (o) return terminalValue(ctx, o, prof);
  const pc = pcC(ctx); const foes = hostiles(ctx);
  const single = Math.max(1, ...foes.map((f) => Math.max(0, ...preview(ctx, f.id).map(avg))));
  const byBand = {}; for (const f of foes) byBand[bandOf(ctx, f.id)] = (byBand[bandOf(ctx, f.id)] || 0) + 1;
  const dps = Math.max(single, (ctx.lab.seen.areaMin || 0) * Math.max(0, ...Object.values(byBand)));
  const seen = ctx.lab.seen; const prior = 0.1 * pc.fixed.max_hp;
  const dpr = foes.reduce((n, f) => n + (seen.maxHit[f.id] ? 0.85 * seen.maxHit[f.id] : prior), 0);
  const ttk = foes.reduce((n, f) => n + f.current.hp, 0) / dps; const ttd = pc.current.hp / Math.max(1, dpr);
  const pWin = 1 / (1 + Math.exp(-2.5 * (ttd - ttk) / (ttk + 1)));
  return pWin * (1 + 0.3 * pc.current.hp / pc.fixed.max_hp) + (1 - pWin) * prof.death;
}

const sampleSeed = (ctx, k, salt) => (Math.imul(ctx.dice.seed ^ 0x9e3779b9, 31) + Math.imul(ctx.dice.n + 1, 0x85ebca6b) + Math.imul(k + 1, 0xc2b2ae35) + salt) >>> 0;

/** one-ply expectimax over all legal actions, N sampled dice per action */
export function utility({ profile = 'balanced', samples = 6 } = {}) {
  const prof = PROFILES[profile];
  return (ctx) => {
    const scored = scoreOnePly(ctx, prof, samples);
    return scored[0] ? { ...scored[0].act, why: `one-ply ${scored[0].v.toFixed(2)}` } : { kind: 'hold' };
  };
}
function scoreOnePly(ctx, prof, samples) {
  const out = [];
  for (const act of candidates(ctx)) {
    let sum = 0, ok = true;
    for (let k = 0; k < samples; k++) {
      const f = fork(ctx, sampleSeed(ctx, k, 17)); const r = step(f, act);
      if (!r.ok) { ok = false; break; }
      sum += raceValue(f, prof);
    }
    if (ok) out.push({ act, v: sum / samples });
  }
  return out.sort((a, b) => b.v - a.v);
}

/** policy rollout: top-k one-ply candidates + flee + potion, continued to the end with klite, N samples each */
export function rollout({ profile = 'balanced', samples = 12, k = 5, prescreen = 2, base = () => kplus({ flee: false }), portfolio = null, perfect = false } = {}) {
  const prof = PROFILES[profile];
  return (ctx) => {
    const pre = scoreOnePly(ctx, prof, prescreen);
    const pick = pre.slice(0, k).map((x) => x.act);
    for (const extra of pre.filter((x) => x.act.kind === 'flee' || x.act.kind === 'item')) if (!pick.includes(extra.act)) pick.push(extra.act);
    let best = null;
    // portfolio (parallel rollout): each action is valued with every base policy; the best base counts
    const bases = portfolio || [base];
    for (const act of pick) {
      let bestBase = null;
      for (const mk of bases) {
        let sum = 0, deaths = 0;
        for (let s = 0; s < samples; s++) {
          const f = fork(ctx, perfect ? null : sampleSeed(ctx, s, 101));
          const r = step(f, act); if (!r.ok) { sum = -Infinity; break; }
          const o = play(f, mk(), { maxDecisions: 40 });
          sum += o === 'unfinished' ? raceValue(f, prof) : terminalValue(f, o, prof); if (o === 'death') deaths++;
        }
        if (!bestBase || sum / samples > bestBase.v) bestBase = { v: sum / samples, deaths };
      }
      if (!best || bestBase.v > best.v) best = { act, ...bestBase };
    }
    return best ? { ...best.act, why: `rollout ${best.v.toFixed(2)} (deaths ${best.deaths}/${samples})` } : { kind: 'hold' };
  };
}

/**
 * hybrid (recommended shape): kplus decides; a portfolio rollout is consulted only at critical decisions — the first
 * decision of a fight (fight or leave), when he could fall before his next Turn, or below half HP. Counts escalations.
 */
export function hybrid({ profile = 'balanced', samples = 8, k = 4, halfAt = 0.5 } = {}) {
  const fast = kplus({ flee: false });
  const deep = rollout({ profile, samples, k, portfolio: [() => kplus({ flee: false }), () => greedy()] });
  return (ctx) => {
    const v = view(ctx); ctx.lab.escalations ||= 0;
    const incoming = v.foes.reduce((n, f) => n + (f.maxHit || 0.1 * v.me.maxHp), 0);
    const critical = ctx.lab.decisions === 0 || v.me.hp <= incoming || v.me.hp / v.me.maxHp < halfAt;
    if (!critical) return fast(ctx);
    ctx.lab.escalations++;
    return deep(ctx);
  };
}
