// Player policies (Tactical 05 §2.2) on the shared view (view.mjs) and a small api:
//   api.preview(foeId)   the HUD's damage ranges of his single-target attacks (src/combat.js damagePreview)
//   api.verify(act)      L2 only: the action stepped on engine copies with NEW dice, scored (no real future roll seen)
//   view.rejected        actions the engine refused at this decision, with reasons (the policy chooses again)
// Policies compute no damage themselves (duty 1): they read the preview, what they saw, and engine copies.
//
//   novice     (anfänger, L0) best-looking single attack on the first foe, sometimes a random menu action, potion late
//   heuristic  (natürlich, vorsichtig, draufgänger: L1; erfahren: L2 with verify) the prototype's kplus: finishing blow,
//              kill that removes incoming damage, potion only when it turns falling into standing, area into 2+,
//              defensive skill in danger, flee when hopeless; thresholds from the profile's risk axis
//   turn_aware (profile tactics.turn_aware, ASL-09; the old heuristic stays the default and the comparison): an area
//              attack only on a group his skill reaches this Turn (its range, one step included, as the preview reads
//              it), so a declaration does not turn into a mere approach; a potion counts only when it adds a Turn he
//              can act in (the drinking Turn paid), so he may flee with a potion left, and the threshold potion waits
//              for such a gain. Seen hits only, no hidden rolls: the estimate may be wrong.
// All weights are provisional (D3) and stated in every result through the resolved profile.
import { rng, seedOf } from '../core/rng.mjs';
import { bandIdx } from './view.mjs';

// Balancing III: p.exp is the expected factor of his own crit chance and hit chance (lab rules; absent in the product)
const avg = (p) => ((p.min + p.max) / 2) * (p.strikes || 1) * (p.exp ?? p.hit_chance ?? 1);
// BAL-III-02: preview bounds are conditional on hits. Even a multi-hit action can miss every time.
const sure = (p, hp) => (p.hit_chance ?? 1) === 1 && p.min * (p.strikes || 1) >= hp;
const areaChance = (v, act) => v.skills.find(k => k.id === act?.skill)?.hitFloor ?? 1;
// Even with overkill, budget at least the mean wait for the first successful strike.
// Multiple strikes in one action give multiple opportunities. This is a risk estimate, not a damage formula.
const firstHitTurns = (chance = 1, strikes = 1) => 1 / (1 - (1 - (chance ?? 1)) ** strikes);
const key = (a) => JSON.stringify(a);

function bestSingle(api, f) {
  const p = api.preview(f.id).sort((a, b) => avg(b) - avg(a))[0];
  return p ? { act: { kind: 'attack', skill: p.skill, target: f.id, move: 'closer', move_target: f.id }, p } : null;
}
function areaAct(v, min, reachOnly = false) {
  const area = v.skills.find((k) => k.attack && k.area && affordable(v, k));
  if (!area || v.foes.length < min) return null;
  const byBand = {};
  // reachOnly: the bands his area skill reaches this Turn, one step closer included (src/combat.js damagePreview)
  for (const f of v.foes) if (!reachOnly || !area.range || bandIdx(f.band) <= bandIdx(area.range) + 1) (byBand[f.band] ||= []).push(f);
  const g = Object.values(byBand).sort((a, b) => b.length - a.length)[0];
  return g && g.length >= min ? { kind: 'attack', skill: area.id, target: g[0].id, move: 'closer', move_target: g[0].id } : null;
}
const affordable = (v, k) => !k.cost || (v.me[k.cost.resource] ?? 0) >= k.cost.amount;
const potionAct = (v, kind) => (v.potions[kind] > 0 ? { kind: 'item', item: v.potionIds[kind] } : null);
/** The main resource his attacks need, low: a tonic/mana potion restores what keeps his skills going. */
function resourcePotion(v) {
  const costly = v.skills.filter((k) => k.attack && k.cost && !k.basic);
  for (const r of ['mp', 'sta']) {
    if (!costly.some((k) => k.cost.resource === r)) continue;
    const max = r === 'mp' ? v.me.maxMp : v.me.maxSta;
    const cheapest = Math.min(...costly.filter((k) => k.cost.resource === r).map((k) => k.cost.amount));
    if ((v.me[r] ?? 0) < cheapest && max && v.potions[r] > 0) return potionAct(v, r);
  }
  return null;
}
const notRejected = (v, act) => !act || !(v.rejected || []).some((r) => key(r.act) === key(act));
const firstOk = (v, ...acts) => acts.find((a) => a && notRejected(v, a)) || null;

export function novice({ epsilon = 0.15, potionAt = 0.2, seed = 1 } = {}) {
  const r = rng(seedOf('novice', seed));
  return (v, api) => {
    if (v.me.maxHp && v.me.hp / v.me.maxHp < potionAt && v.potions.hp) { const a = potionAct(v, 'hp'); if (notRejected(v, a)) return { ...a, why: 'potion (late)' }; }
    const f = v.foes[0];
    if (r.next() < epsilon && f) {
      const menu = [...v.skills.filter((k) => k.attack).map((k) => ({ kind: 'attack', skill: k.id, target: r.pick(v.foes).id, move: 'closer', move_target: f.id })),
        ...v.skills.filter((k) => !k.attack).map((k) => ({ kind: 'skill', skill: k.id, ...(k.reposition ? { dir: 'away' } : {}) }))].filter((a) => notRejected(v, a));
      if (menu.length) return { ...r.pick(menu), why: 'random' };
    }
    const b = f && bestSingle(api, f);
    return firstOk(v, b?.act, f && { kind: 'move', dir: 'closer', target: f.id }) || { kind: 'hold', why: 'nothing' };
  };
}

export function heuristic({ risk, verify = false, turnAware = false } = {}) {
  let last = null;
  const fleeAt = risk.fleeAt ?? 0.15, potionAt = risk.potionAt ?? 0.3;
  return (v, api) => {
    const choose = (a, why) => { last = a?.skill || a?.kind; return { ...a, why }; };
    const hp = v.me.maxHp ? v.me.hp / v.me.maxHp : 1;
    const best = v.foes.map((f) => ({ f, b: bestSingle(api, f) })).filter((x) => x.b && notRejected(v, x.b.act));
    const bestHit = Math.max(1, ...best.map((x) => avg(x.b.p)));
    const area = notRejected(v, areaAct(v, 2, turnAware)) ? areaAct(v, 2, turnAware) : null;
    const areaKills = area && v.areaMin && areaChance(v, area) === 1 ? v.foes.filter((f) => f.band === v.foes.find((x) => x.id === area.target).band && f.hp <= v.areaMin) : [];
    const kills = best.filter((x) => sure(x.b.p, x.f.hp));
    // 1. the action now ends the fight
    if (v.foes.length === 1 && kills.length) return choose(kills[0].b.act, 'finish');
    if (area && areaKills.length === v.foes.length) return choose(area, 'finish (area)');
    // what may come before his next Turn: seen hits (L1+), else a prior of 10 % of his max HP per foe
    const hitOf = (f) => (f.maxHit ? f.maxHit : 0.1 * (v.me.maxHp || 100));
    const incoming = v.foes.reduce((n, f) => n + hitOf(f), 0);
    const foeHp = v.foes.reduce((n, f) => n + f.hp, 0);
    // 2. hopeless: below his flight threshold (the profile's risk), no potion, and he loses the race: he needs more of
    // his Turns to fell them than he survives at what comes in (Etappe 3: was "far more than three hits", too strict
    // for a cautious profile to ever flee)
    // turn_aware: a potion that adds no Turn he can act in (the foe rounds he survives after it, less the drinking Turn,
    // against those he survives now) does not keep him from fleeing
    const heal = v.potionHeal || 0.3 * (v.me.maxHp || 100), healed = Math.min(heal, Math.max(0, (v.me.maxHp || v.me.hp) - v.me.hp));
    const survives = (h) => Math.floor(Math.max(0, h - 1) / Math.max(1, incoming));
    const potionGain = v.potions.hp ? survives(v.me.hp + healed) - survives(v.me.hp) - 1 : -1;
    const noPotionHelp = !v.potions.hp || (turnAware && potionGain <= 0);
    const hopeless = hp < fleeAt && noPotionHelp && foeHp / bestHit > Math.max(1, v.me.hp / Math.max(1, incoming));
    if (hopeless && v.canFlee && notRejected(v, { kind: 'flee' })) return choose({ kind: 'flee' }, 'hopeless');
    // 3. a kill that removes enough incoming damage to survive the round
    const opts = kills.map((x) => ({ act: x.b.act, removed: hitOf(x.f), n: 1, why: 'sure kill' }));
    if (areaKills.length) opts.push({ act: area, removed: areaKills.reduce((n, f) => n + hitOf(f), 0) + 0.01, n: areaKills.length, why: areaKills.length > 1 ? 'area multi-kill' : 'area kill' });
    const killNow = opts.sort((a, b) => b.n - a.n || b.removed - a.removed)[0] || null;
    const fallsAnyway = v.me.hp <= incoming;
    if (killNow && (!fallsAnyway || v.me.hp > incoming - killNow.removed)) return choose(killNow.act, killNow.why);
    // 4. a potion when it turns "falls this round" into "stands", or below the profile's potion line
    const drink = potionAct(v, 'hp');
    if (drink && notRejected(v, drink) && ((fallsAnyway && v.me.hp + heal > incoming) || (hp < potionAt && v.me.hp <= 2 * incoming && (!turnAware || potionGain > 0)))) return choose(drink, fallsAnyway ? 'potion (tempo)' : 'potion (threshold)');
    if (killNow) return choose(killNow.act, killNow.why + ' (no better option)');
    // 5. out of the resource his attacks need
    const res = resourcePotion(v);
    if (res && notRejected(v, res)) return choose(res, 'resource potion');
    // 6. a defensive skill in danger, only when no kill is on the table (L2: the engine decides on copies)
    const danger = hp < 0.45 && v.foes.filter((f) => f.struckLastRound).length >= 2;
    const t = [...best].sort((x, y) => y.f.dealt - x.f.dealt || x.f.hp - y.f.hp)[0];
    const offence = area || t?.b.act || null;
    if (danger) for (const k of v.skills.filter((k) => k.defensive && affordable(v, k) && k.id !== last)) {
      const def = { kind: 'skill', skill: k.id, ...(k.reposition ? { dir: 'away' } : {}) };
      if (!notRejected(v, def)) continue;
      if (!verify || !offence || api.verify(def) > api.verify(offence)) return choose(def, verify ? 'danger (verified)' : 'danger');
    }
    if (area) return choose(area, 'area');
    if (t) return choose(t.b.act, 'threat');
    const f = v.foes[0];
    return choose(firstOk(v, f && { kind: 'move', dir: 'closer', target: f.id }) || { kind: 'hold' }, 'approach');
  };
}

/**
 * Balancing II (BAL-I-01/02): `tactical`, the corrected player of round II. Same information as `heuristic` (L1: the HUD,
 * his preview, the skill texts on his own values, the hits he saw and the defence the log named), same risk axis, and
 * the engine's own legality check on a copy (api.legal: the HUD's "would it be accepted", no die). Differences:
 *  - reach: an attack declares a step only when its target is out of reach now; a step that buys nothing is never
 *    declared (the engine turns a declared step into a real one, src/combat.js approachInstead), an attack that closes a
 *    band itself (Charge) is seen two bands out, and a ranged attacker steps away from a melee foe after his attack when
 *    the attack still reaches from there
 *  - approach: when nothing reaches, the step goes with a defensive skill when he has one (move + guard in one Turn)
 *  - defence by value: what a defensive skill holds of the hits expected before his next Turn (mean seen hits, DEF
 *    guards no magical hit). As a main action it delays his whole race by one Turn and so costs all incoming minus what
 *    it holds: chosen alone only when it holds nearly all (>= 90 %), otherwise it rides along with an approach step
 *  - potions turn-aware (a potion counts when it buys a Turn he can act in, ASL-09, or turns a lost race into a won one)
 *  - flight by the race: expected damage (mean seen hits) while he fells the foes one after the other (fewest Turns
 *    first, he acts now) against his HP and one more potion with its Turn paid; he leaves a race lost even so below
 *    fleeAt + 0.35 of his HP (balanced: half), since a held flight may take more than one roll
 * Weights are provisional and stated with the profile.
 */
export function tactical({ risk, mobile = false } = {}) {
  let lastWasDefence = false;
  const fleeAt = risk.fleeAt ?? 0.15, potionAt = risk.potionAt ?? 0.3, raceAt = Math.min(0.65, fleeAt + 0.35);
  return (v, api) => {
    const choose = (a, why) => {
      // Alternating two tiers of the same barrier must not stall offence indefinitely.
      // Remember the type of the standalone choice. A guard paired with an attack or a step is progress.
      lastWasDefence = !a?.phase && a?.kind === 'skill' && v.skills.some(k => k.id === a.skill && k.defensive);
      return { ...a, why };
    };
    const ok = (a) => a && notRejected(v, a) && (!api.legal || api.legal(a).ok);
    const hp = v.me.maxHp ? v.me.hp / v.me.maxHp : 1;
    const skill = (id) => v.skills.find((k) => k.id === id);
    const reachNow = (k, f) => !k?.range || bandIdx(f.band) <= bandIdx(k.range);
    // one declaration of an attack on a foe: no step when it reaches, else one step (Charge closes a second band itself)
    const declare = (id, f) => {
      const k = skill(id);
      if (reachNow(k, f)) {
        const plain = { kind: 'attack', skill: id, target: f.id };
        // a ranged attack from a melee foe's contact: strike, then step away, if the attack still reaches from there
        if (k?.range && k.range !== 'ENGAGED' && f.band === 'ENGAGED' && !f.magical && bandIdx(k.range) >= 1) {
          const away = { ...plain, phase: [plain, { kind: 'move', dir: 'away' }] };
          if (ok(away)) return away;
        }
        return ok(plain) ? plain : null;
      }
      const step = { kind: 'attack', skill: id, target: f.id, move: 'closer', move_target: f.id };
      return ok(step) ? step : null;
    };
    // a foe's expected hit: the mean of the hits he saw from it (the highest one only overstates the race)
    const hitOf = (f) => (f.meanHit || f.maxHit || 0.1 * (v.me.maxHp || 100));
    const cands = [];
    for (const f of v.foes) {
      const seen = new Set();
      for (const p of api.preview(f.id)) { seen.add(p.skill); const act = declare(p.skill, f); if (act) cands.push({ f, act, p, avg: avg(p) }); }
      // an attack that closes a band itself, two bands out: no preview there, so it counts as the weakest reach
      for (const k of v.skills.filter((k) => k.attack && !k.area && k.extraBand && !seen.has(k.id) && affordable(v, k))) {
        if (bandIdx(f.band) - bandIdx(k.range) === 2) { const act = declare(k.id, f); if (act) cands.push({ f, act, p: { min: 0, max: 0 }, avg: 0.5 }); }
      }
    }
    const best = (f) => cands.filter((x) => x.f === f).sort((a, b) => b.avg - a.avg)[0] || null;
    const bestHit = Math.max(1, ...cands.map((x) => x.avg));
    // area: on the band his skill reaches this Turn (its range, one step included), declared with a step only when needed
    let area = null;
    const a0 = areaAct(v, 2, true);
    if (a0 && notRejected(v, a0)) {
      const k = skill(a0.skill), f = v.foes.find((x) => x.id === a0.target);
      const plain = { kind: 'attack', skill: a0.skill, target: a0.target };
      area = reachNow(k, f) && ok(plain) ? plain : ok(a0) ? a0 : null;
    }
    const areaBand = area ? v.foes.find((x) => x.id === area.target).band : null;
    const inArea = area ? v.foes.filter((f) => f.band === areaBand) : [];
    // what his area attack does to each foe before he has seen it hit (the engine's preview leaves area attacks out):
    // the preview of a single attack of the same kind on those foes, plus the difference of the two skills' stated
    // power (the foes' DEF is in the preview already); else three quarters of his best single hit
    const ak = area && skill(area.skill);
    const refs = ak?.power != null ? cands.filter((x) => inArea.includes(x.f) && !x.act.phase && skill(x.p.skill)?.uses === ak.uses && skill(x.p.skill)?.power != null && x.p.max > 0) : [];
    const stated = refs.length ? Math.min(...refs.map((x) => x.avg + ak.power - skill(x.p.skill).power)) : 0;
    const areaEach = v.areaMin || (stated > 0 ? stated : 0.75 * bestHit);
    const areaHit = areaChance(v, area);
    const areaKills = area && v.areaMin && areaHit === 1 ? inArea.filter((f) => f.hp <= v.areaMin) : [];
    const kills = cands.filter((x) => sure(x.p, x.f.hp));
    // 1. the action now ends the fight
    if (v.foes.length === 1 && kills.length) return choose(kills[0].act, 'finish');
    if (area && areaKills.length === v.foes.length) return choose(area, 'finish (area)');
    const incoming = v.foes.reduce((n, f) => n + hitOf(f), 0);
    // 2. the race: damage he takes while he fells them one after the other (fewest Turns first), against HP and potions
    // he acts now: a foe that falls at his D-th Turn (counted from this one) strikes D-1 more times before it falls
    const turnsOf = (f) => {
      const b = best(f);
      return Math.max(Math.ceil(f.hp / Math.max(1, b?.avg || bestHit)), firstHitTurns(b?.p.hit_chance, b?.p.strikes));
    };
    let done = 0, taken = 0;
    for (const f of [...v.foes].sort((a, b) => turnsOf(a) - turnsOf(b))) { done += turnsOf(f); taken += hitOf(f) * (done - 1); }
    if (area && inArea.length > 1) {
      // Observed damage is conditional on a hit. The fallback from stated power is already based on avg().
      const estimate = v.areaMin ? areaEach * areaHit : areaEach;
      const d = Math.max(Math.ceil(Math.max(...inArea.map((f) => f.hp)) / Math.max(1, estimate)), firstHitTurns(areaHit));
      taken = Math.min(taken, inArea.reduce((n, f) => n + hitOf(f) * (d - 1), 0) + v.foes.filter((f) => !inArea.includes(f)).reduce((n, f) => n + hitOf(f) * (d + turnsOf(f) - 1), 0));
    }
    // a draught heals what its text states (view.potionKnown: the engine's restorative on his maximum, BAL-II-02), else
    // what he saw it heal; a drink taken as the secondary action costs no Turn of the race, as the primary one it costs one
    const heal = v.potionKnown || v.potionHeal || 0.3 * (v.me.maxHp || 100), healed = Math.min(heal, Math.max(0, (v.me.maxHp || v.me.hp) - v.me.hp));
    const drinkTurn = v.potionSlot === 'minor' ? 0 : 1;
    const survives = (h) => Math.floor(Math.max(0, h - 1) / Math.max(1, incoming));
    const potionGain = v.potions.hp ? survives(v.me.hp + healed) - survives(v.me.hp) - drinkTurn : -1;
    // lost: he falls before the last foe, also when he drinks once more (each drink costs one Turn of all their hits)
    const wins = (h, drinks) => taken + drinks * incoming < h;
    const lost = !wins(v.me.hp, 0) && !(v.potions.hp && wins(v.me.hp + healed, drinkTurn));
    // (or earlier, while his HP still bears three failed escape rolls against foes in contact, when the race is
    // lost clearly: a quarter more damage than his HP and a potion hold; seen hits are few and the estimate rough)
    const engaged = v.foes.some((f) => f.band === 'ENGAGED');
    const clearly = taken >= 1.25 * (v.me.hp + (v.potions.hp ? healed - drinkTurn * incoming : 0));
    if (lost && (hp < raceAt || (engaged && clearly && v.me.hp <= 3 * incoming)) && v.canFlee && notRejected(v, { kind: 'flee' })) return choose({ kind: 'flee' }, 'lost race');
    // 3. a kill that removes enough incoming damage to survive the round
    const opts = kills.map((x) => ({ act: x.act, removed: hitOf(x.f), n: 1, why: 'sure kill' }));
    if (areaKills.length) opts.push({ act: area, removed: areaKills.reduce((n, f) => n + hitOf(f), 0) + 0.01, n: areaKills.length, why: areaKills.length > 1 ? 'area multi-kill' : 'area kill' });
    const killNow = opts.sort((a, b) => b.n - a.n || b.removed - a.removed)[0] || null;
    const fallsAnyway = v.me.hp <= incoming;
    if (killNow && (!fallsAnyway || v.me.hp > incoming - killNow.removed)) return choose(killNow.act, killNow.why);
    // 4. a potion that buys a Turn he can act in
    const drink = potionAct(v, 'hp');
    // (or that turns a race he loses now into one he wins: the drinking Turn paid)
    const savesRace = !wins(v.me.hp, 0) && v.potions.hp && wins(v.me.hp + healed, drinkTurn);
    // where the engine takes a drink or a skill as the secondary action (a lab rule of Balancing II), it rides along with
    // his attack in one Turn; the engine's own legality check decides (under the product's rules the pair is refused)
    const tMain = [...cands].sort((x, y) => y.f.dealt - x.f.dealt || x.f.hp - y.f.hp || y.avg - x.avg)[0];
    const mainAct = area || (tMain ? best(tMain.f).act : null);
    // (an attack declared with a step away after it gives the step up for the pair: the secondary action is taken)
    const plainOf = (a) => (a?.phase ? a.phase[0] : a);
    const pair = (first0, second0) => {
      const first = plainOf(first0), second = plainOf(second0);
      if (!first || !second || first.move || second.move || first.phase || second.phase) return null;
      const a = { ...first, phase: [first, second] };
      return ok(a) ? a : null;
    };
    if (drink && (savesRace || (hp < potionAt && healed >= 0.5 * heal) || (fallsAnyway && v.me.hp + heal > incoming))) {
      const both = pair(drink, mainAct);
      if (both) return choose(both, 'potion + attack');
    }
    if (drink && ok(drink) && (savesRace || potionGain > 0) && ((fallsAnyway && v.me.hp + heal > incoming) || (hp < potionAt && v.me.hp <= 2 * incoming) || (savesRace && v.me.hp <= 2 * incoming))) return choose(drink, savesRace ? 'potion (wins the race)' : fallsAnyway ? 'potion (tempo)' : 'potion (threshold)');
    if (killNow) return choose(killNow.act, killNow.why + ' (no better option)');
    // 5. out of the resource his attacks need
    const res = resourcePotion(v);
    if (res && ok(res)) return choose(res, 'resource potion');
    // 6. defence by value against what he expects before his next Turn (foes that struck him last round, seen hits).
    //    As his main action it delays his whole race by one Turn, which costs all incoming hits minus what it holds:
    //    worth it only when it holds (nearly) all of them; otherwise a defence rides along with a step (8.)
    const striking = v.foes.filter((f) => f.struckLastRound);
    const holds = (k) => striking.reduce((n, f) => {
      const g = k.guard, h = hitOf(f);
      return n + Math.min(h, (f.magical ? g.mdef || 0 : g.def || 0) + h * (g.pct || 0) / 100);
    }, 0) + Math.min(k.guard.barrier || 0, striking.reduce((n, f) => n + hitOf(f), 0));
    const defence = !lastWasDefence && v.skills.filter((k) => k.defensive && k.guard && affordable(v, k)).map((k) => ({ k, held: holds(k) })).sort((a, b) => b.held - a.held)[0];
    const anyReach = cands.length > 0 || !!area;
    if (defence && anyReach && defence.held >= 0.9 * incoming && incoming >= 0.1 * (v.me.maxHp || 100) && !pair(mainAct, { kind: 'skill', skill: defence.k.id })) {
      const act = { kind: 'skill', skill: defence.k.id, ...(defence.k.reposition ? { dir: 'away' } : {}) };
      if (ok(act)) return choose(act, `defence (holds ${Math.round(defence.held)} of ${Math.round(incoming)})`);
    }
    // 7. offence: area on a group, else the most dangerous foe he can reach (with a defence as the secondary action where
    //    the engine takes it so)
    const guardBy = v.skills.filter((k) => k.defensive && k.guard && !k.reposition && affordable(v, k)).map((k) => ({ k, held: holds(k) })).sort((a, b) => b.held - a.held)[0];
    if (mainAct && guardBy && guardBy.held > 0 && striking.length) {
      const both = pair(mainAct, { kind: 'skill', skill: guardBy.k.id });
      if (both) return choose(both, `${area ? 'area' : 'threat'} + defence`);
    }
    if (mobile && mainAct && striking.length) {
      const dodge = v.skills.find(k => k.slot === 'minor' && k.defensive && k.reposition && k.guard && affordable(v, k));
      if (dodge) {
        const both = pair(mainAct, { kind:'skill', skill:dodge.id, dir:'away' });
        if (both) return choose(both, 'strike and evade');
      }
    }
    if (area) return choose(area, 'area');
    if (tMain) return choose(best(tMain.f).act, 'threat');
    // 8. nothing reaches: step closer, with a defence in the same Turn when he has one
    const f = [...v.foes].sort((a, b) => bandIdx(a.band) - bandIdx(b.band))[0];
    // (when he opens the fight himself, a step or a hold is no act of one: the engine refuses it as narrative (BAL-II-03).
    //  He opens it the way the product takes an opening: an attack on the nearest foe, declared with its approach; Charge
    //  when it closes the second band itself, else the plainest attack he can pay. A fight a foe has committed to is
    //  pending already: there his step stands, as before)
    if (v.opening && f) {
      const opening = v.skills.filter((k) => k.attack && !k.area && affordable(v, k))
        .sort((a, b) => (b.extraBand && bandIdx(f.band) - bandIdx(b.range) === 2) - (a.extraBand && bandIdx(f.band) - bandIdx(a.range) === 2) || b.basic - a.basic);
      for (const k of opening) { const act = declare(k.id, f); if (act) return choose(act, 'opening (attack with its approach)'); }
    }
    const step = f && { kind: 'move', dir: 'closer', target: f.id };
    const guard = v.skills.filter((k) => k.defensive && k.guard && !k.reposition && affordable(v, k)).sort((a, b) => holds(b) - holds(a))[0];
    if (step && guard && striking.length && holds(guard) > 0) { const both = { kind: 'skill', skill: guard.id, phase: [step, { kind: 'skill', skill: guard.id }] }; if (ok(both)) return choose(both, 'approach under guard'); }
    return choose(firstOk(v, step) || { kind: 'hold' }, 'approach');
  };
}

/** The decision procedure of a resolved profile (core/profiles.mjs). */
export function policyOf(profile, { seed = 1 } = {}) {
  const t = profile.tactics;
  if (t.policy === 'novice') return novice({ epsilon: t.epsilon ?? 0.15, potionAt: profile.risk.potionAt ?? 0.2, seed });
  if (t.policy === 'tactical') return tactical({ risk: profile.risk, mobile:t.mobile });
  if (t.policy === 'heuristic') return heuristic({ risk: profile.risk, verify: !!t.verify && t.info === 'L2', turnAware: !!t.turn_aware });
  throw Error(`unknown policy ${t.policy}`);
}

/** A first attack declared before the fight (the same procedure on the pre-fight view). */
export function openingOf(policy) { return (v, api) => policy(v, api); }
