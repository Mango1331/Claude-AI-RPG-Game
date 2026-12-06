import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { lorebookEntries, activate } from '/home/user/dev/avereth-engine/tools/wi_sim.mjs';
const enc = createRequire('/tmp/claude-0/s/852638095768/scratchpad/tok/node_modules/x.js')('js-tiktoken').getEncoding('cl100k_base');
const cl = (s) => enc.encode(String(s)).length;
const [corpusPath, oldP, newP] = process.argv.slice(2);
const corpus = readFileSync(corpusPath, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
const cat = (e) => e.uid >= 50 ? (e.comment.startsWith('SPECIES') ? 'new species' : e.comment.startsWith('LEGEND') ? 'new legends' : e.comment.startsWith('GUILD') || e.comment.startsWith('CALENDAR') ? 'new guild/calendar' : e.comment.match(/^(WORLD|CUSTOM)/) ? 'new world/custom' : 'new subcultures')
  : e.uid >= 42 && e.uid <= 46 ? 'realms' : e.constant ? 'core constants' : [26, 27, 28, 22, 25].includes(e.uid) ? 'guild/quest (old)' : 'other old';
const res = {};
for (const [label, p] of [['v0.14', oldP], ['v0.15', newP]]) {
  const entries = lorebookEntries(JSON.parse(readFileSync(p, 'utf8')));
  const sum = {}; const cnt = {};
  for (const g of corpus) {
    const r = activate(entries, g.messages, { depth: 2, budget: 1800, inject: [(g.bridgeKeys || []).join('\n')], countTokens: cl, overhead: 6 });
    for (const x of r.kept) { const c = cat(x.e); sum[c] = (sum[c] || 0) + cl(x.e.content) + 1; cnt[c] = (cnt[c] || 0) + 1; }
  }
  res[label] = Object.fromEntries(Object.keys(sum).map((k) => [k, +(sum[k] / corpus.length).toFixed(1)]));
}
const keys = [...new Set([...Object.keys(res['v0.14']), ...Object.keys(res['v0.15'])])];
for (const k of keys) console.log(k.padEnd(20), String(res['v0.14'][k] ?? 0).padStart(7), String(res['v0.15'][k] ?? 0).padStart(7), ((res['v0.15'][k] ?? 0) - (res['v0.14'][k] ?? 0)).toFixed(1).padStart(7));
const tot = (l) => Object.values(res[l]).reduce((a, b) => a + b, 0);
console.log('total'.padEnd(20), tot('v0.14').toFixed(1).padStart(7), tot('v0.15').toFixed(1).padStart(7), (tot('v0.15') - tot('v0.14')).toFixed(1).padStart(7));
