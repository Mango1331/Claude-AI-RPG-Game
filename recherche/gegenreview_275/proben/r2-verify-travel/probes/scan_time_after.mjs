// d9 F3 precondition: archived replies to a turn with an authorized GO; reports with an arrive, with >= 2 arrives, and with
// a travel time delta AFTER the last arrive.
import fs from 'node:fs'; import zlib from 'node:zlib'; import path from 'node:path';
const base = '/home/user/Claude-AI-RPG-Game/testrun_10b';
const files = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/chat[^/]*\.jsonl(\.gz)?$/i.test(e.name) || /ORIGINAL_CHAT[^/]*\.jsonl$/.test(e.name)) files.push(p); } })(base);
let replies = 0, withArrive = 0, twoArrives = 0, timeAfter = 0, timeAfterOneArrive = 0;
for (const f of files) {
  let t; try { t = /\.gz$/.test(f) ? zlib.gunzipSync(fs.readFileSync(f)).toString('utf8') : fs.readFileSync(f, 'utf8'); } catch { continue; }
  const msgs = t.split('\n').filter((l) => l.trim()).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter((m) => m && typeof m === 'object' && 'mes' in m);
  for (let i = 1; i < msgs.length; i++) {
    const m = msgs[i]; if (m.is_user) continue;
    let u = i - 1; while (u >= 0 && !msgs[u].is_user) u--; if (u < 0) continue;
    const o = msgs[u].extra?.avereth?.events?.findLast?.((e) => e.t === 'outcome.recorded')?.d?.outcome;
    if (!(o?.auth?.gos || []).length) continue;
    const d = m.extra?.avereth?.extraction?.raw?.deltas; if (!Array.isArray(d)) continue;
    replies++;
    const arrives = d.filter((x) => x.type === 'arrive'); if (!arrives.length) continue;
    withArrive++; if (arrives.length >= 2) twoArrives++;
    const lastSeq = Math.max(...arrives.map((x) => Number(x.seq) || 0));
    if (d.some((x) => x.type === 'time' && (x.during === 'travel' || x.during == null) && (Number(x.seq) || 0) > lastSeq)) { timeAfter++; if (arrives.length === 1) timeAfterOneArrive++; }
  }
}
console.log(JSON.stringify({ travelReplies: replies, withArrive, twoOrMoreArrives: twoArrives, travelTimeAfterLastArrive: timeAfter, ofWhichOneArrive: timeAfterOneArrive }));
