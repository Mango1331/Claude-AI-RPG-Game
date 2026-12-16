import fs from 'node:fs';
import { foldChat } from '/home/user/a0/avereth-engine/src/host.js';
import { truth } from '/home/user/a0/avereth-engine/src/knowledge.js';
import { settlementOf } from '/home/user/a0/avereth-engine/src/v4/domain.js';
for (const f of process.argv.slice(2)) {
  const chat = fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).slice(1).map(l => JSON.parse(l));
  const { state: s, failures } = foldChat(chat);
  const npcs = Object.values(s.entities).filter(e => e.kind === 'npc');
  const head = (x) => String(x || '').toLowerCase().split(/\s+(?:of|at|in|on|from|with)\s+/)[0].trim().split(/\s+/).at(-1);
  const groups = new Map();
  for (const e of npcs) {
    const role = truth(s, e.id, 'occupation')[0]?.o || e.descriptors?.[0];
    const where = e.home || e.at;
    const town = where ? (settlementOf(s, where) || where) : null;
    const k = head(role) + '@' + town;
    (groups.get(k) || groups.set(k, []).get(k)).push(`${e.id}${e.name ? '(' + e.name + ')' : ''}[home=${e.home || '-'} at=${e.at || '-'}]`);
  }
  const d = [...groups.entries()].filter(([k, v]) => v.length > 1 && !k.startsWith('undefined'));
  console.log('\n' + f.split('/').slice(-3).join('/'), 'turn', s.turn, 'npcs', npcs.length, 'failures', failures.length, 'same role+town groups', d.length);
  for (const [k, v] of d) console.log('  ', k, v.join(' | '));
}
