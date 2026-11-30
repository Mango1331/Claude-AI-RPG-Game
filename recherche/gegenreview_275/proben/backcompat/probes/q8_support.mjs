// Q8: the one check that reads a build (campaignSupport: the campaign's start build) on every archived chat, per build.
import fs from 'node:fs';
import { ROOTS, mod, loadJsonl, allExports, fixtures, REPO, R } from './lib.mjs';
const build = process.argv[2], root = ROOTS[build];
const runtime = await mod(root, 'src/v4/runtime.js'), util = await mod(root, 'src/util.js');
const out = {};
const one = (name, chat) => { const s = runtime.campaignSupport(chat), d = runtime.campaignStart(chat); out[name] = { start: d?.engine_version || null, support: s ? s.reason : null, path: runtime.campaignPath(chat, true), runtime: runtime.campaignRuntime(chat) }; };
for (const [k, v] of Object.entries(fixtures())) one(`fixture:${k}`, v.chat);
for (const f of allExports()) one(f.slice(REPO.length + 1), loadJsonl(f));
for (const x of JSON.parse(fs.readFileSync(`${R}/agents/backcompat/out/legacy_chats.json`, 'utf8')).filter((x) => x.ruleset === 1 && !x.file.endsWith('.gz'))) {
    const data = JSON.parse(fs.readFileSync(`${ROOTS.p275}/tests/${x.file}`, 'utf8'));
    one(`tests/${x.file}`, x.where.split('.').filter(Boolean).reduce((o, k) => o[k], data));
}
fs.writeFileSync(process.argv[3], JSON.stringify({ engine: util.ENGINE_VERSION, contract: util.NARRATOR_CONTRACT_REVISION, out }));
const refused = Object.values(out).filter((x) => x.support);
const starts = [...new Set(Object.values(out).map((x) => x.start))].sort((a, b) => Number(String(a).split('.').at(-1)) - Number(String(b).split('.').at(-1)));
console.log(build, util.ENGINE_VERSION, '| chats', Object.keys(out).length, '| supported', Object.keys(out).length - refused.length, '| refused', refused.length, JSON.stringify(refused.reduce((o, x) => (o[x.support] = (o[x.support] || 0) + 1, o), {})));
console.log('   start builds of the supported chats:', starts.filter((s) => Object.values(out).some((x) => x.start === s && !x.support)).map((s) => String(s).split('.').at(-1)).join(' '));
