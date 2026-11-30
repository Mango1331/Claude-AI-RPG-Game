// Probe 15: the turn card when he ENTERS a Dungeon in one step from outside (free text "I enter the X": the GO names
// the Dungeon, the arrival is its first part) and at the gate (the pane's "Eintreten").
import { engine, rootOf, U20, SC, scripted, forcePulse, say, sys, typed, reply, ex, panelLines, card, summary, replySummary, show, outcomeOf } from './lib.mjs';
const E = await engine(rootOf(process.argv[2]));
async function run(label, chat0, how) {
    await forcePulse(E.content, { open: false }, async () => {
        const chat = structuredClone(chat0);
        const before = E.foldChat(chat).state;
        const r = await how(chat);
        const u = chat.length - 1, o = outcomeOf(E, chat, u);
        if (!o) { show(label, { action: r.action, notice: r.notice }); return; }
        const go = o.auth.gos[0];
        const target = go.section?.id || go.to;
        await reply(E, chat, 'He goes down the steps into the first gallery.', ex({ 1: true }, [target]));
        const s = E.foldChat(chat).state;
        show(label, { from: before.scene.at, go: { to: go.to, section: go.section?.id || null, way_in: go.way_in || false, enter: go.enter || null }, res: summary(E, chat, u).resolutions, at: s.scene.at, intents: Object.values(s.intents || {}).filter((i) => i.place === go.to).map((i) => `${i.goal}:${i.status}`), reply: replySummary(E, chat, u + 1).booked.map((x) => x.slice(0, 80)), rejected: replySummary(E, chat, u + 1).rejected, panel: panelLines(chat, u + 1).slice(0, 4), card: card(E, chat, u, u + 1)?.items });
    });
}
const WARRENS = 'loc.mossback_warrens', CATA = 'loc.old_crown_catacombs';
// s01: in Ashbridge (the Warrens known, cleared once); s02: Alderwatch hall (the Catacombs not established yet)
await run('E1 s01 town → "I enter the Mossback Warrens" (one GO to the Dungeon)', SC.s01_stadt.chat, (chat) => say(E, chat, 'I enter the Mossback Warrens.', [{ seq: 1, type: 'go', to: WARRENS, quote: 'I enter the Mossback Warrens' }]));
await run('E2 s02 hall → "I enter the Old Crown Catacombs" (first contact)', SC.s02_gildenbrett.chat, (chat) => say(E, chat, 'I enter the Old Crown Catacombs.', [{ seq: 1, type: 'go', to: CATA, quote: 'I enter the Old Crown Catacombs' }]));
await run('E3 s10 at the gate → typed "Eintreten"', SC.s10_charakter.chat, (chat) => typed(E, chat, { id: 's', kind: 'go', move: 'go', to: CATA, enter: true, label: 'Eintreten: Old Crown Catacombs' }));
await run('E4 s10 at the gate → free text "I enter the Old Crown Catacombs"', SC.s10_charakter.chat, (chat) => say(E, chat, 'I enter the Old Crown Catacombs.', [{ seq: 1, type: 'go', to: CATA, quote: 'I enter the Old Crown Catacombs' }]));
await run('E5 s02 hall → typed "Zum Tor: Old Crown Catacombs"', SC.s02_gildenbrett.chat, (chat) => typed(E, chat, { id: 's', kind: 'go', move: 'go', to: CATA, gate: true, label: 'Zum Tor: Old Crown Catacombs' }));
