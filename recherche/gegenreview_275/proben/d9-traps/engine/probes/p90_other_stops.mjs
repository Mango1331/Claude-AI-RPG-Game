// The other stop reasons with a hidden trap on the way: blocked way, creatures left behind, gate, seal, encounter ahead.
import { content, FX, S4, S3, S2, S1, CATA, HALL, TOWN, QUEST, NEVER, SURE, upTo, player, reply, plan, extract, outcomeOf, springs, summary, lines, foldChat, scores, rec, evs, prepareGenerationAsync, scripted, trap } from './lib.mjs';
const arr = (at, seq = 1) => ({ seq, type: 'arrive', at, with: null, forced_by: null });
const MES = 'I leave the dungeon and make my way back to the guild hall';
async function go(name, extraEvents, cmds, mes = MES, upto = 48) {
    const chat = upTo(upto);
    rec(chat[upto]).events.push(...extraEvents);
    const n0 = foldChat(chat).state.rng.n;
    chat.push({ mes, is_user: true, is_system: false, extra: {} });
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(cmds ? plan(cmds) : []) });
    const o = outcomeOf(chat, upto + 1);
    console.log(`\n## ${name}`);
    if (!o) { console.log('   no outcome:', JSON.stringify(r).slice(0, 300)); return; }
    console.log(`   ${o.resolutions.map((x) => `${x.type}:${x.status}${x.reason ? `(${x.reason})` : ''}`).join(' ')} | springs ${JSON.stringify(springs(o).map((k) => `${k.feature}:${k.success}`))} | stop ${o.auth.gos.map((g) => g.stop || '-')} | dice drawn ${foldChat(chat).state.rng.n - n0} | pulse ${o.auth.pulse?.reason}`);
    for (const l of lines(o).slice(0, 6)) console.log('   ·', l.slice(0, 300));
}
const GO = [{ seq: 1, type: 'go', to: HALL, quote: MES }];
// (1) a known blocker on the way (part 1 <-> part 2), with the hidden trap in part 2 before it
const bar = { t: 'feature.set', d: { feature: { id: 'feat.8', at: S1, name: 'fallen portcullis', kind: 'obstacle', hidden: false, status: 'active', trigger: null, stat: 'STR', difficulty: 'hard', harm: null, on: null, since: { turn: 20, minute: 800 }, found: { turn: 20, minute: 800, how: 'seen' }, history: [], by: 'test' } } };
const link2 = { t: 'link.set', d: { link: { id: 'link.2', a: S1, b: S2, name: null, both: true, hidden: false, feature: 'feat.8', dir: null, since: { turn: 14, minute: 755 }, found: null, by: 'dungeon' } } };
await go('1 blocked way beyond the trap room (fallen portcullis between part 2 and part 1)', [bar, link2], GO);
// (2) creatures he left behind in part 1 (an existing creature set alive and left there)
const s0 = foldChat(upTo(48)).state;
const creature = Object.values(s0.entities).find((e) => e.kind === 'creature');
console.log('\n(using creature', creature?.id, creature?.status, ')');
await go('2 creatures left behind in part 1 (beyond the trap room)', [{ t: 'entity.updated', d: { id: creature.id, set: { status: 'alive', threat: true, left: { at: S1, minute: 700, turn: 12 } } } }], GO);
// (3) encounter ahead / next part: "go on" from part 4
await go('3 on into the next part (engine section, encounter ahead)', [], [{ seq: 1, type: 'go', to: { new: 'on' }, quote: 'I go on deeper' }], 'I go on deeper');
// (4) the way down (seal)
await go('4 down (seal of the level)', [], [{ seq: 1, type: 'go', to: { new: 'down' }, quote: 'I go down to the next level' }], 'I go down to the next level');
// (5) gate: from the Guild hall (message 13: before the journey) to a room inside → gate first; and #go at the gate
const u = FX.chat.findIndex((m, i) => i > 12 && m.is_user && /travel to the Catacombs/i.test(m.mes));
console.log('\n(message', u, JSON.stringify(FX.chat[u]?.mes.slice(0, 60)), ')');
await go('5 from town to the Dungeon (gate first), the archived plan', [], [{ seq: 1, type: 'go', to: CATA, quote: 'i travel to the Catacombs' }], FX.chat[u].mes, u - 1);
