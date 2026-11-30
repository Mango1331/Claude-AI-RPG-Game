// F2 overland: dead wolves on the droveway (archived 001-guild-warrior, fight end at message 201). 0..3 system actions,
// then a narrated turn; is any dead wolf named in the extractor request?
import { foldChat, clone, content, RT, send, loadJsonl, rec, outcomeOf } from './vlib.mjs';
const chat0 = loadJsonl('/home/user/Claude-AI-RPG-Game/testrun_10b/archiv/batch-20261103-103117Z/originals/001-guild-warrior.chat.jsonl.gz');
const END = Number(process.argv[2] || 201);
let cut = END + 1; while (cut < chat0.length && !chat0[cut].is_user) cut++;
const base = () => clone(chat0.slice(0, cut));
const s0 = foldChat(base()).state;
const dead = s0.scene.present.filter((id) => s0.entities[id]?.status === 'dead');
console.log(`cut at ${cut} (next player msg: ${JSON.stringify(String(chat0[cut]?.mes).slice(0, 80))}); turn ${s0.turn}; mode ${s0.mode}; at ${s0.scene.at}; dead here: ${dead.join(', ')}`);
const pack = Object.values(s0.objects).filter((o) => o.holder?.entity === 'pc');
console.log('pack:', pack.map((o) => `${o.id} x${o.qty}`).join(' | ').slice(0, 600));
console.log('equipment:', JSON.stringify(s0.entities.pc.sheet.equipment));
const SEQ = (process.argv[3] || '#unequip clothing|#equip simple_travelers_clothes|#rest 30').split('|');
for (let k = 0; k <= SEQ.length; k++) {
  const c = base(); const log = [];
  for (const cmd of SEQ.slice(0, k)) { const t = await send(c, cmd); log.push(`${cmd}: ${t.r.action}${t.err ? ' ERR ' + t.err.slice(0, 80) : ''} turn=${t.events.some((e) => e.t === 'turn.begun')}`); if (t.r.action !== 'panels') { c.push({ mes: 'He does so.', is_user: false, is_system: false, extra: {} }); RT.processReplyAny(c, c.length - 1, content, {}); try { await RT.runExtraction(c, c.length - 1, content, async () => JSON.stringify({ deltas: [] })); } catch {} } }
  await send(c, 'I look at the dead wolves.', { plan: JSON.stringify({ commands: [] }) });
  c.push({ mes: 'The two wolves lie dead in the trampled grass of the droveway, their grey coats dark with blood.', is_user: false, is_system: false, extra: {} });
  const id = c.length - 1; RT.processReplyAny(c, id, content, {});
  const req = RT.extractionRequest(c, id, content);
  const all = JSON.stringify(req?.messages || '');
  const named = dead.filter((d) => all.includes(d));
  const line = /RECENT DEAD[^\n]*/.exec(req?.catalog || '');
  console.log(`k=${k} [${log.join(' ; ')}] -> turn ${foldChat(c, id).state.turn}: dead ids named in request: ${named.length}/${dead.length}; ${line ? line[0].slice(0, 120) : '(no RECENT DEAD line)'}`);
}
