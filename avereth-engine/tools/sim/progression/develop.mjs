// Progression on the shared state (Etappe 5): what happens to him between fights, by the engine's own steps.
//   points      free attribute points spent by the build's weights (progression.js assignStat via spendPoints)
//   offers      the developments a safe turn offers, in the product's order (runtime.js withGrowth): career feats of
//               the turn's skill evolutions (developmentFeats), deed evidence, Passive drafts and offers, Skill evidence,
//               drafts and offers, the class evolution drafts and offer (from level 15). The Forge's names are an LLM
//               call in the product; without it the engine's own deterministic fallback names stand (no model call)
//   choose      his answer through the engine's handlers (development.accept / passive.decline …, previewOnCopy), by a
//               build policy: class direction, Passives and Skills accept or decline
// PP, proficiency and skill evolution happen inside fights (combat.js developmentEvents), XP and levels with awardXp:
// both are booked where they occur. Nothing here computes a value of its own.
import { passiveGain, passiveRules, passivesOf, passiveSnapshot, combatPassive } from '../../../src/passives.js';
import { deedEvidence, passiveDrafts, offerPassives } from '../../../src/v4/passive_growth.js';
import { skillEvidence, skillDrafts, offerSkills } from '../../../src/v4/skill_growth.js';
import { classDrafts, offerClass } from '../../../src/v4/class_growth.js';
import { developmentFeats } from '../../../src/v4/feats.js';
import { after } from '../../../src/v4/growth.js';
import { previewOnCopy } from '../../../src/v4/commands.js';
import { spendPoints, weightsOf, classOption } from '../core/character.mjs';

/** Build policies (lab): the class direction at E ('own' = the class's own line, see character.mjs classOption),
 * and whether he takes the Passives and Skills he is offered. */
export const BUILDS = Object.freeze({
  balanced: { stats: 'balanced', direction: 'own', passives: 'accept', skills: 'accept' },
  offensive: { stats: 'offensive', direction: 'own', passives: 'accept', skills: 'accept' },
  defensive: { stats: 'defensive', direction: 'defense', passives: 'accept', skills: 'accept' },
  favored: { stats: 'favored', direction: 'own', passives: 'accept', skills: 'accept' },
});
export const buildOf = (b) => (typeof b === 'object' && b ? { ...BUILDS.balanced, ...b } : BUILDS[b || 'balanced'] || (() => { throw Error(`unknown build ${b}`); })());

/** Spend his free points by the build's weights (booked through the journal). */
export function spend(adv, build) {
  const copy = structuredClone(adv.s), ev = spendPoints(copy, adv.c, weightsOf(adv.c, adv.pc.class, buildOf(build).stats));
  if (ev.length) adv.journal.adopt(copy, ev, { module: 'progression', cause: 'points' });
  return ev.length;
}

/** The offers of a safe turn (see header); `since` = the journal index of the turn's first event. Returns the offers. */
export function offers(adv, since = 0) {
  const c = adv.c, s0 = adv.s;
  if (s0.encounter || (s0.pending_combat || []).length) return [];
  const turn = adv.journal.raw.slice(since);
  const ev = [], out = [];
  const step = (s, events) => { ev.push(...events); return events.length ? after(s, events) : s; };
  let s = step(s0, developmentFeats(s0, c, turn));
  s = step(s, deedEvidence(s, c));
  const pd = passiveDrafts(s, c);
  if (pd.length) { const o = offerPassives(s, c, pd); out.push(...o.offers.map((x) => ({ kind: 'passive', ...x }))); s = step(s, o.events); }
  s = step(s, skillEvidence(s, c));
  const sd = skillDrafts(s, c);
  if (sd.length) { const o = offerSkills(s, c, sd); out.push(...o.offers.map((x) => ({ kind: 'skill', ...x }))); s = step(s, o.events); }
  const cd = classDrafts(s, c);
  if (cd.length) { const o = offerClass(s, c, cd); out.push(...o.offers.map((x) => ({ kind: 'class', ...x }))); s = step(s, o.events); }
  if (ev.length) adv.journal.book(ev, { module: 'progression', cause: 'development' });
  return out;
}

const handler = (adv, command) => {
  const r = previewOnCopy(structuredClone(adv.s), adv.c, command);
  if (r.status === 'resolved' && r.events.length) adv.journal.book(r.events, { module: 'progression', cause: 'development' });
  return r;
};

// Agent choice only. Ask the same engine for the potential effect of a slot
// with current gear and class, assuming close contact and low HP. This is a
// comparison of visible bonuses, not an estimate of actual trigger frequency.
function selectPassive(adv, candidate, preference) {
  const { pc, c } = adv, held = passivesOf(pc), { slots, qualities } = passiveRules(c);
  const full = held.length >= slots;
  const rank = p => qualities.indexOf(p.quality);
  if (full && candidate.quality === 'ordinary') return null;
  const projected = passives => {
    const passive = passiveSnapshot({...pc,passives}, c);
    return combatPassive(c, { fixed:{passive,max_hp:100},current:{hp:25} }, () => true);
  };
  const effective = (p, old) => {
    const room = passiveGain(pc,c,p,old?.id);
    const useful = p.effects.filter((_,i) => room[i] > 0);
    if (p.scope !== 'combat' || !useful.length) return useful;
    const rest = {...pc.passives};
    if (old) delete rest[old.id];
    const before = projected(rest), after = projected({...rest,[p.id]:p});
    const value = (effects,x) => x.kind === 'stat_bonus' ? effects.stat[x.stat]
      : x.kind === 'resist' ? effects.resist[x.damage_type] : effects[x.kind] || 0;
    return useful.filter(x => value(after,x) > value(before,x));
  };
  const fits = x => preference === 'defensive'
    ? ['DEF','MDEF','VIT','WIL'].includes(x.stat) || x.resource === 'hp' || ['siphon','resist'].includes(x.kind)
    : preference === 'offensive'
      ? ['ATK','MATK','STR','INT','PER','AGI'].includes(x.stat) || ['crit_pp','crit_power'].includes(x.kind)
      : true;
  // Keep the last free slot for a personally useful direction. Never exchange
  // a higher rarity. At equal quality keep the current one unless fit improves.
  if (!full) {
    const effects = effective(candidate);
    return effects.length && (held.length < slots-1 || effects.some(fits) || candidate.quality === 'legendary')
      ? {answer:'accept'} : null;
  }
  const value = (p,effects) => [Number(effects.some(fits)), rank(p), effects.length, Number(!p.condition)];
  const compare = (a,b) => {
    for (let i=0;i<a.length;i++) if (a[i] !== b[i]) return a[i]-b[i];
    return 0;
  };
  const exchanges = [];
  for (const old of held) {
    if (rank(old) > rank(candidate)) continue;
    const gain = effective(candidate,old);
    if (!gain.length) continue;
    const loss = value(old,effective(old,old));
    if ((candidate.quality === 'legendary' && rank(old) < rank(candidate)) || compare(value(candidate,gain),loss) > 0)
      exchanges.push({id:old.id,loss});
  }
  const best = exchanges.sort((a,b) => compare(a.loss,b.loss))[0];
  return best ? {answer:'accept',replace:best.id} : null;
}

/** His answers to the open developments (engine handlers), by the build policy. Returns what he chose. */
export function choose(adv, build) {
  const B = buildOf(build), out = [];
  for (const d of (adv.s.decisions || []).filter((x) => !x.closed && ['class', 'passive', 'skill'].includes(x.kind) && x.state !== 'closed')) {
    if (d.kind === 'class') {
      const opt = classOption(d.options, B.direction) || d.options?.[0];
      if (!opt) continue;
      const r = handler(adv, { type: 'development.accept', offer: opt.id });
      out.push({ kind: 'class', offer: opt.id, direction: opt.direction, name: opt.name, wanted: B.direction, options: (d.options || []).map((o) => `${o.direction}:${o.name}${o.quality && o.quality !== 'normal' ? `(${o.quality})` : ''}`),
        level: adv.pc.level, status: r.status, ...(r.status !== 'resolved' ? { reason: r.line } : {}) });
      continue;
    }
    let want = d.kind === 'passive' ? B.passives : B.skills;
    let replace;
    const preference = ['mixed','offensive','defensive'].includes(B.passives) ? B.passives
      : adv.c.rules.fe?.passives?.styles ? B.stats : null;
    // Only the simulated player chooses. Older content keeps its original
    // strict quality rule without forecasting opponents, dice or purchases.
    if (adv.c.rules.fe?.passives && d.kind === 'passive' && want !== 'decline' && preference) {
      const decision = selectPassive(adv,d.passive,preference);
      want = decision?.answer || 'decline';
      replace = decision?.replace;
    } else if (adv.c.rules.fe?.passives && d.kind === 'passive' && want !== 'decline') {
      const held = passivesOf(adv.pc), { slots, qualities } = passiveRules(adv.c);
      if (held.length >= slots) {
        const rank = p => qualities.indexOf(p.quality);
        replace = held.sort((a,b) => rank(a) - rank(b))
          .find(p => rank(p) < rank(d.passive) && passiveGain(adv.pc, adv.c, d.passive, p.id).some(x => x > 0))?.id;
        if (!replace) want = 'decline';
      } else if (!passiveGain(adv.pc, adv.c, d.passive).some(x => x > 0)) want = 'decline';
    }
    const r = handler(adv, { type: want === 'decline' ? 'development.decline' : 'development.accept', offer: d.id, ...(replace ? { replace } : {}) });
    out.push({ kind: d.kind, offer: d.id, name: d.name || d.what || null, answer: want, ...(replace ? { replace } : {}), level: adv.pc.level, status: r.status, ...(r.status !== 'resolved' ? { reason: String(r.line).slice(0, 200) } : {}) });
  }
  return out;
}

/** Between fights: points, the safe turn's offers and his answers. `since`: journal index where the turn began. */
export function develop(adv, build, since = 0) {
  const points = spend(adv, build);
  const offered = offers(adv, since);
  const chosen = choose(adv, build);
  return { points, offered: offered.map((o) => ({ kind: o.kind, key: o.key || null, name: o.name || null })), chosen };
}
