// A4/K4: what a dead PC can still do. Usage: node dead_survey.mjs <engineDir>
// State: s10_charakter at 83 (story, 10 free points, offers) made dead by the two events the e7 test uses.
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
const E = path.resolve(process.argv[2]);
const FX = '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/head/avereth-engine/tests/ui/fixtures/scenarios.json.gz';
const imp = (p) => import(path.join(E, p));
const { loadProductContent } = await imp('tests/helpers.js');
const { prepareGenerationAsync } = await imp('src/v4/runtime.js');
const { foldChat, rec } = await imp('src/host.js');
const { actionPrefix, validateActionSelection } = await imp('src/action_input.js');
const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(FX))).scenarios;
const base = structuredClone(SC.s10_charakter.chat.slice(0, 83));
base.at(-1).extra.avereth.events.splice(-1, 0, { t: 'resource.changed', d: { id: 'pc', resource: 'hp', value: 0 } }, { t: 'entity.status', d: { id: 'pc', status: 'dead' } });
const s = foldChat(base).state;
console.log('state: mode', s.mode, 'pc', s.entities.pc.status, 'hp', s.entities.pc.sheet.hp, 'free', s.entities.pc.sheet.free_points, 'at', s.scene.at, 'present', s.scene.present.length);
const npc = s.scene.present.find((id) => id !== 'pc' && s.entities[id]?.kind === 'npc');
const item = Object.values(s.objects).find((o) => o.holder?.entity === 'pc' && o.kind !== 'document')?.id;
const cmds = ['#status', '#audit', '#journal', `#npc ${s.entities[npc]?.name || npc}`, '#log', '#help', '#bag', '#quests', '#class',
  '#assign INT 1', '#rest 60', '#rest until dawn', `#use ${item}`, `#drop ${item}`, '#unequip weapon', `#party invite ${npc}`, '#go loc.alderwatch.guild_hall', 'I look around the room.'];
for (const cmd of cmds) {
  const c = structuredClone(base);
  c.push({ mes: cmd, is_user: true, is_system: false, extra: {} });
  const calls = [];
  let r, err = null;
  try { r = await prepareGenerationAsync(c, content, { type: 'normal', llm: async ({ purpose }) => { calls.push(purpose); throw new Error('no model'); } }); } catch (e) { err = e.message; }
  const R = rec(c.at(-1));
  const ev = (R?.events || []).map((e) => e.t).filter((t) => !['turn.begun', 'cmd.interpreted', 'cmd.resolved', 'outcome.recorded', 'intent.set'].includes(t));
  const after = foldChat(c).state;
  const panel = (r?.panels || R?.command?.panels || []).join(' | ').replace(/\s+/g, ' ').slice(0, 110);
  console.log(`${cmd.padEnd(34)} action=${r?.action ?? '-'} err=${err ?? R?.action_error ?? '-'} calls=${JSON.stringify(calls)} events=${JSON.stringify(ev)} free=${after.entities.pc.sheet.free_points} INT=${after.entities.pc.sheet.stats.INT} panel=${panel}`);
}
for (const sel of [{ kind: 'train', learn: 'STR', minutes: 60 }, { kind: 'board.read' }, { kind: 'development.accept', offer: 'class.e.arcane' }])
  console.log('typed', sel.kind, JSON.stringify(validateActionSelection({ id: 'x', ...sel }, s, content)).slice(0, 120));
