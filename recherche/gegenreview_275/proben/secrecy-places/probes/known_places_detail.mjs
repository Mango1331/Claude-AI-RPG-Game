// The offered destinations made by a reply for which the first pass found no evidence: how did each come into the world?
import { foldChat, T, D, DOM, content, rec } from './lib_ui.mjs';
import { listChatFiles, loadChat } from './lib_chats.mjs';
const norm = (t) => String(t || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const seen = new Set();
for (const file of listChatFiles()) {
    let chat; try { chat = loadChat(file); } catch { continue; }
    if (chat.length < 4) continue;
    const short = file.replace('/home/user/Claude-AI-RPG-Game/testrun_10b/', '');
    const ns = [...new Set([0.3, 0.5, 0.7, 0.85, 1].map((f) => Math.max(2, Math.round(chat.length * f))))];
    for (const n of ns) {
        const s = foldChat(chat, n).state;
        if (!s?.scene?.at || !s.places?.[s.scene.at] || !s.entities?.pc?.sheet) continue;
        const t = T.travelOptions(s, content);
        if (t.blocked) continue;
        const been = new Set(); let story = '';
        for (let i = 0; i < n; i++) { story += ' ' + norm(chat[i].mes); for (const e of rec(chat[i])?.events || []) if (e.t === 'scene.moved' && e.d?.at) been.add(e.d.at); }
        for (const o of t.options) {
            if (typeof o.to !== 'string') continue;
            const p = s.places[o.to];
            if (p.by !== 'reply' || been.has(o.to) || p.visited || p.known || story.includes(norm(p.name))) continue;
            if (Object.values(s.quests || {}).some((q) => [q.hunt?.at, q.clear?.dungeon, q.dungeon, q.source?.board].includes(o.to)) || Object.values(s.intents || {}).some((i) => i.place === o.to)) continue;
            const key = `${short}|${o.to}`;
            if (seen.has(key)) continue; seen.add(key);
            // the message that made it
            let made = -1, how = '';
            for (let i = 0; i < n; i++) { const ev = (rec(chat[i])?.events || []); const j = ev.findIndex((e) => e.t === 'place.created' && e.d?.place?.id === o.to); if (j >= 0) { made = i; how = ev.slice(Math.max(0, j - 1), j + 3).map((e) => e.t + (e.d?.id ? `(${e.d.id})` : e.d?.at ? `(${e.d.at})` : '')).join(', '); break; } }
            // words of its name in the reply that made it
            const words = norm(p.name).split(' ').filter((w) => w.length > 3);
            const text = made >= 0 ? norm(chat[made].mes) : '';
            const hit = words.filter((w) => text.includes(w));
            const who = Object.values(s.entities).filter((e) => e.at === o.to).map((e) => e.name || e.descriptors?.[0]).slice(0, 3);
            console.log(`${short} @${n}\n   ${o.group}${o.more ? '(Mehr)' : ''}: "${p.name}" [${o.to}] kind ${p.kind} parent ${p.parent}; made in message ${made}; events around: ${how}\n   words of the name in that reply: ${hit.join(', ') || '—'} of [${words.join(', ')}]; people placed there: ${who.join(', ') || '—'}; he is at ${s.scene.at}`);
        }
    }
}
