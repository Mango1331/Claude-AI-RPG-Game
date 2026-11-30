// Probe 4 (question 3): the turn-in rules. Only in a Guild hall, only when the engine counts the contract ready, payout
// exactly once, slip and proof objects, the pane's "Abgeben" and "Zur Halle", two ready contracts.
import { engine, rootOf, U20, SC, scripted, say, sys, typed, reply, ex, panelLines, card, summary, replySummary, show, outcomeOf } from './lib.mjs';
const E = await engine(rootOf(process.argv[2]));
const hub = E.questsModel ? await E.imp('src/ui/view/hub.js') : null;
const HALL = 'loc.alderwatch.guild_hall', CATA = 'loc.old_crown_catacombs', TOWN = 'loc.alderwatch';
const QUEST = 'quest.clear_old_crown_catacombs_level_1';
const coin = (chat) => E.foldChat(chat).state.entities.pc.sheet.coin_cp;
const strip = (html) => String(html).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

// ---------------------------------------------------------------- a/b: outside a hall (U20@48, inside the Dungeon)
{
    const chat = structuredClone(U20.chat.slice(0, 49));
    const s = E.foldChat(chat).state;
    if (E.questsModel) {
        const m = E.questsModel(s, E.content).find((q) => q.id === QUEST);
        show('a. pane model inside the Dungeon', { ready: m.ready, turnIn: m.turnIn, hall: m.hall, hallName: m.hallName, readyText: m.readyText });
        const html = hub.questsHtml(E.questsModel(s, E.content), { travelTo: (id) => E.travelById(s, E.content, id) });
        show('a. pane html (text)', strip(html));
        show('a. buttons', [...html.matchAll(/<button[^>]*>/g)].map((x) => x[0]));
        show('a. typed check', E.validateActionSelection({ id: 'x', kind: 'quest.turn_in', quest: QUEST }, s, E.content));
        const o = E.travelById(s, E.content, m.hall);
        show('a. "Zur Halle" option', o && { key: o.key, label: o.label, group: o.group, disabled: o.disabled || null });
    }
    // typed turn-in sent from outside the hall (as a stale pane could): no turn, nothing paid
    const c1 = structuredClone(chat);
    if (E.questsModel) {
        const r = await typed(E, c1, { id: 's1', kind: 'quest.turn_in', quest: QUEST }, { text: 'Abgeben' });
        show('b. typed turn-in outside a hall', { action: r.action, notice: r.notice, coin: [coin(chat), coin(c1)], events: E.rec(c1.at(-1)).events?.length || 0 });
    }
    // free text without a GO
    const c2 = structuredClone(chat);
    const r2 = await say(E, c2, 'I turn the contract in.', [{ seq: 1, type: 'quest.turn_in', quest: QUEST, quote: 'I turn the contract in' }]);
    show('b. free-text turn-in outside a hall (no GO)', { action: r2.action, player: summary(E, c2, c2.length - 1), coin: [coin(chat), coin(c2)], quest: E.foldChat(c2).state.quests[QUEST].status });
}

// ---------------------------------------------------------------- c: in a hall, not ready
{
    // U20: the hall right after the contract was accepted (find the first message at the hall with the contract active)
    let n = -1;
    for (let i = 0; i < 49; i++) { const s = E.foldChat(U20.chat.slice(0, i + 1)).state; if (s.scene.at === HALL && s.quests[QUEST]?.status === 'active' && !U20.chat[i].is_user) { n = i; break; } }
    const chat = structuredClone(U20.chat.slice(0, n + 1));
    const s = E.foldChat(chat).state;
    show('c. state', { n, at: s.scene.at, quest: s.quests[QUEST].status, coin: coin(chat) });
    if (E.questsModel) {
        const m = E.questsModel(s, E.content).find((q) => q.id === QUEST);
        show('c. pane model in the hall, not ready', { ready: m.ready, turnIn: m.turnIn, hall: m.hall, readyText: m.readyText });
        show('c. typed check', E.validateActionSelection({ id: 'x', kind: 'quest.turn_in', quest: QUEST }, s, E.content));
    }
    const c2 = structuredClone(chat);
    await say(E, c2, 'I turn the contract in.', [{ seq: 1, type: 'quest.turn_in', quest: QUEST, quote: 'I turn the contract in' }]);
    show('c. free-text turn-in in the hall, not ready', { player: summary(E, c2, c2.length - 1), coin: [coin(chat), coin(c2)], quest: E.foldChat(c2).state.quests[QUEST].status,
        lines: outcomeOf(E, c2, c2.length - 1).actions });
}

// ---------------------------------------------------------------- d/e/f: in the hall, ready: once, slip, loot
async function atHallReady() {
    const chat = structuredClone(U20.chat.slice(0, 49));
    rm(chat);
    await say(E, chat, 'I go to the guild hall.', [{ seq: 1, type: 'go', to: HALL, quote: 'I go to the guild hall' }]);
    await reply(E, chat, 'He walks out and back to the Guild hall.', ex({ 1: true }, [HALL]));
    return chat;
}
function rm(chat) { const r = chat[30].extra.avereth; r.events = r.events.filter((e) => !(e.t === 'feature.set' && e.d.feature.id === 'feat.1')); }
{
    let chat;
    try { chat = await atHallReady(); } catch (e) {
        // .270 has no #go to the hall from inside: free text instead
        chat = structuredClone(U20.chat.slice(0, 49)); rm(chat);
        await say(E, chat, 'I go to the guild hall.', [{ seq: 1, type: 'go', to: HALL, quote: 'I go to the guild hall' }]);
        await reply(E, chat, 'He walks out and back to the Guild hall.', ex({ 1: true }, [HALL]));
    }
    const s0 = E.foldChat(chat).state;
    show('d. at the hall', { at: s0.scene.at, coin: coin(chat), quest: s0.quests[QUEST].status, held: Object.values(s0.objects).filter((o) => o.holder?.entity === 'pc').map((o) => `${o.name}×${o.qty ?? 1}`) });
    if (E.questsModel) {
        const m = E.questsModel(s0, E.content).find((q) => q.id === QUEST);
        show('d. pane model at the hall, ready', { ready: m.ready, turnIn: m.turnIn, hall: m.hall, reward: m.reward });
        show('d. typed preview', E.validateActionSelection({ id: 'x', kind: 'quest.turn_in', quest: QUEST }, s0, E.content).preview);
    }
    // turn in (free text, so the same runs on .270)
    await say(E, chat, 'I turn the contract in at the desk.', [{ seq: 1, type: 'quest.turn_in', quest: QUEST, quote: 'I turn the contract in at the desk' }]);
    const u = chat.length - 1;
    const s1 = E.foldChat(chat).state;
    show('d. turned in', { player: summary(E, chat, u), coin: [coin(chat.slice(0, u)), coin(chat)], quest: s1.quests[QUEST].status,
        slip: s1.objects['obj.slip.clear_old_crown_catacombs_level_1']?.holder, held: Object.values(s1.objects).filter((o) => o.holder?.entity === 'pc').map((o) => `${o.name}×${o.qty ?? 1}`) });
    // e. the same player message generated again (regenerate / swipe of the reply): the record is reused
    const again = structuredClone(chat);
    const calls = [];
    const r = await E.prepareGenerationAsync(again, E.content, { type: 'regenerate', llm: scripted([], calls) });
    show('e. regenerate of the same message', { action: r.action, calls, coin: coin(again), payouts: again.flatMap((m) => (E.rec(m)?.events || []).filter((e) => e.t === 'coin.changed' && /Guild payout/.test(e.d.why || ''))).length });
    await reply(E, chat, 'The clerk counts the coins out.', { scene: 'here', expected: { 1: { handled_by: null } }, deltas: [], memory: null });
    // d2. a second turn-in afterwards
    const c2 = structuredClone(chat);
    await say(E, c2, 'I turn the contract in again.', [{ seq: 1, type: 'quest.turn_in', quest: QUEST, quote: 'I turn the contract in again' }]);
    show('d2. second turn-in by id', { player: summary(E, c2, c2.length - 1), coin: [coin(chat), coin(c2)] });
    const c3 = structuredClone(chat);
    await say(E, c3, 'I turn the contract in again.', [{ seq: 1, type: 'quest.turn_in', quest: null, quote: 'I turn the contract in again' }]);
    show('d2. second turn-in without a name', { player: summary(E, c3, c3.length - 1), coin: [coin(chat), coin(c3)] });
    if (E.questsModel) {
        show('d2. typed check after completion', E.validateActionSelection({ id: 'x', kind: 'quest.turn_in', quest: QUEST }, E.foldChat(chat).state, E.content));
        show('d2. pane model after completion', E.questsModel(E.foldChat(chat).state, E.content).map((q) => [q.id, q.status, q.turnIn]));
    }
}

// ---------------------------------------------------------------- g: two ready contracts
{
    const mk = async () => {
        const chat = structuredClone(U20.chat.slice(0, 49)); rm(chat);
        // a second Guild contract, active and ready by the story's outcome (test events, as the product tests add a trap)
        rec2(chat);
        return chat;
    };
    const Q2 = 'quest.test_second';
    function rec2(chat) {
        const s = E.foldChat(chat).state;
        const proto = s.quests[QUEST];
        E.rec(chat[48]).events.push(
            { t: 'quest.created', d: { quest: { ...structuredClone(proto), id: Q2, title: 'Survey the Old Mill', status: 'active', payout_cp: 40, clear: undefined, objectives: [{ verb: 'INVESTIGATE', what: 'the old mill', qty: null, unit: null, where: null }], proof: [], desired_end_state: 'the mill is surveyed', history: [], ready: false } } },
            { t: 'quest.ready', d: { id: Q2, note: 'the mill is surveyed' } });
    }
    const chat = await mk();
    const s = E.foldChat(chat).state;
    show('g. two contracts', Object.values(s.quests).filter((q) => q.status === 'active').map((q) => [q.id, q.payout_cp, q.ready ?? null, E.questsModel ? E.questsModel(s, E.content).find((x) => x.id === q.id)?.ready : null]));
    if (E.questsModel) show('g. pane model (inside the Dungeon)', E.questsModel(s, E.content).map((q) => ({ id: q.id, ready: q.ready, turnIn: q.turnIn, hall: q.hall })));
    // g1. free text "go to the hall and turn in my contracts", the planner names none: what happens?
    const g1 = await mk();
    await say(E, g1, 'I go to the guild hall and turn in my contracts.', [{ seq: 1, type: 'go', to: HALL, quote: 'I go to the guild hall' }, { seq: 2, type: 'quest.turn_in', quest: null, quote: 'turn in my contracts' }]);
    const u1 = g1.length - 1;
    await reply(E, g1, 'He walks to the hall.', ex({ 1: true }, [HALL]));
    show('g1. GO + turn-in without a name, two ready', { player: summary(E, g1, u1), coin: [coin(chat), coin(g1)], quests: [E.foldChat(g1).state.quests[QUEST].status, E.foldChat(g1).state.quests[Q2].status], reply: replySummary(E, g1, g1.length - 1), panel: panelLines(g1, g1.length - 1), card: card(E, g1, u1, g1.length - 1)?.items });
    // g2. the planner names both
    const g2 = await mk();
    await say(E, g2, 'I go to the guild hall and turn in both contracts.', [{ seq: 1, type: 'go', to: HALL, quote: 'I go to the guild hall' }, { seq: 2, type: 'quest.turn_in', quest: QUEST, quote: 'turn in both contracts' }, { seq: 3, type: 'quest.turn_in', quest: Q2, quote: 'turn in both contracts' }]);
    const u2 = g2.length - 1;
    await reply(E, g2, 'He walks to the hall.', ex({ 1: true }, [HALL]));
    const s2 = E.foldChat(g2).state;
    show('g2. GO + two named turn-ins', { player: summary(E, g2, u2), coin: [coin(chat), coin(g2)], quests: [s2.quests[QUEST].status, s2.quests[Q2].status], payouts: (E.rec(g2.at(-1)).events || []).filter((e) => e.t === 'coin.changed').map((e) => e.d.delta), panel: panelLines(g2, g2.length - 1), card: card(E, g2, u2, g2.length - 1)?.items });
    // g3. at the hall: the pane offers both; one typed turn-in books exactly that one
    if (E.questsModel) {
        const g3 = await mk();
        await sys(E, g3, '#go ' + HALL);
        await reply(E, g3, 'He walks to the hall.', ex({ 1: true }, [HALL]));
        const s3 = E.foldChat(g3).state;
        show('g3. pane model at the hall', E.questsModel(s3, E.content).map((q) => ({ id: q.id, ready: q.ready, turnIn: q.turnIn, reward: q.reward })));
        const before = coin(g3);
        await typed(E, g3, { id: 's', kind: 'quest.turn_in', quest: Q2 }, { text: 'Abgeben: Survey the Old Mill' });
        const s4 = E.foldChat(g3).state;
        show('g3. typed turn-in of the second only', { player: summary(E, g3, g3.length - 1), coin: [before, coin(g3)], quests: [s4.quests[QUEST].status, s4.quests[Q2].status] });
    }
}
