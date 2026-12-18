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

const avg = (p) => ((p.min + p.max) / 2) * (p.strikes || 1);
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
    const areaKills = area && v.areaMin ? v.foes.filter((f) => f.band === v.foes.find((x) => x.id === area.target).band && f.hp <= v.areaMin) : [];
    const kills = best.filter((x) => x.b.p.min * (x.b.p.strikes || 1) >= x.f.hp);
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

/** The decision procedure of a resolved profile (core/profiles.mjs). */
export function policyOf(profile, { seed = 1 } = {}) {
  const t = profile.tactics;
  if (t.policy === 'novice') return novice({ epsilon: t.epsilon ?? 0.15, potionAt: profile.risk.potionAt ?? 0.2, seed });
  if (t.policy === 'heuristic') return heuristic({ risk: profile.risk, verify: !!t.verify && t.info === 'L2', turnAware: !!t.turn_aware });
  throw Error(`unknown policy ${t.policy}`);
}

/** A first attack declared before the fight (the same procedure on the pre-fight view). */
export function openingOf(policy) { return (v, api) => policy(v, api); }
