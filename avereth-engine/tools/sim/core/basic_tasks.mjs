// Two small tasks of the foundation (Etappe 1), as working examples of runner, variants, journal and profiles:
//   core.character  build a character by engine steps and report its derived values
//   core.rest       a character at reduced HP/MP/STA rests for N hours: time.advanced + recoveryEvents through the journal
import { createCharacter, describe, SPEC_KEYS } from './character.mjs';
import { Journal } from './journal.mjs';
import { recoveryEvents } from '../../../src/v4/commands.js';
import { deriveCharacter } from '../../../src/derived.js';
import { band } from './stats.mjs';

export const character = {
  keys: SPEC_KEYS,
  run(cs, { c, seed }) {
    const { state, setup } = createCharacter(c, cs, seed);
    return { cls: cs.cls, level: state.entities.pc.sheet.level, ...describe(state, c), setup, status_detail: 'product' };
  },
  summarize(rows) {
    const by = {};
    for (const r of rows) { const k = `${r.variant}|${r.cls}|L${r.level}`; (by[k] ||= { variant: r.variant, cls: r.cls, level: r.level, maxHp: r.maxHp, maxMp: r.maxMp, maxSta: r.maxSta, stats: r.stats }); }
    return { rows: rows.length, characters: Object.values(by) };
  },
};

export const rest = {
  keys: [...SPEC_KEYS, 'start', 'hours', 'why'],
  run(cs, { c, seed }) {
    const { state } = createCharacter(c, cs, seed);
    const sh = state.entities.pc.sheet, d = deriveCharacter(sh, c);
    const start = cs.start || { hp: 0.3, mp: 0.3, sta: 0.3 };
    for (const r of ['hp', 'mp', 'sta']) sh[r] = Math.floor({ hp: d.maxHp, mp: d.maxMp, sta: d.maxSta }[r] * (start[r] ?? 1));
    const j = new Journal(state);
    const before = { hp: sh.hp, mp: sh.mp, sta: sh.sta };
    const minutes = Math.round((cs.hours ?? 4) * 60);
    j.book(recoveryEvents(j.s, c, minutes, cs.why || 'rest').events, { module: 'core', cause: 'rest' });
    j.book([{ t: 'time.advanced', d: { minutes, why: cs.why || 'rest' } }], { module: 'core', cause: 'rest' });
    const after = j.s.entities.pc.sheet;
    return { cls: cs.cls, level: after.level, hours: cs.hours ?? 4, before, after: { hp: after.hp, mp: after.mp, sta: after.sta }, max: { hp: d.maxHp, mp: d.maxMp, sta: d.maxSta },
      minute: j.s.clock.minute, totals: j.totals() };
  },
  summarize(rows) {
    const by = {};
    for (const r of rows) (by[`${r.variant}|${r.cls}`] ||= []).push(r);
    return { rows: rows.length, cells: Object.entries(by).map(([k, rr]) => ({ cell: k, hpGain: band(rr.map((r) => r.after.hp - r.before.hp)), mpGain: band(rr.map((r) => r.after.mp - r.before.mp)) })) };
  },
};
