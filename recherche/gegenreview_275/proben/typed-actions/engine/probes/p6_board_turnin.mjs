// Q6: board.read in hud_roleplay (who calls the generator, failure), turn-in: regenerate/swipe pay once
import { load, scenarios, user20, scripted } from './lib.mjs';
const root = process.cwd();
const { content, foldChat, rec, prepareGenerationAsync, processReplyAny, runExtraction, ai } = await load(root);
const SC = scenarios(root), U = user20(root);
const push = (chat, selection, { text = 'Aktion', mode = 'hud_roleplay' } = {}) => chat.push({ mes: text, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-1', revision: 1, base_revision: ai.actionPrefix(chat), encounter: null, mode, selection: { id: 'sel-1', ...selection }, text, label: text } } });
const run = async (chat, answers, type = 'normal') => { const calls = []; let r, err; try { r = await prepareGenerationAsync(chat, content, { type, llm: scripted(structuredClone(answers), calls, { strict: false }) }); } catch (e) { err = e; } return { r, calls, err }; };
const ev = (chat, i = chat.length - 1) => (rec(chat[i])?.events || []);
const types = (chat, i) => ev(chat, i).map((e) => e.t).join(',');
const strip = (e) => { const d = structuredClone(e.d); if (e.t === 'cmd.resolved') delete d.quote; if (e.t === 'outcome.recorded') { for (const x of d.outcome?.resolutions || []) delete x.quote; d.outcome.actions = (d.outcome.actions || []).map((a) => a.replace(/"[^"]*"/g, '"…"')); } return JSON.stringify({ t: e.t, d, r: e.rng_to }); };
const cmp = (a, b) => { const x = ev(a).filter((e) => !['turn.begun', 'cmd.interpreted'].includes(e.t)).map(strip), y = ev(b).filter((e) => !['turn.begun', 'cmd.interpreted'].includes(e.t)).map(strip); return JSON.stringify(x) === JSON.stringify(y) ? 'EQUAL' : `DIFFER (${x.length} vs ${y.length})`; };

console.log('--- (a) first look of the day at u20@11: typed board.read with the archived generator answer');
{
    const base = structuredClone(U.chat.slice(0, 11));
    const boardAns = U.answers[11].find((x) => x.purpose === 'board');
    const planAns = U.answers[11].find((x) => x.purpose === 'plan');
    const s = foldChat(base).state;
    console.log(' check:', JSON.stringify(ai.validateActionSelection({ id: 'x', kind: 'board.read' }, s, content)).slice(0, 200));
    const a = structuredClone(base), b = structuredClone(base);
    push(a, { kind: 'board.read' }, { text: 'Gildenbrett lesen' });
    const ta = await run(a, [boardAns]);
    b.push({ mes: U.chat[11].mes, is_user: true, is_system: false, extra: {} });
    const tb = await run(b, [planAns, boardAns]);
    console.log(' typed calls', ta.calls, 'action', ta.r?.action, 'err', ta.err?.message, '| planned calls', tb.calls, 'action', tb.r?.action);
    console.log(' typed events:', types(a));
    console.log(' typed vs planned:', cmp(a, b), '| typed vs archived record:', JSON.stringify(ev(a).filter((e) => e.t === 'quest.created').map((e) => e.d.quest?.id || e.d.id)) === JSON.stringify(ev(U.chat, 11).filter((e) => e.t === 'quest.created').map((e) => e.d.quest?.id || e.d.id)) ? 'same listings as the archived turn' : 'other listings');
    console.log(' board meta', JSON.stringify(rec(a.at(-1)).board).slice(0, 200));
    console.log(' listed after:', Object.values(foldChat(a).state.quests).filter((q) => q.status === 'listed').length);
}
console.log('--- (b) the generator fails (provider error / invalid answer)');
for (const [label, answers] of [['throws', []], ['invalid json', [{ purpose: 'board', content: 'not json' }, { purpose: 'board', content: 'still not json' }]], ['empty listings', [{ purpose: 'board', content: '{"listings":[]}' }, { purpose: 'board', content: '{"listings":[]}' }]]]) {
    const base = structuredClone(U.chat.slice(0, 11));
    const before = foldChat(base).state;
    const a = structuredClone(base), b = structuredClone(base);
    push(a, { kind: 'board.read' }, { text: 'Gildenbrett lesen' });
    const ta = await run(a, answers);
    b.push({ mes: U.chat[11].mes, is_user: true, is_system: false, extra: {} });
    const tb = await run(b, [U.answers[11].find((x) => x.purpose === 'plan'), ...answers]);
    const after = foldChat(a).state;
    console.log(` [${label}] typed calls=${ta.calls} action=${ta.r?.action} panels=${JSON.stringify(ta.r?.panels)} err=${ta.err?.message || ''}`);
    console.log(`   events: ${types(a)}`);
    console.log(`   board meta: ${JSON.stringify(rec(a.at(-1)).board).slice(0, 260)}`);
    console.log(`   state: turn ${before.turn}->${after.turn} clock ${before.clock.minute}->${after.clock.minute} listed ${Object.values(after.quests).filter((q) => q.status === 'listed').length} rng ${before.rng.n}->${after.rng.n}; typed vs planned: ${cmp(a, b)} (planned calls=${tb.calls} action=${tb.r?.action})`);
    // regenerate of the same message (the panel was posted): asks again?
    const again = await run(a, [U.answers[11].find((x) => x.purpose === 'board')], 'regenerate');
    console.log(`   regenerate after the failure: calls=${again.calls} action=${again.r?.action} listed=${Object.values(foldChat(a).state.quests).filter((q) => q.status === 'listed').length}`);
    // a new typed read right after it
    const c = structuredClone(a);
    c.push({ mes: '[SYSTEM // QUESTBOARD] ...', is_user: false, is_system: true, extra: {} });
    push(c, { kind: 'board.read' }, { text: 'Gildenbrett lesen' });
    const t2 = await run(c, [U.answers[11].find((x) => x.purpose === 'board')]);
    console.log(`   a second typed read: calls=${t2.calls} action=${t2.r?.action} err=${rec(c.at(-1))?.action_error || t2.err?.message || ''} listed=${Object.values(foldChat(c).state.quests).filter((q) => q.status === 'listed').length}`);
}
console.log('--- (c) turn-in at s01_stadt@67: regenerate / swipe / continue of the turn pay once');
{
    const base = structuredClone(SC.s01_stadt.chat.slice(0, 67)), s = foldChat(base).state;
    const q = Object.values(s.quests).find((x) => x.kind === 'guild_contract' && x.status === 'active');
    const a = structuredClone(base);
    push(a, { kind: 'quest.turn_in', quest: q.id }, { text: `Abgeben: ${q.title}` });
    const t1 = await run(a, []);
    const coin = (c) => foldChat(c).state.entities.pc.sheet.coin_cp;
    console.log(` coin before ${s.entities.pc.sheet.coin_cp}, after the typed turn-in ${coin(a)} (payout ${q.payout_cp}); action=${t1.r?.action} calls=${t1.calls}`);
    const snapshot = JSON.stringify(rec(a.at(-1)).events);
    for (const type of ['regenerate', 'swipe', 'continue', 'normal']) {
        const t = await run(a, [], type);
        console.log(`  ${type}: action=${t.r?.action} calls=${t.calls} coin=${coin(a)} record unchanged=${JSON.stringify(rec(a.at(-1)).events) === snapshot} quest=${foldChat(a).state.quests[q.id].status}`);
    }
    // the reply comes, then a swipe of the reply: still once
    a.push({ mes: 'The clerk counts the coins onto the counter.', is_user: false, is_system: false, extra: {} });
    const i = a.length - 1;
    const pr = processReplyAny(a, i, content, {});
    if (pr?.extract) await runExtraction(a, i, content, scripted([{ purpose: 'extract', content: JSON.stringify({ scene: 'here', expected: {}, deltas: [] }) }], [], { strict: false }));
    console.log(`  after the reply: coin=${coin(a)} quest=${foldChat(a).state.quests[q.id].status}`);
    // a second typed turn-in of the same contract: refused by the check, nothing paid
    const v = ai.validateActionSelection({ id: 'x', kind: 'quest.turn_in', quest: q.id }, foldChat(a).state, content);
    console.log(`  a second turn-in check: ${JSON.stringify(v)}`);
    const b = structuredClone(a);
    push(b, { kind: 'quest.turn_in', quest: q.id }, { text: 'Abgeben' });
    const t3 = await run(b, []);
    console.log(`  a second typed turn-in sent anyway: action=${t3.r?.action} notice=${t3.r?.notice} coin=${coin(b)}`);
    // an edit of the booked typed message
    const c = structuredClone(a.slice(0, 68));
    c[67].mes = 'Abgeben, and give me double.';
    const t4 = await run(c, [], 'regenerate');
    console.log(`  the text of the booked typed turn edited: action=${t4.r?.action} notice=${t4.r?.notice} coin=${coin(c)}`);
}
