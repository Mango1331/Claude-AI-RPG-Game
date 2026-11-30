// Probe 21: a turn-in bound to the arrival with a party that follows (s09_party: the hall is in the same town, the
// contract is ready, two companions follow, three ambushers are present): shares, once; .270 against .275.
import { engine, rootOf, SC, forcePulse, say, reply, ex, panelLines, card, summary, replySummary, show } from './lib.mjs';
const E = await engine(rootOf(process.argv[2]));
const HALL = 'loc.alderwatch.guild_hall', QUEST = 'quest.cull_the_millpond_gnashers';
const coins = (s) => Object.fromEntries(['pc', 'npc.sera', 'npc.npcwiry_adventurer'].map((id) => [id, s.entities[id]?.sheet?.coin_cp ?? s.entities[id]?.coin_cp ?? null]));
for (const [label, extraction] of [['arrives with both', ex({ 1: { arrived: true, at: HALL, with: ['npc.sera', 'npc.npcwiry_adventurer'] }, 2: { handled_by: null } }, [{ type: 'arrive', at: HALL, with: ['npc.sera', 'npc.npcwiry_adventurer'], forced_by: null }])], ['no arrival', ex({ 1: false, 2: { handled_by: null } }, [])]]) {
    await forcePulse(E.content, { open: false }, async () => {
        const chat = structuredClone(SC.s09_party.chat);
        const before = E.foldChat(chat).state;
        await say(E, chat, 'We walk to the guild hall and I turn the contract in.', [{ seq: 1, type: 'go', to: HALL, quote: 'We walk to the guild hall' }, { seq: 2, type: 'quest.turn_in', quest: QUEST, quote: 'I turn the contract in' }]);
        const u = chat.length - 1;
        const ps = summary(E, chat, u);
        await reply(E, chat, 'They walk to the hall.', structuredClone(extraction));
        const s = E.foldChat(chat).state;
        show(label, { player: ps, at: s.scene.at, quest: s.quests[QUEST].status, coinBefore: coins(before), coinAfter: coins(s), claims: Object.values(s.party?.claims || {}).map((c) => `${c.who}:${c.paid}/${c.amount}`), reply: replySummary(E, chat, u + 1).booked.map((x) => x.slice(0, 110)), panel: panelLines(chat, u + 1).slice(0, 10), card: card(E, chat, u, u + 1)?.items });
    });
}
