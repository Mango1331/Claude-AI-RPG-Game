import fs from 'node:fs';
import { turns } from './select.mjs';
import { extractLines, extractSig, knownIds, planCommands, planSig, f1, isCore } from './sig.mjs';
const [file, role] = process.argv.slice(2);
const rows = fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).map(JSON.parse).filter(r => r.ok && r.exp !== 'PROBE' && !(r.variant === 'C0' && r.reasoningSet === 'none'));
const byKey = new Map(turns.map(t => [t.key, t]));
const sigOf = (t, text) => {
  if (role === 'extract') { const K = knownIds(t.extract.request.messages); const { lines, bad } = extractLines(text); return { sig: lines.map(j => extractSig(j, K)).sort(), valid: lines.length > 0 && bad === 0 }; }
  const K = knownIds(t.plan.request.messages); const { commands } = planCommands(text); return { sig: (commands || []).map(c => planSig(c, K)).sort(), valid: !!commands };
};
const med = (a) => { const b = a.filter(x => x != null).sort((x, y) => x - y); return b.length ? b[Math.floor(b.length / 2)] : null; };
const p90 = (a) => { const b = a.filter(x => x != null).sort((x, y) => x - y); return b.length ? b[Math.min(b.length - 1, Math.floor(b.length * 0.9))] : null; };
const mean = (a) => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
const variants = [...new Set(rows.map(r => r.variant))];
const res = {};
for (const v of variants) {
  const rs = rows.filter(r => r.variant === v);
  const core = (x) => role === 'extract' ? x.filter(isCore) : x, mem = (x) => role === 'extract' ? x.filter((y) => !isCore(y)) : [];
  const ag = rs.map(r => { const t = byKey.get(r.situation); const o = sigOf(t, t[role === 'extract' ? 'extract' : 'plan'].response.text); const s = sigOf(t, r.content);
    return { f: f1(s.sig, o.sig), exact: f1(s.sig, o.sig) === 1, valid: s.valid, core: f1(core(s.sig), core(o.sig)), coreExact: f1(core(s.sig), core(o.sig)) === 1, mem: f1(mem(s.sig), mem(o.sig)), lines: s.sig.length }; });
  // within-variant agreement between rep 1 and rep 2
  const pairs = [];
  const corePairs = [];
  for (const sit of new Set(rs.map(r => r.situation))) { const a = rs.filter(r => r.situation === sit); if (a.length >= 2) { const t = byKey.get(sit); const x = sigOf(t, a[0].content).sig, y = sigOf(t, a[1].content).sig; pairs.push(f1(x, y)); corePairs.push(f1(core(x), core(y))); } }
  res[v] = { n: rs.length, model: rs[0].model, reasoning: rs[0].reasoningSet, valid: +(mean(ag.map(x => x.valid ? 1 : 0))).toFixed(3),
    f1_vs_original: +mean(ag.map(x => x.f)).toFixed(3), exact_vs_original: +mean(ag.map(x => x.exact ? 1 : 0)).toFixed(3), f1_rep1_vs_rep2: pairs.length ? +mean(pairs).toFixed(3) : null,
    core_f1_vs_original: +mean(ag.map(x => x.core)).toFixed(3), core_exact_vs_original: +mean(ag.map(x => x.coreExact ? 1 : 0)).toFixed(3), core_rep1_vs_rep2: corePairs.length ? +mean(corePairs).toFixed(3) : null,
    memory_f1_vs_original: +mean(ag.map(x => x.mem)).toFixed(3), lines_mean: +mean(ag.map(x => x.lines)).toFixed(2),
    completion_med: med(rs.map(r => r.completion_tokens)), completion_p90: p90(rs.map(r => r.completion_tokens)), reasoning_med: med(rs.map(r => r.reasoning_tokens)), reasoning_p90: p90(rs.map(r => r.reasoning_tokens)),
    prompt_med: med(rs.map(r => r.prompt_tokens)), ms_med: med(rs.map(r => r.ms)), ms_p90: p90(rs.map(r => r.ms)), usd_sum: +rs.reduce((s, r) => s + (r.cost || 0), 0).toFixed(5), finish_length: rs.filter(r => r.finish === 'length').length };
}
// cross: variant vs A on same situation/rep
if (variants.includes('A')) for (const v of variants.filter(v => v !== 'A')) {
  const fs_ = []; for (const r of rows.filter(r => r.variant === v)) { const a = rows.find(x => x.variant === 'A' && x.situation === r.situation && (x.rep === r.rep || true)); if (a) { const t = byKey.get(r.situation); fs_.push(f1(sigOf(t, r.content).sig, sigOf(t, a.content).sig)); } }
  res[v].f1_vs_A = +mean(fs_).toFixed(3);
}
console.log(JSON.stringify(res, null, 1));
