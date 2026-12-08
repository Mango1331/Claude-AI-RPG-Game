import { loadChat, playTurn } from '../helpers/movement_chain.js';
import { foldChat, rec } from '../../src/host.js';
import { hallOf } from '../../src/v4/domain.js';
const run = process.argv[2];
const chat = loadChat(run);
const users = chat.map((m, i) => m.is_user ? i : -1).filter((i) => i >= 0);
const from = Number(process.argv[3] || 12), to = Number(process.argv[4] || 14);
for (let t = from; t <= to; t++) {
    const u = users[t - 1];
    const base = chat.slice(0, u);
    const r = await playTurn(base, chat[u], chat[u + 1]);
    const s = foldChat(r.chat).state;
    const ev = rec(r.chat[r.x]).events;
    const rej = ev.filter((e) => e.t === 'delta.rejected' && /guild/.test(e.d.rule)).map((e) => e.d.rule + ': ' + e.d.reason);
    const out = rec(r.chat[r.u]).events.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
    console.log(`T${t} at=${s.scene.at} hall=${hallOf(s, s.scene.at)} rej=${JSON.stringify(rej)} actions=${JSON.stringify((out?.actions || []).map((a) => a.slice(0, 90)))}`);
}
