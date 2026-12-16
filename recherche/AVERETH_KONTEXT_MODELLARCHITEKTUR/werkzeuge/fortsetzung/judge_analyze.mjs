// F3 blind verdicts → per source: mean score, harmful errors (severity 3), important misses (≥2), wins.
import fs from 'node:fs';
const D = new URL('.', import.meta.url).pathname;
const key = JSON.parse(fs.readFileSync(`${D}judge/key.json`));
const files = fs.readdirSync(`${D}judge/verdicts`).filter((f) => f.endsWith('.json'));
const verdicts = files.flatMap((f) => JSON.parse(fs.readFileSync(`${D}judge/verdicts/${f}`)));
const by = {};
for (const v of verdicts) {
  const k = key[v.situation];
  if (!k) { console.error('no key', v.situation); continue; }
  for (const [letter, x] of Object.entries(v.variants)) {
    const src = k[letter], b = (by[src] ??= { n: 0, score: 0, scores: [], wrong: 0, wrong3: 0, wrong2: 0, miss: 0, miss2: 0, miss3: 0, best: 0, low: 0 });
    b.n++; b.score += x.score; b.scores.push(x.score); if (x.score <= 2) b.low++;
    for (const w of x.wrong || []) { b.wrong++; if (w.severity >= 3) b.wrong3++; if (w.severity >= 2) b.wrong2++; }
    for (const m of x.missing || []) { b.miss++; if (m.severity >= 2) b.miss2++; if (m.severity >= 3) b.miss3++; }
    if ((v.best || []).includes(letter)) b.best++;
  }
}
const table = Object.entries(by).map(([src, b]) => ({ src, situations: b.n, meanScore: +(b.score / b.n).toFixed(2), scoreLe2: b.low, best: b.best,
  wrong: b.wrong, wrongSev2plus: b.wrong2, wrongSev3: b.wrong3, missing: b.miss, missingSev2plus: b.miss2, missingSev3: b.miss3 }))
  .sort((a, b) => b.meanScore - a.meanScore);
console.table(table);
console.log('situations judged', verdicts.length);
fs.writeFileSync(`${D}judge/summary.json`, JSON.stringify(table, null, 1));
