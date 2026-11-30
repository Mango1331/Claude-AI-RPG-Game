// Find chats of older protocols among the test fixtures of the product (ruleset 1, path a, runtime v3, old start builds).
import fs from 'node:fs'; import path from 'node:path'; import { gunzipSync } from 'node:zlib';
import { ROOTS } from './lib.mjs';
const root = ROOTS.p275 + '/tests';
const files = [];
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/\.(json|jsonl)(\.gz)?$/.test(e.name)) files.push(p); } };
walk(root);
const found = [];
const isChat = (x) => Array.isArray(x) && x.length > 1 && x.some((m) => m && typeof m === 'object' && 'mes' in m && m.extra?.avereth);
const visit = (x, where, depth, out) => {
    if (depth > 4 || !x || typeof x !== 'object') return;
    if (isChat(x)) { out.push([where, x]); return; }
    if (Array.isArray(x)) { x.slice(0, 50).forEach((v, i) => visit(v, `${where}[${i}]`, depth + 1, out)); return; }
    for (const [k, v] of Object.entries(x).slice(0, 200)) visit(v, `${where}.${k}`, depth + 1, out);
};
for (const f of files) {
    let txt;
    try { const b = fs.readFileSync(f); if (b.length > 60e6) continue; txt = f.endsWith('.gz') ? gunzipSync(b).toString('utf8') : b.toString('utf8'); } catch { continue; }
    let data;
    try { data = f.includes('.jsonl') ? txt.split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l)) : JSON.parse(txt); } catch { continue; }
    const out = [];
    visit(data, '', 0, out);
    for (const [where, chat] of out) {
        const start = chat.flatMap((m) => m.extra?.avereth?.events || []).find((e) => e.t === 'campaign.started')?.d;
        found.push({ file: f.slice(root.length + 1), where, n: chat.length, runtime: start?.runtime || (start ? 'v3' : null), path: start?.path ?? null, ruleset: start?.ruleset ?? (start ? 1 : null), build: start?.engine_version ?? null });
    }
}
const groups = {};
for (const x of found) { const k = `${x.runtime}/${x.path}/r${x.ruleset}`; (groups[k] ||= []).push(x); }
for (const [k, l] of Object.entries(groups)) { console.log(k, l.length); for (const x of l.slice(0, 6)) console.log('   ', JSON.stringify(x)); }
fs.writeFileSync(process.argv[2], JSON.stringify(found));
