// Report §7: the real User20 chat (53 messages, written by .270; he stands in part 2 after the old stop) continued.
//   p275 typed:  "Hinaus und weiter: Adventurers' Guild hall" (typed travel choice) → reply → typed "Abgeben" → reply → "Abgeben" again
//   both builds, free text: leave, go to the hall and turn in (one message, scripted planner) → reply → the same message again
// Usage: node q2_user20_story.mjs <p270|p275>
import { ROOTS, mod, productContent, fixtures } from './lib.mjs';
const build = process.argv[2], root = ROOTS[build], N = build === 'p275';
const host = await mod(root, 'src/host.js'), runtime = await mod(root, 'src/v4/runtime.js'), ai = await mod(root, 'src/action_input.js');
const travel = N ? await mod(root, 'src/v4/travel_options.js') : null, panes = N ? await mod(root, 'src/ui/model/panes.js') : null;
const content = await productContent(root);
const HALL = 'loc.alderwatch.guild_hall', QUEST = 'quest.clear_old_crown_catacombs_level_1';
const settings = { planner: true, budget: 1400, rulesBudget: 800, recentTurns: 4, hud: 'closed' };
const fold = (c) => host.foldChat(c);
const brief = (c) => { const f = fold(c), s = f.state, sh = s.entities.pc.sheet; return `at ${s.scene.at.replace('loc.', '')} · ${Math.floor(s.clock.minute / 60) % 24}:${String(s.clock.minute % 60).padStart(2, '0')} day ${1 + Math.floor(s.clock.minute / 1440)} · coin ${sh.coin_cp} · level ${sh.level} xp ${sh.xp} · quest ${s.quests[QUEST].status} · feat.1 ${s.features['feat.1'].status}/${s.features['feat.1'].hidden ? 'hidden' : 'known'} · fold errors ${f.errors.length}`; };
async function player(chat, mes, { selection = null, answers = [] } = {}) {
    const msg = { mes, is_user: true, is_system: false, extra: {} };
    if (selection) msg.extra.avereth_action_input = { v: 1, id: `in-${chat.length}`, revision: 1, base_revision: ai.actionPrefix(chat), encounter: null, mode: 'hud_roleplay', selection: { id: `sel-${chat.length}`, ...selection }, text: mes, label: mes };
    chat.push(msg);
    const calls = [];
    const r = await runtime.prepareGenerationAsync(chat, content, { type: 'normal', settings, llm: async ({ purpose }) => { calls.push(purpose); const i = answers.findIndex((a) => a.purpose === purpose); if (i < 0) throw new Error('unscripted ' + purpose); return answers.splice(i, 1)[0].content; } });
    const rec = host.rec(msg), o = rec?.events?.findLast?.((e) => e.t === 'outcome.recorded')?.d.outcome;
    console.log(`  > ${mes.slice(0, 70)}  →  ${r.action}${r.notice ? ` “${r.notice}”` : ''} · ${(o?.resolutions || []).map((x) => `${x.type}:${x.status}${x.reason ? ':' + x.reason : ''}`).join(', ')}${calls.length ? ` · LLM ${calls.join('+')}` : ' · no LLM call'}${o?.conditionals?.length ? ` · conditionals ${o.conditionals.map((k) => k.kind).join(',')}` : ''}${o?.auth?.pulse ? ` · pulse ${o.auth.pulse.open ? 'OPEN' : o.auth.pulse.reason || 'quiet'}` : ''}`);
    return r;
}
async function reply(chat, text, extraction) {
    chat.push({ mes: text, is_user: false, is_system: false, name: 'Narrator', extra: {} });
    const i = chat.length - 1;
    runtime.processReplyAny(chat, i, content, { hud: 'closed' });
    await runtime.runExtraction(chat, i, content, async () => JSON.stringify(extraction), { hud: 'closed' });
    const r = host.rec(chat[i]);
    console.log(`  < reply: ${r.extraction.status} · coin events ${r.events.filter((e) => e.t === 'coin.changed').map((e) => e.d.delta).join(',') || '-'} · rejected ${(r.rejected || []).map((x) => x.rule).join(',') || '-'}`);
}
const arrival = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'time', during: 'travel', evidence: 'out by the entry stair and an hour on the road', minutes: 70 }, { seq: 2, type: 'arrive', at: HALL, evidence: 'pushed open the Guild hall door', with: null }] };
const base = fixtures().user20.chat;
console.log(`${build}: start ${brief(base)}`);
if (N) {
    console.log('— typed path');
    const A = structuredClone(base), s = fold(A).state;
    const t = travel.travelOptions(s, content);
    console.log(`  Wege & Ziele: ${t.groups.map((g) => `${g.label}: ${g.options.map((o) => o.label + (o.disabled ? ' [gesperrt]' : '')).join(' | ')}`).join('  ·  ')}`);
    const out = t.options.find((o) => o.group === 'out' && o.to === HALL);
    await player(A, `Reise: ${out.label}`, { selection: { kind: 'go', move: 'go', to: out.to, label: out.label } });
    await reply(A, 'He climbed out by the entry stair and took the road back; by late afternoon he pushed open the Guild hall door.', arrival);
    console.log(`  ${brief(A)}`);
    const q = panes.questsModel(fold(A).state, content).find((x) => x.id === QUEST);
    console.log(`  Aufträge: ${q.title} · bereit ${q.ready} · Abgeben ${JSON.stringify(q.turnIn)}`);
    await player(A, `Abgeben: ${q.title}`, { selection: { kind: 'quest.turn_in', quest: QUEST } });
    await reply(A, 'The clerk counted nine silver onto the counter.', { scene: 'here', expected: {}, deltas: [] });
    console.log(`  ${brief(A)}`);
    await player(A, `Abgeben: ${q.title}`, { selection: { kind: 'quest.turn_in', quest: QUEST } });
    console.log(`  ${brief(A)}`);
}
console.log('— free text, one message');
const B = structuredClone(base);
const text = 'I leave the catacombs, walk back to the guild hall and turn the quest in.';
const plan = () => [{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'go', to: HALL, quote: 'I leave the catacombs, walk back to the guild hall' }, { seq: 2, type: 'quest.turn_in', quest: QUEST, quote: 'turn the quest in' }] }) }];
await player(B, text, { answers: plan() });
await reply(B, 'He climbed out by the entry stair and took the road back; by late afternoon he pushed open the Guild hall door and laid the slip on the counter.', { scene: null, expected: { 1: { arrived: true }, 2: { handled_by: null } }, deltas: arrival.deltas });
console.log(`  ${brief(B)}`);
await player(B, text, { answers: plan() });
console.log(`  ${brief(B)}`);
