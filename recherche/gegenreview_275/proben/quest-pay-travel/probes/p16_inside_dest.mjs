// Probe 16: the GO names a place (a town, a Dungeon), the confirmed arrival is a part of that place. What the engine
// books (goal reached?) and what the card says.
import { engine, rootOf, U20, SC, scripted, forcePulse, say, sys, typed, reply, ex, panelLines, card, summary, replySummary, show, outcomeOf } from './lib.mjs';
const E = await engine(rootOf(process.argv[2]));
const TOWN = 'loc.alderwatch', VERGE = 'loc.alderwatch.verge', HALL = 'loc.alderwatch.guild_hall', STALL = 'loc.alderwatch.provisioners_stall_on_the_north_row_of_the_market', CATA = 'loc.old_crown_catacombs';
async function run(label, chat0, how, arrival, extra = {}) {
    await forcePulse(E.content, { open: false }, async () => {
        const chat = structuredClone(chat0);
        const r = await how(chat);
        const u = chat.length - 1, o = outcomeOf(E, chat, u);
        if (!o) { show(label, { action: r.action, notice: r.notice }); return; }
        await reply(E, chat, extra.prose || 'He walks down the hill road and comes into the town.', ex({ 1: extra.reached ?? true }, [arrival]));
        const s = E.foldChat(chat).state;
        const goal = Object.values(s.intents || {}).filter((i) => i.place === o.auth.gos[0].to).map((i) => `${i.goal}:${i.status}`);
        show(label, { go: o.auth.gos[0].to, at: s.scene.at, place: s.scene.place, engineGoal: goal, reply: replySummary(E, chat, u + 1).booked.map((x) => x.slice(0, 90)), rejected: replySummary(E, chat, u + 1).rejected, panel: panelLines(chat, u + 1).slice(0, 5), card: card(E, chat, u, u + 1)?.items });
    });
}
const s10 = SC.s10_charakter.chat;
await run('I1 free text "I walk to Alderwatch": arrival at the verge of the town (a known part of it)', s10, (chat) => say(E, chat, 'I walk to Alderwatch.', [{ seq: 1, type: 'go', to: TOWN, quote: 'I walk to Alderwatch' }]), VERGE);
await run('I2 typed "Alderwatch" (pane): arrival at the market stall (a known part of it)', s10, (chat) => typed(E, chat, { id: 's', kind: 'go', move: 'go', to: TOWN, label: 'Alderwatch' }), STALL);
await run('I3 #go loc.alderwatch: arrival at a new place of the town (the east gate)', s10, (chat) => sys(E, chat, '#go ' + TOWN), { type: 'arrive', at: { new: { name: 'Alderwatch east gate', kind: 'site', parent: TOWN } }, with: null, forced_by: null }, { prose: 'He walks down the hill road and comes in by the east gate of Alderwatch.' });
await run('I4 typed "Alderwatch": arrival at the town itself', s10, (chat) => typed(E, chat, { id: 's', kind: 'go', move: 'go', to: TOWN, label: 'Alderwatch' }), TOWN);
