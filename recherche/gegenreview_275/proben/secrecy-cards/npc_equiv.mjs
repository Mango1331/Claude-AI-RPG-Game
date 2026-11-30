// F9 "as HUD and #npc": every agreement and shared moment on a card is in .270's #npc answer for that person, and
// label, role, awareness are in .270's HUD "Present" row of the same state (outside a fight). Archive set.
import path from 'node:path'; import { pathToFileURL } from 'node:url';
import { mod, content as loadContent, R } from './lib.mjs';
import { chatSet } from './chats.mjs';
const m270 = (p) => import(pathToFileURL(path.join(R, 'agents/secrecy-cards/engine270', p)).href);
const { foldChat } = await mod('src/host.js');
const { peopleModel } = await mod('src/ui/model/people.js');
const cmd270 = await m270('src/commands.js'); const hud270 = await m270('src/hud.js'); const h270 = await m270('tests/helpers.js');
const content = await loadContent(); const content270 = await h270.loadProductContent();
const T = { cards: 0, calmCards: 0, labelNotInHud: 0, roleNotInHud: 0, awarenessNotInHud: 0, bandNotInHud: 0, agreements: 0, agreementsNotInNpc: 0, moments: 0, momentsNotInNpc: 0, npcAmbiguous: 0 }; const ex = [];
for (const [name, chat] of chatSet()) {
    if (!chat) continue;
    let prev = null;
    for (let i = 0; i < chat.length; i++) {
        const f = prev ? foldChat(chat, i + 1, { state: prev, index: i }) : foldChat(chat, i + 1); prev = f.state; const s = f.state;
        if (!s?.meta?.started || !s.entities?.pc?.sheet || chat[i].is_user || i % 2) continue;
        const people = peopleModel(s, content); if (!people.length) continue;
        const row = s.encounter ? null : hud270.worldRows(s, content270).find(([k]) => k === 'Present')?.[1] || '';
        for (const p of people) {
            T.cards++;
            if (row !== null) {
                T.calmCards++;
                const seg = row.split(' · ').find((x) => x.startsWith(p.label)) || '';
                if (!seg) { T.labelNotInHud++; if (ex.length < 4) ex.push({ name, i, label: p.label, row: row.slice(0, 200) }); }
                if (p.role && !seg.includes(p.role)) T.roleNotInHud++;
                if (p.band && !seg.includes(p.band)) T.bandNotInHud++;
                if (p.awareness && p.awareness !== 'unknown' && !seg.includes(`[awareness: ${p.awareness}]`)) T.awarenessNotInHud++;
            }
            if (!p.agreements.length && !p.moments.length) continue;
            const out = cmd270.runCommands(s, content270, `#npc ${p.label}`).panels.join('\n');
            if (/Which person\?|knows nobody/.test(out)) { T.npcAmbiguous++; continue; }
            for (const a of p.agreements) { T.agreements++; if (!out.includes(a)) T.agreementsNotInNpc++; }
            for (const m of p.moments) { T.moments++; if (!out.includes(m.text)) { T.momentsNotInNpc++; if (ex.length < 6) ex.push({ name, i, label: p.label, moment: m.text.slice(0, 120) }); } }
        }
    }
}
console.log(T); console.log(JSON.stringify(ex, null, 1));
