// Q3: three chats of .270 campaigns CONTINUED ON .275 with everything .275 adds: the D9 trap turn (springs with
// passed/path/index), a trap that catches him (stop, "walk stopped", past_stop, elsewhere), system actions (#drop, #take
// of his own laid piece, #unequip, #equip, #use, #rest until morning, #assign), typed selections of the new kinds (go
// with stealth, board.read, quest.abandon, give, train, development.accept/decline), the mixed mode with a travel choice.
// Runs on .275 only and writes the chats as SillyTavern would save them. Usage: node q3_make.mjs <out.json>
import fs from 'node:fs';
import { ROOTS, mod, productContent, fixtures } from './lib.mjs';
const root = ROOTS.p275;
const host = await mod(root, 'src/host.js'), runtime = await mod(root, 'src/v4/runtime.js'), ai = await mod(root, 'src/action_input.js');
const travel = await mod(root, 'src/v4/travel_options.js'), panes = await mod(root, 'src/ui/model/panes.js'), growth = await mod(root, 'src/ui/model/growth.js');
const content = await productContent(root);
const fx = fixtures();
const settings = { planner: true, budget: 1400, rulesBudget: 800, recentTurns: 4, hud: 'closed' };
const log = [];
const fold = (chat) => host.foldChat(chat).state;
const llmOf = (answers, calls) => async ({ purpose }) => { calls.push(purpose); const i = answers.findIndex((a) => a.purpose === purpose.replace(/_(repair|recovery)$/, '')); if (i < 0) throw Object.assign(new Error('unscripted ' + purpose), { code: 'LLM_PROVIDER', status: 400, retryable: false }); return answers.splice(i, 1)[0].content; };

async function player(chat, tag, mes, { selection = null, mode = 'hud_roleplay', answers = [] } = {}) {
    const msg = { mes, is_user: true, is_system: false, extra: {} };
    if (selection) msg.extra.avereth_action_input = { v: 1, id: `in-${chat.length}`, revision: 1, base_revision: ai.actionPrefix(chat), encounter: fold(chat).encounter?.id || null, mode, selection: { id: `sel-${chat.length}`, ...selection }, text: mes, label: mes };
    chat.push(msg);
    const calls = [];
    const r = await runtime.prepareGenerationAsync(chat, content, { type: 'normal', settings, llm: llmOf(structuredClone(answers), calls) });
    const rec = host.rec(msg), o = rec?.events?.findLast?.((e) => e.t === 'outcome.recorded')?.d.outcome;
    if (r.action === 'panels') { msg.is_system = true; chat.push({ name: 'Avereth System', is_user: false, is_system: true, mes: '```\n' + r.panels.join('\n\n') + '\n```', extra: { type: 'comment', isSmallSys: false, avereth_panel: true } }); }
    log.push({ tag, mes, action: r.action, notice: r.notice || rec?.action_error || null, calls, res: (o?.resolutions || []).map((x) => `${x.type}:${x.status}${x.reason ? ':' + x.reason : ''}`), panel: r.panels ? r.panels.join(' ').replace(/\s+/g, ' ').slice(0, 150) : null,
        events: (rec?.events || []).map((e) => e.t).filter((t) => !['turn.begun', 'cmd.interpreted', 'outcome.recorded', 'cmd.resolved'].includes(t)) });
    return r;
}
async function reply(chat, tag, text, extraction) {
    chat.push({ mes: text, is_user: false, is_system: false, name: 'Narrator', extra: {} });
    const i = chat.length - 1;
    const got = runtime.processReplyAny(chat, i, content, { hud: 'closed' });
    let ex = null;
    if (got.extract) ex = await runtime.runExtraction(chat, i, content, async ({ purpose }) => { if (!purpose.startsWith('extract')) throw new Error('unscripted ' + purpose); return JSON.stringify(extraction); }, { hud: 'closed' });
    const rec = host.rec(chat[i]);
    log.push({ tag: `${tag} (reply)`, status: rec?.extraction?.status, error: rec?.extraction?.error || null, events: (rec?.events || []).map((e) => e.t === 'delta.rejected' ? `delta.rejected:${e.d.rule}` : e.t), at: fold(chat).scene.at });
    return ex;
}
const quiet = { scene: 'here', expected: {}, deltas: [], memory: null };
const arrive = (seq, at) => ({ scene: 'here', expected: { [seq]: { arrived: true, at, with: null } }, deltas: [{ seq: 1, type: 'arrive', at, with: null, forced_by: null }], memory: null });
const playerAgain = async (chat, i, answers) => { delete chat[i].extra.avereth; return runtime.prepareGenerationAsync(chat, content, { type: 'normal', settings, llm: llmOf(structuredClone(answers), []) }); };
const replyAgain = async (chat, i, answers) => { delete chat[i].extra.avereth; delete chat[i].extra.display_text; runtime.processReplyAny(chat, i, content, { hud: 'closed' }); await runtime.runExtraction(chat, i, content, llmOf(structuredClone(answers), []), { hud: 'closed' }); };
const snap = (chat, tag) => { const s = fold(chat), o = s.last?.outcome; log.push({ tag, at: s.scene.at, minute: s.clock.minute, coin: s.entities.pc.sheet.coin_cp, hp: s.entities.pc.sheet.hp, level: s.entities.pc.sheet.level, free: s.entities.pc.sheet.free_points || 0 }); return s; };

// ---------------------------------------------------------------- A: User20, the D9 turn on .275, then on at the hall
const U = fx.user20;
const A = structuredClone(U.chat.slice(0, 51));
await playerAgain(A, 49, U.answers['49']);
{ const o = host.rec(A[49]).events.findLast((e) => e.t === 'outcome.recorded').d.outcome; log.push({ tag: 'A M49 again on .275', conditionals: o.conditionals.map((k) => ({ kind: k.kind, at: k.at, success: k.success, passed: k.passed, path: k.path?.length, index: k.index })), stops: o.auth.gos.map((g) => g.stop || null), pulse: o.auth.pulse?.reason }); }
await replyAgain(A, 50, U.answers['50']);
{ const r = host.rec(A[50]); log.push({ tag: 'A M50 again on .275', status: r.extraction.status, rejected: (r.rejected || []).map((x) => x.rule), events: r.events.map((e) => e.t).filter((t) => ['check.recorded', 'feature.set', 'coin.changed', 'quest.status', 'scene.moved'].includes(t)) }); }
let s = snap(A, 'A after M50');
await player(A, 'A #assign', '#assign INT 3 WIL 2');
await player(A, 'A typed board.read', 'Gildenbrett lesen', { selection: { kind: 'board.read' }, answers: U.answers['11'].filter((a) => a.purpose === 'board') });
await reply(A, 'A board', 'He read the postings under the wax stubs, one by one.', quiet);
s = fold(A);
const listed = Object.values(s.quests).find((q) => q.status === 'listed' && q.kind === 'guild_contract');
if (listed) {
    await player(A, 'A typed quest.accept (old kind)', `Annehmen: ${listed.title}`, { selection: { kind: 'quest.accept', quest: listed.id } });
    await reply(A, 'A accept', 'The clerk stamped the slip and slid it across the counter.', quiet);
    await player(A, 'A typed quest.abandon (new kind)', `Aufgeben: ${listed.title}`, { selection: { kind: 'quest.abandon', quest: listed.id } });
    await reply(A, 'A abandon', 'He put the slip back on the counter. The clerk took it without a word.', quiet);
}
s = fold(A);
let inv = panes.inventoryModel(s, content).groups.flatMap((g) => g.items);
const loot = inv.find((i) => /Bone|Dust|knife/i.test(i.name) && i.drop);
await player(A, 'A #drop', `#drop ${loot.id}${loot.units > 1 ? ' 1' : ''}`);
s = fold(A);
const laid = Object.values(s.objects).filter((o) => o.laid_by_pc && o.holder?.loc === s.scene.at).at(-1);
log.push({ tag: 'A laid object', id: laid?.id, laid_by_pc: laid?.laid_by_pc, traders_here: s.scene.present.filter((id) => id !== 'pc').length });
await player(A, 'A #take (his own laid piece, a clerk here)', `#take ${laid.id}`);
await player(A, 'A #unequip', '#unequip weapon');
s = fold(A);
const staff = panes.inventoryModel(s, content).groups.flatMap((g) => g.items).find((i) => i.equippable);
await player(A, 'A #equip', `#equip ${staff.id}`);
s = fold(A);
const clerk = s.scene.present.find((id) => id !== 'pc' && s.entities[id]?.kind === 'npc');
inv = panes.inventoryModel(s, content).groups.flatMap((g) => g.items);
const gift = inv.find((i) => i.give && /Bone|Dust/i.test(i.name));
if (clerk && gift) {
    await player(A, 'A typed give (new kind)', `Geben: ${gift.name}`, { selection: { kind: 'give', object: gift.id, to: clerk, ...(gift.units > 1 ? { qty: 1 } : {}) } });
    await reply(A, 'A give', 'The clerk turned the thing over in her fingers and set it under the counter.', quiet);
}
await player(A, 'A typed train (new kind)', 'Lernen: Wille (1 Stunde)', { selection: { kind: 'train', learn: 'WIL', minutes: 60 } });
await reply(A, 'A train', 'He sat with his back to the wall and worked at holding one thought still for an hour.', { scene: 'here', expected: { 1: { minutes: 60, done: true } }, deltas: [{ seq: 1, type: 'time', during: 'scene', evidence: 'worked at holding one thought still for an hour', minutes: 60 }], memory: null });
await player(A, 'A #rest until morning', '#rest until morning');
s = snap(A, 'A after the rest');
const town = travel.travelOptions(s, content).options.find((o) => !o.disabled && o.kind === 'go' && o.to === 'loc.alderwatch');
if (town) {
    await player(A, 'A typed go with stealth (new kind)', `Reise: ${town.label} · leise`, { selection: { kind: 'go', move: 'go', to: town.to, stealth: true, label: town.label } });
    await reply(A, 'A go', 'He slipped out into the street and kept to the wall until the square opened before him.', arrive(1, town.to));
}
s = fold(A);
const back = travel.travelOptions(s, content).options.find((o) => !o.disabled && o.kind === 'go' && o.to === 'loc.alderwatch.guild_hall');
if (back) {
    await player(A, 'A mixed mode: travel choice + free text (hud_free)', 'I head back, humming.', { mode: 'hud_free', selection: { kind: 'go', move: 'go', to: back.to, label: back.label },
        answers: [{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'go', to: back.to }], hud_binding: { id: `sel-${A.length}`, decision: 'use', seqs: [1] } }) }] });
    await reply(A, 'A go back', 'The hall door stood open; he went in.', arrive(1, back.to));
}
snap(A, 'A end');

// ---------------------------------------------------------------- B: s08_handel (class offer open, a companion, a ration)
const B = structuredClone(fx.s08_handel.chat);
s = fold(B);
const g = growth.growthModel(s, content);
const cls = g.offers.find((o) => o.kind === 'class');
log.push({ tag: 'B offers', offers: g.offers.map((o) => `${o.kind}:${o.id}`), options: cls?.options.map((o) => o.id) });
const ration = panes.inventoryModel(s, content).groups.flatMap((x) => x.items).find((i) => i.useAs === 'system');
if (ration) await player(B, 'B #use', `#use ${ration.id}`);
{
    const st = fold(B), items = panes.inventoryModel(st, content).groups.flatMap((x) => x.items);
    const piece = items.find((i) => i.give && !i.quest && i.units > 1) || items.find((i) => i.give && !i.quest);
    const to = st.scene.present.find((id) => st.party?.members?.[id]);
    if (piece && to) {
        await player(B, 'B typed give (new kind)', `Geben: ${piece.name}`, { selection: { kind: 'give', object: piece.id, to, ...(piece.units > 1 ? { qty: 1 } : {}) } });
        await reply(B, 'B give', 'Ossen took it, weighed it in his palm and tucked it away.', quiet);
    }
}
if (cls) {
    await player(B, 'B typed development.decline (new kind)', 'Später: Klassenwahl', { selection: { kind: 'development.decline', offer: cls.id } });
    await reply(B, 'B decline', 'He let the choice lie a while longer.', quiet);
    s = fold(B);
    const again = growth.growthModel(s, content).offers.find((o) => o.kind === 'class');
    log.push({ tag: 'B class offer after the decline', still: !!again });
    const opt = (again || cls).options[0];
    await player(B, 'B typed development.accept (new kind)', `Annehmen: ${opt.name}`, { selection: { kind: 'development.accept', offer: opt.id } });
    await reply(B, 'B accept', 'The choice settled into him like a held breath let go.', quiet);
}
snap(B, 'B end');

// ---------------------------------------------------------------- C: User20, the trap catches him (a fixed stop)
const C = structuredClone(U.chat.slice(0, 51));
const was = { ...content.rules.checks.difficulty_scores };
content.rules.checks.difficulty_scores.moderate = 1e9;
await playerAgain(C, 49, U.answers['49']);
{ const o = host.rec(C[49]).events.findLast((e) => e.t === 'outcome.recorded').d.outcome; log.push({ tag: 'C M49 again on .275, the roll fails', conditionals: o.conditionals.map((k) => ({ kind: k.kind, at: k.at, success: k.success, passed: k.passed, path: k.path?.length, index: k.index })), stops: o.auth.gos.map((x) => x.stop || null), res: o.resolutions.map((x) => `${x.type}:${x.status}${x.reason ? ':' + x.reason : ''}`), pulse: o.auth.pulse?.reason }); }
await replyAgain(C, 50, U.answers['50']);
{ const r = host.rec(C[50]); log.push({ tag: 'C M50 again on .275', status: r.extraction.status, rejected: (r.rejected || []).map((x) => x.rule), panel: String(r.panel || '').replace(/\s+/g, ' ').slice(0, 300) }); }
Object.assign(content.rules.checks.difficulty_scores, was);
snap(C, 'C end');

for (const x of log) console.log(JSON.stringify(x).slice(0, 520));
const builds = (chat) => [...new Set(chat.map((m) => m.extra?.avereth?.build).filter(Boolean))];
console.log('builds in A:', builds(A).join(','), '| B:', builds(B).join(','), '| C:', builds(C).join(','));
fs.writeFileSync(process.argv[2], JSON.stringify({ A, B, C }));
