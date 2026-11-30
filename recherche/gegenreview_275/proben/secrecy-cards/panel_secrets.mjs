// System panel lines the player sees (playerFacingLines) and the stored HUD under each reply, searched for what the
// hero does not know AFTER that reply (hidden features, unmet dungeon slots, unmet companies, inner facts, claims).
import { mod, content as loadContent } from './lib.mjs';
import { chatSet } from './chats.mjs';
import { secretsOf, searchIn } from './secrets.mjs';
const { foldChat, playerFacingLines } = await mod('src/host.js');
let panels = 0; const hits = [];
for (const [name, chat] of chatSet()) {
    if (!chat) continue;
    let prev = null;
    for (let i = 0; i < chat.length; i++) {
        const f = prev ? foldChat(chat, i + 1, { state: prev, index: i }) : foldChat(chat, i + 1); prev = f.state;
        const r = chat[i].extra?.avereth; if (!r?.panel || chat[i].is_user) continue;
        panels++;
        const shown = playerFacingLines(r.panel).join('\n');
        const secrets = secretsOf(f.state).filter((x) => !['secret_fact_pc', 'floor_manifest'].includes(x.cat));
        for (const h of searchIn(shown, secrets)) hits.push({ name, i, cat: h.cat, token: h.token, note: h.note, line: shown.split('\n').find((l) => (h.re ? h.re.test(l) : l.toLowerCase().includes(h.token.toLowerCase())))?.slice(0, 300) });
    }
}
const by = {}; for (const h of hits) by[h.cat] = (by[h.cat] || 0) + 1;
console.log('panels', panels, 'hits', hits.length, by);
const seen = new Set();
for (const h of hits) { const k = `${h.cat}|${h.token}`; if (seen.has(k)) continue; seen.add(k); console.log(JSON.stringify(h)); }
