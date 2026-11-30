// A rest the engine cut short (PULSE package C): what the card tells. Archive set.
import { mod, content as loadContent } from './lib.mjs';
import { chatSet } from './chats.mjs';
const { foldChat, playerFacingLines } = await mod('src/host.js');
const { turnChanges } = await mod('src/ui/model/turn_changes.js');
const { turnPairs } = await mod('src/ui/view/turncard.js');
const content = await loadContent();
let n = 0, told = 0; const ex = [];
for (const [name, chat] of chatSet()) {
    if (!chat) continue;
    let prev = null; const st = [];
    for (let i = 0; i < chat.length; i++) { const f = prev ? foldChat(chat, i + 1, { state: prev, index: i }) : foldChat(chat, i + 1); prev = f.state; st[i] = f.state; }
    const empty = foldChat(chat, 0).state;
    for (const [u, r] of turnPairs(chat, 99999)) {
        const p = chat[u].extra?.avereth || null, a = chat[r].extra?.avereth || null, b = u > 0 ? st[u - 1] : empty;
        const o = (p?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d?.outcome;
        const cut = (o?.engine_lines || []).find((l) => /cut short/.test(l)) || (o?.actions || []).find((l) => /CUT SHORT|REST INTERRUPTED/.test(l));
        if (!cut || !b?.entities?.pc?.sheet || !st[r]?.entities?.pc?.sheet) continue;
        n++;
        const m = turnChanges(b, st[r], p, a, content);
        const t = m.items.map((x) => x.text);
        if (t.some((x) => /unterbrochen|abgebrochen|verkürzt/i.test(x))) told++;
        if (ex.length < 3) ex.push({ name, u, r, engine: String(cut).slice(0, 150), card: t, panel: playerFacingLines((a?.panel) || (p?.command?.panels || []).join('\n') || '').map((l) => l.slice(0, 120)).slice(0, 5) });
    }
}
console.log({ restsCutShort: n, cardSaysInterrupted: told });
console.log(JSON.stringify(ex, null, 1));
