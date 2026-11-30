// Question 6: determinism. (1) the same player message twice → the same rolls; (2) the reply processed twice (swipe) → the
// same state, no double booking; (3) dice order and consumption; (4) a .270 record with an old stop continued on .275.
import { content, FX, S4, S3, S2, S1, CATA, HALL, TOWN, QUEST, NEVER, SURE, upTo, player, reply, plan, extract, outcomeOf, springs, summary, foldChat, scores, rec, evs, trap, scripted, prepareGenerationAsync, processReplyAny, runExtraction } from './lib.mjs';
const arr = (at, seq = 1) => ({ seq, type: 'arrive', at, with: null, forced_by: null });
const MES = 'I leave the dungeon and make my way back to the guild hall';
// (1) regenerate of the player message
const a = upTo(49), b = upTo(49);
rec(a[48]).events.push(trap('feat.9', S1, { difficulty: 'hard' })); rec(b[48]).events.push(trap('feat.9', S1, { difficulty: 'hard' }));
await player(a, 49, MES, plan([{ seq: 1, type: 'go', to: HALL, quote: MES }]));
await player(b, 49, MES, plan([{ seq: 1, type: 'go', to: HALL, quote: MES }]));
await player(b, 49, MES, plan([{ seq: 1, type: 'go', to: HALL, quote: MES }])); // and once more on the same chat
console.log('(1) same message again → same rolls:', JSON.stringify(springs(outcomeOf(a, 49)).map((k) => [k.feature, k.roll, k.success])), '==', JSON.stringify(springs(outcomeOf(b, 49)).map((k) => [k.feature, k.roll, k.success])),
    '| rng after fold', foldChat(a).state.rng.n, foldChat(b).state.rng.n, '| outcome equal:', JSON.stringify(outcomeOf(a, 49)) === JSON.stringify(outcomeOf(b, 49)));
// (2) swipe: another reply text for the same player record, and the first reply processed again
const c = upTo(50);
await player(c, 49, MES, plan([{ seq: 1, type: 'go', to: HALL, quote: MES }]));
const R1 = extract({ expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [arr(HALL)] });
await reply(c, 50, 'He walked out and back to the Guild hall.', R1);
const s1 = foldChat(c).state; const e1 = rec(c[50]).events.map((e) => e.t).join(',');
await reply(c, 50, 'Swipe: he climbed out past the second gallery, slipping aside from a spitting bowl, and reached the Guild hall by noon.', R1);
const s2 = foldChat(c).state; const e2 = rec(c[50]).events.map((e) => e.t).join(',');
console.log('(2) swipe → same trap result:', JSON.stringify([s1.features['feat.1'].status, s1.entities.pc.sheet.hp, s1.scene.at, s1.clock.minute]), '==', JSON.stringify([s2.features['feat.1'].status, s2.entities.pc.sheet.hp, s2.scene.at, s2.clock.minute]),
    '| check.recorded count', evs(c, 50, 'check.recorded').length, '| feature history', JSON.stringify(s2.features['feat.1'].history.map((h) => h.what)), '| reload equal:', JSON.stringify(foldChat(JSON.parse(JSON.stringify(c))).state) === JSON.stringify(s2));
// (3) dice consumption: a GO inside the Dungeon that sets no goal still carries the dice counter into the record
const d = upTo(49);
await player(d, 49, 'I go back to part 2', plan([{ seq: 1, type: 'go', to: S2, quote: 'I go back to part 2' }]));
console.log('(3) GO to part 2 (no intent event): rng before 18 → after fold', foldChat(d).state.rng.n, '| events with rng_to:', rec(d[49]).events.filter((e) => e.rng_to).map((e) => `${e.t}:${e.rng_to}`).join(','));
// (4) the .270 record of message 49 (stop: part 2, conditional without passed/path) continued on this build
const o = upTo(50);
const old = outcomeOf(o, 49);
console.log('(4) .270 record:', JSON.stringify({ stop: old.auth.gos.map((g) => g.stop || null), conditionals: old.conditionals.map((k) => [k.kind, k.at?.split('.').at(-1), k.success, k.passed ?? null, k.path ?? null]) }), 'build', rec(o[49]).build);
delete o[50].extra.avereth; delete o[50].extra.display_text;
processReplyAny(o, 50, content, {}); await runExtraction(o, 50, content, scripted(structuredClone(FX.answers['50'])));
console.log('    reply 50 on .275:', JSON.stringify(summary(o, 50)));
// then the archived messages 51/52 and a new way out
const full = structuredClone(FX.chat); full[50] = o[50];
delete full[51].extra.avereth; full.length = 52;
await prepareGenerationAsync(full, content, { type: 'normal', llm: scripted(structuredClone(FX.answers['51'])) });
console.log('    message 51 on .275:', outcomeOf(full, 51)?.resolutions.map((r) => `${r.type}:${r.status}${r.reason ? `(${r.reason})` : ''}`).join(' '));
full.push(structuredClone(FX.chat[52])); delete full[52].extra.avereth; delete full[52].extra.display_text;
processReplyAny(full, 52, content, {}); await runExtraction(full, 52, content, scripted(structuredClone(FX.answers['52'])));
full.push({ mes: '#go ' + HALL, is_user: true, is_system: false, extra: {} });
await prepareGenerationAsync(full, content, { type: 'normal', llm: scripted([]) });
const o53 = outcomeOf(full, 53);
console.log('    next way out (#go hall) from', foldChat(full, 53).state.scene.at.split('.').at(-1), ':', o53?.resolutions.map((r) => `${r.type}:${r.status}`).join(' '), 'springs', JSON.stringify(springs(o53)), 'stop', o53?.auth.gos.map((g) => g.stop || null));
