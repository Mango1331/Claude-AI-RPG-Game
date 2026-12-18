// An economic career on the shared state (Etappe 4, Wirtschaft W1): the economy lab's strategies played on ONE engine
// state, every gold piece, object, XP point and minute booked through the adventurer's journal by engine functions.
//   town      at the settlement's market (shop.mjs, the product's HUD trade path): sell loot, restock healing potions,
//             buy gear by the strategy (LE proxy, WIRT-GPT-06), a room and a meal by its comfort; then rest the night
//   board     the hall's offers of the engine's quest families at the AREA's danger (work_board, WIRT-GPT-04: the
//             economy lab's table of the families, no second quest engine); he takes the one nearest his preference
//   job       journey() to the work site and back (PULSE dangers fought on the way, Etappe 3); the family's fights at
//             the site through fight() on the play path (Etappe 2); retreat when the profile says so (alive: no pay)
//   pay       the Guild's payout as the turn-in books it: contractReward (pay, Quest XP), coinMove, Quest XP by
//             splitPool and awardXp, the companions' shares by the product's settleQuest (ordinary workers)
//   death     policy 'reload' (ENT-470): the journal returns to the snapshot before the job; the job's inputs plus
//             the reload overhead are lost, nothing of it stays booked; 'end': the career ends (WIRT-GPT-02)
//   level     after each contract: points by the build, the engine's development offers and his answers (progression/develop.mjs)
// Inputs (the economy's time unit) are a lab count: decisions in fights, trades, journey stretches and halts, rests,
// site work, reload overhead, plus per contract the recordings' inputs around it (talk, notice, report: the economy
// lab's activities.guild_quest.overhead_inputs). Every result lists its lab assumptions.
import { contractReward } from '../../../src/v4/quests/core.js';
import { coinMove } from '../../../src/v4/cash.js';
import { awardXp, splitPool } from '../../../src/progression.js';
import { settleQuest } from '../../../src/party_rewards.js';
import { recoveryEvents, previewOnCopy } from '../../../src/v4/commands.js';
import { deriveCharacter } from '../../../src/derived.js';
import { following } from '../../../src/party.js';
import { travelPlan } from '../../../src/v4/routes.js';
import { finalizeGrowth, knownTechnique } from '../../../src/v4/growth.js';
import { rankRefusal } from '../../../src/v4/items.js';
import { develop, buildOf } from '../progression/develop.mjs';
import { journey, know } from '../travel/journey.mjs';
import { fight } from '../tactics/fight.mjs';
import { drinkBetween } from '../tactics/chain.mjs';
import { enterMarket, leaveMarket, buyRestore, shelfPrice, offersOf, gearOnOffer, hudTrade, equipObject, sellTo, lodge } from './shop.mjs';

export const SITE_WORK_MINUTES_PER_INPUT = 10; // lab assumption: non-fight work at a site
export const RING_WEIGHTS = [0.5, 0.35, 0.15]; // lab assumption: how far the board's sites lie (R0 own countryside …)
// field: a field choice (catch, drive), failed tries included (ASL-R02)
export const INPUTS = ['trade', 'equip', 'fight', 'travel', 'rest', 'contract', 'site', 'field', 'reload'];

export const company = (adv) => following(adv.s).map((m) => m.who);
const book = (adv, events, cause, ref = null) => adv.journal.book(events, { module: 'econ', cause, ref });
/** Levels at the fight's start (ASL-R03): his, and each foe's with its type apart (never read back from a label). */
export const levelsAt = (r) => ({ pc_level: r.pc_level, foe_levels: r.foes.map((f) => f.level), foe_types: r.foes.map((f) => f.type || 'normal') });
export const inputsOf = (adv) => INPUTS.reduce((n, k) => n + (adv.counters[`inputs.${k}`] || 0), 0);
const hpShare = (adv) => adv.pc.hp / deriveCharacter(adv.pc, adv.c).maxHp;
const carried = (adv, f) => Object.values(adv.s.objects || {}).filter((o) => o.holder?.entity === 'pc' && f(o));
export const hpPotions = (adv) => carried(adv, (o) => /healing potion/i.test(o.name || '')).reduce((n, o) => n + (o.qty ?? 1), 0);
export const clearScene = (adv) => {
  const behind = adv.s.scene.present.filter((id) => id !== 'pc' && !company(adv).includes(id));
  if (behind.length) book(adv, behind.map((id) => ({ t: 'scene.left', d: { id } })), 'halt');
};

/** Rest hour by hour (engine recoveryEvents) until HP, MP and STA are nearly full, at most maxHours. */
export function recover(adv, { maxHours = 8, to = 0.95, why = 'night' } = {}) {
  let h = 0;
  const full = () => { const d = deriveCharacter(adv.pc, adv.c); return adv.pc.hp >= d.maxHp * to && adv.pc.mp >= d.maxMp * to && adv.pc.sta >= d.maxSta * to; };
  while (h < maxHours && !full()) {
    for (const id of ['pc', ...company(adv)]) book(adv, recoveryEvents(adv.s, adv.c, 60, why, id).events, 'rest');
    book(adv, [{ t: 'time.advanced', d: { minutes: 60, why } }], 'rest');
    h++;
  }
  if (h) adv.count('inputs.rest');
  return h;
}

// ------------------------------------------------------------------------------------------------ gear value (proxy)
const profileOf = (adv, ref) => {
  if (!ref) return null;
  if (typeof ref === 'string') return adv.c.gear.items[ref] || null;
  return (ref.object && adv.s.objects[ref.object]?.profile) || ref;
};
function setOf(adv) {
  const eq = adv.pc.equipment || {};
  return Object.fromEntries(['weapon', 'armor', 'offhand'].map((k) => [k, profileOf(adv, eq[k])]));
}
/** Gain of a piece in level equivalents (economy lab proxy, WIRT-GPT-06); -1 for a base the class does not use. */
export function gainOf(adv, model, piece) {
  const cls = adv.pc.class, slot = piece.slot;
  if (!model.classBases[cls]?.[slot]?.includes(piece.base)) return -1;
  const now = setOf(adv), next = { ...now, [slot]: piece };
  const tot = (set) => model.W.totals(Object.values(set).filter(Boolean));
  return model.W.levelEquivalent(cls, adv.pc.level, tot(now), tot(next));
}

// ------------------------------------------------------------------------------------------------ town
function incomePerInput(adv) {
  const g = adv.journal.totals().gold;
  const income = Object.values(g).filter((v) => v > 0).reduce((n, v) => n + v, 0);
  const n = inputsOf(adv);
  return Math.max(3, n > 20 ? income / n : 5);
}

function buyGear(adv, model, S, run, m, o, how) {
  const b = hudTrade(adv, o.party, o.offer, [{ id: o.line, units: 1 }], 'gear');
  if (!b.ok) { run.refused.push({ what: o.what, reason: b.reason }); return false; }
  const old = adv.pc.equipment?.[o.profile.slot];
  const eq = equipObject(adv, o.profile.slot, b.created[0]);
  if (!eq.ok) run.refused.push({ what: `equip ${o.what}`, reason: eq.reason });
  run.purchases.push({ kind: 'gear', what: o.what, slot: o.profile.slot,
    ...(adv.c.rules.fe ? { rank:o.profile.rank, quality:o.profile.quality, effects:(o.profile.effects || []).map(x => x.id), equipped:eq.ok } : {}), price: b.gold, gain: +o.gain.toFixed(3), how, level: adv.pc.level, minute: adv.minute, input: inputsOf(adv) });
  if (run.first_gear == null) run.first_gear = { level: adv.pc.level, input: inputsOf(adv), minute: adv.minute };
  // the piece he took off: sold where it is bought, when the strategy sells
  if (old && (S.sell ?? 0) >= 1) {
    const buyer = { weapon: m.merchants[adv.pc.class === 'mage' ? 'arcane' : 'smith'], armor: m.merchants.armor, offhand: m.merchants.armor }[o.profile.slot];
    const r = sellTo(adv, buyer, (x) => x?.profile?.slot === o.profile.slot || x?.slot === o.profile.slot, 1, 'sale');
    if (r.ok) run.sales.push({ kind: 'gear', gold: r.gold, minute: adv.minute });
  }
  return true;
}

/** A better piece he carries (bought ahead, loot) is put on once his rank allows it (product: rankRefusal, previewOutfit). */
function wearFromPack(adv, model, run) {
  for (const o of carried(adv, (x) => x.profile?.kind === 'gear' && ['weapon', 'armor', 'offhand'].includes(x.profile.slot))) {
    if (rankRefusal(adv.c, adv.pc.level, o.profile) || gainOf(adv, model, o.profile) < 0.01) continue;
    const r = equipObject(adv, o.profile.slot, o.id);
    if (r.ok) run.worn_later.push({ what: o.name, level: adv.pc.level });
  }
}

// The old LE proxy sees neither crits nor resource returns. This shopping policy
// chooses one actual workshop pattern per rank and protects its slot. All other
// slots are ordinary upgrades. No forecasts, monster sheets or rerolling offers.
function shopGear(adv, model, S, run, m) {
  wearFromPack(adv, model, run);
  if (!S.gear || S.gear === 'none') return;
  const mode = ['instant', 'target'].includes(S.gear) ? S.gear : 'instant';
  if (mode !== S.gear) run.assumptions.add(`gear ${S.gear}→instant (no product mechanism)`);
  // only what he may wear now (the product sells a piece of a higher rank, but refuses to put it on: rankRefusal)
  const budget = adv.pc.gold - (S.reserve ?? 0);
  let lines = gearOnOffer(adv, [m.merchants.smith, m.merchants.armor, m.merchants.arcane]).filter((o) => !rankRefusal(adv.c, adv.pc.level, o.profile))
    .map((o) => ({ ...o, gain: gainOf(adv, model, o.profile) }));
  const patron = ['patron','scholar'].includes(S.investment);
  if (S.investment === 'effect' || (patron && adv.rank === 'E')) {
    const pattern = S.pattern ?? {warrior:'fe_hammer',rogue:'fe_needle',mage:'fe_echo'}[adv.pc.class];
    const fits = p => p?.rank === adv.rank && (!patron || p.quality === 'exceptional') && p.effects?.some(e => e.id === pattern);
    const target = lines.find(o => fits(o.profile));
    if (target) {
      const how = patron ? 'masterpiece' : 'pattern';
      if (target.price <= budget) {
        buyGear(adv, model, S, run, m, target, how);
        return;
      }
      run.unmet[how] = (run.unmet[how] || 0) + 1;
      if (!patron) return; // patrons keep buying ordinary upgrades while saving
    }
    const worn = setOf(adv);
    lines = lines.filter(o => !fits(worn[o.profile.slot]));
  }
  lines = lines.filter(o => o.gain >= (S.min_gain ?? 0.05));
  if (mode === 'instant') {
    const best = lines.filter((o) => o.price <= budget).sort((a, b) => b.gain / b.price - a.gain / a.price)[0];
    if (best) buyGear(adv, model, S, run, m, best, 'instant');
    return;
  }
  // target: the best gain within the horizon (gold now plus the income of horizon_inputs inputs), saved for
  const horizon = budget + incomePerInput(adv) * (S.horizon_inputs || 60);
  const same = (o) => run.target && o.profile.slot === run.target.slot && o.what === run.target.what;
  if (run.target && !lines.some(same)) run.target = null; // outgrown or gone
  if (!run.target) {
    const t = lines.filter((o) => o.price <= horizon).sort((a, b) => b.gain - a.gain)[0];
    if (t) run.target = { slot: t.profile.slot, what: t.what, price: t.price, set: { level: adv.pc.level, input: inputsOf(adv) } };
  }
  const o = run.target && lines.find(same);
  if (o && o.price <= budget && buyGear(adv, model, S, run, m, o, 'target')) { run.targets.push({ ...run.target, bought: { level: adv.pc.level, input: inputsOf(adv) } }); run.target = null; }
}

// Optional school purchase. No credit: he saves for an actual quote at his rank.
// Terms and profile are those shown to him, not an engine-side class entitlement.
function study(adv, run, m, reserve, source, preference) {
  // The chosen role is a shopping preference. An unavailable or already learned
  // technique leaves the buyer free to shop for gear instead.
  const lesson = preference === 'adaptive' ? {mage:'ward',rogue:'bolt',warrior:'mend'}[adv.pc.class]
    : preference ?? (adv.c.rules.fe?.economy?.lessons ? 'bolt' : null);
  const wanted = p => (!lesson || p.fn === lesson) && !knownTechnique(adv.s,p,adv.c);
  // A low-cost reader spends at most one two-hour session per visit, counting the
  // engine's LP, calendar, affinities and opportunity cost. A stone saves the time.
  if (source === 'manual') {
    const manual = carried(adv, o => o.profile?.source === 'manual' && wanted(o.profile))[0];
    if (manual) {
      const session = previewOnCopy(structuredClone(adv.s),adv.c,{type:'activity',kind:'study',minutes:120,
        material:manual.id,learn:manual.profile.fn});
      if (session.status !== 'resolved') { run.refused.push({ what:manual.name,reason:session.line }); return false; }
      book(adv,session.events,'study');
      const grant = finalizeGrowth(adv.s,adv.c);
      book(adv,grant.events,'study');
      adv.count('inputs.site');
      return false;
    }
  }
  const party = m.merchants.arcane;
  const offer = offersOf(adv,party).find(o => !o.bid && o.lines.length === 1 && o.lines[0].profile?.source === source
    && o.lines[0].profile.rank === adv.rank && wanted(o.lines[0].profile));
  if (!offer) return false;
  const line = offer.lines[0];
  if (adv.pc.gold - line.price_gold < reserve) { run.unmet.study = (run.unmet.study || 0) + 1; return true; }
  const b = hudTrade(adv,party,offer.id,[{id:line.id,units:1}],'study');
  if (!b.ok) { run.refused.push({ what:line.what,reason:b.reason }); return false; }
  if (source === 'manual') {
    run.purchases.push({kind:'manual',what:line.what,price:b.gold,level:adv.pc.level,minute:adv.minute,input:inputsOf(adv)});
    return true;
  }
  const object = b.created[0];
  const activation = previewOnCopy(structuredClone(adv.s),adv.c,{type:'use',object});
  if (activation.status !== 'resolved') throw Error(activation.line);
  const grant = finalizeGrowth(adv.s,adv.c,{},[{key:`stone:${object}:t${adv.s.turn}`,object,seq:1}]);
  const skill = grant.learned.find(x => x.source === 'stone');
  if (!skill) throw Error('Skill Stone not learned: ' + JSON.stringify(grant.failed));
  book(adv, grant.events, 'study');
  adv.count('inputs.site');
  run.purchases.push({kind:'study',what:line.what,price:b.gold,learned:skill.skill,level:adv.pc.level,minute:adv.minute,input:inputsOf(adv)});
  return true;
}

/** One town visit: sell, restock, gear, lodging and the night. */
export function town(adv, model, S, run, market = {}) {
  const m = enterMarket(adv, market);
  if ((S.sell ?? 0) > 0) {
    const r = sellTo(adv, m.merchants.loot, (o) => o?.kind === 'resource', S.sell, 'sale');
    if (r.ok) run.sales.push({ kind: 'loot', gold: r.gold, minute: adv.minute });
  }
  const reserve = S.reserve ?? 0, unit = shelfPrice(adv, m.merchants.herbs, 'hp') ?? Infinity;
  const target = S.investment === 'supply' ? 1 + Number(hpShare(adv) < 0.5) + Number(adv.rank === 'E') : S.potion_stock ?? 0;
  let want = Math.max(0, target - hpPotions(adv));
  while (want > 0) {
    if (adv.pc.gold - unit < reserve) { run.unmet.potions = (run.unmet.potions || 0) + want; break; }
    const r = buyRestore(adv, m.merchants.herbs, 'hp', 1);
    if (!r.ok) { run.unmet.potions = (run.unmet.potions || 0) + want; run.refused.push({ what: 'healing potion', reason: r.reason }); break; }
    run.purchases.push({ kind: 'potion', what: 'Healing Potion', price: r.gold, level: adv.pc.level, minute: adv.minute, input: inputsOf(adv) });
    want--;
  }
  if (S.investment === 'supply') {
    const resource = adv.pc.class === 'mage' ? 'mp':'sta';
    const stock = carried(adv, o => o.profile?.resource === resource || (resource === 'mp' ? /mana potion/i : /stamina tonic/i).test(o.name));
    if (!stock.length) {
      const price = shelfPrice(adv,m.merchants.herbs,resource);
      const b = price && adv.pc.gold - price >= reserve && buyRestore(adv,m.merchants.herbs,resource,1);
      if (b?.ok) run.purchases.push({kind:'potion',what:resource,price:b.gold,level:adv.pc.level,minute:adv.minute,input:inputsOf(adv)});
      else run.unmet[resource] = (run.unmet[resource] || 0) + 1;
    }
  }
  const source = {study:'stone',scholar:'stone',manual:'manual'}[S.investment];
  if (!source || !study(adv,run,m,reserve,source,S.lesson)) shopGear(adv, model, S, run, m);
  if (adv.streams.get('econ.comfort').chance(S.comfort ?? 0)) {
    const r = lodge(adv, m.merchants.inn);
    if (r.ok) run.lodging++; else run.unmet.lodging = (run.unmet.lodging || 0) + 1;
  }
  recover(adv, { maxHours: 8, why: 'night' });
  leaveMarket(adv);
}

// ------------------------------------------------------------------------------------------------ board and sites
/** The work sites around home by ring: R0 its own countryside, R1 countrysides within 300 min, R2 within 720 min. */
export function sitesOf(adv, home) {
  const regions = Object.values(adv.s.places).filter((p) => p.kind === 'region' && String(p.id).endsWith('.umland'));
  know(adv, regions.map((p) => p.id));
  const rings = [[], [], []];
  for (const p of regions) {
    const plan = travelPlan(adv.s, adv.c, home, p.id, {});
    if (!plan) continue;
    const ring = p.id === `${home}.umland` ? 0 : plan.minutes <= 300 ? 1 : plan.minutes <= 720 ? 2 : null;
    if (ring != null) rings[ring].push({ id: p.id, minutes: plan.minutes });
  }
  return rings;
}

/** The board (port of the economy lab's board(), WIRT-GPT-04): offers at the area's danger, his pick by preference. */
export function boardOffer(adv, model, S, run, rings) {
  const r = adv.streams.get('econ.board'), B = model.board, spread = S.board_spread ?? 4;
  if (adv.pc.level > run.area + spread + 1) run.area = adv.pc.level - 1; // he moves on to work of his strength
  const offers = [];
  for (let i = 0; i < (B.offers || 4); i++) {
    const fam = r.weighted(Object.fromEntries(Object.entries(B.families).map(([k, v]) => [k, v.weight])));
    const row = B.families[fam];
    const level = row.fixed_level ? (row.fixed_level[adv.rank] ?? row.fixed_level.F) : Math.max(1, r.int(run.area - 1, run.area + spread));
    const ring = Number(r.weighted(Object.fromEntries(RING_WEIGHTS.map((w, k) => [k, rings[k].length ? w : 0]))));
    offers.push({ fam, row, level, site: r.pick(rings[ring]).id, ring });
  }
  const want = adv.pc.level + Math.round(r.band(S.work_offset || [0, 0, 0]));
  return offers.sort((a, b) => Math.abs(a.level - want) - Math.abs(b.level - want))[0];
}

/** The foe kinds of a lab board contract at its site (economy lab, marked lab-market; not the road: the road's foes are PULSE II's). */
const LAB_SITE_FOES = Object.freeze([{ anchor: 'wolf' }, { anchor: 'boar' }, { anchor: 'goblin' }]);

function siteSituation(adv, offer, k) {
  const r = adv.streams.get('econ.site');
  const g = r.pick(LAB_SITE_FOES);
  const count = Math.max(1, Math.round(r.band(offer.row.foes_per_fight || 1)));
  const elite = r.chance(r.band(offer.row.elite_share || 0));
  const foes = [{ ...(g.npc ? { npc: g.npc } : { anchor: g.anchor }), level: offer.level, count: elite ? Math.max(1, count - 1) : count }];
  if (elite) foes.push({ ...(g.npc ? { npc: g.npc } : { anchor: g.anchor }), level: offer.level, count: 1, type: 'elite' });
  return { tag: `job${adv.counters.jobs || 0}.${k}`, foes, band: 'MEDIUM', opening: 'foe' };
}

// ------------------------------------------------------------------------------------------------ pay
/** The Guild's payout of a finished contract, booked as the turn-in books it (see header). */
export function payContract(adv, offer, ref) {
  const c = adv.c, rew = contractReward(c, { level: offer.level, qtype: offer.row.qtype, scope: offer.row.scope });
  const title = `${offer.fam} contract (level ${offer.level})`;
  const team = company(adv).filter((id) => adv.s.entities[id]?.status !== 'dead' && adv.s.entities[id]?.sheet);
  if (rew.pay_gold) book(adv, [coinMove(adv.s, { id: 'pc', delta: rew.pay_gold, why: `Guild payout: ${title}`, base: adv.pc.gold }),
    { t: 'transaction.completed', d: { to: 'pc', from: 'guild', gold: rew.pay_gold, for: title, quest: ref, at: adv.s.scene.at } }], 'quest', ref);
  for (const [id, amount] of Object.entries(splitPool(rew.xp, ['pc', ...team]))) if (amount) book(adv, awardXp(adv.s.entities[id].sheet, amount, c, `Quest XP: ${title}`, id), 'quest');
  if (team.length && rew.pay_gold) settleQuest(adv.s, (e) => book(adv, [e], 'share_out'), { id: ref, title, standard_workers: team }, rew.pay_gold);
  return rew;
}

// ------------------------------------------------------------------------------------------------ job
/**
 * One contract's way: there, the work at the site (fights or site work), the retreat rules, back home. offer.work
 * (optional, e.g. a Guild hunt of adventure/loop.mjs): {situation(adv, k), until(adv), max} replaces the board row's
 * fights: fights of its situation until its goal is met (until) or max fights; not met then = outcome 'short'.
 * work.field(adv) (a catch): the work at the site without a fight; until says whether it got done.
 * Apart (GPT-Gegenreview ASL-04): reached (he arrived at the site), work (the outcome at the site), home ('arrived',
 * 'there' when he never left it, 'returned' when he turned back on the way home and did not get there after two more
 * tries with a rest, 'death', 'stuck'). Work done but not home: outcome 'stranded', never a payout away from home.
 */
export function job(adv, model, offer, home, opts = {}) {
  const risk = adv.profile.risk, out = { fam: offer.fam, level: offer.level, site: offer.site, ring: offer.ring, fights: [], outcome: null, assumptions: [] };
  const travel = (to) => {
    const r = journey(adv, { to, danger: opts.danger || {} });
    // the journey's lab assumptions (PULSE II's group in full, every danger fought, ...) are the run's too
    for (const a of r.assumptions || []) if (!out.assumptions.includes(a)) out.assumptions.push(a);
    adv.count('inputs.travel', r.stretches?.length + r.halts?.length || 0);
    out.avoided = (out.avoided || 0) + r.halts.filter((h) => h.avoided).length;
    for (const h of r.halts) if (h.fight) { out.fights.push({ where: 'road', ...h.fight, ...(h.encounter ? { pulse: { land: h.encounter.land, family: h.encounter.family, anonymous: !!h.encounter.group?.anonymous, match: !!h.match?.ok } } : {}) }); adv.count('inputs.fight', h.fight.decisions || 0); }
    return r;
  };
  const go = travel(offer.site);
  out.reached = go.outcome === 'arrived';
  out.out = { outcome: go.outcome, minutes: go.minutes, halts: go.halts.length, ...(go.outcome === 'death' ? { foes: go.halts.at(-1)?.fight?.foes || [] } : {}) };
  if (go.outcome === 'death') return { ...out, outcome: 'death' };
  if (go.outcome === 'arrived') {
    const row = offer.row || {}, work = offer.work || null;
    const n = work ? work.max : row.fight ? Math.max(1, Math.round(adv.streams.get('econ.site').band(row.fights))) : 0;
    if (!work && !row.fight && row.core_inputs) {
      const work = Math.max(1, Math.round(adv.streams.get('econ.site').band(row.core_inputs)));
      adv.count('inputs.site', work);
      book(adv, [{ t: 'time.advanced', d: { minutes: work * SITE_WORK_MINUTES_PER_INPUT, why: 'site work' } }], 'site');
    }
    // work without a fight (a Guild catch, adventure/loop.mjs): the field choice of the product at the site
    if (work?.field) out.field = work.field(adv);
    for (let k = 0; k < n && !out.outcome; k++) {
      if (work?.until(adv)) break;
      const r = fight(adv, work ? work.situation(adv, k) : siteSituation(adv, offer, k), { path: 'play', trace: adv.trace || 'none' });
      adv.count('inputs.fight', r.decisions || 0);
      out.fights.push({ where: 'site', outcome: r.outcome, foes: r.foes.map((f) => `${f.anchor || f.npc}@${f.level}${f.type === 'elite' ? '*' : ''}`), ...levelsAt(r), rounds: r.rounds, potions: r.items_used, xp: r.xp.pc || 0, gold: r.gold, ...(r.returned ? { returned: r.returned } : {}), ...(r.trace ? { executed: r.executed, trace: r.trace } : {}) });
      if (r.outcome === 'death') return { ...out, outcome: 'death' };
      clearScene(adv);
      if (r.outcome !== 'win') { out.outcome = 'retreat'; break; }
      if (k < n - 1 && !work?.until(adv)) {
        if (hpShare(adv) < (risk.turnBackAt ?? 0) && !hpPotions(adv)) { out.outcome = 'retreat'; break; }
        // Balancing III (lab option risk.drinkBelow, default off): potions between the site's fights instead of resting
        if (risk.drinkBelow && hpShare(adv) < risk.drinkBelow) adv.count('potions.between', drinkBetween(adv, risk.drinkBelow));
        if (hpShare(adv) < (risk.restBelow ?? 0)) recover(adv, { maxHours: 8, to: 0.9, why: 'rest at the site' });
      }
    }
    if (!out.outcome) out.outcome = !work || work.until(adv) ? 'done' : 'short';
  } else out.outcome = go.outcome === 'returned' ? 'retreat' : 'stuck';
  out.work = out.outcome;
  if (adv.s.scene.at !== home) {
    let back = travel(home), tries = 1, minutes = back.minutes, halts = back.halts.length;
    while (back.outcome === 'returned' && adv.s.scene.at !== home && tries < 3) {
      recover(adv, { maxHours: 8, to: 0.9, why: 'rest before setting out for home again' });
      back = travel(home); tries++; minutes += back.minutes; halts += back.halts.length;
    }
    out.back = { outcome: back.outcome, minutes, halts, tries, ...(back.outcome === 'death' ? { foes: back.halts.at(-1)?.fight?.foes || [] } : {}) };
    if (back.outcome === 'death') return { ...out, home: 'death', outcome: 'death' };
    out.home = adv.s.scene.at === home ? 'arrived' : back.outcome === 'returned' ? 'returned' : 'stuck';
    if (out.home !== 'arrived') return { ...out, outcome: out.outcome === 'done' ? 'stranded' : 'stuck' };
  } else out.home = 'there';
  return out;
}

// ------------------------------------------------------------------------------------------------ career
/**
 * opts: {strategy (economy lab entry), home, deathPolicy 'reload'|'end', maxJobs, stopLevel, maxMinutes, maxReloads,
 * stats (build weights), danger (journey danger opts)}. The caller sets him up at home (placeAt).
 */
export function career(adv, model, { strategy: S, home, deathPolicy = 'reload', maxJobs = 30, stopLevel = null, maxMinutes = null, maxReloads = 20, stats = 'balanced', build = null, danger = {}, market = {} } = {}) {
  if (adv.s.scene.at !== home) throw Error(`career: he starts at home (${home}), not at ${adv.s.scene.at}`);
  const minute0 = adv.minute, rings = sitesOf(adv, home);
  if (!rings.some((x) => x.length)) throw Error(`career: no work site around ${home}`);
  const run = { area: Math.max(1, adv.pc.level - 1), jobs: [], purchases: [], sales: [], targets: [], target: null, refused: [], unmet: {}, lodging: 0, worn_later: [],
    developments: [], deaths: 0, reloads: 0, lost_inputs: 0, first_gear: null, min_gold: adv.pc.gold, level_at: {}, ended: null,
    assumptions: new Set(['lab-market', 'lab-lodging', 'town-walk', 'work-board', 'site-foes', 'inputs-count', 'inputs-overhead', 'le-proxy', ...(market.master ? ['lab-market-master'] : [])]) };
  // after each contract (a safe turn): his points by the build, the developments the engine offers and his answers
  // (progression/develop.mjs: the product's withGrowth chain, fallback names, no Forge call)
  const B = buildOf(build || { stats });
  let since = adv.journal.raw.length;
  const levelUp = () => {
    const d = develop(adv, B, Math.min(since, adv.journal.raw.length));
    since = adv.journal.raw.length;
    for (const x of d.chosen) run.developments.push({ ...x, job: run.jobs.length });
    if (!run.level_at[adv.pc.level]) run.level_at[adv.pc.level] = { input: inputsOf(adv), minute: adv.minute - minute0 };
  };
  for (let j = 0; j < maxJobs; j++) {
    town(adv, model, S, run, market);
    run.min_gold = Math.min(run.min_gold, adv.pc.gold);
    if ((stopLevel && adv.pc.level >= stopLevel) || (maxMinutes && adv.minute - minute0 >= maxMinutes)) { run.ended = 'limit'; break; }
    const offer = boardOffer(adv, model, S, run, rings);
    adv.count('jobs');
    adv.count('inputs.contract', Math.max(1, Math.round(adv.streams.get('econ.inputs').band(model.activities.guild_quest.overhead_inputs))));
    const snap = adv.journal.snapshot(), in0 = inputsOf(adv), ref = `contract.${adv.counters.jobs}`;
    const res = job(adv, model, offer, home, { danger });
    for (const a of res.assumptions) run.assumptions.add(a);
    if (res.outcome === 'death') {
      run.deaths++;
      run.jobs.push({ ...res, input: in0, minute: adv.minute - minute0, pc_level: adv.pc.level });
      if (deathPolicy === 'end') { run.ended = 'death'; break; }
      // the limit before the reload (ASL-02): maxReloads reloads at most, none at 0
      if (run.reloads >= maxReloads) { run.ended = 'reload-limit'; break; }
      const overhead = Math.round(adv.streams.get('econ.reload').band(model.risk.death_reload_inputs || 6));
      adv.count('inputs.reload', overhead);
      run.lost_inputs += inputsOf(adv) - in0;
      adv.journal.restore(snap, `death in ${ref}`);
      run.reloads++;
      continue;
    }
    // work done but not home: no payout away from home, the run ends visibly (ASL-04)
    if (res.outcome === 'stranded') { run.jobs.push({ ...res, pay: 0, quest_xp: 0, input: in0, minute: adv.minute - minute0, pc_level: adv.pc.level }); run.ended = 'stranded'; break; }
    // his own share as the journal has it, the reward before the split apart (ASL-03)
    const g0 = adv.pc.gold, x0 = adv.journal.totals().xp?.quest || 0;
    const pay = res.outcome === 'done' ? payContract(adv, offer, ref) : null;
    run.jobs.push({ ...res, pay: adv.pc.gold - g0, quest_xp: (adv.journal.totals().xp?.quest || 0) - x0, pay_gross: pay?.pay_gold ?? 0, xp_gross: pay?.xp ?? 0, input: in0, minute: adv.minute - minute0, pc_level: adv.pc.level });
    levelUp();
    run.min_gold = Math.min(run.min_gold, adv.pc.gold);
  }
  if (!run.ended) run.ended = 'jobs';
  const t = adv.journal.totals();
  return {
    ended: run.ended, level: adv.pc.level, rank: adv.rank, gold: adv.pc.gold, min_gold: run.min_gold, xp: adv.pc.xp,
    minutes: adv.minute - minute0, inputs: inputsOf(adv), inputs_by: Object.fromEntries(INPUTS.map((k) => [k, adv.counters[`inputs.${k}`] || 0])),
    gold_by: t.gold, xp_by: t.xp, minutes_by: t.minutes, lost_minutes: t.lostMinutes, lost_inputs: run.lost_inputs,
    jobs: run.jobs, deaths: run.deaths, reloads: run.reloads, purchases: run.purchases, sales: run.sales, targets: run.targets, open_target: run.target,
    first_gear: run.first_gear, worn_later: run.worn_later, developments: run.developments, class: adv.pc.evolution ? { id: adv.pc.evolution.id, name: adv.pc.evolution.name, direction: adv.pc.evolution.direction } : null, unmet: run.unmet, lodging: run.lodging, refused: run.refused, level_at: run.level_at,
    gear: Object.fromEntries(Object.entries(adv.pc.equipment || {}).map(([k, v]) => [k, typeof v === 'string' ? v : v?.name || v?.object || v?.id])),
    potions_left: hpPotions(adv), assumptions: [...run.assumptions],
  };
}
