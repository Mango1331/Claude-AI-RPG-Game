// F2 verification: RECENT DEAD in the extractor's real request after k system actions (own probe).
import { U20, foldChat, rec, clone, content, RT, send, outcomeOf } from './vlib.mjs';
const PLAN_EMPTY = JSON.stringify({ commands: [] });
async function narrated(chat, say = 'I look around the crypt.', reply = 'Alaric looks over the crypt. The broken bones of the three skeletons lie scattered across the flagstones where they fell.') {
  const t = await send(chat, say, { plan: PLAN_EMPTY, forge: '{}', forge_repair: '{}' });
  if (t.err) return { err: t.err };
  chat.push({ mes: reply, is_user: false, is_system: false, extra: {} });
  const id = chat.length - 1;
  RT.processReplyAny(chat, id, content, {});
  const req = RT.extractionRequest(chat, id, content);
  const m = /RECENT DEAD[^\n]*/.exec(req?.catalog || '');
  const st = foldChat(chat, id).state;
  // mark the reply as extracted with no deltas so the next turn can proceed (as a finished world reading)
  try { await RT.runExtraction(chat, id, content, async () => JSON.stringify({ deltas: [], scene: { at: st.scene.at } })); } catch (e) {}
  return { turn: st.turn, calls: t.calls.join(','), line: m ? m[0].slice(0, 160) : '(no RECENT DEAD line)', hasReq: !!req };
}
const base = () => clone(U20.slice(0, 25));
const s0 = foldChat(base()).state;
console.log(`U20@24: turn ${s0.turn}, mode ${s0.mode}, dead here: ${s0.scene.present.filter((id) => s0.entities[id]?.status === 'dead').length}`);
const SEQS = {
  A: ['#take obj.t20.rusted_old_sword', '#drop obj.loot.restless_skeleton.dust.f 1', '#unequip weapon', '#equip starter_arcane_staff_r2'],
  B: ['#rest 30', '#rest 30', '#rest 30', '#rest 30'],
};
for (const [name, seq] of Object.entries(SEQS)) {
  for (let k = 0; k <= 4; k++) {
    const c = base();
    const log = [];
    for (const cmd of seq.slice(0, k)) { const t = await send(c, cmd); const o = outcomeOf(t.events); log.push(`${cmd} -> ${t.r.action}${t.err ? ' ERR ' + t.err : ''} turn.begun=${t.events.some((e) => e.t === 'turn.begun')} calls=${t.calls.length}${o?.auth?.pulse?.open ? ' (window OPEN: told)' : ''}`); if (t.r.action !== 'panels') { c.push({ mes: 'He rests.', is_user: false, is_system: false, extra: {} }); RT.processReplyAny(c, c.length - 1, content, {}); try { await RT.runExtraction(c, c.length - 1, content, async () => JSON.stringify({ deltas: [] })); } catch (e) {} } }
    const r = await narrated(c);
    console.log(`[${name}] k=${k} ${log.join(' ; ')}\n      -> narrated turn ${r.turn} (calls ${r.calls}${r.err ? ' ERR ' + r.err : ''}): ${r.line}`);
  }
}
// free text only: four narrated turns in a row, each extraction checked
{
  const c = base();
  for (let k = 1; k <= 4; k++) { const r = await narrated(c, `I look around the crypt (${k}).`); console.log(`[free text] narrated turn #${k} -> turn ${r.turn}: ${r.line}`); }
}
