import fs from 'node:fs'; import zlib from 'node:zlib';
import { sections } from './sections.mjs';
const t = JSON.parse(zlib.gunzipSync(fs.readFileSync('turns_f4.json.gz')));
let changed = 0, other = 0, removed = 0, added = 0, addedEp = 0; const ex = [];
for (const r of t) {
  if (r.alt === r.next) continue;
  const A = sections(r.alt), N = sections(r.next);
  const nonRel = (S) => S.filter((s) => s.head !== 'RELEVANT').map((s) => s.text).join('\n\n');
  if (nonRel(A) !== nonRel(N)) other++;
  const la = (A.find((s) => s.head === 'RELEVANT')?.text || '').split('\n').slice(1), ln = (N.find((s) => s.head === 'RELEVANT')?.text || '').split('\n').slice(1);
  const gone = la.filter((l) => !ln.includes(l)), come = ln.filter((l) => !la.includes(l));
  changed++; removed += gone.length; added += come.length; addedEp += come.filter((l) => /^- \[Day/.test(l)).length;
  if (ex.length < 14) ex.push(`${r.k}/${r.step.split('/')[1]} input: ${r.narrator.messages.filter((m) => m.role === 'user').at(-1).content.slice(0, 80)}\n  - ${gone.map((l) => l.slice(0, 150)).join('\n  - ')}\n  + ${come.map((l) => l.slice(0, 200)).join('\n  + ')}`);
}
console.log({ turns: t.length, changed, otherSectionsChanged: other, removed, added, addedEpisodes: addedEp });
console.log(ex.join('\n'));
