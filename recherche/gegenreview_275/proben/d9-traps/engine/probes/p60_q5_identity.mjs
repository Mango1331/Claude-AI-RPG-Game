// Question 5 (R3c): does the 'elsewhere' rule reject a legitimate feature report?
import { content, FX, S4, S3, S2, S1, CATA, HALL, TOWN, NEVER, SURE, upTo, player, reply, plan, extract, outcomeOf, summary, foldChat, scores, rec, evs, trap } from './lib.mjs';
const arr = (at, seq = 1) => ({ seq, type: 'arrive', at, with: null, forced_by: null });
const feat = (seq, o) => ({ seq, type: 'feature', feature: null, name: null, kind: 'obstacle', hidden: false, status: 'active', trigger: null, on: null, stat: null, difficulty: null, harm: null, ...o });
const obstacle = (id, at, name, extra = {}) => ({ t: 'feature.set', d: { feature: { id, at, name, kind: 'obstacle', hidden: false, status: 'active', trigger: null, stat: 'STR', difficulty: 'moderate', harm: null, on: null, since: { turn: 20, minute: 800 }, found: { turn: 20, minute: 800, how: 'seen' }, history: [], by: 'test', ...extra } } });
const linkEv = (id, a, b, feature) => ({ t: 'link.set', d: { link: { id, a, b, name: null, both: true, hidden: false, feature, dir: null, since: { turn: 15, minute: 770 }, found: null, by: 'dungeon' } } });
async function run(name, extraEvents, cmds, mes, prose, report, diff = { moderate: SURE }) {
    const chat = upTo(48);
    rec(chat[48]).events.push(...extraEvents);
    await scores(diff, async () => {
        await player(chat, 49, mes, plan(cmds));
        if (!outcomeOf(chat, 49)) { console.log(name, 'NOT AUTHORIZED', JSON.stringify(rec(chat[49])?.plan?.error)); return; }
        await reply(chat, 50, prose, extract(report));
        const s = foldChat(chat).state;
        const rej = evs(chat, 50, 'delta.rejected').map((e) => `${e.d.item?.type}#${e.d.item?.seq}:${e.d.rule}:${String(e.d.reason || '').slice(0, 120)}`);
        console.log(`\n## ${name}\n   at=${s.scene.at.split('.').at(-1)}  features: ${Object.values(s.features).map((f) => `${f.id}[${f.name.slice(0, 26)}@${f.at.split('.').at(-1)} ${f.hidden ? 'hidden' : 'seen'}/${f.status}]`).join(' ')}\n   rejected: ${JSON.stringify(rej)}`);
    });
}
const SEARCH = [{ seq: 1, type: 'activity', kind: 'search', what: 'the chamber', minutes: null, until: null, quote: 'I look around the chamber' }];
// (a) by id while he stands in the feature's room: the story destroys a visible obstacle of part 4
await run('a  by id, in its room: story destroys feat.5 (collapsed arch in part 4)', [obstacle('feat.5', S4, 'collapsed arch')], SEARCH, 'I look around the chamber', 'With a groan the collapsed arch gives way entirely and falls into rubble.',
    { expected: { 1: { done: true } }, deltas: [feat(1, { feature: 'feat.5', name: 'collapsed arch', status: 'destroyed' })] });
// (b) a feature on a way: the door feat.8 on the way part 3 <-> part 4 (feature.at = part 3), reported by id from part 4
await run('b  by id, a feature of a WAY of his room (door on link.4, its at = part 3)', [obstacle('feat.8', S3, 'iron door', { status: 'passed' }), linkEv('link.4', S3, S4, 'feat.8')], SEARCH, 'I look around the chamber', 'The iron door behind him tears from its hinges and crashes down, destroyed.',
    { expected: { 1: { done: true } }, deltas: [feat(1, { feature: 'feat.8', name: 'iron door', status: 'destroyed' })] });
// (c) by name, a feature of a way of his room
await run('c  by name, a feature of a WAY of his room', [obstacle('feat.8', S3, 'iron door', { status: 'passed' }), linkEv('link.4', S3, S4, 'feat.8')], SEARCH, 'I look around the chamber', 'The iron door behind him tears from its hinges and crashes down, destroyed.',
    { expected: { 1: { done: true } }, deltas: [feat(1, { feature: 'iron door', name: 'iron door', status: 'destroyed' })] });
// (d) by id, a feature of ANOTHER room he sees collapse from where he stands (plan rule 1: not copied)
await run('d  by id, a feature of another room (part 3) reported from part 4', [obstacle('feat.5', S3, 'collapsed arch')], SEARCH, 'I look around the chamber', 'Through the doorway he sees the collapsed arch in part 3 fall into rubble.',
    { expected: { 1: { done: true } }, deltas: [feat(1, { feature: 'feat.5', name: 'collapsed arch', status: 'destroyed' })] });
// (e) a legitimately NEW feature with the name of the hidden trap, in a room of no trap of this turn (no GO)
await run('e  new same-named feature in part 4, no trap conditional this turn', [], SEARCH, 'I look around the chamber', 'In a corner he finds a swept ring with a chipped stone bowl of its own.',
    { expected: { 1: { done: true } }, deltas: [feat(1, { feature: 'swept ring with chipped stone bowl', name: 'swept ring with chipped stone bowl', kind: 'hazard', trigger: 'enter' })] });
// (f) he walks out past the trap (passed) and a NEW, different, visible feature of the same name is told in part 1 (plan: accepted false positive of rule 3)
const GO1 = [{ seq: 1, type: 'go', to: S1, quote: 'I go back to part 1' }];
await run('f  passed trap in part 2; a new same-named feature told in part 1 (room of no trap, but a trap of this turn has the name)', [], GO1, 'I go back to part 1', 'He passed the second gallery, where a swept ring clicked and he slipped aside. In part 1 another swept ring with a chipped stone bowl sits plainly by the stair.',
    { expected: { 1: { arrived: true, at: S1, with: null } }, deltas: [arr(S1, 1), feat(2, { feature: 'swept ring with chipped stone bowl', name: 'swept ring with chipped stone bowl', kind: 'hazard', trigger: 'enter' })] });
// (g) he walks out past the trap; a new feature with ANOTHER name in part 1
await run('g  passed trap in part 2; a new feature of another name in part 1', [], GO1, 'I go back to part 1', 'He passed the second gallery. In part 1 a cracked stair tread sags underfoot.',
    { expected: { 1: { arrived: true, at: S1, with: null } }, deltas: [arr(S1, 1), feat(2, { feature: 'cracked stair tread', name: 'cracked stair tread', kind: 'obstacle' })] });
// (h) he arrives IN the trap room and the report names the trap by id / by name there
const GO2 = [{ seq: 1, type: 'go', to: S2, quote: 'I go back to part 2' }];
await run('h  arrives in the trap room; report names the trap by id', [], GO2, 'I go back to part 2', 'In the second gallery a swept ring clicked under his boot and he slipped aside.',
    { expected: { 1: { arrived: true, at: S2, with: null } }, deltas: [arr(S2, 1), feat(2, { feature: 'feat.1', name: 'swept ring with chipped stone bowl', kind: 'hazard', trigger: 'enter' })] });
// (i) report order: the trap named by id BEFORE the arrive delta of its room
await run('i  the trap named by id BEFORE the arrive in its room (delta order)', [], GO2, 'I go back to part 2', 'In the second gallery a swept ring clicked under his boot and he slipped aside.',
    { expected: { 1: { arrived: true, at: S2, with: null } }, deltas: [feat(1, { feature: 'feat.1', name: 'swept ring with chipped stone bowl', kind: 'hazard', trigger: 'enter' }), arr(S2, 2)] });
