// E2 criterion 7 (plan §8.2, E2 row 7: "die Oberfläche faltet je Zug höchstens dreimal statt sechsmal (einmal je
// geändertem Stand) und berechnet den Revisionsstempel einmal je Stand"). The User20 campaign played again through the
// real turn path; the projection is read where the host reads it in a streamed turn (index.js): after the player message
// is shown (cards), after the turn is booked (renderDebug), at the first streamed token (status), after the answer is
// processed (renderDebug, cards, background) and after the world reading (cards, background, renderDebug); at each of
// these the composer, the cards and the background read (3 current() + turns()). Counted per turn: the projection's fold
// calls, the messages they folded, folds from message 0, actionPrefix computations (with the Party pane open).
import { foldChat, createProjection, actionPrefix, rec, setRec, U20, content, mod, host } from './lib.mjs';
const runtime = await mod('src/v4/runtime.js');
const { turnChanges } = await mod('src/ui/model/turn_changes.js');
const { turnPairs } = await mod('src/ui/view/turncard.js');
const fx = U20(), chat = [];
let calls = 0, folded = 0, fromZero = 0, prefixes = 0;
const fold = (c, end = c.length, start = null) => { calls++; folded += end - (start?.index ?? 0); if (!start) fromZero++; return foldChat(c, end, start); };
const p = createProjection({ fold });
let lastRevisionState = null;
const hostRead = () => {
    const h = p.current(chat); p.current(chat); p.current(chat);
    p.turns(chat, turnPairs(chat), (b, a, u, r) => turnChanges(b, a, chat[u].extra?.avereth || null, chat[r].extra?.avereth || null, content));
    if (h !== lastRevisionState) { prefixes++; lastRevisionState = h; } p.revision(chat);     // one actionPrefix per changed head
};
const rows = [];
for (let i = 0; i < fx.chat.length; i++) {
    const src = fx.chat[i];
    if (!src.is_user && src.is_system) continue;
    if (src.is_user) {
        const t0 = { calls, folded, fromZero, prefixes, engine: host.foldStats().calls };
        const input = src.extra?.avereth_action_input;
        chat.push({ name: src.name, is_user: true, is_system: false, mes: src.mes, extra: input ? { avereth_action_input: { ...structuredClone(input), base_revision: actionPrefix(chat) } } : {} });
        hostRead();                                                  // USER_MESSAGE_RENDERED
        const queue = structuredClone(fx.answers[String(i)] || []);
        const res = await runtime.prepareGenerationAsync(chat, content, { type: 'normal', settings: { hud: 'closed', planner: true, budget: 1400, rulesBudget: 800, recentTurns: 4, engineLore: true }, llm: async ({ purpose }) => queue.shift().content });
        if (res.action === 'panels') { chat[res.index].is_system = true; chat.push({ name: 'Avereth System', is_user: false, is_system: true, mes: '```\n' + res.panels.join('\n\n') + '\n```', extra: { type: 'comment', avereth_panel: true } }); }
        hostRead();                                                  // renderDebug after the interceptor
        rows.push({ i, kind: res.action, t0 });
    } else {
        const m = { name: src.name, is_user: false, is_system: false, mes: '', extra: {} };
        chat.push(m); const id = chat.length - 1;
        if (i > 0) { setRec(m, { v: 4, events: [], extraction: { status: 'incomplete' } }); m.mes = src.mes.slice(0, 30); hostRead(); delete m.extra.avereth; }   // first token
        m.mes = src.mes;
        const pr = runtime.processReplyAny(chat, id, content, { seed: 1234055574, hud: 'closed', runtime: 'v4', planner: true });
        hostRead();                                                  // MESSAGE_RECEIVED done
        if (pr.extract) { const queue = structuredClone(fx.answers[String(i)] || []); await runtime.runExtraction(chat, id, content, async () => queue.shift()?.content ?? '', { hud: 'closed' }); hostRead(); }   // world reading applied
    }
    const open = rows.at(-1);
    if (open && !open.done && (!src.is_user || open.kind === 'panels')) { open.done = true; Object.assign(open, { ui_fold_calls: calls - open.t0.calls, ui_messages_folded: folded - open.t0.folded, ui_folds_from_0: fromZero - open.t0.fromZero, revision_stamps: prefixes - open.t0.prefixes, engine_and_ui_foldChat_calls: host.foldStats().calls - open.t0.engine }); delete open.t0; }
}
const story = rows.filter((r) => r.done && r.kind === 'context'), sys = rows.filter((r) => r.done && r.kind === 'panels');
const med = (xs) => { const s = [...xs].sort((a, b) => a - b); return s[Math.floor(s.length / 2)]; };
const sum = (rs, k) => `median ${med(rs.map((r) => r[k]))}, max ${Math.max(...rs.map((r) => r[k]))}`;
console.log(`story turns ${story.length}: projection fold calls per turn ${sum(story, 'ui_fold_calls')}; messages folded per turn ${sum(story, 'ui_messages_folded')}; folds from message 0 per turn ${sum(story, 'ui_folds_from_0')}; revision stamps per turn (Party pane open) ${sum(story, 'revision_stamps')}`);
console.log(`system actions ${sys.length}: projection fold calls ${sum(sys, 'ui_fold_calls')}; messages folded ${sum(sys, 'ui_messages_folded')}; folds from message 0 ${sum(sys, 'ui_folds_from_0')}; revision stamps ${sum(sys, 'revision_stamps')}`);
console.log(`whole run: ${chat.length} messages; projection folds from message 0 in all: ${fromZero}; stats ${JSON.stringify((({ reads, folds, full, resumed }) => ({ reads, folds, full, resumed }))(p.stats()))}`);
