// q4b: are the class-choice states of the scenarios distinct campaigns or shared prefixes? (de-duplicate q4's count)
import { SC, U20, foldChat, out } from './lib.mjs';
import { createHash } from 'node:crypto';
const h = (x) => createHash('sha1').update(JSON.stringify(x)).digest('hex').slice(0, 10);
const seen = new Map();
for (const [id, chat] of [...Object.entries(SC).map(([k, v]) => [k, v.chat]), ['U20', U20]]) {
  for (let i = 3; i <= chat.length; i++) {
    let s; try { s = foldChat(chat, i).state; } catch { continue; }
    if (!s?.entities?.pc?.sheet || s.mode !== 'story' || s.encounter || s.pending_combat?.length || chat[i - 1]?.is_user) continue;
    if (!(s.decisions || []).some((d) => d.kind === 'class' && d.state !== 'closed')) continue;
    const key = h(chat.slice(0, i).map((m) => [m.mes, m.is_user]));
    if (!seen.has(key)) seen.set(key, []);
    seen.get(key).push(`${id}@${i}`);
  }
}
out('distinct states', seen.size, '');
out('states at 35', JSON.stringify([...seen.values()].filter((v) => v.some((x) => x.endsWith('@35')))));
out('campaign seeds', JSON.stringify(Object.fromEntries(Object.entries(SC).map(([k, v]) => [k, v.chat[0]?.extra?.avereth?.events?.find((e) => e.t === 'campaign.started')?.d?.seed ?? null]))));
