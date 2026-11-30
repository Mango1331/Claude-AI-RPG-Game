// q6 (GPR5 Zugzähler): two free system actions before a rest change the PULSE draw of that rest (the roll key is
// seed|turn|tag, src/v4/pulse.js:68). Compares "#rest 60" directly with "#drop x", "#take x", "#rest 60" on archived states.
import { content, SC, U20, foldChat, system, events, outcome, out } from './lib.mjs';
let n = 0, differ = 0, flips = 0;
for (const [id, chat] of [['s01_stadt', SC.s01_stadt.chat], ['s07_kampf', SC.s07_kampf.chat], ['s09_party', SC.s09_party.chat]]) {
  for (let i = 9; i <= chat.length && n < 24; i += 6) {
    let s; try { s = foldChat(chat, i).state; } catch { continue; }
    if (!s?.entities?.pc?.sheet || s.mode !== 'story' || s.encounter || s.pending_combat?.length || chat[i - 1]?.is_user) continue;
    const item = Object.values(s.objects || {}).find((o) => o.holder?.entity === 'pc' && !o.for_quests?.length && o.id !== 'obj.guild_plate');
    if (!item) continue;
    const a = structuredClone(chat.slice(0, i)), b = structuredClone(chat.slice(0, i));
    await system(a, '#rest 60');
    const pa = events(a).find((e) => e.t === 'pulse.rolled')?.d, oa = outcome(a)?.auth?.pulse;
    const d1 = await system(b, `#drop ${item.id}`); const d2 = await system(b, `#take ${item.id}`);
    if (!/DROPS/.test((d1.r.panels || []).join('')) || !/TAKES/.test((d2.r.panels || []).join(''))) continue;
    await system(b, '#rest 60');
    const pb = events(b).find((e) => e.t === 'pulse.rolled')?.d, ob = outcome(b)?.auth?.pulse;
    if (!pa || !pb) continue;
    n++;
    const same = JSON.stringify(pa) === JSON.stringify(pb);
    if (!same) differ++;
    if (!!oa?.open !== !!ob?.open) { flips++; out(`${id}@${i} window`, JSON.stringify({ direct: oa?.open ? oa.kind : 'none', afterTwoClicks: ob?.open ? ob.kind : 'none' })); }
    if (n <= 2) out(`${id}@${i}`, JSON.stringify({ direct: pa, afterTwoClicks: pb }).slice(0, 400));
  }
}
out('rests compared', n, ''); out('PULSE draw differs', differ, ''); out('window opened in one and not the other', flips, '');
