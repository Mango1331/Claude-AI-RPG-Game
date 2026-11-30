// "go to the hall and turn the contract in" with a contract the engine does not count ready: what is booked and shown.
import { engine, rootOf, U20, SC, say, typed, reply, ex, panelLines, card, summary, replySummary, show, outcomeOf } from './lib.mjs';
const E = await engine(rootOf(process.argv[2]));
const HALL = 'loc.alderwatch.guild_hall', QUEST = 'quest.clear_old_crown_catacombs_level_1';
let n = -1;
for (let i = 15; i < 49; i++) { const s = E.foldChat(U20.chat.slice(0, i + 1)).state; if (!U20.chat[i].is_user && s.scene.at !== HALL && s.quests[QUEST]?.status === 'active' && !s.encounter && s.mode === 'story') { n = i; break; } }
const chat = structuredClone(U20.chat.slice(0, n + 1));
const s0 = E.foldChat(chat).state;
show('state', { n, at: s0.scene.at, coin: s0.entities.pc.sheet.coin_cp });
await say(E, chat, 'I go back to the guild hall and turn the contract in.', [{ seq: 1, type: 'go', to: HALL, quote: 'I go back to the guild hall' }, { seq: 2, type: 'quest.turn_in', quest: QUEST, quote: 'turn the contract in' }]);
const u = chat.length - 1;
const o = outcomeOf(E, chat, u);
show('player', { ...summary(E, chat, u), line2: o.actions[1] });
await reply(E, chat, 'He walks back to the hall and lays the slip on the counter.', ex({ 1: true, 2: { handled_by: null } }, [{ type: 'arrive', at: HALL, with: null, forced_by: null }]));
const s = E.foldChat(chat).state;
show('after', { at: s.scene.at, coin: s.entities.pc.sheet.coin_cp, quest: s.quests[QUEST].status, reply: replySummary(E, chat, u + 1), panel: panelLines(chat, u + 1), card: card(E, chat, u, u + 1), corrections: E.rec(chat[u + 1]).corrections });
