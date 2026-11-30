// Probe 9 (question 1, "a refused gate"): at the gate of the catacombs (s10_charakter) with the gate made full or with
// a fee due (the stored dungeon.established event of the fixture changed: test data, as the product tests change a trap).
import { engine, rootOf, SC, scripted, forcePulse, say, sys, typed, reply, ex, panelLines, card, summary, replySummary, show, outcomeOf } from './lib.mjs';
const E = await engine(rootOf(process.argv[2]));
const CATA = 'loc.old_crown_catacombs', HALL = 'loc.alderwatch.guild_hall';
const QUEST = 'quest.clear_the_old_crown_catacombs_level_1';
const REST = (min) => ({ type: 'activity', kind: 'rest', what: null, minutes: min, until: null, learn: null, learn_rank: null, teacher: null, tags: null, aspects: null, material: null });
function base(kind) {
    const chat = structuredClone(SC.s10_charakter.chat);
    const e = E.rec(chat[49]).events.find((x) => x.t === 'dungeon.established');
    if (kind === 'full') e.d.dungeon.capacity = 2;
    if (kind === 'fee') { e.d.dungeon.gate.fee_cp = 10; e.d.dungeon.gate.contract_free = false; }
    return chat;
}
async function run(label, kind, text, plan, { extraction = null, typedSel = null } = {}) {
    await forcePulse(E.content, { open: false }, async () => {
        const chat = base(kind);
        const before = E.foldChat(chat).state;
        let r;
        try { r = typedSel ? await typed(E, chat, typedSel, { text }) : text.startsWith('#') ? await sys(E, chat, text) : await say(E, chat, text, plan); } catch (e) { show(label, { error: e.message }); return; }
        const u = chat.length - 1, o = outcomeOf(E, chat, u), mid = E.foldChat(chat).state;
        const out = { action: r.action, notice: r.notice || null, player: summary(E, chat, u), lines: [...(o?.actions || []), ...(o?.extra || [])].map((l) => l.slice(0, 210)), engine_lines: (o?.engine_lines || []).map((l) => l.slice(0, 160)),
            mid: { at: mid.scene.at, coin: mid.entities.pc.sheet.coin_cp, minutes: mid.clock.minute - before.clock.minute, pass: mid.dungeons[CATA].pass || null, offers: Object.values(mid.offers).filter((x) => x.gate).map((x) => [x.id, x.status]), decisions: (mid.decisions || []).filter((d) => d.kind !== 'class').map((d) => [d.id, d.kind, d.state ?? null]) } };
        if (r.action === 'context' && extraction) {
            await reply(E, chat, 'He does as he says.', extraction);
            const a = chat.length - 1, s = E.foldChat(chat).state;
            Object.assign(out, { after: { at: s.scene.at, coin: s.entities.pc.sheet.coin_cp, quest: s.quests[QUEST].status, minutes: s.clock.minute - before.clock.minute, pass: s.dungeons[CATA].pass || null }, reply: replySummary(E, chat, a), panel: panelLines(chat, a), card: card(E, chat, u, a)?.items });
        } else if (r.panels) out.panels = r.panels.map((p) => p.slice(0, 500));
        show(label, out);
    });
}
const ENTER = { type: 'go', to: CATA, quote: 'I enter the Old Crown Catacombs' };
const noArr = (extra = {}) => ({ scene: 'here', expected: extra, deltas: [], memory: null });
// --- the gate is full
if (E.travelOptions) { const s = E.foldChat(base('full')).state; show('pane at the full gate', E.travelOptions(s, E.content).options.filter((o) => o.enter).map((o) => ({ label: o.label, sub: o.sub, disabled: o.disabled }))); }
await run('G1 full: enter + rest inside (no needs)', 'full', 'I enter the Old Crown Catacombs and rest an hour inside.', [{ seq: 1, ...ENTER }, { seq: 2, ...REST(60), quote: 'rest an hour inside' }], { extraction: noArr({ 2: { minutes: 0, done: true } }) });
await run('G2 full: enter + rest inside (needs 1)', 'full', 'I enter the Old Crown Catacombs and rest an hour inside.', [{ seq: 1, ...ENTER }, { seq: 2, ...REST(60), quote: 'rest an hour inside', needs: 1 }], { extraction: noArr() });
await run('G3 full: enter, then back to the hall and turn in', 'full', 'I enter the Old Crown Catacombs for a last look, then walk to the guild hall and turn the contract in.',
    [{ seq: 1, ...ENTER }, { seq: 2, type: 'go', to: HALL, quote: 'walk to the guild hall' }, { seq: 3, type: 'quest.turn_in', quest: QUEST, quote: 'turn the contract in' }], { extraction: ex({ 2: true, 3: { handled_by: null } }, [{ type: 'arrive', at: HALL, with: null, forced_by: null }]) });
await run('G4 full: #go (the same id means going in)', 'full', '#go ' + CATA, null, {});
// --- a fee is due
if (E.travelOptions) { const s = E.foldChat(base('fee')).state; show('pane at the gate with a fee', E.travelOptions(s, E.content).options.filter((o) => o.enter).map((o) => ({ label: o.label, sub: o.sub, disabled: o.disabled }))); }
await run('F1 fee: enter only', 'fee', 'I enter the Old Crown Catacombs.', [{ seq: 1, ...ENTER }], { extraction: noArr() });
await run('F2 fee: enter + rest inside (no needs)', 'fee', 'I enter the Old Crown Catacombs and rest an hour inside.', [{ seq: 1, ...ENTER }, { seq: 2, ...REST(60), quote: 'rest an hour inside' }], { extraction: noArr({ 2: { minutes: 0, done: true } }) });
await run('F3 fee: enter, then pay the fee (pay after the pending GO)', 'fee', 'I enter the Old Crown Catacombs and pay the fee.', [{ seq: 1, ...ENTER }, { seq: 2, type: 'pay', to: { new: 'the temple wardens' }, amount_cp: null, for: 'the entry fee', money: null, recipient_quote: null, quote: 'pay the fee' }], { extraction: noArr() });
await run('F4 fee: typed "Eintreten" in roleplay mode', 'fee', 'Reise: Eintreten', null, { typedSel: { id: 's', kind: 'go', move: 'go', to: CATA, enter: true, label: 'Eintreten: Old Crown Catacombs' }, extraction: noArr() });
