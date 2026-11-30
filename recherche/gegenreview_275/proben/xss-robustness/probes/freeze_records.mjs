// Task 4 (purity): the turn card's model gets the LIVE record objects of the chat (decorateTurnCards: chat[u].extra.avereth).
// Deep-freeze both states, both records AND the content pack, then build every turn card and every pure model: a write
// anywhere throws. Also compare a JSON snapshot of the chat before and after decorateTurnCards on the stand-in DOM.
import { load, scenarios, user20, loadJsonl, renderPure, fmtErr, deepFreeze } from './lib.mjs';
import { makeDom, installGlobals } from './fakedom.mjs';
const L = await load();
const SC = scenarios(), U = user20();
// freeze the content pack too (the values of its Maps included)
const freezeContent = (c) => { for (const v of Object.values(c)) { if (v instanceof Map) for (const x of v.values()) deepFreeze(x); else deepFreeze(v); } return c; };
freezeContent(L.content);
const chats = [...Object.entries(SC).map(([k, v]) => [k, v.chat]), ['user20', U.chat], ['moss-242 (dead hero)', loadJsonl('testrun_10b/openrouter-20261127-moss-242/chat.jsonl.gz')], ['user-265', loadJsonl('testrun_10b/user-20261128-163231-265/originals_266/chat.jsonl.gz')]];
const errors = new Map();
let turns = 0, cards = 0, states = 0;
for (const [label, chat] of chats) {
    for (const [u, r] of L.turncard.turnPairs(chat, 1e9)) {
        const before = L.host.foldChat(chat, u), after = L.host.foldChat(chat, r + 1);
        if (before.failures.length || after.failures.length) continue;
        turns++;
        const args = [before.state, after.state, chat[u].extra?.avereth || null, chat[r].extra?.avereth || null].map((x) => (x ? deepFreeze(structuredClone(x)) : x));
        try { if (L.turncard.turnCardHtml(L.changes.turnChanges(...args, L.content))) cards++; }
        catch (e) { const k = fmtErr(e); errors.set(k, (errors.get(k) || 0) + 1); }
        states++;
        for (const o of renderPure(L, args[1], { variants: false })) if (o.error) { const k = `${o.name}: ${fmtErr(o.error)}`; errors.set(k, (errors.get(k) || 0) + 1); }
    }
}
console.log(`frozen states, records and content: turns ${turns}, cards ${cards}, states with all pure models ${states}; exceptions ${errors.size}`);
for (const [k, n] of errors) console.log(`  x${n} ${k}`);
// decorateTurnCards on the stand-in DOM: the chat is byte-identical afterwards
let same = 0, drawn = 0;
for (const [label, chat] of chats) {
    const dom = installGlobals(makeDom());
    const chatEl = dom.document.createElement('div'); chatEl.id = 'chat'; dom.body.append(chatEl);
    chat.forEach((m, i) => { const mes = dom.document.createElement('div'); mes.className = 'mes'; mes.setAttribute('mesid', String(i)); const t = dom.document.createElement('div'); t.className = 'mes_text'; mes.append(t); chatEl.append(mes); });
    const snap = JSON.stringify(chat);
    const P = L.projection.createProjection();
    const root = { querySelector: (s) => dom.document.querySelector(s), querySelectorAll: (s) => dom.document.querySelectorAll(s), createElement: (t) => dom.document.createElement(t) };
    const n = L.turncard.decorateTurnCards({ chat, projection: P, content: L.content, root });
    const n2 = L.turncard.decorateTurnCards({ chat, projection: P, content: L.content, root });
    drawn += n;
    if (JSON.stringify(chat) === snap) same++;
    else console.log(`  CHAT CHANGED by decorateTurnCards: ${label}`);
    if (n !== n2 || dom.document.querySelectorAll('.av-turncard').length !== n) console.log(`  cards not stable: ${label} ${n} ${n2} ${dom.document.querySelectorAll('.av-turncard').length}`);
}
console.log(`decorateTurnCards on ${chats.length} chats (last 12 turns each): cards drawn ${drawn}; chats unchanged ${same}/${chats.length}`);
