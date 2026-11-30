// A/B: the same '#go <id>' on a real state, run on a given engine root (p270 or p275). Read-only on the checkout.
// usage: node ab_go.mjs <engine root> <chat (relative to testrun_10b) | SC:<id> | U20> <index of last message kept> <text>
import fs from 'node:fs'; import zlib from 'node:zlib'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const [root, src, idx, ...words] = process.argv.slice(2);
const mod = (p) => import(pathToFileURL(path.join(root, p)).href);
const { loadProductContent } = await mod('tests/helpers.js');
const { prepareGenerationAsync } = await mod('src/v4/runtime.js');
const { rec, foldChat } = await mod('src/host.js');
const content = await loadProductContent();
let chat;
if (src.startsWith('SC:')) chat = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(root.replace(/p270/, 'p275'), 'tests/ui/fixtures/scenarios.json.gz')))).scenarios[src.slice(3)].chat;
else if (src === 'U20') chat = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(root, 'tests/v4/fixtures/user20_270.json.gz')))).chat;
else { const full = path.join('/home/user/Claude-AI-RPG-Game/testrun_10b', src); const t = /\.gz$/.test(full) ? zlib.gunzipSync(fs.readFileSync(full)).toString('utf8') : fs.readFileSync(full, 'utf8'); chat = t.split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l)).filter((m) => m && typeof m === 'object' && 'mes' in m); }
chat = structuredClone(chat.slice(0, Number(idx) + 1));
const s = foldChat(chat).state;
console.log(`engine=${path.basename(path.dirname(root))} at=${s.scene.at} (${s.places[s.scene.at].name}) history.at(-1)=${s.scene.history?.at(-1)}`);
const text = words.join(' ');
chat.push({ mes: text, is_user: true, is_system: false, extra: {} });
const calls = [];
const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: async ({ purpose }) => { calls.push(purpose); return '{}'; } });
const record = rec(chat.at(-1));
const o = record?.events?.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
console.log(`input: ${text}\n  action=${r.action} notice=${r.notice || ''} action_error=${record?.action_error || ''} events=${record?.events?.length || 0} llm calls=${calls.join(',') || 'none'}`);
if (o) { console.log('  resolutions:', JSON.stringify(o.resolutions.map((x) => ({ type: x.type, status: x.status, reason: x.reason })))); console.log('  gos:', JSON.stringify(o.auth.gos.map((g) => ({ to: g.to, mode: g.mode, enter: g.enter, stop: g.stop })))); console.log('  actions:', o.actions.join(' | ').slice(0, 400)); }
