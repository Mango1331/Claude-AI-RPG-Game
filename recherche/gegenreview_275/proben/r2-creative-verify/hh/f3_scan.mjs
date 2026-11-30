// r2-creative-verify F3: archive scan (own code). Replies whose reported arrival was refused (no_go, no scene.moved),
// and what the player sent next: free text directly (grounded on .270/.275), or '#' lines first and then free text
// (the grounding is dropped). Duplicate chat files (same content) are counted once.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto';
import { pathToFileURL } from 'node:url';
const ENGINE = process.env.AV_ENGINE;
const { messageEvents, rec } = await import(pathToFileURL(path.join(ENGINE, 'src/host.js')).href);
const root = process.argv[2];
function* walk(dir) { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) yield* walk(p); else if (e.isFile()) yield p; } }
const seen = new Set();
let files = 0, dup = 0, replies = 0, refused = 0, nextFree = 0, nextHash = 0, hashThenFree = 0, chats = new Set();
const cmdCounts = {}; const examples = [];
for (const f of walk(root)) {
    if (!/\.jsonl(\.gz)?$/.test(f)) continue;
    let buf; try { buf = fs.readFileSync(f); if (/\.gz$/.test(f)) buf = zlib.gunzipSync(buf); } catch { continue; }
    const h = crypto.createHash('sha1').update(buf).digest('hex');
    if (seen.has(h)) { dup++; continue; } seen.add(h); files++;
    const msgs = []; for (const line of buf.toString('utf8').split('\n')) { if (!line.trim()) continue; try { const o = JSON.parse(line); if (o && 'mes' in o) msgs.push(o); } catch {} }
    for (let i = 0; i < msgs.length; i++) {
        const m = msgs[i], r = rec(m);
        if (m.is_user || m.is_system || m.avereth_inactive || !r?.text_hash || r.extraction?.status !== 'applied') continue;
        replies++;
        const ev = messageEvents(m);
        if (ev.some((e) => e.t === 'scene.moved')) continue;
        if (!ev.some((e) => e.t === 'delta.rejected' && e.d.rule === 'no_go' && e.d.item?.type === 'arrive')) continue;
        refused++; chats.add(h);
        // the player messages after this reply up to the next narrated reply
        let j = i + 1, hashes = [];
        for (; j < msgs.length; j++) {
            const x = msgs[j];
            if (x.avereth_inactive) continue;
            if (x.is_user && /^\s*#/.test(x.mes)) { hashes.push(x.mes.trim().split(/\s+/)[0]); continue; }
            if (x.is_user) break;
            if (!x.is_system) { j = -1; break; } // a narrated reply without a free-text input between
        }
        const nextIsFree = j > 0 && j < msgs.length && msgs[j].is_user;
        if (!hashes.length && nextIsFree) nextFree++;
        if (hashes.length) { nextHash++; for (const c of hashes) cmdCounts[c] = (cmdCounts[c] || 0) + 1; }
        if (hashes.length && nextIsFree) { hashThenFree++; if (examples.length < 12) examples.push(`${path.relative(root, f)} @${i}: ${hashes.join(' ')} -> ${JSON.stringify(msgs[j].mes.slice(0, 50))}`); }
    }
}
console.log(JSON.stringify({ files, duplicateFiles: dup, replies, refusedArrivalReplies: refused, chatsWithSuch: chats.size, nextFreeDirect: nextFree, nextHashLines: nextHash, hashLinesThenFreeText: hashThenFree, cmdCounts }, null, 1));
console.log(examples.join('\n'));
