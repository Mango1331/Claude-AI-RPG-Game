// Fachplan §3.2 Angebot: the four sources of "Hinaus und weiter" in archived inside-a-Dungeon states.
// How often is source 4 (the place he set out from: newest routePlaces entry outside the Dungeon) missing because
// scene.history (last 12 entries) no longer holds a place outside?
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { foldChat, content, FX, SC, loadChatJsonl, ENGINE } from './lib.mjs';
const TO = await import(pathToFileURL(path.join(ENGINE, 'src/v4/travel_options.js')).href);
const CAT = await import(pathToFileURL(path.join(ENGINE, 'src/v4/catalog.js')).href);
const DUN = await import(pathToFileURL(path.join(ENGINE, 'src/v4/dungeon.js')).href);
const chats = [['user20', FX.chat], ...Object.entries(SC).map(([k, v]) => [k, v.chat])];
const root = '/home/user/Claude-AI-RPG-Game/testrun_10b';
for (const d of fs.readdirSync(root)) {
    for (const f of ['chat.jsonl.gz', 'chat.jsonl']) { const p = path.join(root, d, f); if (fs.existsSync(p)) { try { chats.push([d, loadChatJsonl(p)]); } catch {} break; } }
    const o = path.join(root, d, 'originals', 'chat.jsonl'); if (fs.existsSync(o)) { try { chats.push([d + '/originals', loadChatJsonl(o)]); } catch {} }
}
let inside = 0, noLeft = 0, noOut = 0, states = 0; const ex = [];
for (const [name, chat] of chats) {
    for (let n = 1; n < chat.length; n++) {
        if (chat[n].is_user || chat[n].is_system) continue;
        let s; try { s = foldChat(chat.slice(0, n + 1)).state; } catch { continue; }
        if (!s?.scene?.at || !s.entities?.pc?.sheet) continue;
        states++;
        const t = TO.travelOptions(s, content);
        if (t.situation?.kind !== 'inside') continue;
        inside++;
        const left = CAT.routePlaces(s).filter((r) => DUN.dungeonOf(s, r.id) !== t.situation.complex).at(-1)?.id || null;
        const out = t.options.filter((o) => o.group === 'out');
        if (!left) { noLeft++; if (ex.length < 6) ex.push(`${name}#${n} at=${s.scene.at} history=${(s.scene.history || []).length} out=[${out.map((o) => o.to).join(', ')}]`); }
        if (!out.length) noOut++;
    }
}
console.log(`chats ${chats.length} | reply states ${states} | inside a Dungeon ${inside} | no place outside left in the last 12 history entries (source 4 missing) ${noLeft} | group "Hinaus und weiter" empty ${noOut}`);
for (const e of ex) console.log('  ', e);
