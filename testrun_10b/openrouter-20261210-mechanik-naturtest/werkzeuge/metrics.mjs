// Naturtest 10.12.2026: measured figures of finished runs (ledger = billing truth; run.json = turns, latency; calls.json =
// context sizes; digest.json = prose). Usage: node metrics.mjs <lab> [runId …] > eval/metrics.json
import fs from 'node:fs';
import path from 'node:path';
const lab = process.argv[2];
const ids = process.argv.slice(3);
const ledger = fs.readFileSync(path.join(lab, 'meter/ledger.jsonl'), 'utf8').trim().split('\n').map(JSON.parse);
const q = (xs, p) => { const s = [...xs].sort((a, b) => a - b); return s.length ? s[Math.min(s.length - 1, Math.floor(p * (s.length - 1) + 0.5))] : null; };
const sum = (xs) => xs.reduce((a, b) => a + (b || 0), 0);
// non-gold money words: a number word or digit followed by a coin of another metal, or the bare plural coin nouns
const NUM = String.raw`(?:\d+|a|an|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fifteen|twenty|thirty|forty|fifty|hundred|few|couple of|handful of)`;
const OTHER = new RegExp(String.raw`\b${NUM}\s+(?:copper|silver|brass|bronze)(?:s|\s+(?:pieces?|coins?|bits?|pennies|marks?))?\b(?!\s+(?:ring|chain|pot|kettle|wire|brooch|buckle|thread|bell|bowl|cup|mirror|hair|light|eyes?|blade|dagger|arrow|plate|tray|lamp|candlestick|key|clasp|pin|hilt|filigree|inlay))|\b(?:coppers|silvers|pennies|farthings|shillings)\b|\b\d+\s*(?:cp|sp)\b`, 'gi');
const out = [];
for (const id of ids) {
    const dir = fs.readdirSync(path.join(lab, 'runs', id)).find((d) => fs.existsSync(path.join(lab, 'runs', id, d, 'run.json')));
    if (!dir) { out.push({ id, missing: true }); continue; }
    const R = path.join(lab, 'runs', id, dir);
    const run = JSON.parse(fs.readFileSync(path.join(R, 'run.json'), 'utf8'));
    const calls = JSON.parse(fs.readFileSync(path.join(R, 'calls.json'), 'utf8'));
    const digest = fs.existsSync(path.join(R, 'digest.json')) ? JSON.parse(fs.readFileSync(path.join(R, 'digest.json'), 'utf8')) : null;
    const rows = ledger.filter((r) => r.run === id);
    const roles = {};
    for (const r of rows) {
        const x = roles[r.role] ||= { calls: 0, cost: 0, prompt: 0, cached: 0, completion: 0, reasoning: 0, errors: 0, retries: 0, ms: [] };
        x.calls++; x.cost += r.cost || 0; x.prompt += r.prompt || 0; x.cached += r.cached || 0; x.completion += r.completion || 0; x.reasoning += r.reasoning || 0;
        x.errors += r.error || (r.status && r.status !== 200) ? 1 : 0; x.retries += r.retries || 0; x.ms.push(r.ms);
    }
    for (const x of Object.values(roles)) { x.ms_median = q(x.ms, 0.5); x.ms_p90 = q(x.ms, 0.9); delete x.ms; x.cost = +x.cost.toFixed(6); }
    const turns = run.turns || [];
    const game = turns.filter((t) => t.outcome !== 'engine' || t.milestone !== 'creation_complete');
    const creation = turns.length - game.length;
    const usable = game.map((t) => t.uiSample?.usableMs).filter(Number.isFinite);
    const visible = game.map((t) => t.uiSample?.visibleMs).filter(Number.isFinite);
    const narr = calls.filter((c) => c.role === 'narrator' && !c.repair).map((c) => ({ turn: c.turn, prompt: c.prompt_tokens, chars: c.prompt_chars }));
    const growth = narr.length > 1 ? { first: narr[0], last: narr.at(-1), per_turn_tokens: +((narr.at(-1).prompt - narr[0].prompt) / Math.max(1, narr.at(-1).turn - narr[0].turn)).toFixed(1) } : null;
    const coins = [];
    for (const t of (digest?.turns || digest || [])) for (const m of String(t.prose || '').matchAll(OTHER)) coins.push({ turn: t.turn, words: m[0] });
    const cost = sum(rows.map((r) => r.cost));
    const engineCalls = calls.length;
    out.push({
        id, dir, commit: run.git?.commit, seed: run.seed, persona: run.persona, guide: run.guide?.id, end: run.end, safeContinuations: run.safeContinuations,
        turns: turns.length, creation, gameplay: game.length, ok_turns: game.filter((t) => t.ok).length,
        cost: +cost.toFixed(6), cost_per_input: game.length ? +(cost / game.length).toFixed(6) : null,
        tokens: { prompt: sum(rows.map((r) => r.prompt)), cached: sum(rows.map((r) => r.cached)), completion: sum(rows.map((r) => r.completion)), reasoning: sum(rows.map((r) => r.reasoning)) },
        calls: rows.length, engine_calls: engineCalls, calls_per_input: game.length ? +(rows.filter((r) => r.role !== 'player').length / game.length).toFixed(2) : null,
        repairs: rows.filter((r) => /repair|surrender/.test(r.role)).length, emergency: rows.filter((r) => r.role === 'extract_emergency').length,
        transport: { errors: rows.filter((r) => r.error || (r.status && r.status !== 200)).length, retries: sum(rows.map((r) => r.retries)), queue_wait_ms_max: Math.max(0, ...rows.map((r) => r.queue_wait_ms || 0)) },
        latency: { usable_median: q(usable, 0.5), usable_p90: q(usable, 0.9), visible_median: q(visible, 0.5), visible_p90: q(visible, 0.9) },
        context: growth, roles, other_coin_words: coins,
    });
}
console.log(JSON.stringify(out, null, 1));
