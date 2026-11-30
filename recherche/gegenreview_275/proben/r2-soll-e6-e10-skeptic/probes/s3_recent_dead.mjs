// Rows #40/#46/#52/#58 (GPR5 "nachgelagerte Welt- und Wachstumsverarbeitung" per new system action): does a run of
// one-click system actions after a fight change what the next world reading (extractor) is told?
// U20@25: the skeleton fight just won (3 dead here, turn 12). k system actions, then one narrated free-text turn and its
// reply; the extractor request of that reply is built and searched for the RECENT DEAD line.
import { ROOT, content, U20, foldChat, rec, RT, system, planned } from './h.mjs';
const SYS = ['#unequip weapon', '#drop obj.loot.restless_skeleton.dust.f', '#take obj.loot.restless_skeleton.dust.f', '#equip starter_arcane_staff_r2'];
for (let k = 0; k <= 4; k++) {
  const chat = structuredClone(U20.chat.slice(0, 25));
  const res = [];
  for (const cmd of SYS.slice(0, k)) {
    const { r, calls } = await system(chat, cmd);
    const ev = rec(chat.at(-1))?.events || [];
    res.push(`${cmd} -> ${r?.action || r?.kind || '?'} turn ${foldChat(chat).state.turn} calls ${calls.length} ${ev.filter((e) => e.t === 'cmd.resolved').map((e) => e.d.status).join(',')}`);
    chat.push({ mes: '```\n[SYSTEM]\n```', is_user: false, is_system: true, extra: {} }); // the System panel line (is_system)
  }
  const { r } = await planned(chat, [], 'I look over the scattered bones on the floor.');
  const u = chat.length - 1;
  chat.push({ mes: 'He looked over the scattered bones of the three skeletons he had just destroyed; nothing stirred.', is_user: false, is_system: false, extra: {} });
  const p = await RT.processReplyAny(chat, chat.length - 1, content, {});
  const req = RT.extractionRequest(chat, chat.length - 1, content);
  const text = JSON.stringify(req?.messages || '');
  const m = text.match(/RECENT DEAD[^\\]*/);
  console.log(`k=${k}`, JSON.stringify({ steps: res, narrated: r?.action, turn_of_narrated: foldChat(chat, u + 1).state.turn, request: !!req, recentDead: m ? m[0].slice(0, 140) : null }));
}
