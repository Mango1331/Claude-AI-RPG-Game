// Build .144 (finance simplification S1, patch_plans_10b/PATCH_FINANCE_SIMPLIFICATION.md §6, §10.1): the only way a
// free payment (tip, gift, debt, compensation) is paid. His story words make a payment card (src/v4/commands.js
// paymentProposal); his own message "#pay <id>", sent on its own, pays exactly that card. No model is asked, no story
// turn runs: the engine checks the card against the state and books coin, transaction and the card's close together.
//
// The card is valid until his next acting message or a change of place (resolveCommands closes it then); a status panel
// keeps it. The close carries the card it saw (expect: route, payee, amount, place, purpose and its source – message,
// the hash of its words, the step), checked before the coin: an edited or deleted card message stops the fold
// (src/v4/domain.js, src/host.js foldBlock) instead of booking the old coin again.
//
// Mechanikrunde N9 B (ENT-425): the same card confirms what the finance reader could not prove where his consent is the
// open question – a purchase of exact offer lines his words pay (route "offer", commands.js purchaseCard), a sale the
// reply told at a price his sale allows (route "sale"), coin the reply hands him whose amount its words do not carry
// (route "receipt", world.js). #pay books it through the existing paths (trade.js bookPurchase, bookSale; the gift's
// credit) and checks everything again at that moment: the card itself (this turn, this place, the other side here),
// the offer lines and their prices, his coin, the thing he sells, the handover not booked already.
import { coinMove } from './cash.js';
import { counterOffers } from './counter.js';
import { entityLabel } from '../knowledge.js';
import { formatGold } from '../economy.js';
import { cardSnapshot } from './domain.js';
import { applyEvent } from '../state.js';
import { clone, slug } from '../util.js';
import { bidSale, tradeTermsWhy, offerAvailability, closeLines, bookPurchase, bookSale, pricePositions, picksText, treatmentText } from './trade.js';
import { REGISTRATION_OFFER, registerEvents } from './guild.js';
import { hallOf, membership } from './domain.js';

/** The kinds of card "#pay <id>" confirms (Build .144 free payments; N9 B purchase, sale and receipt). */
// Nutzertest D1 (ENT-428): the registration card (commands.js registrationCard) pays the Guild's canon fee and registers him
export const CARD_ROUTES = Object.freeze(['free', 'offer', 'sale', 'receipt', 'registration']);
/** An open card of any of these kinds (the HUD, the System block and the catalog list exactly these). */
export const openCard = (d) => d?.kind === 'payment' && CARD_ROUTES.includes(d.route) && d.state === 'needs_confirmation'
    && Number.isInteger(d.amount_gold) && d.amount_gold > 0;

const ALONE = /^\s*#\s*pay\s+(\S+)\s*$/i;
const present = (s, id) => typeof id === 'string' && (s.scene?.present || []).includes(id) && s.entities[id]?.status !== 'dead';

/** The card id of a message that is exactly "#pay <id>", else null. */
export function payCommandId(text) {
    const m = String(text ?? '').match(ALONE);
    return m ? m[1] : null;
}

/**
 * "#pay <id>": the events that pay the card, or the reason nothing was paid.
 * @returns {{events: object[], line: string, paid: boolean}}
 */
export function nativePay(s, content, text) {
    let head = 'NOT PAID';
    const no = (why) => ({ events: [], paid: false, line: `${head} — ${why} Nothing changed hands.` });
    const id = payCommandId(text);
    if (!id) return no('#pay must be sent as a message of its own with exactly one payment card id: #pay <id>.');
    const d = (s.decisions || []).find((x) => x.id === id);
    if (!d) return no(`there is no open payment card ${id} (it was paid, replaced, or lapsed with his next action or a change of place).`);
    if (!openCard(d))
        return no(`${id} is no payment card #pay can pay (a fee, an offer or a payment without a known amount is settled by its own way).`);
    // N9 B: a refusal says what did not happen (a sale card sells, a receipt card books coin handed to him)
    head = { sale: 'NOT SOLD', receipt: 'NOT BOOKED' }[d.route] || head;
    if (d.turn !== s.turn) return no(`the payment card ${id} lapsed with his next action.`);
    if (d.at !== s.scene.at) return no(`the payment card ${id} lapsed: he is no longer where it was made.`);
    if (d.route === 'registration' ? !hallOf(s, s.scene.at) : !present(s, d.seller)) return no(d.route === 'registration' ? 'he is no longer at the Guild hall.' : `${entityLabel(s, d.seller)} is not here any more.`);
    const coin = s.entities.pc.sheet.gold;
    const what = d.what && d.what !== 'a payment' ? d.what : null;
    const name = entityLabel(s, d.seller);
    const closed = { t: 'decision.closed', d: { id, status: 'accepted', expect: cardSnapshot(d) } };
    if (d.route === 'free') {
        if (coin < d.amount_gold) return no(`${formatGold(d.amount_gold)} needed, he has ${coin} gold.`);
        const events = [
            closed,
            coinMove(s, { id: 'pc', delta: -d.amount_gold, why: `paid ${name}${what ? ` for ${what}` : ''}`, base: coin }),
            { t: 'transaction.completed', d: { to: d.seller, gold: d.amount_gold, for: what, decision: id, native: true } },
        ];
        return { events, paid: true, line: `PAID — ${formatGold(d.amount_gold)} to ${name}${what ? ` for ${what}` : ''} (card ${id}). Wallet ${coin} gold → ${coin - d.amount_gold} gold.` };
    }
    // N9 B: the booking of the card's kind on a copy of the state, one step after the other (a purchase of lines of two
    // offers books the second on the purse the first left); any refusal on the way books nothing
    const w = clone(s);
    const events = [];
    const add = (e) => { applyEvent(w, e); events.push(e); };
    const mark = (e) => (e.t === 'transaction.completed' ? { ...e, d: { ...e.d, decision: id, native: true } } : e);
    add(closed);
    if (d.route === 'offer') {
        const groups = new Map();
        for (const p of d.picks || []) groups.set(p.offer, [...(groups.get(p.offer) || []), p]);
        let total = 0;
        const care = [];
        for (const [offerId, picks] of groups) {
            const o = w.offers?.[offerId];
            if (!o || o.status !== 'open') return no(`the offer of ${name} is no longer open.`);
            const sel = pricePositions(o, picks.map((p) => ({ id: p.line, units: p.units })));
            if (sel.error || sel.picks.some((x, i) => x.gold !== picks[i].gold)) return no(`the goods or prices of ${name}'s offer changed (${sel.error || 'another price'}).`);
            const out = [];
            const r = bookPurchase(w, (e) => out.push(e), { offer: o, picks: sel.picks, gold: sel.gold, objectId: (x) => `obj.t${s.turn}.card.${slug(x)}`, content });
            if (r?.error) return no(r.error === 'not enough coin' ? `${formatGold(d.amount_gold)} needed, he has ${coin} gold.` : `${picksText(sel.picks)}: ${r.error}.`);
            out.forEach((e) => add(mark(e)));
            total += sel.gold;
            // User29 P11: a treatment the engine gave with this purchase, or holds
            care.push(...[...(r.treated || []), ...(r.held || [])].map((x) => treatmentText(w, x)));
        }
        if (total !== d.amount_gold) return no(`the offer lines of card ${id} no longer cost ${formatGold(d.amount_gold)}.`);
        return { events, paid: true, line: `PAID — ${formatGold(d.amount_gold)} to ${name} for ${what} (card ${id}). Wallet ${coin} gold → ${w.entities.pc.sheet.gold} gold.${care.length ? ' ' + care.join(' ') : ''}` };
    }
    // Nutzertest D1 (ENT-428): the Guild's fee at its hall, once; the same booking as his words (commands.js offer.accept)
    if (d.route === 'registration') {
        if (membership(w)) return no('he is already registered; there is no second registration fee.');
        const o = w.offers?.[REGISTRATION_OFFER];
        if (!o || o.status !== 'open') return no('the Guild registration is no longer open.');
        const sel = pricePositions(o, [{ id: 'l1', units: 1 }]);
        if (sel.error || sel.gold !== d.amount_gold) return no(`the Guild's fee is no longer ${formatGold(d.amount_gold)}.`);
        const out = [];
        const r = bookPurchase(w, (e) => out.push(e), { offer: o, picks: sel.picks, gold: sel.gold, objectId: (x) => `obj.t${s.turn}.card.${slug(x)}`, content });
        if (r?.error) return no(r.error === 'not enough coin' ? `${formatGold(d.amount_gold)} needed, he has ${coin} gold.` : `the registration fee: ${r.error}.`);
        out.forEach((e) => add(mark(e)));
        const power = registerEvents(w, content, add).power;
        for (const x of (w.decisions || []).filter((x) => x.id !== id && (x.offer === REGISTRATION_OFFER || x.kind === 'registration') && !['accepted', 'declined', 'replaced', 'expired'].includes(x.status))) add({ t: 'decision.closed', d: { id: x.id, status: 'accepted' } });
        return { events, paid: true, line: `REGISTERED — the Guild registration fee, ${formatGold(d.amount_gold)}, paid at the desk (card ${id}): Guild Rank ${content.rules.guild.ranks[0]}, Power Rank ${power}, Guild plate. Wallet ${coin} gold → ${w.entities.pc.sheet.gold} gold.` };
    }
    if (d.route === 'sale') {
        // Nutzertest D3 (ENT-430): a card for a lot (items) sells all of it for its one total, or nothing
        const lot = Array.isArray(d.items) && d.items.length ? d.items : [{ object: d.object, units: d.units }];
        // A later quote, condition or change of stock can invalidate the sale
        // after the price card was drawn. Check the same book as free text.
        // Earlier saves have no picks for sale cards.
        const accepted = [];
        if (d.picks) {
            const counter = counterOffers(w, content, d.seller);
            const items = [];
            for (const id of new Set(d.picks.map(p => p.offer))) {
                const offer = w.offers[id] || counter.find(o => o.id === id);
                if (!offer?.bid || offer.seller !== d.seller || offerAvailability(w, offer, content) || tradeTermsWhy(offer))
                    return no('The bid has changed. Request a firm price again.');
                const picks = d.picks.filter(p => p.offer === id);
                const positions = picks.map(p => ({id:p.line, units:p.units}));
                const sale = bidSale(w, offer, null, picks.length === 1 && picks[0].line === null ? null : positions);
                if (sale.error || sale.gold !== picks.reduce((sum,p) => sum + p.gold, 0)) return no('The goods or price changed.');
                items.push(...sale.lines.map(l => ({object:l.object, units:l.qty})));
                if (w.offers[id]) accepted.push({id, lines:sale.lines.map(l => l.id)});
            }
            if (d.picks.reduce((sum,p) => sum + p.gold, 0) !== d.amount_gold || items.length !== lot.length ||
                items.some((x,i) => x.object !== lot[i].object || x.units !== lot[i].units)) return no('The goods or price changed.');
        }
        const offer = accepted.length === 1 && d.picks.every(p => p.offer === accepted[0].id) ? w.offers[accepted[0].id] : null;
        const r = bookSale(w, e => {
            // The chosen lines close as accepted below, even for a basket of several bids.
            if (e.t === 'offer.closed' && accepted.some(b => b.id === e.d.id)) return;
            add(mark(e));
        }, { offer, items: lot.map((x) => ({ ref: x.object, units: x.units, splitId: `${x.object}_c${s.turn}` })), buyer: d.seller, gold: d.amount_gold, what, floor: d.floor ?? null });
        if (r?.error) return no(`${what}: ${r.error}.`);
        for (const bid of accepted) if (w.offers[bid.id]?.status === 'open') closeLines(w, add, bid.id, bid.lines, 'accepted');
        for (const x of (w.decisions || []).filter((x) => x.kind === 'sale' && lot.some((y) => y.object === x.object))) add({ t: 'decision.closed', d: { id: x.id, status: 'sold' } });
        return { events, paid: true, line: `SOLD — ${what} to ${name} for ${formatGold(d.amount_gold)} (card ${id}). Wallet ${coin} gold → ${w.entities.pc.sheet.gold} gold.` };
    }
    // receipt: the coin the reply told him handed, once (the gift's own identity, as the free path books it)
    if ((s.credits || []).some((c) => c.gift?.id === d.gift)) return no(`the ${formatGold(d.amount_gold)} from ${name} are booked already.`);
    add(coinMove(s, { id: 'pc', delta: d.amount_gold, why: `${name}: ${String(what || 'a gift').slice(0, 80)}`, base: coin }));
    add({ t: 'transaction.completed', d: { to: 'pc', from: d.seller, gold: d.amount_gold, at: s.scene.at, gift: { id: d.gift, said: String(d.said || '').slice(0, 300), why: String(what || 'a gift').slice(0, 120) }, decision: id, native: true } });
    return { events, paid: true, line: `RECEIVED — ${formatGold(d.amount_gold)} from ${name}${what ? ` (${what})` : ''} (card ${id}). Wallet ${coin} gold → ${coin + d.amount_gold} gold.` };
}

/** The story's fact about a card paid between two story messages: the next reply tells it as done (host turnBlock). */
export function paidCardFacts(s, events) {
    const all = events || [];
    return all.filter((e) => e?.t === 'decision.closed' && e.d?.expect).map((e) => {
        const c = e.d.expect, x = all.find((t) => t?.t === 'transaction.completed' && t.d?.native && t.d.decision === e.d.id);
        const who = entityLabel(s, c.seller), what = c.what && c.what !== 'a payment' ? c.what : null;
        if (c.route === 'sale') return `SOLD BEFORE THIS INPUT (#pay ${e.d.id}): Alaric sold ${what} to ${who} for ${c.amount_gold} gold; the coin is his. It is done: narrate it as agreed, ask for no further confirmation and do not book it again.`;
        if (c.route === 'receipt') return `RECEIVED BEFORE THIS INPUT (#pay ${e.d.id}): Alaric took the ${c.amount_gold} gold ${who} handed him${what ? ` (${what})` : ''}. It is booked: narrate it as given and do not hand it over again.`;
        if (c.route === 'registration') return `REGISTERED BEFORE THIS INPUT (#pay ${e.d.id}): Alaric paid the Guild's registration fee (${c.amount_gold} gold) at the desk; he is on the Guild's rolls at its first rank, the crystal has read him and he holds his Guild plate. It is done: narrate it as done, ask for no further confirmation and do not take the fee again.`;
        if (c.route === 'offer') return `PAID BEFORE THIS INPUT (#pay ${e.d.id}): Alaric handed ${who} ${c.amount_gold} gold for ${what}, the offer's own lines; they are his. It is done: narrate it as given, ask for no further confirmation and do not pay it again.`;
        return x ? `PAID BEFORE THIS INPUT (#pay ${e.d.id}): Alaric handed ${entityLabel(s, x.d.to)} ${x.d.gold} gold${x.d.for ? ` for ${x.d.for}` : ''}. It is done: narrate it as given, ask for no further confirmation and do not pay it again.` : null;
    }).filter(Boolean);
}
