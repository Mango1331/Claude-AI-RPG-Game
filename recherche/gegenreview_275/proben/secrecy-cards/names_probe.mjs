// Card labels and roles against what the story has told so far: a personal name on a card that no message up to that
// point contains, and a role (occupation) no message contains. Archive set.
import { mod, content as loadContent } from './lib.mjs';
import { chatSet } from './chats.mjs';
const { foldChat } = await mod('src/host.js');
const { peopleModel } = await mod('src/ui/model/people.js');
const content = await loadContent();
const norm = (t) => String(t || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
let cards = 0, named = 0, nameUnseen = 0, roles = 0, roleUnseen = 0, roleWordUnseen = 0; const ex = new Map(), exR = new Map();
for (const [name, chat] of chatSet()) {
    if (!chat) continue;
    let prev = null, told = '';
    for (let i = 0; i < chat.length; i++) {
        const f = prev ? foldChat(chat, i + 1, { state: prev, index: i }) : foldChat(chat, i + 1); prev = f.state; const s = f.state;
        told += ' ' + norm(chat[i].mes);
        if (!s?.meta?.started || !s.entities?.pc?.sheet || chat[i].is_user) continue;
        for (const p of peopleModel(s, content)) {
            cards++;
            const e = s.entities[p.id];
            const nm = e.known_name ?? e.name;
            if (nm) { named++; const words = norm(nm).split(' ').filter((w) => w.length >= 3); if (!words.some((w) => told.includes(w))) { nameUnseen++; const k = `${name}|${p.id}`; if (!ex.has(k)) ex.set(k, { name, i, id: p.id, label: p.label, source: e.source?.kind, slot: e.slot?.id || null }); } }
            if (p.role) { roles++; if (!told.includes(norm(p.role))) { roleUnseen++; const words = norm(p.role).split(' ').filter((w) => w.length >= 4); if (words.length && !words.some((w) => told.includes(w))) { roleWordUnseen++; const k = `${name}|${p.id}`; if (!exR.has(k)) exR.set(k, { name, i, id: p.id, label: p.label, role: p.role }); } } }
        }
    }
}
console.log({ cards, named, nameUnseen, roles, roleUnseenAsPhrase: roleUnseen, roleNoWordInStory: roleWordUnseen });
console.log('names never told (distinct):', ex.size); for (const v of [...ex.values()].slice(0, 12)) console.log(' ', JSON.stringify(v));
console.log('roles with no word in the story (distinct):', exR.size); for (const v of [...exR.values()].slice(0, 25)) console.log(' ', JSON.stringify(v));
