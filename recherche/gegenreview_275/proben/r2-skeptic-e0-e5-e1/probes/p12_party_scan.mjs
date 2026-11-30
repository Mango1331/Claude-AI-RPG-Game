import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { foldChat, content, SC, ENGINE } from './lib.mjs';
const TO = await import(pathToFileURL(path.join(ENGINE, 'src/v4/travel_options.js')).href);
for (const [k, v] of Object.entries(SC)) {
    const chat = v.chat; let line = [];
    for (let n = 1; n < chat.length; n++) {
        if (chat[n].is_user || chat[n].is_system) continue;
        const s = foldChat(chat.slice(0, n + 1)).state;
        const mem = Object.values(s.party?.members || {});
        if (!mem.length) continue;
        const t = TO.travelOptions(s, content);
        line.push(`#${n}@${s.scene.at.split('.').slice(-2).join('.')}:${mem.map((m) => m.who.replace('npc.', '') + '/' + m.mode + (m.standard ? '*' : '')).join(',')}[${t.situation?.kind || t.blocked}]`);
    }
    if (line.length) console.log(k, line.join('  '));
}
