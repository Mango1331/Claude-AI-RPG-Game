// GPR1 details on the User20 world: several traps in ONE room, a trap across a way (cross) before the room's own trap,
// the order of the rolls, traps behind a stop, the same trap in two GOs of one message, and its booking.
import { content, FX, upTo, hashGo, reply, scores, NEVER, outcomeOf, text, evs, foldChat, rec, scripted, prepareGenerationAsync, playerAgain, S4, S3, S2, S1, CATA, HALL, TOWN } from './lib.mjs';
import { trapsOnWay, wayBetween } from '../engine/src/v4/dungeon.js';

const feat = (id, at, extra = {}) => ({ t: 'feature.set', d: { feature: { id, at, name: `trap ${id}`, kind: 'hazard', hidden: true, status: 'active', trigger: 'enter', stat: 'AGI', difficulty: 'hard', harm: 'hp', on: null, since: { turn: 21, minute: 800 }, found: null, history: [], by: 'test', ...extra } } });
const SURE = 0.0001;
// 1. two traps in the same room (part 2: feat.1 moderate + feat.7 hard) and one in part 1 (feat.9 easy)
{
    const chat = upTo(48);
    rec(chat[48]).events.push(feat('feat.7', S2), feat('feat.9', S1, { difficulty: 'easy' }));
    const s0 = foldChat(chat).state, w = wayBetween(s0, S4, HALL);
    console.log('1. order on the way:', trapsOnWay(s0, w.path, w.ways).map((t) => `${t.feature}@${t.at.split('.').at(-1)}/${t.trigger}`).join('  '));
    await scores({ moderate: SURE, hard: NEVER, easy: SURE }, async () => {
        const c = structuredClone(chat); await hashGo(c, HALL);
        const o = outcomeOf(c, 49);
        console.log('   first of the room avoided, second of the same room catches him:', JSON.stringify(o.conditionals.filter((k) => k.kind === 'spring').map((k) => [k.feature, k.success, !!k.passed])), 'stop', o.auth.gos[0].stop?.split('.').at(-1), '| trap behind the stop (feat.9) rolled:', o.conditionals.some((k) => k.feature === 'feat.9'));
        await reply(c, 'He climbs back; in part 2 a slab clicks and he slips aside, then a second plate gives way under him.', { scene: 'here', expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: HALL, with: null, forced_by: null }], memory: null });
        const s = foldChat(c).state;
        console.log('   after the reply: at', s.scene.at.split('.').at(-1), '| feat.1', s.features['feat.1'].status, '| feat.7', s.features['feat.7'].status, '| feat.9 (behind the stop)', s.features['feat.9'].status, s.features['feat.9'].hidden ? 'hidden' : 'found', '| checks booked', evs(c, 50, 'check.recorded').length, '| HP', s0.entities.pc.sheet.hp, '->', s.entities.pc.sheet.hp);
    });
}
// 2. a trap across the way into part 2 (cross, on the way's feature) and the room's own trap: cross first
{
    const chat = upTo(48);
    const s0 = foldChat(chat).state;
    const link = Object.values(s0.links).find((l) => [l.a, l.b].includes(S3) && [l.a, l.b].includes(S2));
    // an opened door on that way (status passed: no blocker), with a hidden tripwire on it
    rec(chat[48]).events.push({ t: 'feature.set', d: { feature: { id: 'feat.5', at: S3, name: 'opened grate', kind: 'obstacle', hidden: false, status: 'passed', trigger: null, stat: null, difficulty: 'easy', harm: null, on: null, since: { turn: 21, minute: 800 }, found: { turn: 21, minute: 800, how: 'seen' }, history: [], by: 'test' } } },
        { t: 'link.set', d: { link: { ...link, feature: 'feat.5' } } }, feat('feat.6', S3, { trigger: 'cross', on: 'feat.5', difficulty: 'easy' }));
    const s1 = foldChat(chat).state, w = wayBetween(s1, S4, HALL);
    console.log('2. way', w.path?.map((x) => x.split('.').at(-1)).join('>') || JSON.stringify(w), '| order:', trapsOnWay(s1, w.path || [], w.ways || []).map((t) => `${t.feature}@${t.at.split('.').at(-1)}/${t.trigger}`).join('  '));
    await scores({ moderate: SURE, easy: SURE }, async () => {
        const c = structuredClone(chat); await hashGo(c, HALL);
        const o = outcomeOf(c, 49);
        console.log('   rolls:', JSON.stringify(o.conditionals.filter((k) => k.kind === 'spring').map((k) => [k.feature, k.at.split('.').at(-1), k.success, !!k.passed, k.index])));
        console.log('   lines:', o.extra.filter((l) => /HIDDEN DANGER/.test(l)).map((l) => l.slice(0, 150)).join('\n          '));
    });
}
// 3. the same trap in two GOs of one message: GO part 2 (the trap room is its destination), then GO the hall
{
    const plan = JSON.parse(FX.answers['49'][0].content);
    plan.commands[0] = { seq: 1, type: 'go', to: S2, quote: plan.commands[0].quote };
    for (const [name, deltas, expected] of [
        ['reply reports part 2, then the hall', [S2, HALL], { 1: { arrived: true, at: S2, with: null }, 2: { arrived: true, at: HALL, with: null }, 3: { handled_by: null } }],
        ['reply reports only the hall', [HALL], { 1: { arrived: true, at: S2, with: null }, 2: { arrived: true, at: HALL, with: null }, 3: { handled_by: null } }],
    ]) {
        const chat = upTo(49);
        await playerAgain(chat, 49, [{ purpose: 'plan', content: JSON.stringify(plan) }]);
        const o = outcomeOf(chat, 49);
        const k = o.conditionals.filter((x) => x.kind === 'spring');
        await reply(chat, 'He takes the stair up through part 2, out of the catacombs, and pushes open the Guild hall door, laying the slip on the counter.', { scene: 'here', expected, deltas: deltas.map((at, n) => ({ seq: n + 1, type: 'arrive', at, with: null, forced_by: null })), memory: null });
        const s = foldChat(chat).state;
        console.log(`3. ${name}: rolled ${JSON.stringify(k.map((x) => [x.feature, 'seq' + x.seq, x.success, !!x.passed]))} | final at ${s.scene.at.split('.').slice(-1)} | feat.1 hidden=${s.features['feat.1'].hidden} status=${s.features['feat.1'].status} | checks booked ${evs(chat, 50, 'check.recorded').length} | rejected ${evs(chat, 50, 'delta.rejected').map((e) => e.d.rule).join(',') || '-'} | quest ${s.quests['quest.clear_old_crown_catacombs_level_1'].status}`);
    }
}
