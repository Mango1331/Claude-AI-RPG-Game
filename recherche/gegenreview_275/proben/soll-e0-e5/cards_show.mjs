import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { pathToFileURL } from 'node:url';
const [root, scen, uArg] = process.argv.slice(2);
const mod = (p) => import(pathToFileURL(path.join(root, p)).href);
const { foldChat, rec } = await mod('src/host.js');
const { turnChanges } = await mod('src/ui/model/turn_changes.js');
const { loadProductContent } = await mod('tests/helpers.js');
const content = await loadProductContent();
const gz = (p) => JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(root, p))));
const chat = scen === 'user20' ? gz('tests/v4/fixtures/user20_270.json.gz').chat : gz('tests/ui/fixtures/scenarios.json.gz').scenarios[scen].chat;
const u = Number(uArg), r = u + 1;
const o = (rec(chat[u])?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d?.outcome;
const m = turnChanges(foldChat(chat, u).state, foldChat(chat, r + 1).state, rec(chat[u]) || null, rec(chat[r]) || null, content);
console.log(JSON.stringify({ input: String(chat[u].mes).slice(0, 200), resolutions: (o?.resolutions || []).map((x) => ({ seq: x.seq, type: x.type, status: x.status, reason: x.reason ?? null, quote: String(x.quote || '').slice(0, 50) })),
    answerEvents: [...new Set((rec(chat[r])?.events || []).map((e) => e.t))], card: m.items.map((i) => `[${i.group}/${i.tone}] ${i.text}`), details: m.details }, null, 1));
