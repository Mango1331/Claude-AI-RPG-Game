// d9 F4 frequency: GOs from inside a Dungeon room to outside; where the reply left him; how the next player turn was read.
import fs from 'node:fs'; import zlib from 'node:zlib'; import path from 'node:path';
const base = '/home/user/Claude-AI-RPG-Game/testrun_10b';
const files = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/chat[^/]*\.jsonl(\.gz)?$/i.test(e.name) || /ORIGINAL_CHAT[^/]*\.jsonl$/.test(e.name)) files.push(p); } })(base);
const ROOM = /^(loc\.[a-z0-9_]+)\.l\d+_s\d+$/;
let walkouts = 0, endedInside = 0, continueInside = 0, contAll = 0; const ex = [];
for (const f of files) {
  let t; try { t = /\.gz$/.test(f) ? zlib.gunzipSync(fs.readFileSync(f)).toString('utf8') : fs.readFileSync(f, 'utf8'); } catch { continue; }
  const msgs = t.split('\n').filter((l) => l.trim()).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter((m) => m && typeof m === 'object' && 'mes' in m);
  let at = null;
  const atBefore = [];
  for (let i = 0; i < msgs.length; i++) { atBefore[i] = at; for (const e of msgs[i].extra?.avereth?.events || []) if (e.t === 'scene.moved' && e.d?.at) at = e.d.at; }
  atBefore.push(at);
  for (let i = 0; i < msgs.length; i++) {
    const m = msgs[i]; if (!m.is_user) continue;
    const o = m.extra?.avereth?.events?.findLast?.((e) => e.t === 'outcome.recorded')?.d?.outcome;
    const cmds = m.extra?.avereth?.events?.find?.((e) => e.t === 'cmd.interpreted')?.d?.commands || [];
    if (cmds.some((c) => c.type === 'journey.continue') && o?.resolutions?.some((r) => r.type === 'journey.continue' && r.status === 'authorized')) { contAll++; if (atBefore[i] && ROOM.test(atBefore[i])) continueInside++; }
    const here = atBefore[i];
    if (!here || !ROOM.test(here)) continue;
    const root = ROOM.exec(here)[1];
    const g = (o?.auth?.gos || []).find((g) => typeof g.to === 'string' && !g.to.startsWith(root));
    if (!g) continue;
    walkouts++;
    let j = i + 1; while (j < msgs.length && !msgs[j].is_user) j++;
    const after = atBefore[j];
    if (after && after.startsWith(root + '.')) { endedInside++; const nxt = msgs[j]; const nc = nxt?.extra?.avereth?.events?.find?.((e) => e.t === 'cmd.interpreted')?.d?.commands || [];
      ex.push(`${path.relative(base, f)} #${i} ${here.split('.').at(-1)} -> GO ${g.to} ended at ${after.split('.').at(-1)}; next #${j}: ${JSON.stringify(String(nxt?.mes || '').slice(0, 70))} cmds=${nc.map((c) => c.type).join(',')}`); }
  }
}
console.log(JSON.stringify({ walkoutsFromRoom: walkouts, replyEndedStillInside: endedInside, journeyContinueAuthorizedAll: contAll, journeyContinueFromInsideRoom: continueInside }));
for (const e of ex) console.log(e);
