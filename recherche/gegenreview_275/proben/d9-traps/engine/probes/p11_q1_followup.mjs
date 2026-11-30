// Follow-up to question 1 (c): what the unbooked passed trap means afterwards.
//  A) the reply told the trap (as the HIDDEN DANGER line orders) and the extractor reports it by id / by name: rejected 'elsewhere'
//  B) on the next visit the same trap rolls again and can now catch him (double jeopardy on a trap the story already spent)
import { content, FX, S4, S3, S2, S1, CATA, HALL, TOWN, VERGE, REALM, NEVER, upTo, player, reply, plan, extract, outcomeOf, springs, summary, lines, foldChat, scores, evs, rec } from './lib.mjs';
const arr = (at, seq = 1) => ({ seq, type: 'arrive', at, with: null, forced_by: null });
const PROSE = 'He took the long stair up. In the second gallery a ring of swept stone clicked under his boot and a chipped stone bowl spat from the wall; he twisted aside and it missed him. Part 1 was empty, the entry stair breathed daylight, and then he was out on the hillside. The road back to Alderwatch gave him mud and crows, and he came in by the lower gate into streets loud with midday traffic.';
const chat = upTo(50);
await player(chat, 49, 'I leave the dungeon and make my way back to the guild hall', plan([{ seq: 1, type: 'go', to: HALL, quote: 'I leave the dungeon and make my way back to the guild hall' }]));
const o = outcomeOf(chat, 49);
console.log('TURN 1 narrator lines:'); for (const l of lines(o).filter((l) => /HIDDEN|THE WAY/.test(l))) console.log('  ', l);
await reply(chat, 50, PROSE, extract({ expected: { 1: { arrived: false, at: TOWN, with: null } }, deltas: [
    { seq: 1, type: 'time', during: 'travel', evidence: 'took the long stair up', minutes: 20 },
    { seq: 2, type: 'time', during: 'travel', evidence: 'The road back to Alderwatch gave him mud and crows', minutes: 60 },
    { seq: 3, type: 'arrive', at: TOWN, with: null, forced_by: null, evidence: 'he came in by the lower gate into streets loud with midday traffic' },
    { seq: 4, type: 'feature', feature: 'feat.1', name: 'swept ring with chipped stone bowl', kind: 'hazard', hidden: false, status: 'active', trigger: 'enter', on: null, stat: 'AGI', difficulty: 'moderate', harm: 'hp' },
    { seq: 5, type: 'feature', feature: 'swept ring with chipped stone bowl', name: 'swept ring with chipped stone bowl', kind: 'hazard', hidden: false, status: 'active', trigger: 'enter', on: null, stat: 'AGI', difficulty: 'moderate', harm: 'hp' },
] }));
console.log('AFTER TURN 1:', JSON.stringify(summary(chat, 50), null, 1));
const s1 = foldChat(chat).state;
console.log('feat.1 =', JSON.stringify({ hidden: s1.features['feat.1'].hidden, status: s1.features['feat.1'].status, history: s1.features['feat.1'].history }));
console.log('panel shown to the player:', String(chat[50].extra?.display_text || '').split(PROSE.slice(0, 20))[0].replace(/<[^>]+>/g, '\n').split('\n').filter(Boolean));
// B) he walks to the dungeon again and in to part 3 (through part 2): the trap rolls again
const hp0 = s1.entities.pc.sheet.hp;
await player(chat, 51, 'I walk back to the catacombs', plan([{ seq: 1, type: 'go', to: CATA, quote: 'I walk back to the catacombs' }]));
await reply(chat, 52, 'An hour on the west road brought him back to the roofless chapel above the catacombs.', extract({ expected: { 1: { arrived: true, at: CATA, with: null } }, deltas: [{ seq: 1, type: 'time', during: 'travel', evidence: 'An hour on the west road', minutes: 60 }, arr(CATA, 2)] }));
console.log('AFTER TURN 2 at', foldChat(chat).state.scene.at);
await scores({ moderate: NEVER }, async () => {
    chat.push({ mes: 'I go down and back to part 3', is_user: true, is_system: false, extra: {} });
    const r = await (await import('./lib.mjs')).prepareGenerationAsync(chat, content, { type: 'normal', llm: (await import('./lib.mjs')).scripted(plan([{ seq: 1, type: 'go', to: S3, quote: 'I go down and back to part 3' }])) });
    const o3 = outcomeOf(chat, 53);
    if (!o3) { console.log('TURN 3 not authorized:', JSON.stringify(r).slice(0, 600)); return; }
    console.log('TURN 3 resolutions', JSON.stringify(o3.resolutions), 'springs', JSON.stringify(springs(o3)), 'stop', o3.auth.gos.map((g) => g.stop));
    for (const l of lines(o3).filter((l) => /HIDDEN|THE WAY|GOES|ENTRY|CANNOT/.test(l))) console.log('  ', l.slice(0, 330));
    chat.push({ mes: 'He went down the stair again and through the first gallery. In the second gallery the swept ring clicked under his boot and this time the bowl caught him across the thigh.', is_user: false, is_system: false, extra: {} });
    await reply(chat, 54, null, extract({ expected: { 1: { arrived: true, at: S3, with: null } }, deltas: [arr(S3)] }));
    const s3 = foldChat(chat).state;
    console.log('AFTER TURN 3:', JSON.stringify(summary(chat, 54)), 'hp', hp0, '->', s3.entities.pc.sheet.hp);
});
