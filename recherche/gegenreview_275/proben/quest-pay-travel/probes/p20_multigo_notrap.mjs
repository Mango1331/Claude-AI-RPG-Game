// Probe 20 (question 7): messages with two legs and a later step in a world WITHOUT a hidden trap: .270 against .275.
import { engine, rootOf, U20, SC, forcePulse, say, reply, ex, panelLines, summary, replySummary, show } from './lib.mjs';
const E = await engine(rootOf(process.argv[2]));
const S4 = 'loc.old_crown_catacombs.l1_s4', S3 = 'loc.old_crown_catacombs.l1_s3', S2 = 'loc.old_crown_catacombs.l1_s2', CATA = 'loc.old_crown_catacombs', HALL = 'loc.alderwatch.guild_hall', TOWN = 'loc.alderwatch', VERGE = 'loc.alderwatch.verge';
const QUEST = 'quest.clear_old_crown_catacombs_level_1';
const base = () => { const chat = structuredClone(U20.chat.slice(0, 49)); const r = chat[30].extra.avereth; r.events = r.events.filter((e) => !(e.t === 'feature.set' && e.d.feature.id === 'feat.1')); return chat; };
const TI = (seq) => ({ seq, type: 'quest.turn_in', quest: QUEST, quote: 'turn the contract in' });
const cases = {
    'M1 [go S3, go HALL, turn-in] arrives S3 then HALL': [[{ seq: 1, type: 'go', to: S3, quote: 'I turn back' }, { seq: 2, type: 'go', to: HALL, quote: 'go to the guild hall' }, TI(3)], ex({ 1: true, 2: true, 3: { handled_by: null } }, [S3, HALL])],
    'M2 [go S3, go HALL, turn-in] arrives S3 only': [[{ seq: 1, type: 'go', to: S3, quote: 'I turn back' }, { seq: 2, type: 'go', to: HALL, quote: 'go to the guild hall' }, TI(3)], ex({ 1: true, 2: false, 3: { handled_by: null } }, [S3])],
    'M3 [go CATA, go TOWN, go HALL, turn-in] arrives all': [[{ seq: 1, type: 'go', to: CATA, quote: 'I leave the dungeon' }, { seq: 2, type: 'go', to: TOWN, quote: 'go to town' }, { seq: 3, type: 'go', to: HALL, quote: 'go to the guild hall' }, TI(4)], ex({ 1: true, 2: true, 3: true, 4: { handled_by: null } }, [CATA, TOWN, HALL])],
    'M4 [go CATA, go TOWN, go HALL, turn-in] arrives CATA, TOWN': [[{ seq: 1, type: 'go', to: CATA, quote: 'I leave the dungeon' }, { seq: 2, type: 'go', to: TOWN, quote: 'go to town' }, { seq: 3, type: 'go', to: HALL, quote: 'go to the guild hall' }, TI(4)], ex({ 1: true, 2: true, 3: false, 4: { handled_by: null } }, [CATA, TOWN])],
    'M5 [go HALL, turn-in, go VERGE] arrives HALL then VERGE': [[{ seq: 1, type: 'go', to: HALL, quote: 'go to the guild hall' }, TI(2), { seq: 3, type: 'go', to: VERGE, quote: 'walk on to the verge' }], ex({ 1: true, 2: { handled_by: null }, 3: true }, [HALL, VERGE])],
    'M6 [go HALL, turn-in, go VERGE] reply reports only the verge': [[{ seq: 1, type: 'go', to: HALL, quote: 'go to the guild hall' }, TI(2), { seq: 3, type: 'go', to: VERGE, quote: 'walk on to the verge' }], ex({ 1: false, 2: { handled_by: null }, 3: true }, [VERGE])],
};
for (const [label, [plan, extraction]] of Object.entries(cases)) {
    const chat = base();
    const before = E.foldChat(chat).state;
    await say(E, chat, 'I turn back, leave the dungeon, go to town, go to the guild hall, turn the contract in and walk on to the verge.', plan);
    const u = chat.length - 1;
    const ps = summary(E, chat, u);
    await reply(E, chat, 'He walks.', structuredClone(extraction));
    const s = E.foldChat(chat).state;
    show(label, { player: ps, at: s.scene.at, coin: [before.entities.pc.sheet.coin_cp, s.entities.pc.sheet.coin_cp], quest: s.quests[QUEST].status, minutes: s.clock.minute - before.clock.minute, reply: replySummary(E, chat, u + 1), panel: panelLines(chat, u + 1) });
}
