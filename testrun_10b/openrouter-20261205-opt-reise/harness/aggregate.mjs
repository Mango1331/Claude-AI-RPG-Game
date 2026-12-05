// A / C-offen / C-modified comparison: the comparison table of all evaluated long runs (consolidated evaluations, automatic
// metrics, judged counterfactual cases).  node aggregate.mjs <eval dir> <runs dir>  > aggregate.json
import fs from 'node:fs';
import path from 'node:path';

const [evalDir, runsDir] = process.argv.slice(2);
const mapping = JSON.parse(fs.readFileSync(path.join(evalDir, 'blind_mapping_PRIVATE.json'), 'utf8'));
const folder = { 'A2-s285': 'A2/20261204-195223Z-travel_abc2', 'C2-s285b': 'C2/20261204-200722Z-travel_abc2', 'CM-s285': 'CM/20261204-195302Z-travel_abc2', ...JSON.parse(fs.existsSync(path.join(evalDir, 'folders_s286.json')) ? fs.readFileSync(path.join(evalDir, 'folders_s286.json'), 'utf8') : '{}') };
const rows = [];
for (const [key, label] of Object.entries(mapping)) {
    const cf = path.join(evalDir, label, 'consolidated.json');
    if (!fs.existsSync(cf) || !folder[key]) continue;
    const c = JSON.parse(fs.readFileSync(cf, 'utf8'));
    const m = JSON.parse(fs.readFileSync(path.join(runsDir, folder[key], 'metrics.json'), 'utf8'));
    const att = c.movement_attempts;
    rows.push({
        key, variant: key.split('-')[0], seed: key.split('-s')[1].replace(/b$/, ''), label, folder: folder[key], end: m.end?.kind, turns: m.turns,
        movement_attempts: att, unrequested: c.unrequested,
        class1: c.outcome['1'] || 0, class2: c.outcome['2'] || 0, class3: c.outcome['3'] || 0, class4: c.outcome['4'] || 0,
        class1_share: +((c.outcome['1'] || 0) / att).toFixed(3),
        silent_contradictions: c.silent_contradictions,
        primary_total: c.primary_total, dependent_total: c.dependent_total, severity_primary: c.severity_primary,
        errors_primary: c.errors_primary, extra_turns: c.extra_turns, affects_turns_primary: c.affects_turns_primary,
        identity: { revisits: c.identity.revisits, revisits_new_id: c.identity.revisits_new_id, duplicates: c.identity.duplicates, wrong_parent: c.identity.wrong_parent, merges: c.identity.merges },
        people: { issues: c.people.issues, primary: c.people.primary }, loops: c.loops.kinds, loop_turns: c.loops.turns.length,
        auto: {
            arrive_deltas: m.arrive_deltas, arrive_narrated: m.arrive_narrated, moves_booked: m.moves_booked, first_visits: m.first_visits, revisits: m.revisits,
            arrive_refusals: m.arrive_refusals, c_open: m.c_open.by_mod, places_created: m.places_created, narrator_engine_line_replies: m.narrator_engine_lines.replies,
            system_replies: m.loops.system_replies, clarify: m.loops.clarify, extraction: m.extraction, corrections_turns: m.corrections_turns,
        },
        cost: m.ledger.cost, cost_per_turn: m.ledger.cost_per_turn, roles: m.roles, minutes: Math.round((m.timing?.totalMs || 0) / 60000), sec_per_turn: +((m.timing?.gameMs || 0) / 1000 / Math.max(1, m.turns)).toFixed(1),
    });
}
rows.sort((a, b) => a.seed.localeCompare(b.seed) || a.variant.localeCompare(b.variant));
const sum = (v, f) => rows.filter((r) => r.variant === v).reduce((a, r) => a + (typeof f === 'function' ? f(r) : r[f] || 0), 0);
const totals = Object.fromEntries(['A2', 'C2', 'CM'].map((v) => [v, {
    runs: rows.filter((r) => r.variant === v).length, turns: sum(v, 'turns'), movement_attempts: sum(v, 'movement_attempts'),
    class1: sum(v, 'class1'), class2: sum(v, 'class2'), class3: sum(v, 'class3'), class4: sum(v, 'class4'),
    silent_contradictions: sum(v, 'silent_contradictions'), primary_total: sum(v, 'primary_total'), severe: sum(v, (r) => r.severity_primary.severe || 0), medium: sum(v, (r) => r.severity_primary.medium || 0),
    class6_primary: sum(v, (r) => r.errors_primary['6'] || 0), class5_primary: sum(v, (r) => r.errors_primary['5'] || 0), class7_primary: sum(v, (r) => r.errors_primary['7'] || 0),
    class8_primary: sum(v, (r) => r.errors_primary['8'] || 0), P_primary: sum(v, (r) => r.errors_primary.P || 0), N_primary: sum(v, (r) => r.errors_primary.N || 0), class10_primary: sum(v, (r) => r.errors_primary['10'] || 0),
    extra_turns: sum(v, 'extra_turns'), duplicates: sum(v, (r) => r.identity.duplicates), wrong_parent: sum(v, (r) => r.identity.wrong_parent), merges: sum(v, (r) => r.identity.merges), revisits_new_id: sum(v, (r) => r.identity.revisits_new_id),
    people_issues: sum(v, (r) => r.people.issues), cost: +sum(v, 'cost').toFixed(4),
}]));
console.log(JSON.stringify({ rows, totals }, null, 1));
