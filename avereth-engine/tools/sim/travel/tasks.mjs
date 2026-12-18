// Runner task of the travel module (Etappe 3): travel.journey, one journey per case repetition on a fresh adventurer.
// Case keys: the adventurer (cls, level, kit, stats, gear, potions, companions), profile; from (start place, set up
// without time), to, prefer ('fast'|'sheltered'); lab variants: mode ('foot'|'horse'|'coach'|'deer'|'beast'|'magic'),
// animals, agi (true: the group's effective AGI sets the walking pace), base_kph; danger_behaviour (the road foes'
// behaviour, a lab assumption; the foes themselves are PULSE II's, their levels the world's: .314 removed danger_level and
// danger_offset with the lab table); deadline (minutes from the start), obstacle_minutes.
import { createAdventurer } from '../core/adventurer.mjs';
import { band, wilson, fmtShare } from '../core/stats.mjs';
import { specOf, SPEC_KEYS } from '../core/character.mjs';
import { cellsOf, setupOf, md } from '../core/cells.mjs';
import { journey, placeAt } from './journey.mjs';

export const journeyTask = {
  keys: [...SPEC_KEYS, 'from', 'to', 'prefer', 'mode', 'animals', 'agi', 'base_kph', 'danger_behaviour', 'danger_choice', 'deadline', 'obstacle_minutes'],
  run(cs, { c, seed, profile }) {
    const adv = createAdventurer(c, specOf(cs), { seed, profile });
    const setup = placeAt(adv, cs.from) ? [`start at ${cs.from} (setup)`] : [];
    const travel = cs.mode && cs.mode !== 'foot' || cs.agi ? { mode: cs.mode || 'foot', animals: cs.animals, agi: !!cs.agi, baseKph: cs.base_kph } : null;
    const r = journey(adv, {
      to: cs.to, prefer: cs.prefer || 'fast', travel,
      danger: { ...(cs.danger_behaviour ? { behaviour: cs.danger_behaviour } : {}), ...(cs.danger_choice ? { choice: cs.danger_choice } : {}) },
      obstacleMinutes: cs.obstacle_minutes ?? 30, deadlineMinute: cs.deadline != null ? adv.minute + cs.deadline : null,
    });
    const fights = r.halts.filter((h) => h.fight);
    return {
      cls: cs.cls, level: cs.level, from: r.from, to: r.to, mode: r.mode, prefer: r.prefer, agi: !!cs.agi, setup,
      outcome: r.outcome, planned: r.planned_minutes ?? null, minutes: r.minutes, by_cause: r.minutes_by_cause ?? {}, halts: r.halts.length,
      fights: fights.length, fights_won: fights.filter((h) => h.fight.outcome === 'win').length, fled: fights.filter((h) => h.fight.outcome === 'fled').length,
      turned_back: r.halts.some((h) => h.decision === 'turn back'), rest_hours: (r.rests || []).reduce((n, x) => n + x.hours, 0),
      xp: fights.reduce((n, h) => n + h.fight.xp, 0), potions: fights.reduce((n, h) => n + h.fight.potions, 0),
      late: r.deadline ? r.deadline.late : null, deadline_status: r.deadline?.status ?? null, slack: r.deadline?.slack ?? null, end: r.end ?? null, assumptions: r.assumptions, status_detail: r.status_detail,
      halt_log: r.halts,
    };
  },
  summarize(rows) {
    // one cell per case and variant (ASL-01): prefer, animals, pace, deadline ... stay apart (setup)
    const ok = rows.filter((r) => r.status === 'ok'), all = cellsOf(ok);
    const setup = setupOf(all, ['profile', 'cls', 'level', 'from', 'to', 'mode', 'agi']);
    const cells = all.map((x) => {
      const rr = x.rows, r0 = rr[0], cell = [r0.variant, r0.profile, r0.cls, `L${r0.level}`, `${r0.from}→${r0.to}`, `${r0.mode}${r0.agi ? '+agi' : ''}`, setup(x)].filter(Boolean).join(' · ');
      const plans = [...new Set(rr.map((r) => r.planned))];
      const n = rr.length, cnt = (f) => rr.filter(f).length, mean = (f) => Math.round((rr.reduce((s, r) => s + (f(r) || 0), 0) / n) * 100) / 100;
      return { cell, n, arrived: wilson(cnt((r) => r.outcome === 'arrived'), n), returned: wilson(cnt((r) => r.outcome === 'returned'), n), death: wilson(cnt((r) => r.outcome === 'death'), n),
        other: cnt((r) => !['arrived', 'returned', 'death'].includes(r.outcome)), planned: plans.length === 1 ? plans[0] : plans, minutes: band(rr.map((r) => r.minutes)), travel: band(rr.map((r) => r.by_cause.travel || 0)),
        halts: mean((r) => r.halts), fights: mean((r) => r.fights), rest_hours: mean((r) => r.rest_hours), xp: mean((r) => r.xp), potions: mean((r) => r.potions),
        // deadline: on time, late and not arrived, each over all journeys of the cell (ASL-04)
        deadline: rr.some((r) => r.deadline_status) ? { on_time: cnt((r) => r.deadline_status === 'on time'), late: cnt((r) => r.deadline_status === 'late'), not_arrived: cnt((r) => r.deadline_status === 'not arrived'), n } : null,
        lab: rr.some((r) => r.status_detail === 'lab') };
    });
    return { rows: rows.length, errors: rows.length - ok.length, cells };
  },
  report(summary) {
    const L = ['# travel.journey', '', `${summary.rows} rows, ${summary.errors} errors`, '', '| cell | n | arrived | returned | death | planned | minutes (median) | travel (median) | halts | fights | rest h | deadline: on time / late / not arrived |', '|---|---|---|---|---|---|---|---|---|---|---|---|'];
    for (const x of summary.cells) L.push(`| ${md(x.cell)}${x.lab ? " (lab)" : ""} | ${x.n} | ${fmtShare(x.arrived)} | ${fmtShare(x.returned)} | ${fmtShare(x.death)} | ${Array.isArray(x.planned) ? x.planned.join('/') : x.planned ?? '–'} | ${x.minutes.median} | ${x.travel.median} | ${x.halts} | ${x.fights} | ${x.rest_hours} | ${x.deadline ? `${x.deadline.on_time} / ${x.deadline.late} / ${x.deadline.not_arrived} of ${x.deadline.n}` : '–'} |`);
    return L.join('\n');
  },
};
