// journey.continue from part 3 with (a) a known blocker between part 2 and part 1, (b) creatures he left in part 1:
// the GO handler refuses / asks (p90); what does journey.continue do, and where does the reply's arrival at the hall put him?
import { content, FX, S4, S3, S2, S1, CATA, HALL, NEVER, SURE, upTo, player, reply, plan, extract, outcomeOf, springs, summary, lines, foldChat, scores, rec, evs, prepareGenerationAsync, scripted } from './lib.mjs';
const arr = (at, seq = 1) => ({ seq, type: 'arrive', at, with: null, forced_by: null });
const MES = 'I leave the dungeon and make my way back to the guild hall';
const bar = { t: 'feature.set', d: { feature: { id: 'feat.8', at: S1, name: 'fallen portcullis', kind: 'obstacle', hidden: false, status: 'active', trigger: null, stat: 'STR', difficulty: 'hard', harm: null, on: null, since: { turn: 20, minute: 800 }, found: { turn: 20, minute: 800, how: 'seen' }, history: [], by: 'test' } } };
const link2 = { t: 'link.set', d: { link: { id: 'link.2', a: S1, b: S2, name: null, both: true, hidden: false, feature: 'feat.8', dir: null, since: { turn: 14, minute: 755 }, found: null, by: 'dungeon' } } };
const s0 = foldChat(upTo(48)).state;
const creature = Object.values(s0.entities).find((e) => e.kind === 'creature');
const left = { t: 'entity.updated', d: { id: creature.id, set: { status: 'alive', threat: true, left: { at: S1, minute: 700, turn: 12 } } } };
for (const [name, extra] of [['known blocker part 2 | part 1', [bar, link2]], ['creatures left in part 1', [left]]]) {
    // turn A without the extra (he gets to part 3), the extra appears with reply 50's record, then "I continue"
    const chat = upTo(50);
    await scores({ moderate: SURE }, async () => {
        await player(chat, 49, MES, plan([{ seq: 1, type: 'go', to: HALL, quote: MES }]));
        await reply(chat, 50, 'He climbs back to part 3 and stops to listen.', extract({ expected: { 1: { arrived: false, at: S3, with: null } }, deltas: [arr(S3)] }));
        rec(chat[50]).events.push(...extra);
        chat.length = 51;
        chat.push({ mes: 'I continue on my way.', is_user: true, is_system: false, extra: {} });
        const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(plan([{ seq: 1, type: 'journey.continue', quote: 'I continue on my way' }])) });
        const o = outcomeOf(chat, 51);
        console.log(`\n${name}: ${o ? o.resolutions.map((x) => `${x.type}:${x.status}${x.reason ? `(${x.reason})` : ''}`).join(' ') : JSON.stringify(r).slice(0, 200)}`);
        if (!o) return;
        chat.push({ mes: 'He went on up and out, down the road to Alderwatch and into the Guild hall.', is_user: false, is_system: false, extra: {} });
        await reply(chat, 52, null, extract({ expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [arr(HALL)] }));
        const s = summary(chat, 52);
        console.log(`   after the reply: at=${s.at.split('.').at(-1)} rejected=${JSON.stringify(s.rejected.map((x) => x.slice(0, 140)))}`);
    });
}
