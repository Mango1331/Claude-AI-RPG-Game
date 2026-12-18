// Play path (Spielzugpfad): every action of the adventurer goes through engine.js playerTurn with the intent the HUD
// hands over (port of Simulator V2 fight(), .277). The product does the declaration and its legality trial,
// combatTurn, initEncounter (Initiative, companions as allies, group joiners), runCombat (all foe and companion Turns),
// persistCombat and endEncounterEvents (XP by participation, level-ups, PP), loot (lootEvents) and item use. The lab
// adds the fight's duration as the runtime does (combat_director.js combatClock) and nothing else.
import { playerTurn } from '../../../src/engine.js';
import { combatClock } from '../../../src/v4/combat_director.js';
import * as C from '../../../src/combat.js';
import { Dice } from '../../../src/rng.js';
import { newMemory, remember, viewOf } from './view.mjs';

/** Would the engine take this action now (on a private copy; no result is read, nothing rolled for real). */
export function legalOn(state, c, act) {
  if (!state.encounter) return { ok: true };
  const ctx = { enc: structuredClone(state.encounter), state: structuredClone(state), content: c, dice: new Dice(0), c: true };
  let r;
  if (act.phase) r = C.orderedPhase(ctx, act.phase, { preview: true });
  else if (act.kind === 'attack') r = C.attackAction(ctx, 'pc', act.target, act.skill, { move: act.move, moveTarget: act.move_target, validateOnly: true });
  else if (act.kind === 'skill') r = C.skillAction(ctx, 'pc', act.skill, { dir: act.dir, target: act.target, validateOnly: true });
  else if (act.kind === 'item') r = C.itemAction(ctx, 'pc', act, { validateOnly: true });
  else r = { ok: true };
  return r && !r.illegal ? { ok: true } : { ok: false, reason: r?.illegal || 'refused' };
}

export function playSession(adv, ids, { info = 'L1' } = {}) {
  const c = adv.c, memory = newMemory();
  const out = { records: [], steps: 0, started: false, ended: null, lastOutcome: null, notStarted: [] };
  const sess = {
    path: 'play', adv, ids, memory, out,
    get state() { return adv.s; },
    get enc() { return adv.s.encounter || null; },
    active: () => !!adv.s.encounter || !!(adv.s.pending_combat || []).length,
    view: () => viewOf(adv.s, c, { memory, info, ids }),
    preview: (id) => (adv.s.encounter ? C.damagePreview(adv.s.encounter, c, id, adv.s) : []),
    legal: (act) => legalOn(adv.s, c, act),
    /** One declared action through playerTurn. ok: the engine resolved something (a Turn, a start, an end). */
    step(intent) {
      const before = { round: adv.s.encounter?.round, enc: !!adv.s.encounter, pending: (adv.s.pending_combat || []).length };
      const t = playerTurn(adv.s, c, 'sim', { intent, c: true });
      out.steps++;
      const o = t.outcome;
      const records = o?.kind === 'combat' ? o.records || [] : [];
      const ns = t.state;
      const progressed = records.length > 0 || !!ns.encounter !== before.enc || ns.encounter?.round !== before.round || (ns.pending_combat || []).length !== before.pending;
      // a refused declaration books nothing, not even the die the turn drew (the HUD refuses it before it is sent;
      // the core path does the same): only a turn that resolved something is adopted
      if (!progressed) return { ok: false, reason: o?.illegal || o?.text || o?.kind || 'no effect', records: [] };
      // Keep the actual pre-fight effects for retrospective F/E observations.
      if (adv.loadouts) for (const e of t.events) if (e.t === 'encounter.started') {
        const { passives, equipment, evolution } = adv.pc;
        adv.loadouts.set(e, structuredClone({ passives, equipment, evolution }));
      }
      adv.journal.adopt(ns, t.events, { module: 'tactics', cause: 'combat' });
      if (o?.kind === 'combat') {
        out.records.push(...records); remember(memory, records); out.lastOutcome = o;
        if (t.events.some((e) => e.t === 'encounter.started')) out.started = true;
        if (o.ended) {
          out.ended = o.ended;
          // the runtime books a fight's duration when it ends (every mode): ROUND_SECONDS per round, at least a minute
          const clock = combatClock(o);
          if (clock) adv.journal.book([clock], { module: 'tactics', cause: 'combat' });
        }
      }
      return { ok: true, reason: null, records };
    },
  };
  return sess;
}
