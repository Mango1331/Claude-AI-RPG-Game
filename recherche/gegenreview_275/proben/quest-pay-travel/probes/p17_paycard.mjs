// Probe 17: a free payment (payment card) in a message that also travels: "I pay the warden five copper and walk to
// town" and the reverse order; then "#pay <id>" after the arrival and after no arrival.
import { engine, rootOf, SC, scripted, forcePulse, say, sys, reply, ex, panelLines, card, summary, replySummary, show, outcomeOf } from './lib.mjs';
const E = await engine(rootOf(process.argv[2]));
const TOWN = 'loc.alderwatch', WARDEN = 'npc.npcchapel_warden';
const PAY = { type: 'pay', to: WARDEN, amount_cp: 5, for: 'his trouble', money: { quote: 'five copper', currency_quote: null }, recipient_quote: 'the warden', quote: 'I pay the warden five copper for his trouble' };
const GO = { type: 'go', to: TOWN, quote: 'walk to Alderwatch' };
const st = (chat) => { const s = E.foldChat(chat).state; return { at: s.scene.at, coin: s.entities.pc.sheet.coin_cp, cards: (s.decisions || []).filter((d) => d.kind === 'payment').map((d) => `${d.id}:${d.state}:${d.amount_cp}cp@${d.at}:t${d.turn}`) }; };
for (const [label, plan, arrives] of [['pay, then go; arrives', [{ seq: 1, ...PAY }, { seq: 2, ...GO }], true], ['pay, then go; no arrival', [{ seq: 1, ...PAY }, { seq: 2, ...GO }], false], ['go, then pay; arrives', [{ seq: 1, ...GO }, { seq: 2, ...PAY }], true]]) {
    await forcePulse(E.content, { open: false }, async () => {
        const chat = structuredClone(SC.s10_charakter.chat);
        const before = st(chat);
        await say(E, chat, 'I pay the warden five copper for his trouble and walk to Alderwatch.', plan);
        const u = chat.length - 1, o = outcomeOf(E, chat, u);
        const mid = st(chat);
        const goSeq = plan.find((c) => c.type === 'go').seq;
        await reply(E, chat, arrives ? 'He walks down to the town.' : 'He lingers at the gate.', ex({ [goSeq]: arrives }, arrives ? [{ type: 'arrive', at: TOWN, with: null, forced_by: null }] : []));
        const after = st(chat);
        const cardId = (mid.cards[0] || '').split(':')[0];
        const out = { res: summary(E, chat, u).resolutions, lines: (o.actions || []).map((l) => l.slice(0, 170)), before, mid, after, panel: panelLines(chat, u + 1), card: card(E, chat, u, u + 1)?.items };
        if (cardId) {
            const r = await sys(E, chat, '#pay ' + cardId);
            out.payAfter = { action: r.action, notice: r.notice || null, panels: (r.panels || []).map((p) => p.slice(0, 260)), state: st(chat) };
        }
        show(label, out);
    });
}
