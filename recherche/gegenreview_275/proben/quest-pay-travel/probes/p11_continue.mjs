// Probe 11 (question 5): an interrupted journey and its continuation. s10_charakter at the gate: "go to the hall and turn
// the contract in"; the PULSE window opens on the road (no arrival reported: the engine's road stop). Then: what the
// travel pane offers, a rest and a system action in between, the continuation, and what became of the turn-in.
import { engine, rootOf, SC, scripted, forcePulse, say, sys, typed, reply, ex, panelLines, card, summary, replySummary, show, outcomeOf } from './lib.mjs';
const E = await engine(rootOf(process.argv[2]));
const HALL = 'loc.alderwatch.guild_hall', CATA = 'loc.old_crown_catacombs';
const QUEST = 'quest.clear_the_old_crown_catacombs_level_1';
const opts = (chat) => { const s = E.foldChat(chat).state; const t = E.travelOptions(s, E.content); return { blocked: t.blocked, situation: t.situation?.kind, options: t.options.filter((o) => ['underway', 'here'].includes(o.group) || o.to === HALL).map((o) => `${o.group}:${o.kind}:${typeof o.to === 'string' ? o.to : JSON.stringify(o.to)} "${o.label}"${o.disabled ? ' DISABLED ' + o.disabled : ''}`) }; };
const st = (chat) => { const s = E.foldChat(chat).state; return { at: s.scene.at, place: s.scene.place, approaching: s.scene.approaching || null, coin: s.entities.pc.sheet.coin_cp, quest: s.quests[QUEST].status, minute: s.clock.minute, intents: Object.values(s.intents || {}).filter((i) => i.status !== 'done').map((i) => `${i.goal}:${i.status}`), present: s.scene.present.filter((x) => x !== 'pc'), pane: E.questsModel(s, E.content).map((q) => ({ ready: q.ready, turnIn: q.turnIn, hall: q.hall })) }; };
const chat = structuredClone(SC.s10_charakter.chat);
show('0. start', st(chat));
// 1. the original message; the window opens (a meeting on the road), the reply reports no arrival
await forcePulse(E.content, { open: true, kind: 'meeting' }, async () => {
    await say(E, chat, 'I walk back to the guild hall in Alderwatch and turn the contract in.', [{ seq: 1, type: 'go', to: HALL, quote: 'I walk back to the guild hall in Alderwatch' }, { seq: 2, type: 'quest.turn_in', quest: QUEST, quote: 'turn the contract in' }]);
});
const u1 = chat.length - 1;
show('1. player turn', summary(E, chat, u1));
await reply(E, chat, 'Halfway down the hill road a pedlar waves him down and starts to talk.', ex({ 1: false }, []));
show('1. after the reply (road stop)', { ...st(chat), reply: replySummary(E, chat, u1 + 1), panel: panelLines(chat, u1 + 1), card: card(E, chat, u1, u1 + 1)?.items });
show('1. travel pane at the stop', opts(chat));
// 2. a system action in between (#rest 30) with the window closed
await forcePulse(E.content, { open: false }, async () => {
    const r = await sys(E, chat, '#rest 30');
    show('2. #rest 30 at the stop', { action: r.action, panels: (r.panels || []).map((p) => p.slice(0, 160)), state: st(chat) });
    if (r.action === 'panels') chat.push({ mes: r.panels.join('\n'), is_user: false, is_system: true, extra: {} });
});
show('2. travel pane after the rest', opts(chat));
// 3. another system action (#status)
const r3 = await sys(E, chat, '#status');
show('3. #status', { action: r3.action });
if (r3.action === 'panels') chat.push({ mes: r3.panels.join('\n'), is_user: false, is_system: true, extra: {} });
// 4. continue with the pane's choice (typed, text only roleplay)
const s4 = E.foldChat(chat).state;
const o4 = E.travelOptions(s4, E.content).options.find((o) => o.group === 'underway' && !o.disabled) || E.travelById(s4, E.content, HALL);
show('4. the option chosen', o4 && { key: o4.key, kind: o4.kind, to: o4.to, label: o4.label, group: o4.group });
await forcePulse(E.content, { open: false }, async () => {
    const calls = [];
    const r = await typed(E, chat, { id: 'c1', kind: 'go', move: o4.kind, ...(o4.kind === 'go' ? { to: o4.to } : {}), label: o4.label }, { calls });
    show('4. typed continue', { action: r.action, notice: r.notice || null, calls, player: summary(E, chat, chat.length - 1) });
});
const u4 = chat.length - 1;
const goal4 = outcomeOf(E, chat, u4)?.auth?.gos?.[0]?.to;
await reply(E, chat, 'He walks on and reaches the town.', ex({ 1: true }, [goal4]));
show('4. after the continuation', { ...st(chat), reply: replySummary(E, chat, u4 + 1), panel: panelLines(chat, u4 + 1), card: card(E, chat, u4, u4 + 1)?.items });
show('4. travel pane now', opts(chat));
