// A / C-offen / C-modified comparison: automatic metrics of one run folder (after digest2.mjs) and its guard ledger rows.
//   node metrics.mjs <run folder> <run key in the ledger> <ledger.jsonl>   > metrics.json
import fs from 'node:fs';
import path from 'node:path';

const [runDir, key, ledgerFile] = process.argv.slice(2);
const d = JSON.parse(fs.readFileSync(path.join(runDir, 'digest.json'), 'utf8'));
const run = JSON.parse(fs.readFileSync(path.join(runDir, 'run.json'), 'utf8'));
const ledger = fs.readFileSync(ledgerFile, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).filter((r) => r.run === key);
const calls = JSON.parse(fs.readFileSync(path.join(runDir, 'calls.json'), 'utf8'));
const count = (xs) => xs.reduce((m, x) => ((m[x] = (m[x] || 0) + 1), m), {});
const norm = (t) => String(t || '').toLowerCase().replace(/^(the|a|an) /, '').replace(/[^a-z0-9]+/g, ' ').trim();

const T = d.turns;
const arrives = T.flatMap((t) => t.x_moves.filter((m) => m.type === 'arrive').map((m) => ({ turn: t.turn, ...m })));
const rejected = T.flatMap((t) => t.engine.rejected.map((r) => ({ turn: t.turn, r })));
const arriveRefusals = rejected.filter((x) => x.r.startsWith('arrive:')).map((x) => x.r.split(' ')[0]);
const cOpen = T.flatMap((t) => (t.engine.applied?.c_open || []).map((o) => ({ turn: t.turn, ...o })));
const moved = T.filter((t) => t.engine.moved.length);
const created = T.flatMap((t) => t.engine.created.map((c) => ({ turn: t.turn, c })));
// returns: a booked move to a place that existed before this turn (its id was the scene of an earlier turn or made earlier)
const seen = new Set();
let revisits = 0, newVisits = 0;
for (const t of T) {
    for (const at of t.engine.moved) { if (seen.has(at)) revisits++; else newVisits++; seen.add(at); }
    const here = t.where_after?.split(' = ')[0];
    if (here) seen.add(here);
}
// places by name: the same name (articles aside) under two ids – candidates for duplicates, checked by hand
const lastPlaces = {};
for (const t of T) for (const c of t.engine.created) { const id = c.split(' ')[0]; lastPlaces[id] = c; }
const byName = {};
for (const id of Object.keys(lastPlaces)) { const n = norm(id.split('.').at(-1).replace(/_\d+$/, '').replace(/_/g, ' ')); (byName[n] ||= []).push(id); }
const sameName = Object.entries(byName).filter(([, ids]) => ids.length > 1);
const sys = T.filter((t) => t.reply === 'system');
const clarify = sys.filter((t) => t.panels.some((p) => /CLARIFY/.test(p)) || /\[SYSTEM \/\/ CLARIFY/.test(t.prose));
const pay = sys.filter((t) => /PAY|PAYMENT|NOT PAID|purchase|price/i.test(t.prose) && !/CLARIFY/.test(t.prose));
const engineLines = T.filter((t) => t.engine_lines_in_prose.length);
const extraction = count(T.map((t) => t.extraction?.status).filter(Boolean));
const repaired = T.filter((t) => t.extraction?.repaired).length;
const byRole = {};
for (const r of ledger.filter((x) => !x.refused)) {
    const k = r.role;
    byRole[k] ||= { calls: 0, cost: 0, prompt: 0, completion: 0, ms: 0, errors: 0, retries: 0 };
    const b = byRole[k];
    b.calls++; b.cost += r.cost; b.prompt += r.prompt || 0; b.completion += r.completion || 0; b.ms += r.ms || 0; if (r.status !== 200) b.errors++; b.retries += r.retries || 0;
}
for (const b of Object.values(byRole)) { b.cost = +b.cost.toFixed(5); b.avg_ms = Math.round(b.ms / b.calls); delete b.ms; }
const cost = ledger.reduce((a, r) => a + (r.cost || 0), 0);
// exact cost per game role from the runner's own records (chat-completions: every request with its answer and usage.cost;
// player.jsonl: every player call with its usage)
const roleCost = {};
const addRole = (k, u, ms) => { const b = (roleCost[k] ||= { calls: 0, cost: 0, prompt: 0, completion: 0, reasoning: 0, ms: 0 }); b.calls++; b.cost += Number(u?.cost) || 0; b.prompt += u?.prompt_tokens || 0; b.completion += u?.completion_tokens || 0; b.reasoning += u?.completion_tokens_details?.reasoning_tokens || 0; b.ms += ms || 0; };
for (const line of fs.readFileSync(path.join(runDir, 'chat-completions.jsonl'), 'utf8').split('\n')) {
    if (!line) continue;
    const c = JSON.parse(line);
    addRole(`${c.role}${c.repair ? '+repair' : ''}`, c.response?.usage, c.ms);
}
for (const line of fs.readFileSync(path.join(runDir, 'player.jsonl'), 'utf8').split('\n')) {
    if (!line) continue;
    const p = JSON.parse(line);
    if (p.usage || p.ok !== undefined) addRole('player', p.usage, p.ms);
}
for (const b of Object.values(roleCost)) { b.cost = +b.cost.toFixed(5); b.avg_ms = Math.round(b.ms / b.calls); delete b.ms; }
const out = {
    run: path.basename(runDir), key, engine: run.git?.commit, build: run.build, seed: run.seed, end: run.end, timing: run.timing,
    turns: T.length, replies: count(T.map((t) => t.reply)),
    loops: { system_replies: sys.length, clarify: clarify.length, clarify_turns: clarify.map((t) => t.turn), payment_like: pay.length },
    arrive_deltas: arrives.length, arrive_narrated: arrives.filter((a) => a.narrated).length,
    arrive_without_evidence: arrives.filter((a) => !a.evidence).length,
    moves_booked_turns: moved.length, moves_booked: moved.reduce((a, t) => a + t.engine.moved.length, 0),
    first_visits: newVisits, revisits,
    arrive_refusals: count(arriveRefusals), arrive_refusal_turns: rejected.filter((x) => x.r.startsWith('arrive:')).map((x) => x.turn),
    c_open: { overrides: cOpen.filter((o) => o.mod !== 'refused').length, by_mod: count(cOpen.map((o) => o.mod || 'open')), by_cls: count(cOpen.map((o) => o.cls || 'null')), list: cOpen.map((o) => `T${o.turn} ${o.cls}${o.mod ? ':' + o.mod : ''} @${o.to}`) },
    places_created: created.length, places_total_end: T.at(-1)?.places_total ?? null,
    same_name_places: sameName.map(([n, ids]) => ({ name: n, ids })),
    narrator_engine_lines: { replies: engineLines.length, lines: engineLines.reduce((a, t) => a + t.engine_lines_in_prose.length, 0), turns: engineLines.map((t) => t.turn) },
    extraction: { status: extraction, repaired },
    corrections_turns: T.filter((t) => t.engine.corrections.length).length,
    calls_recorded: count(calls.map((c) => c.role + (c.repair ? '+repair' : ''))),
    roles: roleCost, roles_cost_total: +Object.values(roleCost).reduce((a, b) => a + b.cost, 0).toFixed(5),
    ledger: { calls: ledger.filter((x) => !x.refused).length, refused: ledger.filter((x) => x.refused).map((x) => x.refused), cost: +cost.toFixed(5), cost_per_turn: +(cost / Math.max(1, T.length)).toFixed(5), by_role: byRole },
};
console.log(JSON.stringify(out, null, 1));
