import { loadChat, playTurn } from '../helpers/movement_chain.js';
import { foldChat, rec } from '../../src/host.js';
import { hallOf, membership } from '../../src/v4/domain.js';
const chat = loadChat(process.argv[2]);
const from = Number(process.argv[3]), to = Number(process.argv[4]);
const users = chat.map((m, i) => m.is_user ? i : -1).filter((i) => i >= 0);
let cur = chat.slice(0, users[from - 1]);
for (let t = from; t <= to; t++) {
    const u = users[t - 1];
    if (!chat[u + 1] || chat[u + 1].is_user || chat[u + 1].is_system) { console.log(`T${t} skipped (no reply: ${chat[u + 1]?.is_system ? 'system' : 'none'})`); cur = [...cur, chat[u], ...(chat[u + 1]?.is_system ? [chat[u + 1]] : [])]; continue; }
    let r;
    try { r = await playTurn(cur, chat[u], chat[u + 1]); } catch (e) { console.log(`T${t} replay stops: ${String(e.message).slice(0, 160)}`); break; }
    cur = r.chat;
    const s = foldChat(cur).state;
    const out = rec(cur[r.u]).events.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
    console.log(`T${t} hall=${!!hallOf(s, s.scene.at)} member=${!!membership(s)} coin=${s.entities.pc.sheet.coin_cp} ${JSON.stringify((out?.actions || []).map((a) => a.slice(0, 80)))}`);
}
