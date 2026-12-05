// OPT final comparison: the table of the four final runs (candidate K2 vs C-offen2, seeds 289/290) from the consolidated
// blind evaluations, the automatic metrics and the guard ledger.  node aggregate3.mjs <eval dir> > aggregate.json
// <eval dir>/blind_mapping_PRIVATE.json: {"K-s289": {"label": "F2", "folder": "K/<run id>"}, ...}
import fs from 'node:fs';
import path from 'node:path';
const evalDir = process.argv[2];
const runs = '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/82cc645d-d76d-5ca7-ab0a-a11fdc79e17d/scratchpad/opt/runs';
const mapping = JSON.parse(fs.readFileSync(path.join(evalDir, 'blind_mapping_PRIVATE.json'), 'utf8'));
const rows = [];
for (const [key, { label, folder }] of Object.entries(mapping)) {
    const c = JSON.parse(fs.readFileSync(path.join(evalDir, label, 'consolidated.json'), 'utf8'));
    const m = JSON.parse(fs.readFileSync(path.join(runs, folder, 'metrics.json'), 'utf8'));
    const att = c.movement_attempts;
    rows.push({
        key, variant: key.split('-')[0], seed: key.split('-s')[1], label, folder, end: m.end?.kind, turns: m.turns,
        movement_attempts: att, unrequested: c.unrequested,
        class1: c.outcome['1'] || 0, class2: c.outcome['2'] || 0, class3: c.outcome['3'] || 0, class4: c.outcome['4'] || 0,
        consistent_share: +(((c.outcome['1'] || 0) + (c.outcome['2'] || 0)) / Math.max(1, att)).toFixed(3),
        class1_share: +((c.outcome['1'] || 0) / Math.max(1, att)).toFixed(3),
        silent_contradictions: c.silent_contradictions, primary_total: c.primary_total, dependent_total: c.dependent_total,
        severity_primary: c.severity_primary, errors_primary: c.errors_primary, extra_turns: c.extra_turns,
        affects_turns_primary: c.affects_turns_primary,
        issues: { total: c.issues.total, by_category: c.issues.by_category, by_severity: c.issues.by_severity, persistent: c.issues.persistent, extra_turns: c.issues.extra_turns },
        loops: c.loops.kinds, loop_turns: c.loops.turns.length,
        auto: { arrive_deltas: m.arrive_deltas, moves_booked: m.moves_booked, revisits: m.revisits, arrive_refusals: m.arrive_refusals, places_created: m.places_created,
            system_replies: m.loops?.system_replies, clarify: m.loops?.clarify, extraction: m.extraction, corrections_turns: m.corrections_turns },
        cost: m.ledger?.cost, cost_per_turn: m.ledger?.cost_per_turn, roles: m.roles,
        minutes: Math.round((m.timing?.totalMs || 0) / 60000), sec_per_turn: +((m.timing?.gameMs || 0) / 1000 / Math.max(1, m.turns)).toFixed(1),
    });
}
rows.sort((a, b) => a.seed.localeCompare(b.seed) || a.variant.localeCompare(b.variant));
const sum = (v, f) => rows.filter((r) => r.variant === v).reduce((a, r) => a + (typeof f === 'function' ? f(r) : r[f] || 0), 0);
const cats = [...new Set(rows.flatMap((r) => Object.keys(r.issues.by_category || {})))].sort();
const totals = Object.fromEntries(['K', 'C2'].map((v) => [v, {
    runs: rows.filter((r) => r.variant === v).length, turns: sum(v, 'turns'), movement_attempts: sum(v, 'movement_attempts'),
    class1: sum(v, 'class1'), class2: sum(v, 'class2'), class3: sum(v, 'class3'), class4: sum(v, 'class4'),
    silent_contradictions: sum(v, 'silent_contradictions'), primary_total: sum(v, 'primary_total'),
    severe: sum(v, (r) => r.severity_primary.severe || 0), medium: sum(v, (r) => r.severity_primary.medium || 0), extra_turns: sum(v, 'extra_turns'),
    issues: sum(v, (r) => r.issues.total), issues_severe: sum(v, (r) => r.issues.by_severity?.severe || 0), issues_persistent: sum(v, (r) => r.issues.persistent),
    issues_by_category: Object.fromEntries(cats.map((k) => [k, sum(v, (r) => r.issues.by_category?.[k] || 0)])),
    cost: +sum(v, 'cost').toFixed(4), loop_turns: sum(v, 'loop_turns'),
}]));
console.log(JSON.stringify({ rows, totals }, null, 1));
