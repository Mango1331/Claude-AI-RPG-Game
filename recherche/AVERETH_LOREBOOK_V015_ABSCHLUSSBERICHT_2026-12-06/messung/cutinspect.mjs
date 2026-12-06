import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { lorebookEntries, activate } from '/home/user/dev/avereth-engine/tools/wi_sim.mjs';
const enc = createRequire('/tmp/claude-0/s/852638095768/scratchpad/tok/node_modules/x.js')('js-tiktoken').getEncoding('cl100k_base');
const cl = (s) => enc.encode(String(s)).length;
const [corpusPath, ...books] = process.argv.slice(2);
const corpus = readFileSync(corpusPath, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
for (const bp of books) {
  const entries = lorebookEntries(JSON.parse(readFileSync(bp, 'utf8')));
  console.log('==', bp);
  for (const g of corpus) {
    const r = activate(entries, g.messages, { depth: 2, budget: 1800, inject: [(g.bridgeKeys || []).join('\n')], countTokens: cl, overhead: 6 });
    if (!r.cut.length) continue;
    console.log(g.run, g.turn, g.sceneClass, '| kept', r.kept.map((x) => `${x.e.uid}:${x.e.comment.slice(0, 22)}(${cl(x.e.content)})[${x.key ?? 'c'}]`).join(' '), '| CUT', r.cut.map((x) => `${x.e.uid}(${cl(x.e.content)})`).join(' '));
  }
}
