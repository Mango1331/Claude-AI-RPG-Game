// Does a scanned chat fold whole on the given engine? Usage: node check.mjs <engine root> <testrun_10b> <scan.json> <top N> [regex]
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process'; import { pathToFileURL } from 'node:url';
const [root, runs, scan, top, filter] = process.argv.slice(2);
const mod = (p) => import(pathToFileURL(path.join(root, p)).href);
const [host, runtime, util] = await Promise.all([mod('src/host.js'), mod('src/v4/runtime.js'), mod('src/util.js')]);
const MAX = 1 << 30;
function load(src) {
    const [file, member] = src.split('::'); const full = path.join(runs, file); let text;
    if (!member) text = /\.gz$/.test(file) ? zlib.gunzipSync(fs.readFileSync(full)).toString('utf8') : fs.readFileSync(full, 'utf8');
    else { const buf = /\.zip$/.test(file) ? execFileSync('unzip', ['-p', full, member], { maxBuffer: MAX }) : execFileSync('tar', ['xzOf', full, member], { maxBuffer: MAX }); text = /\.gz$/.test(member) ? zlib.gunzipSync(buf).toString('utf8') : buf.toString('utf8'); }
    return text.split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l)).filter((m) => m && typeof m === 'object' && 'mes' in m);
}
let rows = JSON.parse(fs.readFileSync(scan, 'utf8'));
if (filter) rows = rows.filter((r) => new RegExp(filter).test(r.src));
console.log('engine', util.ENGINE_VERSION);
for (const r of rows.slice(0, Number(top))) {
    const chat = load(r.src);
    let f; try { f = host.foldChat(chat); } catch (e) { console.log('THROWS', r.src, e.message); continue; }
    const first = f.failures[0];
    console.log(String(r.records).padStart(4), String(chat.length).padStart(4), 'fail', String(f.failures.length).padStart(3), 'turn', String(f.state.turn).padStart(4), (r.start || '-').padEnd(17),
        (runtime.campaignSupport(chat)?.reason || 'supported').slice(0, 40).padEnd(40), r.src, first ? `| ${first.index}:${first.type}:${String(first.error).slice(0, 70)}` : '');
}
