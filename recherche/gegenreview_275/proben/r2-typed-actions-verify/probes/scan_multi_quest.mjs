// How often real archived player turns put two turn-ins / give-ups / board reads into one message (free text), and how
// often a turn-in happens while 2+ guild contracts are active.
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { execSync } from 'node:child_process';
const ROOT = process.env.ROOT || '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/p275/avereth-engine';
const { rec, foldChat } = await import(`${ROOT}/src/host.js`);
const files = execSync(`find /home/user/Claude-AI-RPG-Game/testrun_10b \\( -name 'chat.jsonl' -o -name '*.chat.jsonl.gz' -o -name 'chat.jsonl.gz' \\)`).toString().trim().split('\n');
const out = { turns: 0, turnin_turns: 0, abandon_turns: 0, board_turns: 0, multi: [], turnin_with_2plus_active: 0 };
for (const f of files) {
  let raw = fs.readFileSync(f); if (f.endsWith('.gz')) raw = gunzipSync(raw);
  const chat = raw.toString('utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).slice(1);
  for (let i = 0; i < chat.length; i++) {
    const r = rec(chat[i]); if (!r) continue;
    const ci = r.events.find((e) => e.t === 'cmd.interpreted'); if (!ci) continue;
    out.turns++;
    const cs = ci.d.commands || [];
    const n = (t) => cs.filter((c) => c.type === t).length;
    if (n('quest.turn_in')) out.turnin_turns++;
    if (n('quest.abandon')) out.abandon_turns++;
    if (n('board.read')) out.board_turns++;
    if (n('quest.turn_in') > 1 || n('quest.abandon') > 1 || n('board.read') > 1) out.multi.push({ file: f.replace('/home/user/Claude-AI-RPG-Game/testrun_10b/', ''), i, types: cs.map((c) => c.type + (c.quest ? ':' + c.quest : '') + (c.rank ? ':' + c.rank : '')).join(' | '), mes: String(chat[i].mes).slice(0, 140) });
    if (n('quest.turn_in')) {
      const s = foldChat(chat.slice(0, i)).state;
      const act = Object.values(s?.quests || {}).filter((q) => q.kind === 'guild_contract' && q.status === 'active').length;
      if (act >= 2) out.turnin_with_2plus_active++;
    }
  }
}
console.log(JSON.stringify(out, null, 1));
