// Core path (Kernpfad): the fight on a private copy of the adventurer's state through the combat core alone
// (initEncounter → runCombat), as the tactical prototype gateway did. Fast; used for matrices and for lookahead (fork).
// What persistCombat would book is NOT done here except two things the result needs, both with engine functions:
//   - a consumed item: one use per resolved PC item record (as engine.js usedUp does on the play path);
//   - the fight's XP: endEncounterEvents on the copy at the end.
// Loot, deaths as world truth, group joiners after the opening and companions' level-ups stay with the play path.
// The cross-check (crosscheck.mjs) compares both paths per category before core results are reported.
import * as C from '../../../src/combat.js';
import { Dice } from '../../../src/rng.js';
import { tradeObject } from '../../../src/v4/trade.js';
import { applyEvent } from '../../../src/state.js';
import { newMemory, remember, viewOf } from './view.mjs';

/**
 * A core session on a copy of `state` (foes already in the scene). opening: the PC's first action as a trigger
 * ({kind:'attack', skill, target, move?, move_target?}) or {actor: foeId} when a foe opens.
 * seed: null = the state's own dice (as the play path would roll them); a number = a NEW dice stream (lookahead).
 */
export function coreSession(state, c, ids, { info = 'L1', seed = null } = {}) {
  const s = structuredClone(state);
  const dice = seed == null ? new Dice(s.rng.seed, s.rng.n) : new Dice(seed >>> 0, 0);
  const memory = newMemory();
  const out = { records: [], steps: 0, started: false, ended: null, xp: null, used: [] };
  // a foe's commitment the state already holds (combat.pending, play path) is taken over as pending
  let enc = s.encounter || null, pendingFoe = enc ? null : (s.pending_combat || [])[0]?.by ?? null;
  if (enc) out.started = true;
  const ctx = () => ({ enc, content: c, dice, state: s, c: true });
  const sess = {
    path: 'core', ids, memory, out, s,
    get state() { return enc ? { ...s, encounter: enc } : s; },
    get enc() { return enc; },
    get pendingFoe() { return pendingFoe; },
    dice,
    active: () => !enc || !C.terminal(enc),
    view: () => viewOf(sess.state, c, { memory, info, ids }),
    preview: (id) => (enc ? C.damagePreview(enc, c, id, s) : []),
    legal(act) {
      if (!enc) return { ok: true };
      const f = sess.fork(null);
      const r = f.step(act, { dry: true });
      return r.ok ? { ok: true } : { ok: false, reason: r.reason };
    },
    /** Start the fight: his declared attack (the trigger carries it, as combatTurn does), an engagement, or a foe's
     * commitment ({actor}: pending until his first declaration, as on the play path). */
    open(opening) {
      // a foe commits (combat.pending on the play path): the fight begins with his first declaration, whatever it is
      if (opening?.actor) { pendingFoe = opening.actor; return { ok: true, records: [] }; }
      // play path parity (playerTurn before a fight): a step, sprint, hold, flight, guard skill or potion is the story's
      // business there and books nothing; only an attack (or an engagement) opens the fight
      if (opening?.kind && !['attack', 'engage'].includes(opening.kind)) return { ok: false, reason: `narrative: before a fight only an attack opens it (${opening.kind} is a story command on the play path)` };
      const live = ids.filter((id) => s.entities[id] && s.entities[id].status !== 'dead');
      const attack = opening?.kind === 'attack';
      const trigger = attack ? { actor: 'pc', target: opening.target, skill: opening.skill, ...(opening.move ? { move: opening.move, move_target: opening.move_target } : {}), ...(opening.phase ? { phase: opening.phase } : {}) }
        : { actor: 'pc', target: live[0], engage: true };
      const n0 = dice.n;
      // the engine rolls Initiative in participant order: the lead (his target, the foe that commits) first, then the rest
      // (src/engine.js combatants + groupJoiners)
      const side = sides(live);
      enc = C.initEncounter(s, c, dice, trigger, side(trigger.target), `enc.core.${s.turn}`, { c: true });
      // an engagement (src/engine.js engagementTurn) sets the fight up and resolves nothing: his Turn comes next
      if (!attack) { out.started = true; return { ok: true, records: [] }; }
      const r = sess.step(null); // the trigger carries his declared attack
      if (!r.ok) {
        // src/engine.js approachBeforeFight: his declared step closer with an attack still out of reach after it opens
        // the fight with the step as his action, when the one he steps to is a threat aware of him (every lab foe is)
        const step = attack && opening.move === 'closer' && !opening.phase ? { kind: 'move', dir: 'closer', target: opening.move_target ?? opening.target } : null;
        const check = step && C.reachOnly({ enc, content: c, state: s, c: true }, trigger, step);
        const focus = step?.target, e = s.entities[focus];
        const threat = focus && s.scene.awareness?.[focus] !== 'unaware' && (e?.kind === 'creature' ? e.threat !== false : (s.scene.threats || []).includes(focus));
        enc = null; dice.n = n0;
        if (!check || check.refuse || !threat || (s.scene.positions?.[focus]?.band || 'MEDIUM') === 'ENGAGED') return r;
        enc = C.initEncounter(s, c, dice, { actor: 'pc', target: focus, engage: true }, side(opening.target), `enc.core.${s.turn}`, { c: true });
        const a = sess.step({ kind: 'attack', target: opening.target, skill: opening.skill, move: 'closer', move_target: focus });
        if (!a.ok) { enc = null; dice.n = n0; return r; }
        out.started = true;
        return a;
      }
      out.started = true;
      return r;
    },
    step(act, { dry = false } = {}) {
      let started = false;
      if (!enc && pendingFoe) {
        // src/engine.js combatTurn with the foe's commitment as trigger and his declaration as his Turn: the fight
        // starts even when the declaration is refused (then nothing of his is resolved); a hold declares no Turn
        const live = ids.filter((id) => s.entities[id] && s.entities[id].status !== 'dead');
        enc = C.initEncounter(s, c, dice, { actor: pendingFoe, target: 'pc' }, sides(live)(pendingFoe), `enc.core.${s.turn}`, { c: true });
        pendingFoe = null; out.started = started = true;
        if (act?.kind === 'hold') act = null;
      }
      if (!enc) return sess.open(act);
      const r = C.runCombat(ctx(), act);
      if (r.stopped === 'illegal' && !(r.records || []).length) return started ? { ok: true, records: [] } : { ok: false, reason: r.illegal || 'illegal', records: [] };
      out.steps++;
      out.records.push(...(r.records || []));
      remember(memory, r.records);
      if (!dry) {
        const used = (r.records || []).find((x) => x.actor === 'pc' && x.item);
        if (used) consume(s, c, used, out);
      }
      if (C.terminal(enc) && !out.ended) {
        out.ended = { rounds: enc.round };
        if (!dry) {
          const end = C.endEncounterEvents(s, c, enc);
          out.xp = end.events.filter((e) => e.t === 'xp.changed').map((e) => ({ id: e.d.id, amount: e.d.amount }));
          out.endEvents = end.events.map((e) => e.t);
        }
      }
      return { ok: true, records: r.records || [] };
    },
    /** A private copy; seed null = same dice (deterministic replay), else NEW dice (no real future roll is seen). */
    fork(seed = null) {
      const f = coreSession(s, c, ids, { info, seed: seed ?? undefined });
      if (seed == null) { f.dice.n = dice.n; f.dice.seed = dice.seed; }
      if (enc) f._setEnc(structuredClone(enc));
      if (pendingFoe) f._setPending(pendingFoe);
      Object.assign(f.memory, structuredClone(memory));
      return f;
    },
    _setEnc(e) { enc = e; out.started = true; },
    _setPending(id) { pendingFoe = id; },
  };
  return sess;
}

/** Participants in the engine's order: the lead (his target, the foe that commits) first, then the rest; the engine rolls
 * Initiative in that order (src/engine.js combatants + groupJoiners). */
const sides = (live) => (lead) => [lead, ...live.filter((id) => id !== lead)].filter((id) => live.includes(id)).map((id) => ({ id, side: 'hostile' }));

function consume(s, c, record, out) {
  const o = tradeObject(s, c, record.item);
  if (!o || o.holder?.entity !== 'pc') return;
  const left = (o.qty ?? 1) - 1;
  const e = o.id.startsWith('item.') ? { t: 'item.changed', d: { id: 'pc', item: o.template, qty: -1, why: 'used in combat' } }
    : { t: 'object.consumed', d: { id: o.id, by: 'pc', ...(left > 0 ? { qty: 1 } : {}) } };
  applyEvent(s, e);
  out.used.push(o.name);
}

export const outcomeOf = (enc) => {
  if (!enc) return null;
  const pc = enc.combatants.pc;
  if (pc.current.defeated) return 'death';
  if (pc.current.escaped) return 'fled';
  if (!Object.values(enc.combatants).some((x) => x.side === 'hostile' && C.alive(x) && !x.current.surrendered && !x.current.escaped)) return 'win';
  return C.terminal(enc) ? 'other' : null;
};
