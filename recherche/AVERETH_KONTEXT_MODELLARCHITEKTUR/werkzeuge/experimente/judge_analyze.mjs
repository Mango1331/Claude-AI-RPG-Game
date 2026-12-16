import fs from 'node:fs';
const D = new URL('.', import.meta.url).pathname;
const key = JSON.parse(fs.readFileSync(`${D}${process.env.JKEY || 'judge_key.json'}`, 'utf8'));
const scores = {};
for (const f of fs.readdirSync(`${D}${process.env.JDIR || 'judge'}`).filter(n => /^scores_[A-Z]\d\.json$/.test(n))) Object.assign(scores, JSON.parse(fs.readFileSync(`${D}${process.env.JDIR || 'judge'}/${f}`, 'utf8')));
const C = ['engine', 'agency', 'continuity', 'prose', 'world', 'overall'];
const by = {}; const errs = {}; const missing = [];
for (const [sit, labels] of Object.entries(key)) {
  if (!scores[sit]) { missing.push(sit); continue; }
  for (const [label, variant] of Object.entries(labels)) {
    const s = scores[sit][label]; if (!s) { missing.push(`${sit}/${label}`); continue; }
    const v = variant.replace(/#\d+$/, '');
    (by[v] ||= []).push({ sit, ...s });
    (errs[v] ||= []).push(...(s.errors || []).map(e => `${sit}: ${e}`));
  }
}
const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
console.log('missing', missing.length ? missing.join(',') : 'none', '| situations scored', Object.keys(scores).length);
console.log(['variant', 'n', ...C, 'engine<=2', 'agency<=2'].join('\t'));
const order = ['ORIG', 'A', 'B', 'C0', 'CH', 'H2', 'H6', 'D-glm53', 'D-kimi', 'D-dsflash', 'D-mimo', 'D-gemma31'];
for (const v of order.filter(v => by[v])) {
  const r = by[v];
  console.log([v, r.length, ...C.map(c => mean(r.map(x => x[c])).toFixed(2)), r.filter(x => x.engine <= 2).length, r.filter(x => x.agency <= 2).length].join('\t'));
}
// paired: variant minus A on the same situations (A averaged over its reps)
console.log('\npaired overall difference to A (same situations):');
const aBy = {}; for (const x of by.A || []) (aBy[x.sit] ||= []).push(x.overall);
for (const v of order.filter(v => by[v] && v !== 'A')) {
  const d = []; const vBy = {}; for (const x of by[v]) (vBy[x.sit] ||= []).push(x.overall);
  for (const sit of Object.keys(vBy)) if (aBy[sit]) d.push(mean(vBy[sit]) - mean(aBy[sit]));
  const wins = d.filter(x => x > 0).length, losses = d.filter(x => x < 0).length;
  console.log(`${v}\tsituations ${d.length}\tmean diff ${mean(d).toFixed(2)}\tbetter ${wins} worse ${losses} equal ${d.length - wins - losses}`);
}
fs.writeFileSync(`${D}${process.env.JDIR || 'judge'}_errors.json`, JSON.stringify(errs, null, 1));
