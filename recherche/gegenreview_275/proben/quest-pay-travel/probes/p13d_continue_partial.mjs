// Probe 13d: the unchanged User20 fixture (one hidden trap, feat.1 in part 2). The first walk toward the Guild hall is
// narrated only as far as part 3 (the reply stops short, before the trap room). Then "I continue" as the planner reads
// it (journey.continue) against a GO: is the hidden trap of the remaining way rolled?
import { engine, rootOf, U20, scores, NEVER, ALWAYS, say, reply, ex, panelLines, card, summary, replySummary, show, outcomeOf } from './lib.mjs';
const E = await engine(rootOf(process.argv[2]));
const S3 = 'loc.old_crown_catacombs.l1_s3', HALL = 'loc.alderwatch.guild_hall';
const QUEST = 'quest.clear_old_crown_catacombs_level_1';
const st = (chat) => { const f = E.foldChat(chat), s = f.state; return { at: s.scene.at, hp: s.entities.pc.sheet.hp, coin: s.entities.pc.sheet.coin_cp, quest: s.quests[QUEST].status, feat1: [s.features['feat.1'].hidden, s.features['feat.1'].status], intents: Object.values(s.intents || {}).filter((i) => i.status === 'active' || i.status === 'paused').map((i) => `${i.goal || i.label}:${i.status}`), failures: f.failures.length }; };
for (const [variant, first] of [['first roll passed', { moderate: ALWAYS }], ['first roll failed', { moderate: NEVER }]]) {
    const base = structuredClone(U20.chat.slice(0, 49));
    await scores(E.content, first, async () => {
        await say(E, base, 'I go to the guild hall.', [{ seq: 1, type: 'go', to: HALL, quote: 'I go to the guild hall' }]);
        await reply(E, base, 'He walks back as far as the third gallery and pauses to listen.', ex({ 1: false }, [S3]));
    });
    show(`${variant}: after the walk the reply ended in part 3`, { ...st(base), firstTurn: summary(E, base, base.length - 2).conditionals });
    // the trap would catch him now (moderate never passes)
    await scores(E.content, { moderate: NEVER }, async () => {
        for (const [name, text, plan] of [
            ['journey.continue + turn-in', 'I continue on my way and turn the contract in.', [{ seq: 1, type: 'journey.continue', quote: 'I continue on my way' }, { seq: 2, type: 'quest.turn_in', quest: QUEST, quote: 'turn the contract in' }]],
            ['GO + turn-in', 'I go on to the guild hall and turn the contract in.', [{ seq: 1, type: 'go', to: HALL, quote: 'I go on to the guild hall' }, { seq: 2, type: 'quest.turn_in', quest: QUEST, quote: 'turn the contract in' }]],
        ]) {
            const chat = structuredClone(base);
            const before = st(chat);
            await say(E, chat, text, plan);
            const u = chat.length - 1, o = outcomeOf(E, chat, u), ps = summary(E, chat, u);
            const keys = Object.fromEntries((ps.resolutions || []).map((r) => r.split(':')).filter(([, type, status]) => !/^refused/.test(status)).map(([seq, type]) => [seq, type === 'quest.turn_in' ? { handled_by: null } : true]));
            await reply(E, chat, 'He climbs out through the galleries and walks back to Alderwatch, into the Guild hall.', ex(keys, [HALL]));
            show(`${variant} / ${name}`, { resolutions: ps.resolutions, conditionals: ps.conditionals, pulse: ps.pulse, line1: (o.actions || [])[0]?.slice(0, 150), before, after: st(chat), reply: replySummary(E, chat, u + 1).booked.map((x) => x.split(':')[0]), rejected: replySummary(E, chat, u + 1).rejected, panel: panelLines(chat, u + 1), card: card(E, chat, u, u + 1)?.items });
        }
    });
}
