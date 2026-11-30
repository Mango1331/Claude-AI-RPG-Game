// Probe 13: after a stop inside the Dungeon the goal "reach the Guild hall" is his journey. "I continue" as the planner
// reads it (journey.continue) against the pane's "Hinaus und weiter" / "#go" (a GO): the way check and the hidden traps.
import { engine, rootOf, U20, scripted, scores, NEVER, ALWAYS, say, sys, reply, ex, panelLines, card, summary, replySummary, show, outcomeOf } from './lib.mjs';
const E = await engine(rootOf(process.argv[2]));
const is270 = process.argv[2] === '270';
const S4 = 'loc.old_crown_catacombs.l1_s4', S3 = 'loc.old_crown_catacombs.l1_s3', S2 = 'loc.old_crown_catacombs.l1_s2', S1 = 'loc.old_crown_catacombs.l1_s1';
const CATA = 'loc.old_crown_catacombs', HALL = 'loc.alderwatch.guild_hall';
const QUEST = 'quest.clear_old_crown_catacombs_level_1';
const { continueOptions } = await E.imp('src/v4/intents.js');
// the world: U20@48 with a second hidden trap in part 1 (a test event, as tests/ui/ui1_travel.test.js adds it)
async function atStop() {
    const chat = structuredClone(U20.chat.slice(0, 49));
    E.rec(chat[48]).events.push({ t: 'feature.set', d: { feature: { id: 'feat.9', at: S1, name: 'loose flagstone', kind: 'hazard', hidden: true, status: 'active', trigger: 'enter', stat: 'AGI', difficulty: 'hard', harm: 'hp', on: null, since: { turn: 21, minute: 800 }, found: null, history: [], by: 'test' } } });
    // the first walk: the trap of part 2 catches him (moderate never passes), the reply has him there
    await scores(E.content, { moderate: NEVER, hard: ALWAYS }, async () => {
        await say(E, chat, 'I go to the guild hall.', [{ seq: 1, type: 'go', to: HALL, quote: 'I go to the guild hall' }]);
        await reply(E, chat, 'In the second gallery a plate clicks and he is burned.', ex({ 1: false }, [S2]));
    });
    return chat;
}
const st = (chat) => { const s = E.foldChat(chat).state; return { at: s.scene.at, hp: s.entities.pc.sheet.hp, coin: s.entities.pc.sheet.coin_cp, feat1: [s.features['feat.1'].hidden, s.features['feat.1'].status], feat9: [s.features['feat.9'].hidden, s.features['feat.9'].status], intents: Object.values(s.intents || {}).filter((i) => i.status !== 'done').map((i) => `${i.goal}:${i.status}`) }; };
const base = await atStop();
show('0. at the stop', { ...st(base), continueOptions: continueOptions(E.foldChat(base).state, { c: true }).map((o) => `${o.kind}:${o.label}`) });
// the second trap would catch him too (hard never passes)
await scores(E.content, { hard: NEVER }, async () => {
    for (const [name, text, plan] of [
        ['A. free text, the planner reads journey.continue', 'I continue on my way.', [{ seq: 1, type: 'journey.continue', quote: 'I continue on my way' }]],
        ['B. free text, the planner reads a GO to the hall', 'I go on to the guild hall.', [{ seq: 1, type: 'go', to: HALL, quote: 'I go on to the guild hall' }]],
        ['C. journey.continue + turn-in', 'I continue on my way and turn the contract in.', [{ seq: 1, type: 'journey.continue', quote: 'I continue on my way' }, { seq: 2, type: 'quest.turn_in', quest: QUEST, quote: 'turn the contract in' }]],
    ]) {
        const chat = structuredClone(base);
        const before = st(chat);
        await say(E, chat, text, plan);
        const u = chat.length - 1, o = outcomeOf(E, chat, u);
        const ps = summary(E, chat, u);
        await reply(E, chat, 'He climbs out through the first gallery and walks back to Alderwatch, into the Guild hall.', ex(Object.fromEntries(plan.map((c) => [c.seq, c.type === 'quest.turn_in' ? { handled_by: null } : true])), [HALL]));
        show(name, { player: ps, goLine: (o.actions || [])[0]?.slice(0, 200), extra: (o.extra || []).map((l) => l.slice(0, 120)), before, after: st(chat), reply: replySummary(E, chat, u + 1), panel: panelLines(chat, u + 1), card: card(E, chat, u, u + 1)?.items });
    }
});
