// Inventory of archived chats under testrun_10b: every *.jsonl / *.jsonl.gz file and every *.jsonl(.gz) member of
// *.tar.gz / *.zip archives that parses as an ST chat with Avereth records. Read-only; archive members are streamed to
// memory (tar -xzO / unzip -p), nothing is extracted to disk.
// Usage: node scan.mjs <testrun_10b> <out.json>
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process';
const [root, out] = process.argv.slice(2);
const MAX = 1 << 30;
function* walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, e.name);
        if (e.isDirectory()) yield* walk(p);
        else if (e.isFile()) yield p;
    }
}
function parse(text) {
    const msgs = [];
    for (const line of text.split('\n')) {
        if (!line.trim()) continue;
        let o; try { o = JSON.parse(line); } catch { return null; }
        if (o && typeof o === 'object' && 'mes' in o) msgs.push(o);
    }
    return msgs;
}
function stat(msgs) {
    let records = 0, events = 0, start = null, last = null;
    for (const m of msgs) {
        const r = m.extra?.avereth;
        if (!r || !Array.isArray(r.events)) continue;
        records++; events += r.events.length;
        if (r.build) last = r.build;
        const s = r.events.find((e) => e?.t === 'campaign.started');
        if (s && !start) start = s.d?.engine_version || '?';
    }
    return { messages: msgs.length, records, events, start, last };
}
const rows = [];
const add = (src, text) => {
    const msgs = parse(text);
    if (!msgs || !msgs.length) return;
    const s = stat(msgs);
    if (s.records) rows.push({ src, ...s });
};
for (const file of walk(root)) {
    const rel = path.relative(root, file);
    try {
        if (/\.jsonl$/.test(file)) add(rel, fs.readFileSync(file, 'utf8'));
        else if (/\.jsonl\.gz$/.test(file)) add(rel, zlib.gunzipSync(fs.readFileSync(file)).toString('utf8'));
        else if (/\.(tar\.gz|tgz)$/.test(file)) {
            const members = execFileSync('tar', ['tzf', file], { maxBuffer: MAX }).toString().split('\n').filter((m) => /\.jsonl(\.gz)?$/.test(m));
            for (const m of members) {
                const buf = execFileSync('tar', ['xzOf', file, m], { maxBuffer: MAX });
                add(`${rel}::${m}`, /\.gz$/.test(m) ? zlib.gunzipSync(buf).toString('utf8') : buf.toString('utf8'));
            }
        } else if (/\.zip$/.test(file)) {
            const members = execFileSync('unzip', ['-Z1', file], { maxBuffer: MAX }).toString().split('\n').filter((m) => /\.jsonl(\.gz)?$/.test(m));
            for (const m of members) {
                const buf = execFileSync('unzip', ['-p', file, m], { maxBuffer: MAX });
                add(`${rel}::${m}`, /\.gz$/.test(m) ? zlib.gunzipSync(buf).toString('utf8') : buf.toString('utf8'));
            }
        }
    } catch (e) { console.error('skip', rel, String(e.message).slice(0, 120)); }
}
rows.sort((a, b) => b.records - a.records || b.events - a.events);
fs.writeFileSync(out, JSON.stringify(rows, null, 1));
console.log('chats with engine records:', rows.length);
for (const r of rows.slice(0, 45)) console.log(String(r.records).padStart(4), String(r.messages).padStart(4), String(r.events).padStart(6), (r.start || '-').padEnd(18), (r.last || '-').padEnd(18), r.src);
