// Probe 2: s10_charakter (at the gate of the Old Crown Catacombs, outside; ready contract 90 cp; coin 658).
// Overland messages with later steps, per travel outcome, with the PULSE window forced closed or open.
import { engine, rootOf, P275, P270, SC, scripted, forcePulse, say, reply, ex, panelLines, card, summary, replySummary, show } from './lib.mjs';
const root = rootOf(process.argv[2]);
const E = await engine(root);
const CATA = 'loc.old_crown_catacombs', HALL = 'loc.alderwatch.guild_hall', TOWN = 'loc.alderwatch', VERGE = 'loc.alderwatch.verge';
const STALL = 'loc.alderwatch.provisioners_stall_on_the_north_row_of_the_market', SHOP = 'loc.alderwatch.deylmeres_readings_requisites';
const QUEST = 'quest.clear_the_old_crown_catacombs_level_1';
const base = () => structuredClone(SC.s10_charakter.chat);
const only = process.argv[3] || null;
async function run(label, { text, plan, force = { open: false }, extraction, prose = 'He walks.', after = null }) {
    if (only && !label.startsWith(only)) return;
    await forcePulse(E.content, force, async () => {
        const chat = base();
        const before = E.foldChat(chat).state;
        const r0 = await say(E, chat, text, plan);
        const u = chat.length - 1;
        const ps = summary(E, chat, u);
        const o = E.rec(chat[u])?.events?.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
        const mid = E.foldChat(chat).state;
        let out = { prepare: r0.action, notice: r0.notice || null, player: ps, lines: [...(o?.actions || []), ...(o?.extra || [])].map((l) => l.slice(0, 230)) };
        if (r0.action === 'context') {
            const rr = await reply(E, chat, prose, extraction);
            const a = chat.length - 1;
            const s = E.foldChat(chat).state;
            Object.assign(out, {
                coin: [before.entities.pc.sheet.coin_cp, mid.entities.pc.sheet.coin_cp, s.entities.pc.sheet.coin_cp],
                at: s.scene.at, quest: s.quests[QUEST].status, minutes: s.clock.minute - before.clock.minute,
                reply: replySummary(E, chat, a), panel: panelLines(chat, a), card: card(E, chat, u, a),
                extra: { place: s.scene.place, decisions: (s.decisions || []).filter((d) => d.kind !== 'class').map((d) => [d.id, d.kind, d.state ?? null, d.at, d.what ?? null]), failures: E.foldChat(chat).failures.length, res: rr.res,
                    offers: Object.values(s.offers).filter((x) => x.status === 'open' && !x.canon).map((x) => [x.id, x.seller, x.at]), trail: Object.values(s.objects).filter((x) => /ration/i.test(x.name)).map((x) => [x.id, x.qty, JSON.stringify(x.holder)]) },
            });
            if (after) out.extra.after = await after(chat, s);
        } else {
            out.panelUser = panelLines(chat, chat.length - 1);
            out.coin = [before.entities.pc.sheet.coin_cp, mid.entities.pc.sheet.coin_cp];
        }
        show(label, out);
    });
}
console.log('ENGINE', root);
const TI = 'I walk back to the guild hall in Alderwatch and turn the contract in.';
const planTI = [{ seq: 1, type: 'go', to: HALL, quote: 'I walk back to the guild hall in Alderwatch' }, { seq: 2, type: 'quest.turn_in', quest: QUEST, quote: 'turn the contract in' }];
await run('A1 turn-in, closed window, arrives HALL', { text: TI, plan: planTI, extraction: ex({ 1: true }, [HALL]) });
await run('A2 turn-in, closed window, stops in the town', { text: TI, plan: planTI, extraction: ex({ 1: false }, [TOWN]) });
await run('A3 turn-in, closed window, no arrival', { text: TI, plan: planTI, extraction: ex({ 1: false }, []) });
await run('A4 turn-in, OPEN window (danger), no arrival reported: road stop', { text: TI, plan: planTI, force: { open: true, kind: 'danger' }, extraction: ex({ 1: false }, []), prose: 'Halfway down the hill road three men step out of the hedge and bar the way.' });
await run('A5 turn-in, OPEN window (danger), reply tells arrival at HALL anyway', { text: TI, plan: planTI, force: { open: true, kind: 'danger' }, extraction: ex({ 1: true }, [HALL]) });
await run('A6 turn-in, OPEN window (obstacle), no arrival', { text: TI, plan: planTI, force: { open: true, kind: 'obstacle' }, extraction: ex({ 1: false }, []), prose: 'A washed-out ford stops him halfway.' });
await run('A7 turn-in, closed, arrives at the hall of ANOTHER town (Crownheart)', { text: TI, plan: planTI, extraction: ex({ 1: false }, ['loc.crownheart.guild_hall']) });
// buy at the destination with a limit
const BUY = 'I go to the provisioner\'s stall and buy a trail ration for at most 5 copper.';
const planBuy = [{ seq: 1, type: 'go', to: STALL, quote: 'I go to the provisioner\'s stall' }, { seq: 2, type: 'buy', what: 'trail ration', from: null, qty: 1, max_cp: 5, any_price: false, quote: 'buy a trail ration for at most 5 copper', price_evidence: { basis: 'total', quote: 'at most 5 copper', currency_quote: 'copper' } }];
const offer = (seller, cp, at = null) => ({ type: 'offer', seller, lines: [{ what: 'trail ration', qty: 1, unit: null, price_cp: cp, object: null }], said: `"${cp === 4 ? 'Four' : 'Nine'} copper for a trail ration."`, pricing: 'total' });
await run('B1 buy<=5, closed, arrives STALL, no offer told', { text: BUY, plan: planBuy, extraction: ex({ 1: true, 2: { priced: false, taken_anyway: false } }, [STALL]) });
await run('B3 buy<=5, closed, no arrival', { text: BUY, plan: planBuy, extraction: ex({ 1: false, 2: { priced: false, taken_anyway: false } }, []) });
await run('B4 buy<=5, closed, stops in the town', { text: BUY, plan: planBuy, extraction: ex({ 1: false, 2: { priced: false, taken_anyway: false } }, [TOWN]) });
await run('B5 buy<=5, OPEN window, road stop', { text: BUY, plan: planBuy, force: { open: true, kind: 'meeting' }, extraction: ex({ 1: false, 2: { priced: false, taken_anyway: false } }, []), prose: 'A pedlar on the road waves him down.' });
// pay after travel
const PAY = 'I go into town and pay the stallholder the 30 copper I owe him.';
const planPay = [{ seq: 1, type: 'go', to: STALL, quote: 'I go into town' }, { seq: 2, type: 'pay', to: { new: 'the stallholder' }, amount_cp: 30, for: 'the debt', quote: 'pay the stallholder the 30 copper I owe him', money: { quote: '30 copper', currency_quote: null }, recipient_quote: 'the stallholder' }];
await run('C1 pay debt after GO, closed, arrives STALL', { text: PAY, plan: planPay, extraction: ex({ 1: true }, [STALL]) });
await run('C2 pay debt after GO, closed, no arrival', { text: PAY, plan: planPay, extraction: ex({ 1: false }, []) });
