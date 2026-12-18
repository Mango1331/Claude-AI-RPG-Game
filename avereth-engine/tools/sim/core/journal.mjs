// The booking journal (Architektur A2): the engine state of one adventurer plus a record of every event booked into it,
// with the module and the cause that booked it. Events come from ENGINE functions (awardXp, coinMove, recoveryEvents,
// travelTimeEvents, playerTurn …); the journal only applies (applyEvent) or adopts them and checks invariants:
//   - the purse: every coin.changed of a sheet follows from its previous value and delta; the PC's purse never < 0;
//   - the clock: only time.advanced moves it, by whole positive minutes;
//   - references: a booking with a ref (a contract's payout, a fight) is booked once; a second time is an error;
//   - levels: a level.up follows the level before it.
// A rewind (death policy "Rücksprung", ENT-470) restores a snapshot; the entries after it are kept as reverted, so lost
// time and inputs stay countable without being booked.
import { applyEvent } from '../../../src/state.js';

const sheetOf = (s, id) => s.entities?.[id]?.sheet || null;

export class Journal {
  constructor(state) {
    this.s = state;
    this.entries = [];
    this.raw = []; // the booked events themselves, parallel to entries (readers that need the event, e.g. developmentFeats)
    this.reverted = [];
    this.refs = new Set();
    // observer(e): called after each booked event, as the product's emit calls its watch (objectives.js watchWindows);
    // what it emits is booked the same way. Off for events an engine call already watched itself (observe: false).
    this.observer = null;
  }

  /** Apply engine events to the state. */
  book(events, { module, cause, ref = null, observe = true } = {}) {
    if (!module || !cause) throw Error('journal: module and cause required');
    this.#ref(ref);
    for (const e of events || []) { this.#check(this.s, e); applyEvent(this.s, e); this.#record(e, module, cause, ref); if (observe && this.observer) this.observer(e); }
    return this;
  }

  /**
   * Take over the state an engine call returned after booking `events` on its own clone (playerTurn). The events are
   * checked against the state before the call, then recorded; the returned state replaces the old one.
   */
  adopt(state, events, { module, cause, ref = null } = {}) {
    if (!module || !cause) throw Error('journal: module and cause required');
    this.#ref(ref);
    const shadow = { purse: new Map(), level: new Map(), minute: this.s.clock.minute };
    for (const e of events || []) { this.#check(this.s, e, shadow); this.#record(e, module, cause, ref, shadow); }
    if (shadow.minute !== state.clock.minute) throw Error(`journal: adopted state clock ${state.clock.minute} ≠ booked ${shadow.minute}`);
    this.s = state;
    return this;
  }

  #ref(ref) {
    if (ref == null) return;
    if (this.refs.has(ref)) throw Error(`journal: double booking of ${ref}`);
    this.refs.add(ref);
  }

  #check(s, e, shadow = null) {
    const d = e.d || {};
    if (e.t === 'coin.changed') {
      const before = shadow?.purse.has(d.id) ? shadow.purse.get(d.id) : sheetOf(s, d.id)?.gold ?? 0;
      if (Number.isInteger(d.delta) && before + d.delta !== d.value) throw Error(`journal: purse ${d.id} ${before}${d.delta >= 0 ? '+' : ''}${d.delta} ≠ ${d.value} (${d.why})`);
      if (d.id === 'pc' && d.value < 0) throw Error(`journal: his purse below zero (${d.value}, ${d.why})`);
      shadow?.purse.set(d.id, d.value);
    } else if (e.t === 'time.advanced') {
      if (!Number.isInteger(d.minutes) || d.minutes <= 0) throw Error(`journal: time.advanced by ${d.minutes}`);
      if (shadow) shadow.minute += d.minutes;
    } else if (e.t === 'level.up') {
      const before = shadow?.level.has(d.id) ? shadow.level.get(d.id) : sheetOf(s, d.id)?.level;
      if (before != null && d.level !== before + 1) throw Error(`journal: level ${before} → ${d.level} for ${d.id}`);
      shadow?.level.set(d.id, d.level);
    }
  }

  #record(e, module, cause, ref, shadow = null) {
    const d = e.d || {};
    this.raw.push(e);
    const row = { n: this.entries.length, module, cause, t: e.t, minute: shadow ? shadow.minute : this.s.clock.minute };
    if (ref) row.ref = ref;
    if (e.t === 'coin.changed') Object.assign(row, { id: d.id, gold: d.delta ?? null, why: d.why });
    else if (e.t === 'xp.changed') Object.assign(row, { id: d.id, xp: d.amount ?? null });
    else if (e.t === 'time.advanced') Object.assign(row, { minutes: d.minutes, why: d.why });
    else if (e.t === 'level.up') Object.assign(row, { id: d.id, level: d.level });
    else if (e.t === 'resource.changed') Object.assign(row, { id: d.id, resource: d.resource, value: d.value });
    this.entries.push(row);
  }

  snapshot() { return { state: structuredClone(this.s), n: this.entries.length, refs: new Set(this.refs) }; }

  /** Rewind to a snapshot; what was booked after it is kept as reverted (with why), never counted as booked. */
  restore(snap, why) {
    const gone = this.entries.splice(snap.n);
    this.raw.splice(snap.n);
    for (const r of gone) this.reverted.push({ ...r, reverted: why });
    this.s = structuredClone(snap.state);
    this.refs = new Set(snap.refs);
    return gone;
  }

  /** Sums by cause of what is booked (gold and XP of the PC, minutes of the clock), and the event count. */
  totals({ id = 'pc' } = {}) {
    const gold = {}, xp = {}, minutes = {};
    for (const r of this.entries) {
      if (r.t === 'coin.changed' && r.id === id && r.gold != null) gold[r.cause] = (gold[r.cause] || 0) + r.gold;
      else if (r.t === 'xp.changed' && r.id === id && r.xp != null) xp[r.cause] = (xp[r.cause] || 0) + r.xp;
      else if (r.t === 'time.advanced') minutes[r.cause] = (minutes[r.cause] || 0) + r.minutes;
    }
    const lostMinutes = this.reverted.filter((r) => r.t === 'time.advanced').reduce((n, r) => n + r.minutes, 0);
    return { gold, xp, minutes, events: this.entries.length, reverted: this.reverted.length, lostMinutes };
  }
}
