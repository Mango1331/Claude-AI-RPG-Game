// Archive loader: the 8 scenario chats, User20 and every testrun_10b chat export (JSONL, first line a header).
import fs from 'node:fs'; import path from 'node:path'; import { gunzipSync } from 'node:zlib';
import { SC, U20 } from './h.mjs';
export function archive() {
  const out = Object.entries(SC).map(([k, v]) => [k, v.chat]);
  out.push(['user20', U20.chat]);
  const root = '/home/user/Claude-AI-RPG-Game/testrun_10b';
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
  for (const f of walk(root).filter((f) => /chat\.jsonl(\.gz)?$/.test(f))) {
    try {
      const raw = f.endsWith('.gz') ? gunzipSync(fs.readFileSync(f)).toString('utf8') : fs.readFileSync(f, 'utf8');
      const chat = raw.split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l)).filter((m) => 'mes' in m);
      out.push([path.relative(root, f), chat]);
    } catch (e) { out.push([path.relative(root, f) + ' (unreadable: ' + e.message + ')', []]); }
  }
  return out;
}
