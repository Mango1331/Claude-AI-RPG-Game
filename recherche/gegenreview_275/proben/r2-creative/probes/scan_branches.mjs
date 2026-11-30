// Scan archived chats for revision branches: inactive messages followed by active ones (interleaving), edits, unplayed.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
const root = process.argv[2];
function* walk(dir) { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) yield* walk(p); else if (e.isFile()) yield p; } }
const rows = [];
for (const f of walk(root)) {
  if (!/\.jsonl(\.gz)?$/.test(f)) continue;
  let text; try { text = /\.gz$/.test(f) ? zlib.gunzipSync(fs.readFileSync(f)).toString('utf8') : fs.readFileSync(f, 'utf8'); } catch { continue; }
  const msgs = []; let ok = true;
  for (const line of text.split('\n')) { if (!line.trim()) continue; try { const o = JSON.parse(line); if (o && 'mes' in o) msgs.push(o); } catch { ok = false; break; } }
  if (!ok || !msgs.length || !msgs.some(m => m.extra?.avereth)) continue;
  const inactive = msgs.map((m, i) => m.avereth_inactive ? i : -1).filter(i => i >= 0);
  const interleaved = inactive.filter(i => msgs.slice(i + 1).some(m => !m.avereth_inactive));
  const inactiveUserThenActiveReply = [];
  for (let u = 0; u < msgs.length; u++) {
    const m = msgs[u]; if (!m.is_user || m.avereth_inactive) continue;
    const r = msgs.findIndex((x, i) => i > u && !x.is_user && !x.avereth_inactive);
    if (r < 0) continue;
    if (msgs.slice(u + 1, r).some(x => x.is_user && x.avereth_inactive) && !msgs.slice(u + 1, r).some(x => x.is_user && !x.avereth_inactive)) inactiveUserThenActiveReply.push([u, r]);
  }
  const edits = msgs.filter(m => m.avereth_edits?.length).length;
  const unplayed = msgs.filter(m => m.avereth_unplayed).length;
  const parents = msgs.filter(m => m.avereth_parent || m.extra?.avereth_reply_parent).length;
  if (inactive.length || edits || unplayed || parents) rows.push({ f: path.relative(root, f), n: msgs.length, inactive: inactive.length, interleaved: interleaved.length, gap: inactiveUserThenActiveReply, edits, unplayed, parents });
}
console.log(JSON.stringify(rows, null, 1));
console.log('files with branches', rows.length, 'with inactive-user gaps', rows.filter(r => r.gap.length).length);
