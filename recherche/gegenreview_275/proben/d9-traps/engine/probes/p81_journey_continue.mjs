// journey.continue inside the Dungeon: turn A a GO to the hall whose reply ends in part 3 (short of the trap room, the goal
// "reach the Guild hall" stays active); turn B "I continue on my way" (planner contract: journey.continue for the goal that
// JOURNEY READY names). Is the hidden trap of part 2 rolled? Where does a reply that tells the arrival at the hall put him?
import { content, FX, S4, S3, S2, S1, CATA, HALL, TOWN, QUEST, NEVER, SURE, upTo, player, reply, plan, extract, outcomeOf, springs, summary, lines, foldChat, scores, rec, evs, prepareGenerationAsync, scripted } from './lib.mjs';
import { buildCatalog } from '../src/v4/catalog.js';
const arr = (at, seq = 1) => ({ seq, type: 'arrive', at, with: null, forced_by: null });
const MES = 'I leave the dungeon and make my way back to the guild hall';
const chat = upTo(50);
await player(chat, 49, MES, plan([{ seq: 1, type: 'go', to: HALL, quote: MES }]));
await reply(chat, 50, 'He climbs back through the dark to part 3 of the level and stops to listen.', extract({ expected: { 1: { arrived: false, at: S3, with: null } }, deltas: [arr(S3)] }));
let s = foldChat(chat).state;
console.log('after turn A: at', s.scene.at.split('.').at(-1), '| feat.1', s.features['feat.1'].hidden ? 'hidden' : 'found', s.features['feat.1'].status, '| intents', Object.values(s.intents).map((i) => `${i.goal}:${i.status}`));
try { const cat = buildCatalog(s, content, { c: true }); console.log('catalog journey_ready:', JSON.stringify(cat.journey_ready)); } catch (e) { console.log('catalog n/a:', e.message.slice(0, 80)); }
chat.length = 51;
chat.push({ mes: 'I continue on my way.', is_user: true, is_system: false, extra: {} });
const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(plan([{ seq: 1, type: 'journey.continue', quote: 'I continue on my way' }])) });
const o = outcomeOf(chat, 51);
if (!o) { console.log('turn B not authorized', JSON.stringify(r).slice(0, 400), JSON.stringify(rec(chat[51])?.plan?.error)); process.exit(0); }
console.log('turn B:', o.resolutions.map((x) => `${x.type}:${x.status}${x.reason ? `(${x.reason})` : ''}`).join(' '), '| gos', JSON.stringify(o.auth.gos.map((g) => ({ to: g.to, mode: g.mode, stop: g.stop || null, intent: g.intent }))), '| springs', JSON.stringify(springs(o)), '| rng', foldChat(chat).state.rng.n, '| pulse', o.auth.pulse?.reason);
for (const l of lines(o)) console.log('   ·', l.slice(0, 420));
chat.push({ mes: 'He went on up through the second gallery and part 1, out the entry stair and down the road to Alderwatch, and pushed open the Guild hall door.', is_user: false, is_system: false, extra: {} });
await reply(chat, 52, null, extract({ expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [{ seq: 1, type: 'time', during: 'travel', evidence: 'down the road to Alderwatch', minutes: 70 }, arr(HALL, 2)] }));
s = foldChat(chat).state;
console.log('after turn B reply:', JSON.stringify(summary(chat, 52)));
console.log('   → he is at', s.scene.at, '; the trap of part 2 on the way he walked:', s.features['feat.1'].hidden ? 'STILL HIDDEN' : 'found', '/', s.features['feat.1'].status);
