// lists archived chats available for the scan
import fs from 'node:fs';
import path from 'node:path';
const root = '/home/user/Claude-AI-RPG-Game/testrun_10b';
const out = [];
function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (/chat\.jsonl(\.gz)?$/.test(e.name)) out.push([p, fs.statSync(p).size]);
  }
}
walk(root);
out.sort((a, b) => b[1] - a[1]);
console.log(out.length);
for (const [p, s] of out.slice(0, 60)) console.log(s, p.replace(root + '/', ''));
