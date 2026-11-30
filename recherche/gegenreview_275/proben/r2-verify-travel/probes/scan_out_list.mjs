import fs from 'node:fs'; import zlib from 'node:zlib'; import path from 'node:path';
const base = '/home/user/Claude-AI-RPG-Game/testrun_10b';
const files = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/chat[^/]*\.jsonl(\.gz)?$/i.test(e.name) || /ORIGINAL_CHAT[^/]*\.jsonl$/.test(e.name)) files.push(p); } })(base);
const ROOM = /^(loc\.[a-z0-9_]+)\.l\d+_s\d+$/;
const tally = {};
for (const f of files) {
  let t; try { t = /\.gz$/.test(f) ? zlib.gunzipSync(fs.readFileSync(f)).toString('utf8') : fs.readFileSync(f, 'utf8'); } catch { continue; }
  const msgs = t.split('\n').filter((l) => l.trim()).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter((m) => m && typeof m === 'object' && 'mes' in m);
  let at = null;
  for (let i = 0; i < msgs.length; i++) {
    const m = msgs[i], r = m.extra?.avereth;
    if (m.is_user && at && ROOM.test(at)) {
      const cur = ROOM.exec(at)[1];
      const o = r?.events?.findLast?.((e) => e.t === 'outcome.recorded')?.d?.outcome;
      for (const g of o?.auth?.gos || []) { const to = typeof g.to === 'string' ? g.to : null; if (!to || to.startsWith(cur)) continue;
        const k = `${to} mode=${g.mode} enterRoot=${g.enter?.root || '-'}`; tally[k] = (tally[k] || 0) + 1; }
    }
    for (const e of r?.events || []) if (e.t === 'scene.moved' && e.d?.at) at = e.d.at;
  }
}
for (const [k, v] of Object.entries(tally).sort((a, b) => b[1] - a[1])) console.log(v, k);
