// "… – die Ankunft steht noch aus" on the turn card against where he stands after the reply. Archive set.
import { mod, content as loadContent } from './lib.mjs';
import { chatSet } from './chats.mjs';
const { foldChat } = await mod('src/host.js');
const { turnChanges } = await mod('src/ui/model/turn_changes.js');
const { turnPairs } = await mod('src/ui/view/turncard.js');
const content = await loadContent();
let chips = 0, turns = 0, arrived = 0, notArrived = 0, died = 0; const ex = [];
for (const [name, chat] of chatSet()) {
    if (!chat) continue;
    let prev = null; const st = [];
    for (let i = 0; i < chat.length; i++) { const f = prev ? foldChat(chat, i + 1, { state: prev, index: i }) : foldChat(chat, i + 1); prev = f.state; st[i] = f.state; }
    const empty = foldChat(chat, 0).state;
    for (const [u, r] of turnPairs(chat, 99999)) {
        const p = chat[u].extra?.avereth || null, a = chat[r].extra?.avereth || null, b = u > 0 ? st[u - 1] : empty;
        if (!b?.entities?.pc?.sheet || !st[r]?.entities?.pc?.sheet) continue;
        const m = turnChanges(b, st[r], p, a, content);
        const t = m.items.map((x) => x.text);
        if (b.entities.pc.status !== 'dead' && st[r].entities.pc.status === 'dead' && !t.some((x) => /tot|gestorben|gefallen/i.test(x))) died++;
        const pend = t.filter((x) => /die Ankunft steht noch aus$/.test(x));
        if (!pend.length) continue;
        turns++; chips += pend.length;
        const o = (p?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d?.outcome;
        const gos = (o?.auth?.gos || []).filter((g) => typeof g.to === 'string');
        const reached = gos.length > 0 && gos.every((g) => st[r].scene.at === g.to || (a?.events || []).some((e) => e.t === 'scene.moved' && e.d.at === g.to));
        if (reached) { arrived++; if (ex.length < 3) ex.push({ name, u, r, card: t }); } else notArrived++;
    }
}
console.log({ turnsWithTheChip: turns, chips, heHadArrivedWhenTheCardSaysArrivalPending: arrived, notArrived, turnsWhereHeDiedAndNoChipSaysSo: died });
console.log(JSON.stringify(ex, null, 1));
