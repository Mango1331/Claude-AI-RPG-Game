// Probe 14b: the turn card model for the three record states a reply passes through in the host before its world is
// booked: (a) no record yet (the message row was just added), (b) the stream's placeholder record index.js bindStreamReply
// writes ({events: [], extraction: {status: 'incomplete'}}), (c) the pending record of processReplyAny; then (d) applied.
import { engine, rootOf, SC, U20, forcePulse, say, typed, show } from './lib.mjs';
const E = await engine(rootOf(process.argv[2]));
const turncard = await E.imp('src/ui/view/turncard.js');
const { createProjection } = await E.imp('src/ui/projection.js');
const HALL = 'loc.alderwatch.guild_hall';
const txt = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
await forcePulse(E.content, { open: false }, async () => {
    const chat = structuredClone(SC.s10_charakter.chat);
    // the pane's travel choice, "Text ist nur Rollenspiel" (no planner call)
    const o = E.travelById(E.foldChat(chat).state, E.content, HALL);
    await typed(E, chat, { id: 's', kind: 'go', move: 'go', to: HALL, label: o.label });
    const u = chat.length - 1;
    const projection = createProjection();
    const cardNow = () => { const pairs = turncard.turnPairs(chat); const models = projection.turns(chat, pairs, (b, a, uu, rr) => E.turnChanges(b, a, chat[uu].extra?.avereth || null, chat[rr].extra?.avereth || null, E.content)); const last = pairs.at(-1); return last && last[0] === u ? txt(turncard.turnCardHtml(models.get(last[1]))) : '(no card for this turn)'; };
    show('typed travel sent', { selection: o.label, mode: chat[u].extra.avereth_action_input.mode });
    // (a) the reply row exists, no record yet
    chat.push({ mes: '', is_user: false, is_system: false, extra: {} });
    projection.invalidate(u + 1);
    show('(a) reply row added, no record yet', cardNow());
    // (b) the stream placeholder
    chat[u + 1].mes = 'He walks down the hill road';
    chat[u + 1].extra.avereth = { v: 3, events: [], extraction: { status: 'incomplete' } };
    projection.invalidate(u + 1);
    show('(b) while the narration streams (record: incomplete)', cardNow());
    // (c) reply complete, world reading pending
    chat[u + 1].mes = 'He walks down the hill road and pushes the Guild hall door open.';
    delete chat[u + 1].extra.avereth;
    E.processReplyAny(chat, u + 1, E.content, {});
    projection.invalidate(u + 1);
    show('(c) reply complete, world reading pending', cardNow());
    // (d) applied
    const { scripted, ex } = await import('./lib.mjs');
    await E.runExtraction(chat, u + 1, E.content, scripted([{ purpose: 'extract', content: JSON.stringify(ex({ 1: true }, [HALL])) }]));
    projection.invalidate(u + 1);
    show('(d) world reading applied', cardNow());
});
