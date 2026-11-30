// qpt F2 frequency: GOs from outside a Dungeon to the Dungeon itself (its root); where the reply put him.
import fs from 'node:fs'; import zlib from 'node:zlib'; import path from 'node:path';
const base = '/home/user/Claude-AI-RPG-Game/testrun_10b';
const files = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/chat[^/]*\.jsonl(\.gz)?$/i.test(e.name) || /ORIGINAL_CHAT[^/]*\.jsonl$/.test(e.name)) files.push(p); } })(base);
const tot = { all: { gos: 0, inside: 0, gate: 0, else: 0 }, user: { gos: 0, inside: 0, gate: 0, else: 0 } }; const ex = [];
for (const f of files) {
  let t; try { t = /\.gz$/.test(f) ? zlib.gunzipSync(fs.readFileSync(f)).toString('utf8') : fs.readFileSync(f, 'utf8'); } catch { continue; }
  const msgs = t.split('\n').filter((l) => l.trim()).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter((m) => m && typeof m === 'object' && 'mes' in m);
  const user = /\/user[-0-9]|\/user\d/.test(f);
  let at = null; const atBefore = [];
  for (let i = 0; i < msgs.length; i++) { atBefore[i] = at; for (const e of msgs[i].extra?.avereth?.events || []) if (e.t === 'scene.moved' && e.d?.at) at = e.d.at; }
  atBefore.push(at);
  for (let i = 0; i < msgs.length; i++) {
    const m = msgs[i]; if (!m.is_user) continue;
    const o = m.extra?.avereth?.events?.findLast?.((e) => e.t === 'outcome.recorded')?.d?.outcome;
    const here = atBefore[i]; if (!here) continue;
    for (const g of o?.auth?.gos || []) {
      const root = g.enter?.root; if (!root || g.to !== root) continue;           // a GO naming the Dungeon itself
      if (here === root || here.startsWith(root + '.')) continue;                 // from outside only
      if (g.way_in || g.enter?.gate) continue;                                     // the gate form ends at the gate
      let j = i + 1; while (j < msgs.length && !msgs[j].is_user) j++;
      const after = atBefore[j];
      const where = after?.startsWith(root + '.') ? 'inside' : after === root ? 'gate' : 'else';
      for (const k of user ? ['all', 'user'] : ['all']) { tot[k].gos++; tot[k][where]++; }
      if (where === 'inside' && ex.length < 30) ex.push(`${user ? 'USER ' : ''}${path.relative(base, f)} #${i} ${JSON.stringify(String(m.mes).slice(0, 70))} -> ${after}`);
    }
  }
}
console.log(JSON.stringify(tot));
for (const e of ex) console.log(e);
