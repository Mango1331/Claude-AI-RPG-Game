// OPT final comparison: one run's segment evaluations (rubric3.md) and its checker's verdicts and consolidated issue list
// (check3_prompt.md), merged. Movement attempts as consolidate2.mjs (rubric2 fields); issues: the checker's one run-level list.
//   node consolidate3.mjs <eval dir of one blind run (seg_*.json, check.json)>   > consolidated.json
// check.json: {corrections:[{turn, list:"movement_attempts"|"unrequested_moves"|"other_errors", field, to, reason}],
//              refuted:[{turn, list, reason}], missed:[{list, item}], confirmed:[turn...], notes}
import fs from 'node:fs';
import path from 'node:path';

const dir = process.argv[2];
const segs = fs.readdirSync(dir).filter((f) => /^seg_.*\.json$/.test(f)).sort((a, b) => Number(a.match(/\d+/)[0]) - Number(b.match(/\d+/)[0]))
    .map((f) => ({ file: f, ...JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) }));
const check3 = fs.existsSync(path.join(dir, 'check.json')) ? JSON.parse(fs.readFileSync(path.join(dir, 'check.json'), 'utf8')) : null;
const check = check3 ? { ...(check3.movement || {}), notes: check3.notes } : null;
const LISTS = ['movement_attempts', 'unrequested_moves', 'other_errors'];
const all = Object.fromEntries(LISTS.map((l) => [l, segs.flatMap((s) => (s[l] || []).map((x) => ({ ...x, _seg: s.file })))]));
const log = [];
if (check) {
    for (const r of check.refuted || []) {
        if (!LISTS.includes(r.list || 'movement_attempts')) continue; // identity/people refutations: below
        const list = all[r.list || 'movement_attempts'];
        const i = list.findIndex((x) => x.turn === r.turn && (!r.match || JSON.stringify(x).includes(r.match)));
        if (i >= 0) { log.push({ refuted: r.turn, list: r.list, reason: r.reason }); list.splice(i, 1); }
        else log.push({ refuted_not_found: r.turn, list: r.list });
    }
    for (const c of check.corrections || []) {
        if (!LISTS.includes(c.list || 'movement_attempts')) continue; // identity/people corrections: below
        const list = all[c.list || 'movement_attempts'];
        const x = list.find((y) => y.turn === c.turn && (!c.match || JSON.stringify(y).includes(c.match)));
        if (!x) { log.push({ correction_not_found: c.turn, list: c.list, field: c.field }); continue; }
        log.push({ corrected: c.turn, list: c.list, field: c.field, from: x[c.field], to: c.to, reason: c.reason });
        x[c.field] = c.to;
        x._checked = 'corrected';
    }
    for (const m of check.missed || []) { all[m.list || 'movement_attempts'].push({ ...m.item, _checked: 'added by checker' }); log.push({ added: m.item?.turn, list: m.list }); }
}
for (const l of LISTS) all[l].sort((a, b) => a.turn - b.turn);
const count = (xs) => xs.reduce((m, x) => ((m[x] = (m[x] || 0) + 1), m), {});
const errs = (xs) => xs.flatMap((x) => (x.error_classes || []).map(String));
const prim = (xs) => xs.filter((x) => x.primary && (x.error_classes || []).length);
const moves = all.movement_attempts, unreq = all.unrequested_moves, other = all.other_errors;
const everything = [...moves, ...unreq, ...other];
const identity = { revisits: [], duplicates: [], wrong_parent: [], merges: [] };
for (const s of segs) for (const k of Object.keys(identity)) identity[k].push(...(s.identity?.[k] || []));
const people = segs.flatMap((s) => s.people || []);
if (check) {
    const KIND = { duplicate: 'duplicates', duplicates: 'duplicates', revisit: 'revisits', revisits: 'revisits', wrong_parent: 'wrong_parent', merge: 'merges', merges: 'merges' };
    for (const r of (check.refuted || []).filter((x) => ['identity', 'people'].includes(x.list))) {
        const named = String(r.match || '').match(/^(revisits|duplicates|wrong_parent|merges)\b/)?.[1];
        const pool = r.list === 'people' ? [people] : named ? [identity[named]] : Object.values(identity);
        let hit = false;
        for (const arr of pool) {
            const i = arr.findIndex((x) => x.turn === r.turn);
            if (i >= 0) { arr.splice(i, 1); hit = true; log.push({ refuted: r.turn, list: r.list, reason: r.reason }); break; }
        }
        if (!hit) log.push({ refuted_not_found: r.turn, list: r.list, match: r.match });
    }
    for (const c of (check.corrections || []).filter((x) => !LISTS.includes(x.list || 'movement_attempts'))) {
        const pool = c.list === 'people' ? [people] : Object.values(identity);
        const x = pool.flatMap((a) => a).find((y) => y.turn === c.turn && (!c.match || JSON.stringify(y).includes(String(c.match).slice(0, 30))));
        if (!x) { log.push({ correction_not_found: c.turn, list: c.list, field: c.field }); continue; }
        log.push({ corrected: c.turn, list: c.list, field: c.field, from: x[c.field], to: c.to, reason: c.reason });
        x[c.field] = c.to; x._checked = 'corrected';
    }
    for (const m of check.identity_missed || []) { const k = KIND[m.kind] || 'duplicates'; identity[k].push({ ...m, _checked: 'added by checker' }); log.push({ added_identity: m.turn, kind: k }); }
    for (const m of check.people_missed || []) { people.push({ ...m, _checked: 'added by checker' }); log.push({ added_people: m.turn }); }
}
const loops = segs.flatMap((s) => s.loops?.turns || []);
const loopKinds = segs.reduce((m, s) => { for (const [k, v] of Object.entries(s.loops?.kinds || {})) m[k] = (m[k] || 0) + (Number(v) || 0); return m; }, {});
const out = {
    dir: path.basename(dir), segments: segs.map((s) => s.segment || s.file),
    turns: segs.reduce((a, s) => a + (Number(s.turns_in_segment) || 0), 0),
    movement_attempts: moves.length, unrequested: unreq.length, other_errors: other.length,
    outcome: count(moves.map((x) => x.outcome_class)), outcome_unrequested: count(unreq.map((x) => x.outcome_class)),
    silent_contradictions: everything.filter((x) => Number(x.outcome_class) === 4).length,
    errors_all: count(errs(everything)), errors_primary: count(errs(prim(everything))),
    primary_total: prim(everything).length, dependent_total: everything.filter((x) => !x.primary && (x.error_classes || []).length).length,
    severity_primary: count(prim(everything).map((x) => x.severity || 'none')),
    extra_turns: everything.reduce((a, x) => a + (Number(x.extra_turns_needed) || 0), 0),
    affects_turns_primary: prim(everything).reduce((a, x) => a + (Number(x.affects_turns) || 0), 0),
    identity: { revisits: identity.revisits.length, revisits_new_id: identity.revisits.filter((r) => r.same_id === false).length, duplicates: identity.duplicates.length, wrong_parent: identity.wrong_parent.length, merges: identity.merges.length, detail: identity },
    people: { issues: people.length, primary: people.filter((p) => p.primary).length, detail: people },
    loops: { turns: [...new Set(loops)].sort((a, b) => a - b), kinds: loopKinds },
    severe_primary: prim(everything).filter((x) => x.severity === 'severe').map((x) => ({ turn: x.turn, classes: x.error_classes, intent: x.player_intent, booked: x.booked })),
    verdicts: segs.map((s) => ({ segment: s.segment, verdict: s.summary?.verdict || s.summary?.continuity_verdict || null })),
    check: check ? { log, notes: check.notes || null, confirmed: (check.confirmed || []).length } : null,
    issues: (() => {
        const L = (check3?.issues || []).filter((i) => i.verified !== false);
        const by = (f) => L.reduce((m, i) => ((m[f(i)] = (m[f(i)] || 0) + 1), m), {});
        return { total: L.length, by_category: by((i) => i.category), by_severity: by((i) => i.severity || 'none'),
            persistent: L.filter((i) => i.persistent === true).length, extra_turns: L.reduce((a, i) => a + (Number(i.extra_turns) || 0), 0),
            refuted_from_segments: (check3?.refuted_issues || []).length, list: L };
    })(),
    lists: all,
};
console.log(JSON.stringify(out, null, 1));
