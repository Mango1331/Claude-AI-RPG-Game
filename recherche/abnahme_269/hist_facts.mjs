// Prints the free facts on quest subjects in the archived extractor answers of the named historical corpus cases.
import path from 'node:path'; import {pathToFileURL} from 'node:url';
const [root, ...ids] = process.argv.slice(2);
const R = await import(pathToFileURL(path.join(root, 'tools/replay/replay.mjs')).href);
const runs = R.loadCorpus();
for (const id of ids) {
  const [label, n] = id.split('#'); const run = runs.find(r => r.source.label === label);
  const answers = run.answers[n] || run.answers[Number(n)] || [];
  for (const a of answers) {
    let v; try { v = JSON.parse(a.content.replace(/^[\s\S]*?(\{[\s\S]*\})[\s\S]*$/, '$1')); } catch { continue; }
    for (const d of v.deltas || v.new || []) if (d && d.type === 'fact' && /^quest\./.test(String(d.s))) console.log(id, JSON.stringify(d).slice(0, 300));
  }
}
