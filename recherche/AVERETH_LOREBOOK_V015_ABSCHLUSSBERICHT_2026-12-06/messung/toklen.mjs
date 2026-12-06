import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const enc = createRequire('/tmp/claude-0/s/852638095768/scratchpad/tok/node_modules/x.js')('js-tiktoken').getEncoding('cl100k_base');
const cl = (s) => enc.encode(String(s)).length;
const [a, b] = process.argv.slice(2).map((p) => JSON.parse(readFileSync(p, 'utf8')).entries);
for (const k of Object.keys(a)) { const x = cl(a[k].content), y = cl(b[k].content); if (x !== y) console.log(k, b[k].comment.slice(0, 40), x, '->', y, (y - x > 0 ? '+' : '') + (y - x)); }
