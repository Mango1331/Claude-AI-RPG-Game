// Probe 22: the quests pane's "Zur Halle" against the travel pane's combined way out when the contract was accepted at
// the hall of ANOTHER town than the one he set out from (model only: the contract's source.board changed on a copy).
import { engine, rootOf, U20, SC, show } from './lib.mjs';
const E = await engine(rootOf('275'));
const hub = await E.imp('src/ui/view/hub.js');
const QUEST = 'quest.clear_old_crown_catacombs_level_1', CH = 'loc.crownheart.guild_hall', AH = 'loc.alderwatch.guild_hall';
const strip = (h) => String(h).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
for (const [name, n] of [['inside the Dungeon (U20@48)', 48], ['at the gate (U20@16)', 16]]) {
    // the chat itself: the contract's listing was made by the board of Crownheart (test data: source changed in the record)
    const chat = structuredClone(U20.chat.slice(0, n + 1));
    for (const m of chat) for (const e of (E.rec(m)?.events || [])) {
        const q = e.d?.quest;
        if (q?.id === QUEST && q.source) { q.source.board = CH; q.source.branch = 'loc.crownheart'; }
    }
    const f = E.foldChat(chat);
    const s = f.state;
    if (n === 16) { /* make it ready for the comparison at the gate: use the state of 48 but standing at the gate */ }
    const model = E.questsModel(s, E.content).find((q) => q.id === QUEST);
    const html = hub.questsHtml(E.questsModel(s, E.content), { travelTo: (id) => E.travelById(s, E.content, id) });
    const t = E.travelOptions(s, E.content);
    show(name, { failures: f.failures.length, at: s.scene.at, source: s.quests[QUEST].source.board, ready: model.ready, paneHall: model.hall, paneHasZurHalle: /Zur Halle/.test(html), paneText: strip(html).slice(0, 260),
        travelHalls: t.options.filter((o) => /guild_hall/.test(String(o.to))).map((o) => `${o.group}: ${o.label}`) });
}
// at the gate with the ready contract: the state of message 48, standing at the gate (model only)
{
    const chat = structuredClone(U20.chat.slice(0, 49));
    for (const m of chat) for (const e of (E.rec(m)?.events || [])) { const q = e.d?.quest; if (q?.id === QUEST && q.source) { q.source.board = CH; q.source.branch = 'loc.crownheart'; } }
    const s = structuredClone(E.foldChat(chat).state);
    s.scene.at = 'loc.old_crown_catacombs';
    const model = E.questsModel(s, E.content).find((q) => q.id === QUEST);
    const html = hub.questsHtml(E.questsModel(s, E.content), { travelTo: (id) => E.travelById(s, E.content, id) });
    show('at the gate, ready (model only)', { paneHall: model.hall, paneHasZurHalle: /Zur Halle/.test(html), button: (strip(html).match(/Zur Halle: [^Z]*/) || [null])[0], travelHalls: E.travelOptions(s, E.content).options.filter((o) => /guild_hall/.test(String(o.to))).map((o) => `${o.group}: ${o.label}`) });
}
