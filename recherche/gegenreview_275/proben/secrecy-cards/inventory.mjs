import { mod } from './lib.mjs';
import { chatSet } from './chats.mjs';
const { foldChat } = await mod('src/host.js');
const { turnPairs } = await mod('src/ui/view/turncard.js');
for (const [name, chat, err] of chatSet()) {
    if (!chat) { console.log('MISSING', name, err); continue; }
    const t = performance.now();
    const f = foldChat(chat);
    const s = f.state;
    const ver = [...new Set(chat.map((m) => m.extra?.avereth?.engine || m.extra?.avereth?.build).filter(Boolean))].slice(-2).join(',');
    console.log(String(chat.length).padStart(4), 'pairs', String(turnPairs(chat, 9999).length).padStart(3), 'fail', f.failures.length, 'err', f.errors.length, 'rt', s.meta?.runtime, 'rs', s.meta?.ruleset, 'pq', s.meta?.private_quests, `${Math.round(performance.now() - t)}ms`, ver, name);
}
