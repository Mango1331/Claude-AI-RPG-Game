import {gearFeature} from './gear.js';
// A HUD choice is a request against the folded state. It owns no stock, prices or transactions.
import { counterQuotes, lineLocked, ordinaryOffer } from './v4/counter.js';
import { personLabel } from './v4/catalog.js';
import { knownLabel, lookOf, truth } from './knowledge.js';
import { visibleToPc } from './party_line.js';
import { knownRole, knownSeller, visiblePeople } from './ui/model/visibility.js';
import { bidSale, carriedObjects, heldUnits, pricePositions, offerLocationWhy, offerAvailability,
    tradeTermsWhy, purchaseQuantityLimit, paidWorkLine, paidAgainWhy, claimAgainWhy, paidServices } from './v4/trade.js';
import { PLATE_ID } from './v4/guild.js';
import { traderHere } from './v4/planner.js';
import { knownPlace } from './v4/place_book.js';
import { openOffers } from './v4/domain.js';
import { wareKey } from './v4/items.js';

export function tradePartners(s) {
    if (!s.scene || s.mode === 'creation' || s.entities.pc?.status === 'dead' || s.encounter || s.pending_combat?.length) return [];
    return visiblePeople(s).filter(id => {
        const e = s.entities[id];
        return e?.kind === 'npc' && e.status !== 'dead' && (!e.at || e.at === s.scene.at);
    });
}

/**
 * E2 (UI masterplan §6.3, Aktionskatalog §3.4): the order of the trade panel's partner list (its first is preselected):
 * someone with an open local offer, then someone who trades (planner.js traderHere), then the others, his companions last.
 * Display only: who may trade and at what price stays the handlers'.
 */
export function tradePartnerOrder(s, ids = tradePartners(s)) {
    const rank = (id) => {
        if (s.party?.members?.[id] && s.party.members[id].mode !== 'left') return 3;
        if (localOffers(s, id).length) return 0;
        // The planner may know the seller's undisclosed profession and full name. Neither may affect order.
        const e = s.entities[id];
        const shown = { name: knownLabel(e), role: knownRole(s, id), descriptors: [lookOf(e) || ''] };
        return traderHere({ ...s, facts: {}, offers: {}, entities: { [id]: shown } }, id) ? 1 : 2;
    };
    return ids.filter(id => visibleToPc(s, id)).map((id, i) => ({ id, i, r: rank(id) })).sort((a, b) => a.r - b.r || a.i - b.i).map(x => x.id);
}

export function selectableLine(offer, line) {
    if ((line.terms ?? 'firm') !== 'firm') return false;
    // Paket 1D (Fachplan §13.2.3, ENT-417): a service is chosen in the same panel as goods (until 1D only a bed or a meal
    // was); work Alaric would do for the seller is no purchase (trade.js paidWorkLine), a fee is paid in the chat
    return line.kind === 'goods' || (!offer.bid && !offer.canon && line.kind === 'service' && !line.condition && paidWorkLine(line) !== 'work');
}

/**
 * User24 (Fachplan §2): what of an offer the panel lets him choose (ui_trade.js drawRows) – one rule for its rows and for
 * the hint tradeDraft gives before anything is chosen. A bid with an unpriced line is a lot, taken whole (no quantities);
 * else each line selectableLine admits, with the most he can take (purchase) or give (bid) of it. Display only.
 */
export function offerRows(s, o) {
    const lot = !!o?.bid && !o.lines.every(l => Number.isSafeInteger(l.price_gold));
    return { lot, rows: !o || lot ? [] : o.lines.filter(l => selectableLine(o, l))
        .map(line => ({ line, max: o.bid ? Math.min(line.qty, heldUnits(s, line.object)) : purchaseQuantityLimit(s, o, line) })) };
}

/** User29 P08: an offer with something to choose now (a selectable line, or a lot bid taken whole), by offerRows alone. */
export function choosableOffer(s, o) {
    const r = offerRows(s, o);
    return r.lot || r.rows.length > 0;
}

/**
 * User29 P09: the open offers he heard at another known place (or whose seller is not here), as information only: no
 * gate, no Guild stock, no bid; the place known to him (place_book.knownPlace). Nothing here can be bought.
 */
export function remoteOffers(s) {
    return Object.values(s.offers || {}).filter(o => o.status === 'open' && !o.gate && !o.canon && !o.bid && o.at
        && visibleToPc(s, o.seller) && ['another offer location', 'the seller is not here'].includes(offerLocationWhy(s, o)) && knownPlace(s, o.at));
}

export function localOffers(s, party, content = null) {
    return Object.values(s.offers || {}).filter(o => o.status === 'open' && !o.gate && o.seller === party && visibleToPc(s, party) && !offerLocationWhy(s, o, content));
}

export function saleStock(s, content) {
    const sheet = s.entities.pc.sheet;
    const worn = new Set(Object.values(sheet.equipment || {}).map(v => typeof v === 'string' ? v : v?.object ?? v?.id));
    return carriedObjects(s, content).filter(o => o && !o.fieldCargo && heldUnits(s, o.id) > 0
        && !worn.has(o.id) && !(o.template && worn.has(o.template)) && o.id !== PLATE_ID && !o.for_quests?.length);
}

export function counterOffers(s, content, party) {
    if (!tradePartners(s).includes(party)) return [];
    const offers = localOffers(s, party, content);
    // Handel Stufe 1.6: eine Zeile mit offener Entscheidung fehlt am Tresen, der Rest des Händlers bleibt; ein Gebot ist
    // ein Ganzes und fehlt mit seiner gesperrten Zeile
    const unlocked = (o) => {
        const lines = o.lines.filter((l) => !lineLocked(s, o, l));
        return lines.length === o.lines.length ? o : o.bid || !lines.length ? null : { ...o, lines };
    };
    return [...offers.filter(o => ordinaryOffer(s, content, o)), ...counterQuotes(s, content, party, offers, saleStock(s, content))].map(unlocked).filter(Boolean);
}

/**
 * Handel Stufe 3 (Fachplan Handel 11 R2, GPT-HU-03): das eine Angebotsbuch eines Ortes – die gespeicherten offenen Angebote
 * und die Tresenprojektionen jedes Handelspartners hier (Regal, Sonderzeile, Ankauf; counterOffers wie HUD und Erzähler).
 * Eine Zeile je Position; side ist Alarics Seite (buy: er erhält die Ware, sell: er wird bezahlt). Planner (BOOK), consentOf
 * und Preisschild lesen dieselben Zeilen; ein Angebot derselben ID steht einmal (das gespeicherte ist der Datensatz).
 */
export function bookOf(s, content) {
    const rows = [];
    const seen = new Set();
    const add = (o, origin) => {
        if (seen.has(o.id)) return;
        seen.add(o.id);
        const seller = o.gate ? 'the gate' : o.canon ? 'Guild' : personLabel(s, content, o.seller);
        // a buyer's lot priced only as a whole (no line prices) is one line: the lot
        if (o.bid && (o.lines || []).length > 1 && o.lines.some((l) => !Number.isInteger(l.price_gold))) {
            rows.push({ ref: o.id, offer: o.id, line: null, lines: o.lines.map((l) => l.id), party: o.seller ?? null, seller, side: 'sell',
                what: 'the whole lot: ' + o.lines.map((l) => `${l.what || l.object} ×${l.qty ?? 1}`).join(', '), object: null,
                objects: o.lines.map((l) => ({ id: l.object, qty: l.qty ?? 1 })), qty: 1, left: 1, price: o.price_gold, each: o.price_gold,
                key: null, src: o.stock ? 'engine' : 'captured', stock: null, terms: o.terms ?? 'firm', origin, canon: false, gate: false, lot: true });
            return;
        }
        // GELD-03 (M3-R-32053 #37): eine bezahlte, noch geschuldete Leistung (das Frühstück zum Bett) ist keine Kaufzeile,
        // solange sie geschuldet ist – sie steht in PAID HERE; eine bezahlte Behandlung ist ihre eigene Zeile (claim, unten)
        const owed = o.bid || !o.seller ? [] : paidServices(s, o.seller).filter((x) => x.offer === o.id && !(x.service === 'healing' && x.id && x.patient));
        for (const l of o.lines || []) {
            const qty = l.qty ?? 1;
            const left = Math.max(0, qty - (l.sold || 0));
            // nur eine ganz verkaufte Zeile; der Rest einer Mehrfachleistung (zwei von drei Lektionen) bleibt kaufbar (GPT-P2-03)
            if (left === 0 && owed.some((x) => x.line.id === l.id)) continue;
            const price = Number.isInteger(l.price_gold) ? l.price_gold : o.bid && o.lines.length === 1 ? o.price_gold : null;
            rows.push({
                ref: `${o.id}/${l.id}`, offer: o.id, line: l.id, party: o.seller ?? null, seller, side: o.bid ? 'sell' : 'buy',
                ...(l.profile?.effects?.length && {feature:gearFeature(l.profile)}),
                what: l.what || l.object, object: l.object || null, qty, left, price, each: price !== null && qty ? price / qty : null,
                key: l.key || wareKey(content, l.profile || l, { offer: o.id }) || null, src: l.src || (o.stock ? 'engine' : 'captured'),
                stock: l.stock ?? null, terms: l.terms ?? 'firm', origin, canon: !!o.canon, gate: !!o.gate,
            });
        }
    };
    for (const o of openOffers(s).filter((x) => !offerAvailability(s, x, content))) add(o, 'stored');
    for (const p of tradePartners(s)) for (const o of counterOffers(s, content, p)) add(o, 'counter');
    // User29 P11 (Stufe 3): eine bezahlte, noch nicht gegebene Behandlung ist eine eigene Zeile ihres Anbieters hier; ein trade
    // darauf gibt sie (redeemTreatment), ohne erneut zu zahlen – keine Wortsuche nach der Behandlung
    for (const p of tradePartners(s)) for (const x of paidServices(s, p).filter((y) => y.service === 'healing' && y.id && y.patient)) {
        rows.push({ ref: `claim:${x.id}`, offer: x.offer, line: x.line.id, party: p, seller: personLabel(s, content, p), side: 'buy', what: x.line.what,
            object: null, qty: 1, left: 1, price: 0, each: 0, key: null, src: 'engine', stock: null, terms: 'firm', origin: 'claim', canon: false, gate: false, claim: x.id });
    }
    return rows;
}

/** Die BOOK-Zeile des Planners (Stufe-3-Vertrag): jede Zeile mit ID, Gegenpartei, Seite, Ware und dem Preis der Engine. */
export function bookText(rows) {
    if (!rows.length) return 'BOOK: no open trade lines here';
    const part = (r) => {
        if (r.claim) return `${r.ref} (${r.party}: ${r.seller} OWES Alaric: ${r.what}; paid already, given when he asks for it)`;
        const units = r.stock === 'ample' ? `${r.qty} on the shelf, more on request` : r.left < r.qty ? `${r.left} of ${r.qty} left` : r.qty > 1 ? `${r.qty} units` : '1 unit';
        const price = r.price === null ? 'price not named yet' : r.qty > 1 ? `${r.price} gold for ${r.qty} (${+(r.each).toFixed(2)} each)` : `${r.price} gold`;
        const firm = r.terms !== 'firm' ? '; price not binding yet' : '';
        return `${r.ref} (${r.party ? `${r.party}: ` : ''}${r.seller} ${r.side === 'buy' ? 'SELLS to Alaric' : 'BUYS from Alaric'}: ${r.what}${r.feature ? ' ['+r.feature+']' : ''}${r.object ? ` [${r.object}]` : ''}; ${units}; ${price}${firm})`;
    };
    return `BOOK (the open trade lines here; trade names ONE line id; the engine holds every price): ${rows.map(part).join(' · ')}`;
}

const fail = reason => ({ok:false, reason});
const describe = picks => picks.map(p => p.units + ' × ' + p.name + (p.feature ? ' (' + p.feature + ')' : '')).join(', ');

// Rows keep their original offer IDs, even when two offers both have a line "l1".
function basketDraft(s, content, party, rows, who) {
    const groups = new Map();
    for (const r of rows) {
        if (!r || typeof r.offer !== 'string' || !r.offer) return fail('Missing offer.');
        if (!groups.has(r.offer)) groups.set(r.offer,[]);
        groups.get(r.offer).push({id:r.id,units:r.units});
    }
    if (groups.size < 2) return fail('Select one offer.');
    const basket = [], issues = [];
    for (const [offer,positions] of groups) {
        const d = tradeDraft(s,content,{kind:'trade.accept',party,offer,rows:positions});
        if (!d.ok) return d;
        if (!d.routine || d.selection.terms.some(t=>t.gold == null)) return fail('Discuss special offers separately.');
        if (d.issued) issues.push(d.issued);
        basket.push(d.selection);
    }
    const direction = basket[0].direction, sale = direction === 'sell';
    const terms = basket.flatMap(p=>p.terms);
    const objects = terms.map(t=>t.object).filter(Boolean);
    const services = terms.map(t=>t.service).filter(Boolean);
    if (basket.some(p=>p.direction !== direction) || new Set(objects).size !== objects.length
        || new Set(services).size !== services.length) return fail('Some items must be traded separately or only once.');
    const total_gold = basket.reduce((sum,p)=>sum+p.total_gold,0);
    if (!Number.isSafeInteger(total_gold) || !Number.isSafeInteger(s.entities.pc.sheet.gold + (sale ? total_gold : -total_gold)))
        return fail('Total too high.');
    if (!sale && total_gold > s.entities.pc.sheet.gold) return fail('You cannot afford the total.');
    const selection = {kind:'trade.accept',party,at:s.scene.at,offer:null,
        rows:rows.map(({offer,id,units})=>({offer,id,units})),direction,total_gold,terms,basket};
    const label = (sale ? 'I sell ' : 'I buy ') + describe(terms) + (sale ? ' to ' : ' from ') + who + ' for ' + total_gold + ' gold in total.';
    return {ok:true,selection,label,routine:true,issues};
}

/** Freeze the displayed terms. Running the same function on send reconstructs them from live IDs. */
export function tradeDraft(s, content, {kind, party, offer = null, rows = [], focus = null}) {
    if (!tradePartners(s).includes(party)) return fail('That person is unavailable here.');
    // Keep an established description when all of it is player-facing. No template, private role or true
    // name may fill an undisclosed part of the description in the visible request.
    const e = s.entities[party], role = truth(s, party, 'occupation')[0]?.o;
    const described = knownLabel(e) && knownLabel(e) === e.name && (role ? role === knownRole(s, party) : !e.role && (!e.template || e.template === 'commoner'));
    const who = described ? personLabel(s, content, party) : knownSeller(s, content, party);
    if (kind === 'trade.accept' && offer === null && Array.isArray(rows) && rows.some(r=>r?.offer))
        return basketDraft(s,content,party,rows,who);
    const live = offer && localOffers(s, party, content).find(o => o.id === offer);
    const quote = !live && ['trade.accept','trade.ask'].includes(kind) && typeof offer === 'string' && (offer.startsWith('offer.counter.') || offer.startsWith('offer.gear.'))
        ? counterOffers(s, content, party).find(o => o.id === offer) : null;
    const o = live || quote;
    if (offer && !o) return fail('This offer is no longer available here.');
    if (!Array.isArray(rows) || rows.some(p => !p || typeof p.id !== 'string' || !Number.isSafeInteger(p.units) || p.units < 1)
        || new Set(rows.map(p => p.id)).size !== rows.length) return fail('Invalid item or quantity.');
    const positions = rows.map(({id,units}) => ({id,units}));
    const selection = {kind, party, at:s.scene.at, offer, rows:positions};
    if (kind === 'trade.ask') {
        if (offer && rows.length) return fail('Select a bid or choose items from your inventory.');
        const stock = saleStock(s, content);
        const picks = [];
        for (const {id, units} of positions) {
            const object = stock.find(o => o.id === id);
            if (!object || units > heldUnits(s,id)) return fail('Stock unavailable.');
            picks.push({name:object.name,units});
        }
        let label = 'I ask ' + who + ' what wares and prices are available.';
        if (focus != null) {
            const line = o && offerRows(s,o).rows.find(r=>r.line.id===focus && r.max>0)?.line;
            if (!line) return fail('This item is no longer available.');
            selection.focus=focus;
            label = 'I ask '+who+' for better terms on '+line.what+' ('+line.price_gold+' Gold for '+(line.qty || 1)+'). I have not accepted the deal.';
        } else if (offer) label = 'I ask ' + who + ' for better terms on ' + o.lines.map(l => l.what).join(', ') + '. I have not accepted the deal.';
        if (picks.length) label = 'I ask ' + who + ' for a bid on ' + describe(picks) + '. The goods stay mine until I accept.';
        return {ok:true, selection, label};
    }
    // User24 (Fachplan §2): an offer chosen and nothing of it yet – what he can do with it, by the panel's own rows
    // (offerRows): its specific reason first, then an offer without a line to choose (services and fees are agreed in the
    // chat), then the quantity he enters at the goods he wants. Only a chosen quantity of a line ever goes on below
    if (kind === 'trade.accept' && o && !positions.length) {
        const why = offerAvailability(s, o, content);
        if (why) return fail(why);
        const { lot, rows: open } = offerRows(s, o);
        if (!lot && !open.length) return fail('Discuss fees, work and conditional offers in chat. Write what you want to accept.');
        if (!lot && open.every(r => r.max <= 0)) return fail('The offered goods are unavailable.');
        return fail(o.bid ? 'Enter the quantity you want to sell.' : 'Enter the quantity you want to buy.');
    }
    if (kind !== 'trade.accept' || !o || !positions.length) return fail('Select an item and quantity first.');
    const why = offerAvailability(s, o, content) || tradeTermsWhy(o, positions.map(p => p.id));
    if (why) return fail(why);
    const picked = o.bid ? bidSale(s, o, null, positions) : pricePositions(o, positions);
    if (picked.error) return fail(picked.error);
    const stock = o.bid ? saleStock(s,content) : [];
    const details = [];
    for (const p of positions) {
        const line = o.lines.find(l => l.id === p.id);
        if (!selectableLine(o, line)) return fail('Discuss fees, work and conditional offers in chat.');
        // Handel Stufe 1.6: ein veraltetes Angebot im HUD (Doppelklick, offene Karte) bucht keine gesperrte Zeile
        if (lineLocked(s, o, line)) return fail('This item has a pending payment or conditional trade.');
        if (o.bid ? !stock.some(item => item.id === line.object) : p.units > purchaseQuantityLimit(s,o,line))
            return fail('That quantity is unavailable.');
        const gold = o.bid ? (Number.isSafeInteger(line.price_gold) ? pricePositions(o,[p]).picks?.[0]?.gold ?? null : null)
            : picked.picks.find(x=>x.line.id === p.id).gold;
        const gear = line.profile || s.objects[line.object]?.profile;
        details.push({name:line.what, ...(gear?.gear_version && {piece:gear.piece_id,feature:gearFeature(gear)}), units:p.units, gold, object:line.object ?? null, ...(line.kind === 'service' ? {service:line.service} : {})});
    }
    if (!Number.isSafeInteger(picked.gold) || picked.gold < 0) return fail('No confirmed total.');
    if (!o.bid && s.entities.pc.sheet.gold < picked.gold) return fail('Total ' + picked.gold + ' gold exceeds your balance.');
    selection.direction = o.bid ? 'sell' : 'buy';
    selection.total_gold = picked.gold;
    selection.terms = details;
    const label = (o.bid ? 'I sell ' : 'I buy ') + describe(details) + (o.bid ? ' to ' : ' from ') + who + ' for ' + picked.gold + ' gold in total.';
    if (o.bid && !Number.isSafeInteger(s.entities.pc.sheet.gold + picked.gold)) return fail('Total too high.');
    if (!ordinaryOffer(s, content, o)) return {ok:true, selection, label};
    if (!o.bid && details.some(d=>d.service)) {
        const services = details.filter(d=>d.service);
        if (services.some(d=>d.units !== 1) || new Set(services.map(d=>d.service)).size !== services.length
            || paidAgainWhy(s,o,picked.picks) || claimAgainWhy(s,o,picked.picks))
            return fail('Duplicate or paid service. Check each item separately.');
    }
    if (!quote) return {ok:true, selection, label, routine:true};
    // A projected bid covers exactly the confirmed basket. Nothing else stays open.
    const lines = quote.bid ? picked.lines.map((l,i) => ({...l, price_gold:details[i].gold})) : quote.lines;
    const issued = {...quote, lines, turn:s.turn, ...(quote.bid ? {price_gold:picked.gold} : {})};
    return {ok:true, selection, label, routine:true, issued};
}

export function tradeCommands(choice) {
    if (choice.kind === 'trade.accept') return [{seq:1,type:'offer.accept',offer:choice.offer,lines:choice.rows.map(p=>p.id)}];
    // Handel Stufe 3: seine Anfrage nach einem Gebot ist ein Handel ohne Zeile (keine Zustimmung, kein Preis); die Engine
    // öffnet die Anfrage je Gegenstand (commands.js tradeRequest)
    if (choice.rows.length) return choice.rows.map(({id,units},i) => ({seq:i+1,type:'trade',line:null,with:choice.party,what:null,side:'sell',qty:units,alt:[],limit:null,object:id}));
    return [{seq:1,type:'other',what:'request trade terms'}];
}

/** Only the host attaches these fields, after matching the immutable selection. */
export function boundTradeCommand(choice, command, label) {
    if (choice.kind === 'trade.accept') return {...command, quote:undefined, hudTrade:choice};
    if (command.type === 'trade') return {...command, quote:undefined, inquiry:true};
    return {...command, quote:label};
}
