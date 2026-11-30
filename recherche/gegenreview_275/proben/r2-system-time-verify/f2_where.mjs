// Is the dead skeleton named anywhere else in the extractor request after 3 system actions?
import { U20, foldChat, clone, content, RT, send } from './vlib.mjs';
async function req(chat) {
  await send(chat, 'I look around the crypt.', { plan: JSON.stringify({ commands: [] }) });
  chat.push({ mes: 'Alaric looks over the crypt. The broken bones of the three skeletons lie scattered across the flagstones where they fell.', is_user: false, is_system: false, extra: {} });
  const id = chat.length - 1; RT.processReplyAny(chat, id, content, {});
  return RT.extractionRequest(chat, id, content);
}
for (const k of [0, 3]) {
  const c = clone(U20.slice(0, 25));
  for (const cmd of ['#take obj.t20.rusted_old_sword', '#drop obj.loot.restless_skeleton.dust.f 1', '#unequip weapon'].slice(0, k)) await send(c, cmd);
  const r = await req(c);
  const all = JSON.stringify(r.messages);
  const hits = [...all.matchAll(/mon\.old_crown_catacombs_c1_l1_e1_\d|Restless Skeleton [ABC]|skeleton/gi)].map((m) => m[0]);
  const counts = hits.reduce((a, h) => (a[h] = (a[h] || 0) + 1, a), {});
  console.log(`k=${k}: request ${all.length} chars; mentions: ${JSON.stringify(counts)}`);
  for (const m of all.matchAll(/.{0,140}(?:mon\.old_crown_catacombs_c1_l1_e1_1|Restless Skeleton [ABC]|[Ss]keleton).{0,80}/g)) console.log('   ', m[0].replace(/\\n/g, ' | '));
}
