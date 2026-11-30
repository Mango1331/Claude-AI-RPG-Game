// With the PULSE window forced open (rules.pulse.force, test hook): does a system rest beside held foes get told?
import { foldChat, clone, content, send, loadJsonl, mins, pulseOf } from './vlib.mjs';
const chat0 = loadJsonl('/home/user/Claude-AI-RPG-Game/testrun_10b/archiv/batch-20261103-103117Z/originals/001-guild-warrior.chat.jsonl.gz');
const saved = content.rules.pulse.force;
for (const force of [null, { open: true }, { open: true, kind: 'danger' }]) {
  content.rules.pulse.force = force;
  for (const [at, cmd] of [[188, '#rest 480'], [188, '#rest 60'], [201, '#rest 60']]) {
    const c = clone(chat0.slice(0, at + 1)); if (at === 201) { let k = at + 1; while (k < chat0.length && !chat0[k].is_user) k++; c.length = 0; c.push(...clone(chat0.slice(0, k))); }
    const t = await send(c, cmd);
    console.log(`force ${JSON.stringify(force)} @${at} ${cmd}: ${t.r.action} | +${mins(t.events)} min | PULSE ${pulseOf(t.events)}`);
  }
}
content.rules.pulse.force = saved;
