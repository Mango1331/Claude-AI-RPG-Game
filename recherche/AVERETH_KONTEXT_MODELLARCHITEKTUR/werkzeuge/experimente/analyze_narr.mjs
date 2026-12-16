import fs from 'node:fs';
const files = process.argv.slice(2);
const rows = files.flatMap(f => fs.existsSync(f) ? fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).map(JSON.parse) : []).filter(r => r.ok && r.role === 'narrator');
const med = (a) => { const b = a.filter(x => x != null).sort((x, y) => x - y); return b.length ? b[Math.floor(b.length / 2)] : null; };
const p90 = (a) => { const b = a.filter(x => x != null).sort((x, y) => x - y); return b.length ? b[Math.min(b.length - 1, Math.floor(b.length * 0.9))] : null; };
const FORMAT = /<avereth|\[AVERETH|^\s*(?:Status|HP|XP|Inventory)\s*:|```/im;
const out = {};
for (const v of [...new Set(rows.map(r => `${r.variant}`))]) {
  const rs = rows.filter(r => r.variant === v);
  out[v] = { n: rs.length, model: rs[0].model.split('/').pop(), reasoning: rs[0].reasoningSet,
    prompt_med: med(rs.map(r => r.prompt_tokens)), completion_med: med(rs.map(r => r.completion_tokens)), reasoning_med: med(rs.map(r => r.reasoning_tokens)), reasoning_p90: p90(rs.map(r => r.reasoning_tokens)),
    chars_med: med(rs.map(r => r.content.length)), first_text_ms_med: med(rs.map(r => r.firstContentMs)), first_text_ms_p90: p90(rs.map(r => r.firstContentMs)),
    total_ms_med: med(rs.map(r => r.ms)), total_ms_p90: p90(rs.map(r => r.ms)), format_violations: rs.filter(r => FORMAT.test(r.content)).length,
    finish_length: rs.filter(r => r.finish === 'length').length, usd_mean: +(rs.reduce((s, r) => s + (r.cost || 0), 0) / rs.length).toFixed(6) };
}
const keys = Object.keys(Object.values(out)[0] || {});
console.log(['variant', ...keys].join('\t'));
for (const [v, x] of Object.entries(out)) console.log([v, ...keys.map(k => x[k])].join('\t'));
