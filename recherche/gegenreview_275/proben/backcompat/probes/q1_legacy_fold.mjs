// Q1 addendum: the 16 chats of older protocols among the product's test data (Ruleset 1; start builds .3–.26), folded by one build.
import fs from 'node:fs';
import { ROOTS, mod, canonical, sha, R } from './lib.mjs';
const build = process.argv[2], host = await mod(ROOTS[build], 'src/host.js');
const out = {};
for (const x of JSON.parse(fs.readFileSync(`${R}/agents/backcompat/out/legacy_chats.json`, 'utf8')).filter((x) => x.ruleset === 1 && !x.file.endsWith('.gz'))) {
    const data = JSON.parse(fs.readFileSync(`${ROOTS.p275}/tests/${x.file}`, 'utf8'));
    const chat = x.where.split('.').filter(Boolean).reduce((o, k) => o[k], data);
    const f = host.foldChat(chat);
    out[x.file] = { n: chat.length, state: sha(canonical(f.state)), errors: f.errors, failures: f.failures, prefix: Array.from({ length: chat.length + 1 }, (_, end) => sha(canonical(host.foldChat(chat, end).state))) };
}
fs.writeFileSync(process.argv[3], JSON.stringify(out));
const v = Object.values(out);
console.log(build, 'legacy chats', v.length, 'messages', v.reduce((a, x) => a + x.n, 0), 'prefix states', v.reduce((a, x) => a + x.prefix.length, 0), 'chats with fold errors', v.filter((x) => x.errors.length).length, 'with failures', v.filter((x) => x.failures.length).length);
