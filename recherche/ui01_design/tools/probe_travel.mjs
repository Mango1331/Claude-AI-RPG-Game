import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const [root, dir] = process.argv.slice(2);
const { engineAt } = await import(pathToFileURL(path.join(root, 'tools/replay/replay.mjs')).href);
const { host, content } = await engineAt(root);
const { travelOptions } = await import(pathToFileURL(path.join(root, 'src/v4/travel_options.js')).href);
for (const f of fs.readdirSync(dir).sort()) {
  const s = JSON.parse(fs.readFileSync(path.join(dir, f)));
  const st = host.foldChat(s.chat).state;
  const t = travelOptions(st, content);
  console.log('==', s.id, 'at', st.scene.at, t.blocked || '');
  for (const g of t.groups) console.log('  ', g.label + ':', g.options.map(o => `${o.label}${o.tags.length ? ' [' + o.tags.join(',') + ']' : ''}${o.disabled ? ' (' + o.disabled + ')' : ''}`).join(' | '));
}
