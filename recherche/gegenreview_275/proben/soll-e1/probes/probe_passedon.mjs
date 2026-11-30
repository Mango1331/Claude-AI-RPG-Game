// D9/GPR1: plan booking rule (Fachplan §4.4: "Ankunft, deren bekannter Weg vom Aufbruchsort den Fallenraum enthält")
// versus the implemented rule (world.js passedOn: from and id both on the AUTHORIZED path). User20 fixture, M48 state.
import { content, FX, upTo, playerAgain, replyAgain, hashGo, reply, outcomeOf, evs, foldChat, rec, S4, S3, S2, S1, CATA, HALL, TOWN, QUEST } from './lib.mjs';
import { wayBetween } from '../engine/src/v4/dungeon.js';
import { realmOf, settlementOf } from '../engine/src/v4/domain.js';

const s48 = foldChat(upTo(48)).state;
const REALM = realmOf(s48, S4);
console.log('start', s48.scene.at, 'realm', REALM, 'settlementOf(HALL)', settlementOf(s48, HALL), 'feat.1', JSON.stringify({ at: s48.features['feat.1'].at, hidden: s48.features['feat.1'].hidden, status: s48.features['feat.1'].status, trigger: s48.features['feat.1'].trigger }));
console.log('authorized way S4->HALL', wayBetween(s48, S4, HALL).path.join(' > '));

const arriveD = (seq, at) => ({ seq, type: 'arrive', at, with: null, forced_by: null });
async function run(name, { plan, arrivals, expected, mes }) {
    const chat = upTo(48);
    if (plan === 'hashgo') await hashGo(chat, HALL);
    else { chat.push(structuredClone(FX.chat[49])); await playerAgain(chat, 49, FX.answers['49']); }
    const o = outcomeOf(chat, 49);
    const k = o.conditionals.filter((x) => x.kind === 'spring')[0];
    const i = await reply(chat, mes, { scene: 'here', expected, deltas: arrivals.map((a, n) => arriveD(n + 1, a)), memory: null });
    const s = foldChat(chat).state;
    const moves = evs(chat, i, 'scene.moved').map((e) => e.d.at).filter(Boolean);
    const rej = evs(chat, i, 'delta.rejected').map((e) => `${e.d.rule}:${e.d.item?.type}@${e.d.item?.at ?? ''}`);
    const planRule = moves.some((id) => id === S2 || (wayBetween(s48, S4, id).path || []).includes(S2));
    const booked = evs(chat, i, 'check.recorded').length;
    console.log(`\n[${name}] spring cond: feature=${k.feature} at=${k.at} success=${k.success} passed=${!!k.passed} index=${k.index} path=${(k.path || []).map((x) => x.split('.').slice(-1)[0]).join('>')}`);
    console.log(`  reported arrivals: ${arrivals.join(', ')}  -> booked moves: ${moves.join(', ') || '(none)'}  final scene.at=${s.scene.at}`);
    console.log(`  rejections: ${rej.join(' | ') || '(none)'}`);
    console.log(`  PLAN rule would book the passed trap: ${planRule}   IMPLEMENTED: check.recorded=${booked}, feat.1 hidden=${s.features['feat.1'].hidden} status=${s.features['feat.1'].status}`);
    console.log(`  quest=${s.quests[QUEST].status} coin=${evs(chat, i, 'coin.changed').reduce((n, e) => n + e.d.delta, 0)} expired=${evs(chat, i, 'cmd.expired').map((e) => e.d.seq).join(',')}`);
    return { chat, s, differs: planRule !== (booked > 0) };
}
const out = {};
out.A = await run('A control: #go HALL, arrival at the hall', { plan: 'hashgo', arrivals: [HALL], expected: { 1: { arrived: true, at: HALL, with: null } }, mes: 'He climbs out of the catacombs, walks the road back to Alderwatch and pushes open the Guild hall door.' });
out.B = await run('B #go HALL, reply reaches the town only (not the hall)', { plan: 'hashgo', arrivals: [TOWN], expected: { 1: { arrived: false, at: null, with: null } }, mes: 'He climbs out of the catacombs and walks the road back; he comes in by the lower gate of Alderwatch and stops in the street.' });
out.C = await run('C #go HALL, reply reports the town, then the hall', { plan: 'hashgo', arrivals: [TOWN, HALL], expected: { 1: { arrived: true, at: HALL, with: null } }, mes: 'He climbs out of the catacombs, comes in by the lower gate of Alderwatch and pushes open the Guild hall door.' });
out.D = await run('D #go HALL, reply stops on the road of the realm', { plan: 'hashgo', arrivals: [REALM], expected: { 1: { arrived: false, at: null, with: null } }, mes: 'He climbs out of the catacombs and is halfway down the road when a cart blocks the way.' });
out.E = await run('E #go HALL, reply ends at the gate of the catacombs', { plan: 'hashgo', arrivals: [CATA], expected: { 1: { arrived: false, at: null, with: null } }, mes: 'He climbs back through the galleries and out the entry stair, and stops at the mouth of the catacombs.' });
out.F = await run('F archived plan (GO S3, GO HALL, turn-in), reply reports S3, the town, the hall', { plan: 'archived', arrivals: [S3, TOWN, HALL], expected: { 1: { arrived: true, at: S3, with: null }, 2: { arrived: true, at: HALL, with: null }, 3: { handled_by: null } }, mes: 'He takes the long stair up, climbs out of the catacombs, comes in by the lower gate of Alderwatch and pushes open the Guild hall door, laying the slip on the counter.' });
out.G = await run('G #go HALL, reply ends in part 1 (beyond the trap room, on the authorized path)', { plan: 'hashgo', arrivals: [S1], expected: { 1: { arrived: false, at: null, with: null } }, mes: 'He climbs back through the galleries to part 1 and stops below the entry stair.' });
console.log('\nSUMMARY plan rule != implemented rule in:', Object.entries(out).filter(([, v]) => v.differs).map(([k]) => k).join(', ') || '(none)');

// consequence after B: he is in town, the trap he passed is still hidden and active; walking in again rolls it again
{
    const { chat, s } = out.B;
    console.log('\n[consequence after B] scene.at', s.scene.at, 'feat.1', JSON.stringify({ hidden: s.features['feat.1'].hidden, status: s.features['feat.1'].status, found: s.features['feat.1'].found }));
}
