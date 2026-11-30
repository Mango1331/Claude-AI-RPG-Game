// Probe 5: the typed travel choice with text. (a) "Text ist nur Rollenspiel" (hud_roleplay) with a text that names a
// further action; (b) the mixed mode (hud_free) with the planner's plan, compared with the free text of the same plan.
import { engine, rootOf, U20, SC, scripted, scores, NEVER, say, typed, reply, ex, panelLines, card, summary, replySummary, show, outcomeOf } from './lib.mjs';
const E = await engine(rootOf(process.argv[2]));
const S3 = 'loc.old_crown_catacombs.l1_s3', S2 = 'loc.old_crown_catacombs.l1_s2', CATA = 'loc.old_crown_catacombs', HALL = 'loc.alderwatch.guild_hall';
const QUEST = 'quest.clear_old_crown_catacombs_level_1';
const base = () => structuredClone(U20.chat.slice(0, 49));
const LABEL = "Hinaus und weiter: Adventurers' Guild hall, Alderwatch";
const sel = () => ({ id: 'sel', kind: 'go', move: 'go', to: HALL, label: LABEL });
const TEXT = 'I head out to the guild hall and turn the contract in there.';
const norm = (chat, i) => (E.rec(chat[i])?.events || []).filter((e) => !['turn.begun', 'cmd.interpreted', 'outcome.recorded', 'extract.applied', 'memory.recorded'].includes(e.t)).map((e) => JSON.parse(JSON.stringify(e, (k, v) => (['quote', 'input', 'input_hash', 'why', 'ms'].includes(k) ? undefined : v))));

// (a) roleplay mode with a text that names a turn-in
{
    const chat = base();
    const calls = [];
    const r = await typed(E, chat, sel(), { text: TEXT, mode: 'hud_roleplay', calls });
    const u = chat.length - 1;
    const o = outcomeOf(E, chat, u);
    show('a. hud_roleplay with "…and turn the contract in" in the text', { action: r.action, calls, player: summary(E, chat, u), lines: [...(o.actions || []), ...(o.extra || [])].map((l) => l.slice(0, 260)) });
    show('a. narrator context (engine block)', String(r.context?.text || '').split('\n').filter((l) => /PLAYER|roleplay|only|ROLEPLAY|typed|chosen|TURNS IN|contract/i.test(l)).map((l) => l.slice(0, 300)));
    await reply(E, chat, 'He walks back to Alderwatch, lays the slip on the counter and the clerk counts out nine silver.', ex({ 1: true }, [HALL]));
    const a = chat.length - 1, s = E.foldChat(chat).state;
    show('a. after the reply (the story tells a turn-in)', { at: s.scene.at, coin: s.entities.pc.sheet.coin_cp, quest: s.quests[QUEST].status, reply: replySummary(E, chat, a), panel: panelLines(chat, a), card: card(E, chat, u, a)?.items,
        corrections: E.rec(chat[a]).corrections });
}
// (b) mixed mode vs free text, per outcome
const plan = { commands: [{ seq: 1, type: 'go', to: HALL }, { seq: 2, type: 'quest.turn_in', quest: QUEST, quote: 'turn the contract in there' }], hud_binding: { id: 'sel', decision: 'use', seqs: [1] } };
const freePlan = [{ seq: 1, type: 'go', to: HALL, quote: 'I head out to the guild hall' }, { seq: 2, type: 'quest.turn_in', quest: QUEST, quote: 'turn the contract in there' }];
for (const [name, fail, extraction] of [['hall', false, ex({ 1: true }, [HALL])], ['gate only', false, ex({ 1: false }, [CATA])], ['none', false, ex({ 1: false }, [])], ['FAIL→s2', true, ex({ 1: true }, [HALL])], ['FAIL, s3 only', true, ex({ 1: false }, [S3])]]) {
    const body = async () => {
        const m = base(), f = base();
        const calls = [];
        const rm = await typed(E, m, sel(), { text: TEXT, mode: 'hud_free', plan, calls });
        await say(E, f, TEXT, freePlan);
        const um = m.length - 1, uf = f.length - 1;
        if (rm.action !== 'context') { show(`b. ${name}: mixed NOT PLAYED`, { action: rm.action, notice: rm.notice }); return; }
        await reply(E, m, 'He walks.', structuredClone(extraction));
        await reply(E, f, 'He walks.', structuredClone(extraction));
        const sm = E.foldChat(m).state, sf = E.foldChat(f).state;
        const same = { playerEvents: JSON.stringify(norm(m, um)) === JSON.stringify(norm(f, uf)), replyEvents: JSON.stringify(norm(m, um + 1)) === JSON.stringify(norm(f, uf + 1)),
            state: JSON.stringify([sm.scene.at, sm.entities.pc.sheet.coin_cp, sm.quests[QUEST].status, sm.clock.minute, sm.entities.pc.sheet.hp]) === JSON.stringify([sf.scene.at, sf.entities.pc.sheet.coin_cp, sf.quests[QUEST].status, sf.clock.minute, sf.entities.pc.sheet.hp]) };
        show(`b. ${name}: mixed vs free`, { calls, same, mixed: summary(E, m, um).resolutions, free: summary(E, f, uf).resolutions, state: [sm.scene.at, sm.entities.pc.sheet.coin_cp, sm.quests[QUEST].status],
            panelSame: JSON.stringify(panelLines(m, um + 1)) === JSON.stringify(panelLines(f, uf + 1)), cardM: card(E, m, um, um + 1)?.items, cardSame: JSON.stringify(card(E, m, um, um + 1)?.items) === JSON.stringify(card(E, f, uf, uf + 1)?.items) });
        if (!same.playerEvents) show('   player events differ', { mixed: norm(m, um).map((e) => e.t + ':' + JSON.stringify(e.d).slice(0, 160)), free: norm(f, uf).map((e) => e.t + ':' + JSON.stringify(e.d).slice(0, 160)) });
    };
    if (fail) await scores(E.content, { moderate: NEVER }, body); else await body();
}
// (c) mixed mode: what the planner may not do
const variants = {
    'turn-in placed BEFORE the bound GO': { commands: [{ seq: 1, type: 'quest.turn_in', quest: QUEST, quote: 'turn the contract in there' }, { seq: 2, type: 'go', to: HALL }], hud_binding: { id: 'sel', decision: 'use', seqs: [2] } },
    'no binding at all': { commands: [{ seq: 1, type: 'go', to: HALL, quote: 'I head out to the guild hall' }, { seq: 2, type: 'quest.turn_in', quest: QUEST, quote: 'turn the contract in there' }] },
    'bound GO to another place': { commands: [{ seq: 1, type: 'go', to: CATA }, { seq: 2, type: 'quest.turn_in', quest: QUEST, quote: 'turn the contract in there' }], hud_binding: { id: 'sel', decision: 'use', seqs: [1] } },
    'conflict': { commands: [], hud_binding: { id: 'sel', decision: 'conflict', seqs: [] } },
    'only the bound GO (the turn-in dropped by the planner)': { commands: [{ seq: 1, type: 'go', to: HALL }], hud_binding: { id: 'sel', decision: 'use', seqs: [1] } },
};
for (const [name, p] of Object.entries(variants)) {
    const m = base();
    const r = await typed(E, m, sel(), { text: TEXT, mode: 'hud_free', plan: p });
    const u = m.length - 1;
    show(`c. ${name}`, { action: r.action, notice: r.notice || null, player: summary(E, m, u), userPanel: panelLines(m, u) });
}
