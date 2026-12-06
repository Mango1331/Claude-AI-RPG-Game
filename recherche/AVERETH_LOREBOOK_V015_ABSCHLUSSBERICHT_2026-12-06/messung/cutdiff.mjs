// Generations whose budget cut differs between two lorebooks (corpus, depth 2, budget 1800, cl100k + 6).
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { lorebookEntries, activate } from '/home/user/dev/avereth-engine/tools/wi_sim.mjs';
const enc = createRequire('/tmp/claude-0/s/852638095768/scratchpad/tok/node_modules/x.js')('js-tiktoken').getEncoding('cl100k_base');
const cl = (s) => enc.encode(String(s)).length;
const [corpusPath, a, b] = process.argv.slice(2);
const corpus = readFileSync(corpusPath, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
const A = lorebookEntries(JSON.parse(readFileSync(a, 'utf8'))), B = lorebookEntries(JSON.parse(readFileSync(b, 'utf8')));
const run = (E, g) => activate(E, g.messages, { depth: 2, budget: 1800, inject: [(g.bridgeKeys || []).join('\n')], countTokens: cl, overhead: 6 });
// budget used as SillyTavern counts it (wi_sim budgetTokens: running count of the block, cl100k + 6 per entry)
const sum = (r) => r.budgetTokens;
for (const g of corpus) {
  const ra = run(A, g), rb = run(B, g);
  const ca = ra.cut.map((x) => x.e.uid).sort().join(','), cb = rb.cut.map((x) => x.e.uid).sort().join(',');
  if (ca !== cb) console.log(g.run, g.turn, g.sceneClass, '| A budget used', sum(ra), 'cut', ca, '| B budget used', sum(rb), 'cut', cb, '| B kept (uid, cl100k+6):', rb.kept.map((x) => `${x.e.uid}(${cl(x.e.content)+6})`).join(' '), '| B cut:', rb.cut.map((x) => `${x.e.uid}(${cl(x.e.content)+6})`).join(' '));
}
