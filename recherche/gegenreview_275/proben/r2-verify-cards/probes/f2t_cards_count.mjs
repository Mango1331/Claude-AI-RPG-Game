// trade-consent F2: how often is a payment card open in the archive (decision.opened kind payment), deduplicated by
// decision id + chat prefix text, and how did each end (paid, expired, still open at the end of the chat)?
import { listChatFiles, loadChat } from './lib_chats.mjs';
const T = { chats: 0, chatsWithCard: 0, cards: 0, closedBy: {}, ex: [] };
const seen = new Set();
for (const f of listChatFiles()) {
  let chat; try { chat = loadChat(f); } catch { continue; } T.chats++;
  let had = false; const open = new Map();
  chat.forEach((m, i) => {
    for (const e of m?.extra?.avereth?.events || []) {
      if (e.t === 'decision.opened' && e.d?.decision?.kind === 'payment') {
        const key = e.d.decision.id + '|' + chat.slice(0, i + 1).map((x) => String(x.mes).slice(0, 40)).join('|').slice(-2000);
        if (seen.has(key)) continue; seen.add(key); had = true; T.cards++; open.set(e.d.decision.id, i);
        if (T.ex.length < 6) T.ex.push(`${f.split('testrun_10b/')[1]}#${i} ${JSON.stringify(e.d.decision).slice(0, 160)}`);
      }
      if (e.t === 'decision.closed' && open.has(e.d.id)) { T.closedBy[e.d.status] = (T.closedBy[e.d.status] || 0) + 1; open.delete(e.d.id); }
    }
  });
  if (open.size) T.closedBy.stillOpenAtEnd = (T.closedBy.stillOpenAtEnd || 0) + open.size;
  if (had) T.chatsWithCard++;
}
console.log(JSON.stringify(T, null, 1));
