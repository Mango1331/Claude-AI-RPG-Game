// Handel 11 §7.4 / §8: der Planner-Vertrag der Stufe 3 als Produktprompt (neuer Arm des Vergleichs) und consentOf (Z1–Z6).
// Der Prompt entsteht aus der genauen A0-Anfrage desselben Satzes: dieselben Regeln, derselbe Katalog, nur die Handels-
// und Zahlungsteile ersetzt (trade/pay statt buy/sell/offer.accept/pay, BOOK statt OFFERS/BIDS). Nie ein Preis vom Planner.
import { ENG, content } from './lib.mjs';

const { goldEvidence } = await import(ENG + '/src/economy.js');
const { purchaseQuantityLimit, toldContradiction } = await import(ENG + '/src/v4/trade.js');

export const TRADE = '- trade {line, what, side, qty, alt, limit}: Alaric buys or sells now. line: the BOOK line id he takes ("I\'ll take the room", "Deal.", "the 12 gold one", "sell her the pelts"), copied exactly; null when no BOOK line is what he wants (what then names it in his words). side: "buy" when he receives the ware or service and pays, "sell" when he hands over his own thing and is paid. qty: the units he names ("three of the flasks"); null for one unit, or for the line\'s lot as listed. alt: the other BOOK line ids his words fit just as well, else []. limit: the most (buy) or least (sell) gold for all of it when he makes it a condition ("if it\'s under 10 gold"), else null. Never write a price: the BOOK holds every price; his own numbers stay in quote. One trade per line he takes, in his order.';
// Nachvergleich (Auftrag 15, GPT-HU Stufe 3): derselbe Vertrag mit dem Gegenüber. with nennt die Person, die seine Worte als Gegenseite nennen;
// die Engine prüft in Z1, dass diese Person die Zeile führt (T18: "from the smith's boy" auf Harrows Zeile).
export const TRADE_P = TRADE.replace('- trade {line, what, side, qty, alt, limit}:', '- trade {line, with, what, side, qty, alt, limit}:')
    .replace(' side: "buy"', ' with: the PRESENT id of the person his words name as the other side of this trade ("from the smith\'s boy", "sell them to Mira", "pay the ferryman"), copied exactly; null when he names no one. Write the person he names, never the owner the BOOK shows: the engine checks that this person keeps that line. When he names someone whose BOOK lines do not include what he wants, still give the line he means and that person in with. side: "buy"');
export const PAY = '- pay {to, gold, for}: Alaric hands over coin now to a present person outside any BOOK line: a tip, a gift, a bribe, alms, a fee, wage or debt no line lists. to: that person. gold: the amount in gold his words name; null when he names none. for: what the coin buys or settles when he expects something for it or owes it (a service, information, silence, passage, a debt or damages); null for a gift with nothing in return (a tip, alms, a present). Asking for, collecting or taking money is no pay. A PAYMENT CARD in the catalog is paid only by the player\'s own "#pay <id>" message: "yes", "I pay it" or nodding to it is no confirmation and no new pay for it.';

// [the exact A0 line (start), its Stage 3 form or null to drop it]
export const SYSTEM_LINES = [
    ['- A condition becomes an argument:', '- A condition becomes an argument: "if it\'s under 5 gold" → the limit of that trade.'],
    ['- Money is in gold, the only coin,', '- Money is in gold, the only coin, in whole numbers; a sum he names in silver or copper is no gold and is never converted (the engine asks him). When a BOOK line covers what he takes, pays for or sells, use trade with that line: a trade includes its payment and handover, never add pay or give for it. Tips, gifts and payments no line covers are pay.'],
    ['- A BID in the catalog is someone offering to BUY', '- The BOOK lists every open line with its side: a line that SELLS to Alaric is a buy for him, a line that BUYS from Alaric is a sell. Selling his own things is side "sell" on a line that buys them, never a buy.'],
    ['- pay {to, amount_gold, for, money, recipient_quote}:', PAY],
    ['- buy {what, from, qty, max_gold, any_price, price_evidence}:', TRADE],
    ['- sell {object, qty, to, min_gold, price_evidence}:', null],
    ['- offer.accept {party_words, agreed_gold, offer, lines, qty, price_evidence}:', null],
    ['CATALOG: PRESENT: npc.ferryman (ferryman) · OFFERS:', 'CATALOG: PRESENT: npc.ferryman (ferryman) · BOOK: offer.ferry/l1 (ferryman SELLS to Alaric: crossing; 1 unit; 2 gold) · offer.ferry/l2 (ferryman SELLS to Alaric: smoked fish; 3 units; 2 gold for 3)'],
    ['→ {"commands":[{"seq":1,"type":"offer.accept","offer":"offer.ferry","lines":["l1"]', '→ {"commands":[{"seq":1,"type":"trade","line":"offer.ferry/l1","what":"crossing","side":"buy","qty":null,"alt":[],"limit":null,"quote":"i paid the ferryman"},{"seq":2,"type":"go","to":{"new":"the far bank"},"quote":"crossed to the far bank"}]}'],
    ['→ {"commands":[{"seq":1,"type":"offer.accept","offer":"offer.ferry","lines":["l2"]', '→ {"commands":[{"seq":1,"type":"trade","line":"offer.ferry/l2","what":"smoked fish","side":"buy","qty":6,"alt":[],"limit":null,"quote":"Six of the fish, please."}]}'],
    ['→ {"commands":[{"seq":1,"type":"buy","what":"a bed for the night"', '→ {"commands":[{"seq":1,"type":"trade","line":null,"what":"a bed for the night","side":"buy","qty":null,"alt":[],"limit":6,"quote":"I\'ll take a bed if it\'s no more than 6 gold"},{"seq":2,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","needs":1,"quote":"then sleep till morning"}]}'],
    ['- guild.register:', (l) => l.replace('Paying a registration fee that OFFERS already lists is offer.accept, not a second guild.register.', 'Paying a registration fee that the BOOK already lists is trade on that line, not a second guild.register.')],
    ['- Separate movement from registration:', (l) => l.replace('agreeing to the canonical fee is its offer.accept.', 'agreeing to the canonical fee is trade on its BOOK line.')],
    ['- Selling (story commands):', '- Selling (story commands): when a BOOK line buys what he agrees to sell ("deal", "I accept and sell them to her"), that is trade with side "sell" on that line. Something no line buys is trade with line null and side "sell". Selling his own things is never a buy.'],
    ['- (CATALOG: BIDS: offer.t9.2', '- (CATALOG: BOOK: offer.t9.2 (furrier BUYS from Alaric: the whole lot: wolf pelt ×3, wolf fang ×2; 1 unit; 40 gold)) "*i nod* deal, they\'re yours" → {"commands":[{"seq":1,"type":"trade","line":"offer.t9.2","what":"the pelts and fangs","side":"sell","qty":null,"alt":[],"limit":null,"quote":"deal, they\'re yours"}]}'],
    ['- A step that only makes sense once an earlier step', (l) => l.replace('(offer.accept, buy or pay)', '(trade or pay)')],
    ['Example (another town): CATALOG: PRESENT: npc.innkeeper (innkeeper) · OFFERS:', 'Example (another town): CATALOG: PRESENT: npc.innkeeper (innkeeper) · BOOK: offer.inn/l1 (innkeeper SELLS to Alaric: a room for the night; 1 unit; 5 gold)'],
    ['- "*i spend two hours drilling my footwork in the yard, then pay for the room', (l) => l.replace('{"seq":2,"type":"offer.accept","offer":"offer.inn","lines":["l1"],"qty":null,"quote":"pay for the room"}', '{"seq":2,"type":"trade","line":"offer.inn/l1","what":"the room","side":"buy","qty":null,"alt":[],"limit":null,"quote":"pay for the room"}')],
    ['Accepting an offer of help with selling,', (l) => l.replace('still uses sell/offer.accept', 'still uses trade with side "sell"')],
    ['8-trade.', '8-trade. trade.limit is a TOTAL limit for all he takes on that line. A rate per unit he names stays in quote; never multiply it or invent a total. Select only lines bought and paid for now. A bed paid now and breakfast taken/paid tomorrow are separate: trade only the bed now. A later meal is not prepaid merely because he mentions it. A discount he asks for, a counteroffer or an appraisal is no trade: words for the story.'],
    ['8. Several actions in one message:', (l) => l.replace('One trade is one buy/sell/offer.accept, including payment and goods: do not add a pay or give for it. Appraisal (check it and pay what it is worth) is sell with no agreed price, not a free give or acceptance of a provisional bid.', 'One trade is one trade command per BOOK line, including payment and goods: do not add a pay or give for it. Appraisal (check it and pay what it is worth) is no trade yet and no give.')],
    ['Return only one JSON object,', (l) => l.replace('(any_price: false when he sets no price rule)', '(alt: [] when no other line fits)')],
];

/** The new arm's examples: every trade carries with (the ferryman named in "i paid the ferryman", else null), every BOOK row its party id. */
function partnered(line) {
    return line.replace(/"type":"trade","line":("[^"]*"|null),/g, (m, l) => `${m}"with":${l === '"offer.ferry/l1"' ? '"npc.ferryman"' : 'null'},`)
        .replace(/\((ferryman|innkeeper|furrier) (SELLS|BUYS)/g, (m, who, side) => `(npc.${who}: ${who} ${side}`);
}

/** The Stage 3 system prompt from the A0 one; also which replacements applied (a missing one is reported, not hidden). */
export function stage3System(system, { partner = false } = {}) {
    const used = new Set();
    const out = [];
    for (const line of system.split('\n')) {
        const hit = SYSTEM_LINES.find(([start]) => line.startsWith(start));
        if (!hit) { out.push(line); continue; }
        used.add(hit[0]);
        let to = typeof hit[1] === 'function' ? hit[1](line) : hit[1];
        if (to !== null && partner) to = partnered(to === TRADE ? TRADE_P : to);
        if (to !== null) out.push(to);
    }
    return { system: out.join('\n'), missing: SYSTEM_LINES.map(([s]) => s).filter((s) => !used.has(s)) };
}

/** The Stage 3 user message: the catalog's OFFERS/BIDS lines become the BOOK line. */
export function stage3User(user, bookText) {
    const L = user.split('\n');
    const out = [];
    let placed = false;
    for (const line of L) {
        if (line.startsWith('OFFERS: ') || line.startsWith('BIDS (')) {
            if (!placed) { out.push(bookText); placed = true; }
            continue;
        }
        out.push(line.replace('OFFERS, BIDS and OBJECTS keep every position', 'BOOK and OBJECTS keep every position'));
    }
    if (!placed) {
        // no OFFERS line in A0: the BOOK line goes where OFFERS would stand (after the catalog's KNOWN/BOARD part, before OBJECTS)
        const i = out.findIndex((l) => l.startsWith('OBJECTS') || l.startsWith('FEATURES') || l.startsWith('OPEN DECISIONS') || l.startsWith('KNOWN SKILLS'));
        out.splice(i < 0 ? 1 : i, 0, bookText);
    }
    return out.join('\n');
}

// --------------------------------------------------------------------------------------------- parse
export function parseAnswer(text) {
    let t = String(text ?? '').trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '');
    const a = t.indexOf('{'), b = t.lastIndexOf('}');
    if (a < 0 || b < a) return { error: 'no JSON object' };
    try {
        const j = JSON.parse(t.slice(a, b + 1));
        return Array.isArray(j.commands) ? { commands: j.commands } : { error: 'no commands list' };
    } catch (e) { return { error: 'invalid JSON: ' + String(e.message).slice(0, 80) }; }
}

/** Errors the engine would answer with its one repair: an unknown line id, a side that is not buy/sell. */
export function contractErrors(commands, book, present = null) {
    const refs = new Set(book.map((r) => r.ref));
    const errors = [];
    for (const c of commands.filter((x) => x?.type === 'trade')) {
        // the new arm: with is a PRESENT id or null (present is only given for that arm)
        if (present && c.with !== null && c.with !== undefined && !present.includes(c.with)) errors.push(`trade seq ${c.seq}: with "${typeof c.with === 'string' ? c.with : JSON.stringify(c.with)}" is no PRESENT id; copy one exactly or null`);
        if (c.line !== null && c.line !== undefined && !refs.has(c.line)) errors.push(`trade seq ${c.seq}: line "${c.line}" is no BOOK line id; copy one exactly or null`);
        if (!['buy', 'sell'].includes(c.side)) errors.push(`trade seq ${c.seq}: side must be "buy" or "sell"`);
        for (const a of c.alt || []) if (!refs.has(a)) errors.push(`trade seq ${c.seq}: alt "${a}" is no BOOK line id`);
    }
    return errors;
}

// --------------------------------------------------------------------------------------------- consentOf (Z1–Z6)
const QUESTION = /^\s*[^.!?;]+\?\s*$/;
const shownIn = (text, n) => Number.isInteger(n) && new RegExp(`(?:^|[^\\d])${n}\\s+gold\\b`, 'i').test(String(text || ''));

/** The amount his quote names: { gold } for one whole gold sum, { unclear } for another coin or a part, {} for none. */
function named(quote) {
    const ev = goldEvidence(String(quote || ''));
    const sums = ev.sums || [];
    if (sums.some((x) => x.other || x.gold === null || x.fraction)) return { unclear: true };
    const gold = sums.map((x) => x.gold).filter(Number.isInteger);
    return gold.length ? { gold } : {};
}

/**
 * Z1–Z6 on the planner's trade commands (Z3 over the product's state.told, trade.js toldContradiction) (Fachplan Handel 11 §3.2, §7.4). One basket per counterparty, atomic, sales
 * before purchases. Result per basket: book (with the rows and units), tag (price tag with button), refuse (Z1).
 * Z2 stands in for the product's shown-price record: a captured line was told in the story; an engine line counts as
 * shown when the last narration named its amount, or the player names it himself.
 */
export function consentOf(s, entry, commands) {
    const book = entry.book;
    const out = { book: [], tag: [], refuse: [], req: [], invalid: [], pay: [] };
    const baskets = new Map();
    for (const c of commands) {
        if (c?.type === 'pay') { out.pay.push({ to: c.to ?? null, gold: Number.isInteger(c.gold) ? c.gold : null, cond: c.for !== null && c.for !== undefined && String(c.for).trim() !== '', quote: c.quote }); continue; }
        if (c?.type !== 'trade') continue;
        if (c.line === null || c.line === undefined) { out.req.push({ what: c.what, side: c.side }); continue; }
        const row = book.find((r) => r.ref === c.line);
        if (!row) { out.invalid.push(c.line); continue; }
        const party = row.party || row.seller;
        if (!baskets.has(party)) baskets.set(party, []);
        baskets.get(party).push({ c, row });
    }
    let purse = Number(entry.gold) || 0;
    for (const [, items] of baskets) {
        items.sort((a, b) => (a.row.side === 'sell' ? 0 : 1) - (b.row.side === 'sell' ? 0 : 1));
        // units and totals first: Z6 compares a named amount with the line, the lines the same words named, or the basket
        for (const it of items) {
            const { c, row } = it;
            const lot = row.lot || (row.side === 'buy' && row.qty > 1 && row.stock !== 'ample' && row.origin === 'stored');
            it.units = Number.isInteger(c.qty) && c.qty > 0 ? c.qty : row.lot ? 1 : row.side === 'sell' ? row.qty : lot ? row.qty : 1;
            it.total = row.lot ? row.price : row.each !== null ? row.each * it.units : null;
        }
        const sum = (xs) => xs.reduce((a, x) => a + (Number.isInteger(x.total) ? x.total : 0), 0);
        let z1 = null, tag = null;
        const picks = [];
        let wallet = purse;
        for (const it of items) {
            const { c, row, units, total } = it;
            // Z1: partner, line, side, stock, purse. The person he names must keep the line (new arm; without with no check).
            // Only a line a present person keeps has a partner to compare: a line of the Guild or the gate is served by
            // whoever stands for it there (the clerk takes the Guild's fee)
            const keeper = (entry.present || []).includes(row.party);
            if (keeper && c.with !== null && c.with !== undefined && c.with !== row.party) { z1 = z1 || 'partner'; continue; }
            if (c.side !== row.side) { z1 = z1 || 'wrong side'; continue; }
            const stored = s.offers?.[row.offer];
            const line = stored?.lines?.find((l) => l.id === row.line);
            const limit = row.side === 'sell' ? row.qty : row.stock === 'ample' ? Infinity : stored && line ? purchaseQuantityLimit(s, stored, line) : row.left;
            if (!row.lot && units > limit) { z1 = z1 || 'stock'; continue; }
            if (row.side === 'buy') { wallet -= total ?? 0; if (wallet < 0) { z1 = z1 || 'purse'; continue; } } else wallet += total ?? 0;
            // Z2–Z6
            const money = named(c.quote);
            const fits = new Set([total, sum(items.filter((x) => x.c.quote === c.quote && x.row.side === row.side)), sum(items.filter((x) => x.row.side === row.side))]);
            const told = toldContradiction(s, stored || { id: row.offer, seller: row.party, bid: row.side === 'sell', lines: [{ id: row.line, key: row.key, object: row.object }] }, [row.line]);
            const why = total === null || !Number.isInteger(total) ? 'price' // no whole price on the line
                : row.terms !== 'firm' ? 'terms'
                : told ? 'Z3'
                : QUESTION.test(String(c.quote || '')) ? 'Z4'
                : (c.alt || []).length ? 'Z5'
                : money.unclear ? 'Z6'
                : money.gold && !money.gold.some((g) => fits.has(g)) ? 'Z6'
                : Number.isInteger(c.limit) && (row.side === 'buy' ? total > c.limit : total < c.limit) ? 'Z6'
                : !(row.src === 'captured' || money.gold?.includes(total) || shownIn(entry.recent, row.price) || shownIn(entry.recent, row.each)) ? 'Z2'
                : null;
            if (why) tag = tag || why;
            picks.push({ ref: row.ref, units, total, side: row.side, alt: c.alt || [], why });
        }
        if (z1) { out.refuse.push({ refs: items.map((x) => x.row.ref), why: z1 }); continue; }
        if (tag) { out.tag.push({ refs: picks.flatMap((p) => [p.ref, ...p.alt]), why: tag }); continue; }
        purse = wallet;
        out.book.push(...picks.map(({ ref, units, total, side }) => ({ ref, units, total, side })));
    }
    // Stage 3 with HF4-A: a gift (no for) to a present person with a named amount is booked at once; a conditional
    // payment stays the card with its button
    const present = new Set(entry.present || []);
    for (const p of out.pay) p.booked = !p.cond && Number.isInteger(p.gold) && p.gold > 0 && present.has(p.to) && p.gold <= purse;
    return out;
}

export { content };
