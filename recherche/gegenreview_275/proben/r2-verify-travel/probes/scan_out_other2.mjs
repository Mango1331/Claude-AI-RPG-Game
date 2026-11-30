import fs from 'node:fs'; import zlib from 'node:zlib'; import path from 'node:path';
const base = '/home/user/Claude-AI-RPG-Game/testrun_10b';
const files = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/chat[^/]*\.jsonl(\.gz)?$/i.test(e.name) || /ORIGINAL_CHAT[^/]*\.jsonl$/.test(e.name)) files.push(p); } })(base);
const ROOM = /^(loc\.[a-z0-9_]+)\.l\d+_s\d+$/;
let chats = 0, inside = 0, gosFromInside = 0, toOtherRoot = 0, toOutside = 0, multiDungeonChats = 0; const ex = [];
for (const f of files) {
  let t; try { t = /\.gz$/.test(f) ? zlib.gunzipSync(fs.readFileSync(f)).toString('utf8') : fs.readFileSync(f, 'utf8'); } catch { continue; }
  const msgs = t.split('\n').filter((l) => l.trim()).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter((m) => m && typeof m === 'object' && 'mes' in m);
  if (!msgs.length) continue; chats++;
  const roots = new Set(); for (const m of msgs) for (const e of m.extra?.avereth?.events || []) { const s = JSON.stringify(e); for (const x of s.matchAll(/"(loc\.[a-z0-9_]+)\.l\d+_s\d+"/g)) roots.add(x[1]); }
  if (roots.size > 1) multiDungeonChats++;
  let at = null;
  for (let i = 0; i < msgs.length; i++) {
    const m = msgs[i], r = m.extra?.avereth;
    if (m.is_user && at && ROOM.test(at)) {
      inside++; const cur = ROOM.exec(at)[1];
      const o = r?.events?.findLast?.((e) => e.t === 'outcome.recorded')?.d?.outcome;
      for (const g of o?.auth?.gos || []) { gosFromInside++; const to = typeof g.to === 'string' ? g.to : null; if (!to) continue;
        if (roots.has(to) && to !== cur) { toOtherRoot++; if (ex.length < 10) ex.push(`${path.relative(base, f)} #${i} ${at} -> ${to} ${JSON.stringify(String(m.mes).slice(0, 80))}`); }
        else if (!to.startsWith(cur)) toOutside++; }
    }
    for (const e of r?.events || []) if (e.t === 'scene.moved' && e.d?.at) at = e.d.at;
  }
}
console.log(JSON.stringify({ chats, multiDungeonChats, playerTurnsInsideRoom: inside, gosFromInside, toOutside, toOtherRoot }));
for (const e of ex) console.log(e);
