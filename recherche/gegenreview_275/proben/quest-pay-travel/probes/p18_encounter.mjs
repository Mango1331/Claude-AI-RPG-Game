// Probe 18 (question 5): the journey of "go to the hall and turn the contract in" is cut by an attack on the road (PULSE
// window open, danger): what is booked, what the travel pane and the quests pane offer, the card and the panel.
import { engine, rootOf, SC, scripted, forcePulse, say, sys, typed, reply, ex, panelLines, card, summary, replySummary, show, outcomeOf } from './lib.mjs';
const E = await engine(rootOf(process.argv[2]));
const HALL = 'loc.alderwatch.guild_hall', QUEST = 'quest.clear_the_old_crown_catacombs_level_1';
await forcePulse(E.content, { open: true, kind: 'danger' }, async () => {
    const chat = structuredClone(SC.s10_charakter.chat);
    await say(E, chat, 'I walk back to the guild hall in Alderwatch and turn the contract in.', [{ seq: 1, type: 'go', to: HALL, quote: 'I walk back to the guild hall in Alderwatch' }, { seq: 2, type: 'quest.turn_in', quest: QUEST, quote: 'turn the contract in' }]);
    const u = chat.length - 1;
    const prose = 'Halfway down the hill road a scarred roadman steps out of the hedge with a cudgel. "Your purse," he says, and swings the cudgel at Alaric\'s head.';
    const extraction = { scene: 'here', expected: { 1: { arrived: false } }, deltas: [
        { seq: 1, type: 'person.new', ref: 'roadman', name: null, role: 'roadman', desc: ['a scarred roadman with a cudgel'], armed: 'cudgel', present: true, relevant: true, threat: true, at: null, band: 'SHORT', distinct_from: null, individual_rank: null },
        { seq: 2, type: 'hostile', by: ['roadman'], scope: 'all', evidence: "swings the cudgel at Alaric's head" },
    ], memory: null };
    const rr = await reply(E, chat, prose, extraction);
    const s = E.foldChat(chat).state;
    const t = E.travelOptions(s, E.content);
    show('after the attack on the road', { res: summary(E, chat, u).resolutions, extraction: rr.res, at: s.scene.at, place: s.scene.place, mode: s.mode, encounter: !!s.encounter, pending_combat: (s.pending_combat || []).length, coin: s.entities.pc.sheet.coin_cp, quest: s.quests[QUEST].status,
        reply: replySummary(E, chat, u + 1), panel: panelLines(chat, u + 1).slice(0, 12), card: card(E, chat, u, u + 1)?.items,
        travel: { blocked: t.blocked, options: t.options.length }, questsPane: E.questsModel(s, E.content).map((q) => ({ ready: q.ready, turnIn: q.turnIn, hall: q.hall })),
        typedContinue: E.validateActionSelection({ id: 'x', kind: 'go', move: 'go', to: HALL, label: 'Weiter' }, s, E.content), typedTurnIn: E.validateActionSelection({ id: 'x', kind: 'quest.turn_in', quest: QUEST }, s, E.content) });
    // a #go during the fight / pending fight
    const r = await sys(E, chat, '#go ' + HALL);
    show('#go while the attack is pending', { action: r.action, notice: r.notice || null });
});
