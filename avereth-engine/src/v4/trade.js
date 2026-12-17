import { coinMove } from './cash.js';
import { claim, payClaim } from '../party_rewards.js';
// Runtime V4: the quantities and prices of trade, one model for buying and selling (docs/INTEGRATION_4_1.md §7):
//
//   offer line   a lot: `qty` units (1 when the price is per piece) for `price_gold` ("three flasks for nine gold")
//   purchase     how many units Alaric takes of one line (null: the line as offered); he pays exactly their price
//   sale         how many units of what he holds leave him; he gets exactly the price the buyer agreed to
//   bid          (4.3.0-c.6.6.5) a buyer's price for things he holds: lines name his objects and units, one price for
//                the lot; accepting it is one sale of exactly those (bookSale with several items)
//
// Every purchase and sale books exactly those units against exactly that coin, and never more units than there are
// (review of 4.1.0: three flasks bought for the price of one, ten herbs sold while he held one, a partial sale that
// handed over the whole stack). The command handlers (src/v4/commands.js) and the world applier (src/v4/world.js)
// both book through here.
import { itemTraits, equipmentSlotKnown, gearOf, freeObjectId, wareKey } from './items.js';
import { normText } from '../util.js';
import { hallOf, lastingClaim, placeName } from './domain.js';
import { rulesetOf } from '../content.js';
import { trainingOfferWhy, usedLessons, lessonKey } from './growth.js';
import { numbersIn, numberRuns, formatGold } from '../economy.js';
import { commercialAnchor } from './finance_evidence.js';
import { socialSince } from '../knowledge.js';
import { deriveCharacter } from '../derived.js';

const flat = text => normText(text || '').replace(/[^a-z0-9]+/g, ' ').trim();
const contains = (text, part) => !!flat(part) && ` ${flat(text)} `.includes(` ${flat(part)} `);

export function bidAnchor(source, bid, state, content, { buyer = bid.buyer, present = state.scene.present,
    goods = (bid.lines || []).map(line => tradeObject(state, content, line.object)?.name).filter(Boolean) } = {}) {
    const people = [...new Set([...present, buyer])].map(id => ({ id,
        names: [...new Set([state.entities[id]?.name, state.entities[id]?.known_name].filter(Boolean))] }));
    return { ...commercialAnchor(source, bid.said, bid.pricing, { buyer, people, goods, content }), goods, bid: { buyer, people } };
}

/** In a sale-only exchange, goods prices must not silently become PC purchases.
 * A separate, current purchase request permits a real offer, including same-named goods.
 */
export function saleOfferLines(state, seller, lines) {
    if (!Array.isArray(lines)) return [];
    const current = (state.decisions || []).filter(d => d.turn === state.turn && d.at === state.scene.at && (!d.seller || d.seller === seller));
    const sales = current.filter(d => d.kind === 'sale' && heldUnits(state, d.object) > 0);
    if (!sales.length) return [];
    return lines.filter(l => (l.kind || 'goods') === 'goods'
        && sales.some(d => d.seller === seller || (state.scene.present.includes(seller) && purchaseLines(state.objects[d.object]?.name || d.what, [l]).length))
        && !current.some(d => d.kind === 'purchase' && purchaseLines(d.what, [l]).length));
}

/** Explicit product words constrain a selection; a generic "deal" remains valid.
 * Use distinguishing words from this actual offer, not a dictionary of room/product special cases.
 */
function selectionWhy(quote, offer, selected) {
    const ignored = new Set(['the', 'for', 'and', 'with', 'night', 'one', 'per', 'pair', 'copper', 'silver', 'gold']);
    const tokens = text => flat(String(text).replace(/\b[a-z][ -]rank\b/gi, '')).split(' ').map(w => w.replace(/s$/, ''));
    // Catalog identities, never price/dialogue prose. A compound is one name component: "hand-axe" may be
    // written "hand axe", but its fragment "hand" is not an article. Prefer a longer actual name at the same
    // position ("common dagger") over its shared parts ("common", "dagger"); equal names remain alternatives.
    const phrases = offer.lines.flatMap(line => [line.what, line.service].filter(Boolean).flatMap(label => {
        const parts = (String(label).toLowerCase().match(/[a-z0-9]+(?:-[a-z0-9]+)*/g) || [])
            .filter(w => !/^[a-z]-rank$/.test(w) && w.length > 2 && !ignored.has(w) && !numbersIn(w).length)
            .map(tokens);
        return parts.flatMap((_, i) => parts.slice(i).map((_, n) => ({ id: line.id, words: parts.slice(i, i + n + 1).flat() })));
    }));
    const cache = new Map();
    const references = text => {
        if (cache.has(text)) return cache.get(text);
        const words = tokens(text), spans = new Map();
        for (const phrase of phrases) for (let i = 0; i <= words.length - phrase.words.length; i++) {
            if (!phrase.words.every((w, n) => words[i + n] === w)) continue;
            const end = i + phrase.words.length, key = `${i}:${end}`;
            if (!spans.has(key)) spans.set(key, { start: i, end, ids: new Set() });
            spans.get(key).ids.add(phrase.id);
        }
        const all = [...spans.values()];
        const groups = all.filter(a => !all.some(b => b.start <= a.start && b.end >= a.end
            && b.end - b.start > a.end - a.start)).map(a => a.ids);
        cache.set(text, groups);
        return groups;
    };
    const names = (text, line) => references(text).some(ids => ids.has(line.id));
    const exclusions = [...quote.matchAll(/\b(?:not|without|except)\s+([^,.;!?]*?)(?=\bbut\b|[,.;!?]|$)/gi)].map(m => m[1]);
    if (selected.some(line => exclusions.some(text => names(text, line)))) return 'selected goods include a position he explicitly excluded';
    // Separate buying clauses from comments; bare article orders keep the original matching.
    const clauses = quote.split(/[.!?;]+/);
    const buying = clauses.filter(text => /\b(?:buy|take|accept|purchase|order)\b/i.test(text)
        || /^\s*(?:please\s+)?add\b/i.test(text));
    const articleWords = new Set(offer.lines.flatMap(line => requestWords(line.what)));
    const bareOrder = text => offer.lines.some(line => names(text, line))
        && requestWords(text).every(word => articleWords.has(word) || ['too', 'also'].includes(word));
    const order = buying.length ? clauses.filter(text => buying.includes(text) || bareOrder(text)).join(' ') : quote;
    // Mechanik-Naturtest HAN-05 (M3-M-32051 #73–#76, #78, #80): a position whose price does not bind cannot be accepted
    // (.142; the catalog shows it so); it is no part of his order that a selection must hold. Dowe's conditional plank
    // crossing ("not offered tonight", "…walked while Dowe holds the rope") was ordered by "Dowe", "plank" and "hold" in
    // every acceptance of the firm study trip, and each became a generic trade clarification
    const binds = new Set(offer.lines.filter(line => (line.terms ?? 'firm') === 'firm').map(line => line.id));
    const requested = references(order).map(ids => [...ids].filter(id => binds.has(id) && !exclusions.some(text => references(text).some(group => group.has(id)))))
        .filter(ids => ids.length === 1); // an ambiguous shared name never orders every alternative
    if (selected.length && requested.some(ids => !selected.some(p => ids.includes(p.id))))
        return 'selected goods omit a position in his explicit order; clarify the offer positions';
    if (!requested.length) return null;
    return selected.some(line => !requested.some(ids => ids.includes(line.id)))
        ? 'selected goods differ from his explicit order; clarify the offer positions' : null;
}

/**
 * .282 K6 (GPT-281-E5-08): do his words choose these several positions of a price list? They name one of them (its words,
 * a name they share: "both rooms"), or take all that is open with a word for all of it ("both", "all", "everything",
 * "the lot"), or the seller priced them as one package (the offer's one total). "Deal, I'll take it" with several
 * separately priced positions the planner picked is none of these: a question, never the model's choice.
 */
export function wordsChoose(quote, offer, selected) {
    if (!selected?.length || selected.length < 2) return true;
    const open = offer.lines || [];
    if (Number.isInteger(offer.price_gold) && selected.length === open.length) return true;
    const text = String(quote || '');
    if (selected.length === open.length && /\b(?:both|all|everything|the lot|each of them)\b/i.test(text)) return true;
    const words = new Set(requestWords(text));
    return selected.some((l) => requestWords(l.what).some((w) => words.has(w)));
}

/**
 * Handel Stufe 1.9 (Fachplan Handel 11 §3.2 Z3; L14 F1): nannte die letzte Antwort für eine gewählte Zeile dieses Händlers
 * einen anderen Betrag (state.told, world.js price_told), ist seine Zusage kein Einverständnis mit dem Engine-Preis – die
 * Zeile bekommt das Preisschild mit Knopf, gebucht wird nicht. Bezug über Angebot und Zeile, sonst über den Schlüssel.
 */
export const PRICE_TOLD = 'the last reply named another price for it';
export function toldContradiction(s, offer, lineIds = null) {
    const told = (s?.told || []).filter((t) => t.seller === offer?.seller && t.told_gold !== t.price_gold);
    if (!told.length) return null;
    for (const l of (offer.lines || []).filter((x) => !lineIds?.length || lineIds.includes(x.id))) {
        const t = told.find((x) => (x.offer === offer.id && x.line === l.id) || (x.key && x.key === l.key)
            || (offer.bid && x.bid && !!l.object && (x.objects || []).includes(l.object)));
        if (t) return { line: l, told: t };
    }
    return null;
}

/** acceptanceWhy's reason for an acceptance asked as a question (Nutzertest N2-10: commands.js questionCard). */
export const PRICE_QUESTION = 'a price or availability question does not accept an offer';

/** Explicit consent constraints, shared by the planner repair and the command handler. No inferred new party. */
/** User30 .289 A3: do his words for the counterparty name this party (its label; "innkeep" names the innkeeper)? */
export function namesParty(named, party) {
    const words = String(named ?? '').replace(/^the\s+/i, '');
    return !!words.trim() && (contains(party, words) || contains(party, `${words}er`));
}
export function acceptanceWhy(c, offer, party, units = null, { side = null } = {}) {
    // Build .142 (§6.2, I4): his consent never makes the other side's open or unconfirmed price binding
    const terms = tradeTermsWhy(offer, c.lines);
    if (terms) return terms;
    const addressed = String(c.quote || '').match(/\b(?:[Dd]one|[Dd]eal|[Yy]es|[Ff]ine|[Aa]greed|[Tt]hanks),\s+([A-Z][a-z'-]*(?:\s+[A-Z][a-z'-]*){0,2})(?=[.!?]|$)/);
    for (const [named, directName] of [[c.party_words, false], [addressed?.[1], true]]) {
        if (!named) continue;
        // GELD-02: the words name the side of a Guild offer (guild.js guildSide)
        if (side?.(named)) continue;
        // The offer already identifies its party. Descriptive words may name that person's known look/role;
        // a direct "Done, Tam" still has to address the name, not someone mentioned in a description.
        const label = directName ? party.split(',')[0] : party;
        // Naturtest KR2-09 (P1-C-31006-T1 #17 "I pay the innkeep three gold": "counterparty the innkeep is not innkeeper"):
        // the short agent form of a role word (innkeep, barkeep, shopkeep) names the role its -er form names
        const words = named.replace(/^the\s+/i, '');
        if (!contains(label, words) && (directName || !contains(label, `${words}er`))) return `counterparty ${named} is not ${party}`;
    }
    const quote = String(c.quote || '');
    // Arch-P5 fix (GPT-P34-02): an order asked as a question that he pays in the same message (commands.js buy: c.paid,
    // finance_evidence.orderPaidNow) accepts the stored price, if the amount his question names is that price
    if (/^\s*[^.!?;]+\?\s*$/.test(quote) && !c.paid) return PRICE_QUESTION;
    const lines = (offer.lines || []).filter(l => !c.lines?.length || c.lines.includes(l.id));
    const picked = offer.bid ? null : pickLines(offer, c.lines, c.qty ?? null);
    const selection = !offer.bid && selectionWhy(quote, offer, lines);
    if (selection) return selection;
    // Build .144 (S2): the quantity check stays – one number for several positions is a selection to clarify, never a
    // price guessed from his words (an unknown or unsplittable position is the handler's own refusal)
    if (!offer.bid && picked.clarify) return 'one quantity for several positions; clarify which position and how many';
    const total = offer.bid ? (lines.length === offer.lines.length && Number.isInteger(offer.price_gold) ? offer.price_gold : lines.reduce((n, l) => n + (l.price_gold || 0), 0)) : picked.gold;
    // Build .144 (S2, plan §4.2): the stored price is the price he accepts. His message is not read for a second price
    // (a purse he mentions, a side price, a comment: "I have 300 gold. I buy the superior longsword." for 260 gold is
    // an acceptance); only an explicit agreed price or limit of his command (agreed_gold/max_gold/min_gold, checked against
    // his own words by the planner) can stop it. A discount request is no acceptance of the old price.
    const discount = /\bdiscount\b|\b\w*(?:pence|copper|silver|gold|percent)\s+off\b|\b(?:knock|take)\b[^.;]{0,25}\boff\b|\bfor less\b/i.test(quote);
    if (discount && !(Number.isInteger(c.agreed_gold) && c.agreed_gold === total)) return 'a requested discount needs an agreed new price; the old offer is not accepted';
    if (Number.isInteger(c.agreed_gold) && Number.isInteger(total) && c.agreed_gold !== total)
        return `agreed price ${c.agreed_gold} gold differs from this offer's ${total} gold`;
    if (c.paid?.amounts?.length && !(c.paid.amounts.length === 1 && c.paid.amounts[0] === total)) return `his words name ${c.paid.amounts.join(' or ')} gold, the offer ${total} gold; nothing is paid until he agrees to the one price`;
    if (Number.isInteger(c.max_gold) && total > c.max_gold) return 'the offer is above his price limit';
    if (Number.isInteger(c.min_gold) && total < c.min_gold) return 'the bid is below his price limit';
    return null;
}

/**
 * Build .138 (batch 20, #106/#110/#116): which goods may share one unit rate. Stacks of the same goods (every own
 * property equal: name, kind, unit, rank, level, material, …) count together; where they are kept, how many there are
 * and how they were found do not make them different goods. Different qualities or units never share a rate because
 * their names agree.
 */
const STACK_BOOKKEEPING = new Set(['id', 'qty', 'holder', 'source', 'marks', 'for_quests', 'had_pc', 'laid_by_pc', 'in_name', 'owner', 'ware']);
export function sameGoods(a, b) {
    if (!a || !b) return false;
    const keys = new Set([...Object.keys(a), ...Object.keys(b)].filter((k) => !STACK_BOOKKEEPING.has(k)));
    return [...keys].every((k) => JSON.stringify(a[k] ?? null) === JSON.stringify(b[k] ?? null));
}

/** The units a unit rate of these bid lines counts: one line its units, stacks of the same goods together, else 0. */
export function rateUnits(lines, objectOf) {
    const list = lines || [];
    if (list.length === 1) return list[0].qty ?? 1;
    const objects = list.map((l) => objectOf(l.object));
    if (!list.length || objects.some((o) => !o || !sameGoods(o, objects[0]))) return 0;
    return list.reduce((n, l) => n + (l.qty ?? 1), 0);
}

// Build .144 (S2): tradePrice (a second reading of prices from his acceptance words: lot totals, unit rates times
// units) and positionPrices are removed; the stored offer is the price, his command's explicit limits stop it.

/** Known remote services and explicit third-party price advice are information, not this speaker's offer. */
export function offerAdvice(what, said, party, places, here, prose = '') {
    const text = String(said || '');
    const booking = /\bI(?:'ll| will| can)?\s+(?:book|reserve|arrange)\b/i.test(text);
    if (booking) return false;
    const spoken = !prose || [...prose.matchAll(/["“]([^"”]+)["”]/g)].some(m => contains(m[1], text));
    if (spoken && /\b(?:he|she|they)(?:'ll| will| would)\s+(?:give|pay|charge|sell|buy)\b/i.test(text)) return true;
    for (const m of text.matchAll(/\b([A-Z][a-z'-]*(?:\s+[A-Z][a-z'-]*){0,2})\s+(?:(?:will|would|can)\s+)?(?:sells?|buys?|charges?|offers?|asks?|pays?)\b/g)) {
        // First-person contractions are the speaker, not names of other traders ("I'd pay the next man").
        if (/^(?:(?:I|We)(?:['’](?:d|ll))?|You|He|She|They|It)$/.test(m[1])) continue;
        const name = party.split(',')[0];
        if (!contains(name, m[1]) && !contains(m[1], name)) return true;
    }
    const provider = String(what || '').match(/\bby\s+([A-Z][a-z'-]*(?:\s+[A-Z][a-z'-]*){0,2})\b/);
    if (provider && !contains(party, provider[1])) return true;
    const local = new Set([here]);
    let p = (places || []).find(p => p.id === here);
    while (p?.parent && !local.has(p.parent) && ['interior', 'site'].includes(p.kind)) {
        p = places.find(x => x.id === p.parent);
        if (p && ['interior', 'site'].includes(p.kind)) local.add(p.id); else break;
    }
    return (places || []).some(p => !local.has(p.id) && contains(what, p.name) && /\b(?:at|in)\b/i.test(what));
}

/** The price of `units` of an offer line (null: the line as offered), or why it is not sold in that amount. */
export function linePrice(line, units = null) {
    const lot = Math.max(1, Number(line.qty) || 1);
    const price = Math.max(0, Number(line.price_gold) || 0);
    if (units === null || units === undefined || units === lot) return { units: lot, gold: price };
    if (units % lot === 0) return { units, gold: price * (units / lot) };
    if (price % lot === 0) return { units, gold: (price / lot) * units };
    return { error: `${line.what} is sold ${lot} for ${price} gold` };
}

/**
 * The lines Alaric takes of an offer and how many units of each: a number of units belongs to one line (with several
 * lines it is a question), without one every line is taken as offered (.281: what is left of it, when part of its lot
 * was bought before).
 * @returns {{picks: {line, units, cp}[], cp: number} | {clarify: string[]} | {error: string}}
 */
export function pickLines(offer, lineIds = null, units = null) {
    if (lineIds?.some(id => !offer.lines.some(l => l.id === id))) return { error: 'the offer has no such item' };
    const lines = Array.isArray(lineIds) && lineIds.length ? offer.lines.filter((l) => lineIds.includes(l.id)) : offer.lines;
    if (!lines.length) return { error: 'the offer has no such item' };
    if (units && lines.length > 1) return { clarify: lines.map((l) => l.what) };
    // Nutzertest Phase 1 (N1-T-41003 #8 "the small draft twice and the full draught *i say and pay 10 gold*", lines
    // ["l1","l1","l2"]): a line the plan names again is one more lot of it. Read once, the 10 gold he agreed became a
    // "standing offer of 8 gold"; counted, the price is his 10 and the supply check (bookPurchase) says what is on offer
    const times = new Map();
    for (const id of Array.isArray(lineIds) ? lineIds : []) times.set(id, (times.get(id) || 0) + 1);
    const picks = [];
    for (const line of lines) {
        const left = lotLeft(offer, line);
        if (left === 0) return { error: `nothing of ${line.what} is left on offer` };
        const again = !units && (times.get(line.id) || 0) > 1 ? times.get(line.id) * (Number.isInteger(line.qty) && line.qty > 0 ? line.qty : 1) : null;
        const p = linePrice(line, units ?? again ?? left);
        if (p.error) return { error: p.error };
        picks.push({ line, units: p.units, gold: p.gold });
    }
    return { picks, gold: picks.reduce((n, p) => n + p.gold, 0) };
}

/** Price exactly these units of these stored lines. Used at preview and again before any event. */
export function pricePositions(offer, positions) {
    if (!Array.isArray(positions) || !positions.length) return { error: 'empty selection' };
    const seen = new Set(), picks = [];
    let gold = 0;
    for (const row of positions) {
        const line = row && offer.lines.find(l => l.id === row.id);
        if (!line || seen.has(line.id) || !Number.isSafeInteger(row.units) || row.units <= 0)
            return { error: 'invalid or duplicate position' };
        if (!Number.isSafeInteger(line.price_gold) || line.price_gold < 0 || !Number.isSafeInteger(line.qty ?? 1) || (line.qty ?? 1) < 1)
            return { error: 'no valid price for this lot' };
        const cost = linePrice(line, row.units);
        if (cost.error) return cost;
        gold += cost.gold;
        if (!Number.isSafeInteger(gold)) return { error: 'total outside currency range' };
        picks.push({ line, ...cost });
        seen.add(line.id);
    }
    return { picks, gold };
}

/** "water flask", "3 water flask": what a purchase or sale is of, for the lines and the coin's reason. */
export const unitsText = (what, units) => (units > 1 ? `${units} ${what}` : what);
/**
 * Build .187 (P1; natural batch 14.11.2026, Rogue #116/#117: "kill the gander on the west road, for the village" was
 * stored as the cooper's offer and its acceptance cost Alaric 14 cp): is this service line work Alaric would do for
 * the other side (they would pay him), not a service he buys? Two signs together, never one alone:
 *  - the deed: the line names a task of removing a threat or pest (kill, hunt, clear, cull, drive off, get rid of …);
 *  - its direction: it is done for the seller's side (for the village, for us, for me …), the reply calls the coin a
 *    bounty or reward, or the line names Alaric as the one who does it or keeps the spoils.
 * 'work' with both; 'unclear' with the deed alone (a rat-catcher's "clear the cellar" may be bought); else null.
 */
const DEED = /^(?:to\s+)?(?:kill(?:ing)?|slay(?:ing)?|hunt(?:ing)?(?:\s+down)?|clear(?:ing)?|cull(?:ing)?|drive\s+(?:off|out|away)|driving\s+(?:off|out|away)|deal(?:ing)?\s+with|get(?:ting)?\s+rid\s+of|rid(?:ding)?\s+\w+\s+of|exterminat\w*|put(?:ting)?\s+down|destroy(?:ing)?|track(?:ing)?\s+down|take\s+care\s+of|deal\s+with)\b/;
// who is paid and whose side it is for: the seller's side pays Alaric (bounty, reward, "we'll pay you", "Alaric kills …",
// the spoils "stay Alaric's") – his work, whoever else is named; the deed done for the seller's side ("for the
// village", "for us", "for me") – his work unless the seller names himself as the one who does it and is paid for it
// (.187 follow-up, a hunter he hires: "for my trouble", "my wages", "I'll track it down", "myself"): a service he may
// buy, so 'unclear' (asked unless his words hire it). "for him/her/them" says no side and no longer decides.
const ALARIC_PAID = /\b(?:bounty|reward|your wages|coin between neighbou?rs|we(?:'ll| will| would|'d) pay|pay(?:s|ing)? (?:you|alaric)\b)|\balaric(?:'s)?\s+(?:kills?|hunts?|clears?|does|will|gets|keeps)\b|\bstays?\s+alaric's\b/;
const FOR_SIDE = /\bfor\s+(?:the\s+(?:village|town|hamlet|farm|farmers|folk|people|street|lane|neighbou?rs|parish|mill|weirs?|guild)|us|our\b|me\b|my\b)/;
const HIRED = /\b(?:for my (?:trouble|fee|time|pains|work|labou?r|services?)|my (?:fee|wages?|price|rate|charge)|hire me|pay me\b|i(?:'ll| will)\s+do\s+it|i(?:'ll| will| can| could|'d| would)?\s+(?:\w+\s+){0,2}(?:kill|slay|hunt|track|clear|cull|drive|deal|get rid|put down|take care|destroy)\w*|myself)\b/;
export function paidWorkLine(line) {
    if (!line || line.kind !== 'service' || (line.service && line.service !== 'other')) return null;
    const what = normText(line.what || '');
    if (!DEED.test(what)) return null;
    const all = `${what} ${normText(line.said || '')}`;
    if (ALARIC_PAID.test(all)) return 'work';
    if (HIRED.test(normText(line.said || ''))) return 'unclear';
    return FOR_SIDE.test(all) ? 'work' : 'unclear';
}

export const picksText = (picks) => picks.map((p) => unitsText(p.line.what, p.units)).join(', ');

/** Current availability, shared by views, catalog and the final purchase boundary. */
/**
 * Build .142 (finance consolidation §6.1, §6.2): may these positions of an offer, or this bid, be bought or sold now?
 * Only a firm price binds: the other side made a binding offer and the story carries its price (or the engine's own
 * canonical offer). Conditional and unverified prices stay information; his consent, limit or confirmation cannot make
 * them binding. A stored offer without terms is historical and keeps its historical meaning (firm). Lines he selects
 * are checked; a package he takes whole must be binding in every line (no silent partial purchase).
 */
const termsText = (t, condition) => (t === 'conditional'
    ? `the price is conditional${condition ? ` (${String(condition).slice(0, 80)})` : ''}; the other side has made no binding offer yet`
    : 'the price is not confirmed by the story; the other side has made no binding offer yet');
export function tradeTermsWhy(offer, lineIds = null) {
    if (!offer) return 'no such offer';
    if (offer.bid) return (offer.terms ?? 'firm') === 'firm' ? null : termsText(offer.terms, offer.condition);
    const lines = Array.isArray(lineIds) && lineIds.length ? (offer.lines || []).filter((l) => lineIds.includes(l.id)) : (offer.lines || []);
    const open = lines.find((l) => (l.terms ?? 'firm') !== 'firm');
    return open ? `${open.what}: ${termsText(open.terms, open.condition)}` : null;
}

export function offerAvailability(s, o) {
    if (!o || o.status !== 'open') return 'no open offer';
    // Build .142: a bid, or an offer none of whose lines binds, is information, not a deal that can be closed
    if (o.bid && (o.terms ?? 'firm') !== 'firm') return 'the bid does not bind';
    if (!o.bid && (o.lines || []).length && o.lines.every((l) => (l.terms ?? 'firm') !== 'firm')) return 'no binding price';
    return offerLocationWhy(s, o);
}

/** Conditional offers may be seen only at the same counter as a firm offer. */
export function offerLocationWhy(s, o) {
    if (o.gate) return s.scene.at === o.gate ? null : 'not at the gate';
    if (o.canon && !hallOf(s, s.scene.at)) return 'not at a Guild hall';
    if (o.stock === 'manuals' && hallOf(s, o.at) !== hallOf(s, s.scene.at)) return 'another Guild hall';
    if (!o.canon && o.at && o.at !== s.scene.at) return 'another offer location';
    if ((!o.canon || o.stock === 'manuals') && !s.scene.present.includes(o.seller)) return 'the seller is not here';
    return null;
}

// Arch-P5 fix (GPT-P34-02; A0-24049 #24 "two fish stews" against the stored line "fish stew"): a count he says before
// the goods is how many (the step's qty), never a word of the goods. A number joined to a word ("two-handed sword")
// stays part of its name
export function leadingCount(value) {
    const words = String(value ?? '').trim().split(/\s+/);
    const lead = /^(?:the|these|those|my|your|her|his|their)$/i.test(words[0] || '') ? 1 : 0;
    let n = lead;
    while (n < words.length - 1 && /^[a-z0-9]+$/i.test(words[n]) && numberRuns(words[n]).length === 1) n++;
    const count = n > lead ? numberRuns(words.slice(lead, n).join(' ')) : [];
    return count.length === 1 && count[0] > 0 ? { count: count[0], rest: words.slice(n).join(' ') } : { count: null, rest: String(value ?? '') };
}
/** How many units of a stored line his words name when the step names none: the count before the goods, unless the
 * line's own name carries that count (a lot "two crate plates" is bought whole). */
export function wantedUnits(want, lines = []) {
    const n = leadingCount(want).count;
    if (!n || lines.length !== 1) return null;
    const own = leadingCount(lines[0].what).count;
    return own === n || (own === null && (Number(lines[0].qty) || 1) === n) ? null : n;
}
const requestWords = value => flat(leadingCount(value).rest).split(' ').filter(w => !['a','an','the','for','of','with','and','some','please'].includes(w)).map(w => w.replace(/s$/, '')).sort();
/** A shared generic noun is not consent. Extra offered detail is allowed, conflicting modifiers are not. */
export function purchaseLines(want, lines) {
    const words = requestWords(want);
    if (!words.length) return [];
    const exact = lines.filter(l => { const other = requestWords(l.what); return words.every(w => other.includes(w)); });
    if (exact.length === 1) return exact;
    if (exact.length) return []; // several distinct products need an explicit selection
    const parts = String(want).split(/\s+and\s+/i);
    if (parts.length < 2) return [];
    const picks = parts.map(part => purchaseLines(part, lines));
    return picks.every(p => p.length === 1) ? [...new Set(picks.flat())] : [];
}
export function samePurchaseRequest(a, b, seller = null) {
    return a.kind === 'purchase' && b.kind === 'purchase' && a.at === b.at
        && (a.seller || seller) === (b.seller || seller) && (a.qty ?? null) === (b.qty ?? null)
        && JSON.stringify(requestWords(a.what)) === JSON.stringify(requestWords(b.what));
}
export function purchaseDecisionMatches(d, offer, picks) {
    if (d.kind !== 'purchase' || d.at !== offer.at || (d.seller && d.seller !== offer.seller)) return false;
    const lines = purchaseLines(d.what, offer.lines);
    return lines.length === picks.length && lines.every(l => picks.some(p => p.line.id === l.id && (d.qty == null || d.qty === p.units)));
}

/**
 * Book a purchase: the coin leaves Alaric, the goods come to him in the units bought, a service is granted. The
 * booker closes the live offer atomically with its effects; callers close only matching decisions.
 * @param {{offer: object, picks: object[], cp: number, objectId: (name: string) => string, content?: object}} p objectId:
 *   the id of a goods object Alaric receives; content: the goods' behaviour (Patch 3, src/v4/items.js)
 */
// K2 (pilot 01 B5, .175): goods the story shows before they are sold (the Primer in the case by the window) are a
// physical object of the place or of the seller. An offer line for exactly that thing names it (lines[].object), and
// buying it moves that object (or the bought part of its stack) to him instead of creating a second one.
const physical = (s, o, { seller, at }) => !!o && o.holder?.entity !== 'pc' && !o.laid_by_pc && !(o.for_quests || []).length
    && ((seller && o.holder?.entity === seller) || (at && o.holder?.loc === at));
/**
 * Nutzertest N7 SHOWN-01 (N6-R-42008 #56–#58, D3/D4: the engine protects possession, the item counts and is not copied):
 * the cobbler's reply laid out "tin of dubbin" and offered "tin of dubbin for the boots" without naming the one as the
 * other (no lines[].object); the purchase made a second tin, and his take of the shown one the next turn a third for free.
 * A goods line without its object is the one thing the story showed in the same reply as the offer, lying where the offer
 * is or held by its seller, whose name is the line's or contained in it (or the line's in its own) as whole words: buying
 * it moves that thing. Anything less (two such things, another reply's thing, a thing of other words) is as before.
 */
function shownFor(s, offer, line, units, taken) {
    if (line.object || line.kind !== 'goods') return null;
    const words = [line.what, line.appearance].filter((x) => typeof x === 'string' && x.trim()).map((x) => ` ${normText(x)} `);
    const fits = (o) => { const n = normText(o.name || ''); return n.length >= 3 && words.some((w) => w.includes(` ${n} `) || ` ${n} `.includes(w)); };
    const linked = new Set(Object.values(s.offers || {}).flatMap((x) => (x.lines || []).map((l) => l.object)).filter(Boolean));
    const found = Object.values(s.objects || {}).filter((o) => physical(s, o, offer) && !taken.has(o.id) && !linked.has(o.id)
        && o.source?.how === 'story' && o.source.turn === offer.turn && (o.qty ?? 1) >= units && fits(o));
    return found.length === 1 ? found[0] : null;
}
/**
 * .281 Etappe 5 (ENT-354/360): the units of a lot not yet bought (null when none of it was: the line as offered). The
 * Guild's own stock of manuals is no lot.
 */
function lotLeft(offer, line) {
    if (!(line.sold > 0) || offer?.stock === 'manuals') return null;
    return Math.max(0, (line.qty ?? 1) - line.sold);
}
/**
 * Confirmed supply of a position. A stored NPC lot by itself is no promise of restocking it. .281 Etappe 5
 * (Wirtschaftsreview B16; ENT-360): the one limit of every purchase, read by the HUD and checked again at the booking
 * boundary (bookPurchase) for the text path and his consent in advance: what is left of the lot, and of the thing shown.
 */
const SERVED = ['meal'];
// Arch-P5 fix (GPT-P34-02; A0-24049 #24: two bowls of the stew she prices "fish is three"): a meal is priced per
// serving (deltas.json offer qty: "1 for a price per piece"); its qty is no confirmed supply. Naturtest KR2-01: the one
// reading of that rule, also for the integrity check (src/validate.js offers), which counted a served round as a lot
// "bought and still open"
export const servedLine = (line) => line?.kind === 'service' && SERVED.includes(line.service) && !line.object;
export function purchaseQuantityLimit(s, offer, line) {
    const lot = line.qty ?? 1;
    let limit = offer.stock === 'manuals' || servedLine(line) ? Number.MAX_SAFE_INTEGER : (lotLeft(offer, line) ?? lot);
    if (line.object) {
        const obj = s.objects[line.object];
        limit = physical(s, obj, offer) ? Math.min(limit, obj.qty ?? 1) : 0;
    }
    return limit;
}

/**
 * .281 Etappe 8 (F5a Teil B; Wirtschaftsreview U6/B16, ENT-360): what is left of an offered position and its price, or
 * null when nothing of it is left on offer (a lot bought up, the thing shown gone). Until .280 RECORDED GOODS named the
 * lot as first offered also after part of it was bought (BUILD_281_ETAPPEN Etappe 5, Offen). .281 Gegenreview 2 Nr. 19
 * (ENT-354/360): moved here from src/context.js unchanged, the one reading of the narrator's TRADE HERE NOW and of the
 * planner's and the extractor's CATALOG (src/v4/catalog.js); the stored lot and its price stay the truth (linePrice).
 */
export function leftText(state, o, l, noPrice = 'no price named') {
    const limit = purchaseQuantityLimit(state, o, l);
    if (limit <= 0) return null;
    const lot = l.qty ?? 1;
    const left = o.stock === 'manuals' ? lot : limit;
    if (!Number.isInteger(l.price_gold)) return left === lot ? (noPrice === null ? `${lot} for ? gold` : noPrice) : `${left} left${noPrice === null ? ', ? gold' : `, ${noPrice}`}`;
    if (left === lot) return `${lot} for ${l.price_gold} gold`;
    const p = linePrice(l, left);
    return p.error ? `${left} left of a lot of ${lot} for ${l.price_gold} gold` : `${left} left, ${p.gold} gold for them`;
}

/**
 * .281 Etappe 5 (Wirtschaftsreview I2; ENT-355): the purse of a companion (a person of his party: their own gold, the
 * purse a coin gift of theirs is refused for, world.js party_custody), or null for anyone else, whose coin the story
 * keeps. Trade with a companion books both purses at the one boundary of each purchase and sale.
 */
export function companionPurse(s, id) {
    return id && id !== 'pc' && s.party?.members?.[id] && Number.isSafeInteger(s.entities?.[id]?.sheet?.gold) ? s.entities[id].sheet.gold : null;
}
/**
 * .281 GR1 (ENT-355): a companion whose purse is not booked (a member without a sheet of their own, e.g. one who joined
 * without a fight role): no trade with them is booked, never the trader's path (his coin gone to no one, goods made up
 * from a line's words, coin made from nothing). Null for anyone else and for a companion with a purse.
 */
function unbookedCompanion(s, id) {
    return id && id !== 'pc' && s.party?.members?.[id] && companionPurse(s, id) === null
        ? `${s.entities?.[id]?.name || id} has no purse of their own on record` : null;
}
/**
 * .281 Etappe 5 (I2; ENT-355): the template of a companion's own sheet that an offered line of theirs is (its exact
 * name or id), with at least these units; null when they carry no such thing. What a companion sells is what they
 * carry: a shown object of theirs (line.object) or this; never goods made up from a line's words.
 */
function companionTemplate(s, content, seller, line, units) {
    if (!content || line.kind !== 'goods' || line.object) return null;
    const names = [line.what, line.appearance].filter((x) => typeof x === 'string' && x.trim()).map(normText);
    const fit = Object.entries(s.entities?.[seller]?.sheet?.inventory || {}).filter(([id, qty]) => !id.startsWith('obj.') && qty > 0
        && (names.includes(normText(id)) || names.includes(normText(content.items.get(id)?.name || s.item_names?.[id] || ''))));
    return fit.length === 1 && fit[0][1] >= units ? fit[0][0] : null;
}

/**
 * .281 Etappe 5 (B5, S4; ENT-354): settle exactly these positions of an offer (bought up, priced anew); its other
 * positions stay open. When they are all of its open positions the offer closes as a whole, as it always did.
 */
export function closeLines(s, emit, offerId, ids, status) {
    const open = (s.offers[offerId]?.lines || []).map((l) => l.id);
    const closing = open.filter((id) => ids.includes(id));
    if (!closing.length) return;
    emit({ t: 'offer.closed', d: closing.length === open.length ? { id: offerId, status } : { id: offerId, status, lines: closing } });
}
/** A position of an offer by its id, open or settled (what a granted service or a transaction was sold under). */
export const offerLine = (o, id) => (o?.lines || []).find((l) => l.id === id) || (o?.settled || []).find((l) => l.id === id) || null;

const sameGear = (a, b) => a?.kind === 'gear' && b?.kind === 'gear' && a.base === b.base && a.quality === b.quality && (a.slot ?? null) === (b.slot ?? null);
/**
 * The one object of the place or the seller that an offered goods line is (or null): the same name (the line's or its
 * appearance), enough units, the same equipment profile if either is equipment, and no other open line naming it. Two
 * candidates, too few units or another variant leave the line unlinked (the purchase then creates its goods as before).
 */
export function displayedWare(s, line, { seller, at, taken = null }) {
    if (!line || line.kind !== 'goods') return null;
    const names = [line.what, line.appearance].filter((x) => typeof x === 'string' && x.trim()).map(normText);
    // .178 (GPT review §3.2, P3): taken: what an earlier line of the same new offer already names
    const linked = new Set([...Object.values(s.offers || {}).filter((o) => o.status === 'open').flatMap((o) => (o.lines || []).map((l) => l.object)), ...(taken || [])].filter(Boolean));
    const fit = Object.values(s.objects || {}).filter((o) => physical(s, o, { seller, at }) && names.includes(normText(o.name || '')) && !linked.has(o.id));
    if (fit.length !== 1) return null;
    const o = fit[0];
    if ((o.qty ?? 1) < (line.qty ?? 1)) return null;
    const gear = line.profile?.kind === 'gear' || o.profile?.kind === 'gear';
    if (gear && !sameGear(line.profile, o.profile)) return null;
    return o.id;
}
/**
 * Handel Stufe 0 (Fachplan Handel 11 §3.3, B03): wem eine Sache gehört, die er nicht nehmen darf – der lebende Eigentümer
 * aus einer Buchung (domain.js owner: verkauft, abgegeben), der weder er noch ein Gruppenmitglied ist; sonst null. Was ein
 * Toter besaß, ist frei (ENT-363). Ausgelegte Händlerware an einer Angebotszeile schützt wareOnSale.
 */
export function foreignOwner(s, o) {
    const owner = o?.owner;
    if (!owner || owner === 'pc' || (s.party?.members?.[owner] && s.party.members[owner].mode !== 'left')) return null;
    const e = s.entities?.[owner];
    return e && e.status !== 'dead' ? owner : null;
}

/**
 * D5 (.175): the offer of someone else that a thing lying here or held by its seller is the ware of (or null): named
 * by a line (K2), or of the same name as a goods line of the seller's offer at the place where it lies. His own things,
 * what he has paid for and anything no offer names stay free to take.
 * .178 (GPT review §3.2): a closed offer leaves the wares on display (lying in the shop) the seller's: one of two equal
 * quills bought, the rest of a stack he bought part of. open says whether accepting this offer still buys it. What the
 * seller hands over after it closed is his to give (a gift, .48); what is his and lies where he laid it is his own,
 * beside an offer of the same name too.
 * .179 (GPT review of .178 §3.4): "where he laid it" is laid_by_pc, his own last move (src/v4/domain.js), not had_pc:
 * a thing he sold the shopkeeper, who laid it out and offers it, was his once and is the shopkeeper's ware now.
 */
export function wareOnSale(s, o) {
    if (!o || o.holder?.entity === 'pc' || (o.laid_by_pc && o.holder?.loc)) return null;
    let found = null;
    for (const offer of Object.values(s.offers || {})) {
        if (offer.bid || !offer.seller || offer.seller === 'pc') continue;
        // .281 Etappe 5 (Wirtschaftsreview U6, gift part only; ENT-354): a position bought up or priced anew (settled) is
        // read as a closed offer's: the rest lying in the shop stays the seller's, what the seller hands over is his to give
        const rows = [...(offer.lines || []).map((line) => [line, offer.status === 'open']), ...(offer.settled || []).map((line) => [line, false])];
        for (const [line, open] of rows) {
            if (found && (found.open || !open)) continue;
            if (line.kind !== 'goods') continue;
            const lying = !!o.holder?.loc && o.holder.loc === offer.at;
            const where = lying || (open && o.holder?.entity === offer.seller);
            const linked = line.object === o.id && (open || !!o.holder?.loc);
            if (linked || (!line.object && where && [line.what, line.appearance].filter(Boolean).map(normText).includes(normText(o.name || '')))) found = { offer, line, open };
        }
    }
    return found;
}

/**
 * K7 (pilot 01 B9, .176): what a purchase he cannot pay for tells the story: the price, his purse, what is missing, and
 * the coin canon (Paket 1C: gold, the one coin): no changing of coin is needed, and none makes up the difference (T27: the
 * narrator invented "I don't break silver here" and a changer's rate).
 */
export function shortfallText(price, coin) {
    return `${price} gold needed; he has ${coin} gold, ${Math.max(0, price - coin)} gold short. Gold is the one coin: nothing needs changing, and changing coin makes up nothing`;
}

const LODGING_WORDS = /\b(?:rooms?|beds?|bunks?|cots?|berths?|lodgings?|quarters)\b/;
const MORE_NIGHTS = /\b(?:another|second|extra|one more|next|further) (?:night|nights)\b|\btomorrow night\b|\b(?:two|three|four|five|several) nights\b/;

/**
 * .185 (Z1.2; natural batch 13.11.2026, Rogue T39–T43): the beds the engine booked at this place in the last 24 hours
 * (the window PULSE reads a lodging by, src/v4/pulse.js): the service the engine granted, with what and price of the
 * offer line it was sold under where the fold fixed that line (.186), else null for both.
 * @returns {{by: string, what: string|null, cp: number|null, minute: number|null, offer: string|null, line: string|null}[]}
 */
export function paidLodging(s, at = s.scene?.at) {
    const now = s.clock?.minute ?? 0;
    return (s.services || []).filter((x) => x.service === 'lodging' && x.by && x.at === at && now - (x.minute ?? 0) <= 1440).map((x) => {
        // .186 (GPT review of .185, R1): the service's own offer line (src/v4/domain.js), never the seller's last offer;
        // without it the bed is named as paid, with no price and no words of its own
        // .281: the position may since be settled (bought up), its words and price stay with the offer
        const line = x.offer && x.line ? offerLine(s.offers?.[x.offer], x.line) : null;
        return { by: x.by, what: line?.what ?? null, gold: Number.isInteger(line?.price_gold) ? line.price_gold : null, minute: x.minute ?? null, offer: line ? x.offer : null, line: line ? x.line : null };
    });
}

/**
 * .185 (GPT Gegenreview E-3, multi-position purchase): a purchase of several things from the seller of a bed he paid
 * here (paidLodging) that takes in that bed again is not booked – neither charged twice nor cut down to the rest by the
 * engine's arithmetic; the seller names one total for what is still unpaid. A bed bought on its own stays a purchase
 * (another night may be meant).
 */
export function paidAgainWhy(s, offer, picks) {
    const paid = paidLodging(s).filter((p) => p.by === offer.seller);
    if (!paid.length) return null;
    const bed = picks.find((p) => (p.line.kind === 'service' && p.line.service === 'lodging') || LODGING_WORDS.test(normText(p.line.what || '')));
    if (!bed || MORE_NIGHTS.test(normText(bed.line.what || ''))) return null;
    const several = picks.length > 1 || /\b(?:and|with|plus)\b|,|&/.test(normText(bed.line.what || ''));
    if (!several) return null;
    const was = paid.at(-1);
    return `${was.what || 'a bed here'} is paid already (${was.gold !== null ? `${was.gold} gold, ` : ''}booked by the engine): this purchase of ${picksText(picks)} takes it in again, so nothing was booked and nothing was taken off; the seller names one total in coin for what is still unpaid`;
}

/** The words that name a want or an offer's line ("a bed for the night" ~ "bed in the Guild dormitory"); world.js keyWords. */
const FILLER = new Set(['the', 'and', 'for', 'with', 'some', 'any', 'one', 'his', 'her', 'its', 'our', 'your', 'this', 'that', 'what', 'from', 'into']);
export const keyWords = (t) => normText(t).split(/[^a-z0-9]+/).map((w) => w.replace(/s$/, '')).filter((w) => w.length >= 3 && !FILLER.has(w));
/** The same thing by name: one name's key words are all the other's (world.js sameGoods). */
export const sameWords = (a, b) => { const x = keyWords(a); const y = keyWords(b); return x.length > 0 && y.length > 0 && (x.every((w) => y.includes(w)) || y.every((w) => x.includes(w))); };

/**
 * Paket 1D (Fachplan §13.2.3, ENT-417), Arch-Paket 2 (GPT-P1-03): the services Alaric has paid this person for and is
 * still owed, each with the position it was sold under. A claim is a service the engine booked under its offer line
 * (domain.js service.granted with offer and line) and lasts as the world does, not as the encounter: across places,
 * his or their absence, a later meeting, save and reload (it is folded from the events), and the services list keeps
 * it whatever came after (domain.js lastingClaim). It ends when the engine knows it given: a lesson a goal of his took
 * up (growth.js usedLessons), a treatment booked as given (service.fulfilled). A bed and a meal keep their own rules
 * (PAID HERE, paidAgainWhy; a meal is bought by the serving like goods); a treatment is the engine's in the turn it was
 * paid (world.js recover) and stays a claim of its encounter only. Any other claim ends when a reply shows it given
 * (Arch-Paket 4: claimsGiven, world.js books service.fulfilled); until then it stays owed. Paying for it again is no new purchase; a new one of the same kind is bought
 * only by his own words for another (askedAnew), and an old offer told again is none.
 * @returns {{by: string, service: string, offer: string, line: object, turn: number|null, earlier: boolean}[]}
 *   earlier: paid before this encounter
 */
export function paidServices(s, seller) {
    // the encounter as world.js reads an offer's binding: the social span, or (a state folded before that index) the
    // seller here where the service was sold
    const since = socialSince(s, seller);
    const current = (x) => (since !== null ? (x.turn ?? -1) >= since : (s.scene?.present || []).includes(seller) && x.at === s.scene?.at);
    const given = usedLessons(s);
    // Mechanik-Naturtest GELD-03 (M3-R-32053 #36-#38): a meal bought with a bed in one purchase (the lodging of the same
    // offer and turn) is part of that stay and owed while the bed is (paidLodging's day); until then a served meal was
    // given by its sale, and the breakfast paid with the bed was bought a second time in the morning
    const now = s.clock?.minute ?? 0;
    const stay = (x) => x.service === 'meal' && x.offer && x.line && !x.fulfilled && (s.services || []).some((b) => b.service === 'lodging'
        && b.by === x.by && b.offer === x.offer && b.turn === x.turn && now - (b.minute ?? 0) <= 1440);
    const owed = (x) => (lastingClaim(x) || (x.service === 'healing' && x.offer && x.line && !x.fulfilled && current(x)) || stay(x))
        && (x.service !== 'training' || !given.has(lessonKey(x)));
    return (s.services || []).filter((x) => x.by === seller && owed(x))
        .map((x) => ({ by: seller, service: x.service, offer: x.offer, line: offerLine(s.offers?.[x.offer], x.line), turn: x.turn ?? null, earlier: !current(x), ...(x.units > 1 ? { units: x.units, given: x.given ?? 0 } : {}),
            // User29 P11: a held treatment is redeemed by its own unit id and patient (redeemTreatment)
            ...(x.service === 'healing' && x.id && x.patient ? { id: x.id, patient: x.patient } : {}) }))
        .filter((x) => x.line);
}

/** The paid service of this person still owed to him that these words name (paidServices), or null. */
export function claimFor(s, seller, what) {
    return seller && what ? paidServices(s, seller).find((x) => sameWords(what, x.line.what)) || null : null;
}

/** How a claim is named to the models: its words, its price, to whom and when it was paid. */
export function claimText(s, x, who = s.entities?.[x.by]?.name || x.by) {
    const gold = Number.isInteger(x.line.price_gold) ? `${formatGold(x.line.price_gold)}, ` : '';
    const part = x.units > 1 ? `, ${x.given ?? 0} of ${x.units} given` : '';
    return `${x.line.what}: paid to ${who} ${x.earlier ? `on an earlier meeting (turn ${x.turn ?? '?'})` : 'in this encounter'} (${gold}booked by the engine${part}) and not yet given`;
}

/**
 * Arch-Paket 2 (GPT-P1-03): his own words ask for another one of this service ("another lesson", "the tour again", "a
 * second crossing"): a part of them (sentence or clause) with such a word that names it. Only then is the same service
 * of a person he has a claim to bought anew.
 */
const ANEW = /\b(?:another|again|anew|once more|one more|second|new|extra|further|fresh)\b/;
export function askedAnew(text, what) {
    const own = keyWords(what);
    return String(text || '').split(/[.!?;\n]+/).some((part) => ANEW.test(normText(part)) && keyWords(part).some((w) => own.includes(w)));
}

/**
 * Arch-Paket 2 (GPT-P1-03): the common booking boundary (his words, the HUD, his consent in advance) books no service
 * he is owed again. A position of the same service of this seller is bought only as the rest of the lot it was paid
 * from, or where it was offered anew because he asked for another (world.js marks it `anew`); any other is no new
 * purchase. A bed keeps paidAgainWhy, a meal is bought by the serving.
 */
export function claimAgainWhy(s, offer, picks) {
    const claims = paidServices(s, offer.seller);
    if (!claims.length) return null;
    for (const p of picks.filter((x) => x.line.kind === 'service' && !x.line.anew)) {
        const x = claims.find((c) => sameWords(p.line.what, c.line.what) && !(c.offer === offer.id && c.line.id === p.line.id));
        if (x) return `${claimText(s, x)}: this purchase of ${picksText(picks)} takes it in again, so nothing was booked; what he is owed is the service itself. A new one is bought when he asks for another`;
    }
    return null;
}

/**
 * What is paid here and stays paid, for the narrator's and the planner's PAID HERE (context.js, catalog.js): the beds
 * paid at this place (paidLodging) and, Paket 1D, every other service claim of a person here (paidServices).
 * @returns {{by: string, what: string|null, gold: number|null, service: string, offer: string|null, line: string|null}[]}
 */
export function paidHere(s) {
    const beds = paidLodging(s).map((b) => ({ ...b, service: 'lodging' }));
    const seen = new Set(beds.map((b) => `${b.offer}|${b.line}`));
    const others = (s.scene?.present || []).filter((id) => id !== 'pc').flatMap((id) => paidServices(s, id))
        .filter((x) => !seen.has(`${x.offer}|${x.line.id}`))
        .map((x) => ({ by: x.by, what: x.line.what, gold: Number.isInteger(x.line.price_gold) ? x.line.price_gold : null, service: x.service, offer: x.offer, line: x.line.id, ...(x.units > 1 ? { units: x.units, given: x.given } : {}) }));
    return [...beds, ...others];
}

// ------------------------------------------------------------------------------------------------ Arch-Paket 4
/**
 * Arch-Paket 4 (Fachplan §13.2.3 individuelle Dienstleistungen): the paid claims (paidServices; a bed, a meal, a
 * treatment and a lesson keep their own rules) a reply shows given. Payment is never the giving: a claim paid before the
 * reply (its command phase or earlier) is given only by a consequence the world takes over from the reply itself:
 *   handed over  a thing the provider held, or one the reply made in the provider's hands, is now Alaric's and shares a
 *                word with the service (made-to-measure work, a fetched thing); a ware of an offer is none (its own trade)
 *   taken there  the reply brought him, the provider with him, to the place the service names (guidance)
 *   kept         a promise, debt or request of the provider the reply resolved that names the service
 *   told         Arch-P5 fix (GPT-P34-05): what the provider told him in this reply (knowledge.gained, told by them) and
 *                names the service (an information he paid for), with as many shared words as a kept promise
 * Arch-P5 fix (GPT-P34-05): each consequence gives ONE claim, each claim only its own. Until then every owed claim of the
 * provider that shared one word with a thing handed over was given by it (two identical made-to-measure works by one
 * dagger, a dagger by a "dagger sheath"), and a claim of two pieces by the first. Now a consequence is bound to the one owed
 * claim of its provider it names best (most shared key words, the earliest of equals); a thing names a claim by what it is,
 * the last key word of its name before with/of/from (the head reading of items.js gearOfferWhy), so a dagger sheath is
 * no dagger; it gives as many of the claim's pieces as it holds (domain.js service.granted units, service.fulfilled units).
 * @param before the state before the reply's world (with the claims), s the state after it, events the reply's events
 * @returns {{offer: string, line: string, by: string, what: string, how: string, units?: number}[]}
 */
export function claimsGiven(before, s, events) {
    // User29 P11 (GPT-FP04): a held treatment is never given by a reply's story; only the engine gives it (redeemTreatment)
    const owed = (before.services || []).filter((x) => x.by && lastingClaim(x) && x.service !== 'training' && x.service !== 'healing')
        .map((x) => ({ x, what: offerLine(before.offers?.[x.offer], x.line)?.what, left: (x.units ?? 1) - (x.given ?? 0) }))
        .filter((c) => c.what && c.left > 0 && s.services?.some((y) => y.offer === c.x.offer && y.line === c.x.line && !y.fulfilled));
    if (!owed.length) return [];
    const made = new Map(events.filter((e) => e.t === 'object.created').map((e) => [e.d.object?.id, e.d.object?.holder?.entity]));
    const wares = new Set(Object.values(s.offers || {}).flatMap((o) => [...(o.lines || []), ...(o.settled || [])]).map((l) => l.object).filter(Boolean));
    const told = new Map(events.filter((e) => e.t === 'claim.created').map((e) => [e.d.claim?.id, e.d.claim]));
    const shared = (text, own) => keyWords(text).filter((w, i, all) => own.includes(w) && all.indexOf(w) === i).length;
    // the consequences of this reply, each with its provider(s), its words, how many pieces it gives and what it needs
    const given = [];
    for (const o of Object.values(s.objects || {})) {
        if (o.holder?.entity !== 'pc' || wares.has(o.id)) continue;
        const from = before.objects?.[o.id] ? before.objects[o.id].holder?.entity : made.get(o.id);
        const head = keyWords(` ${normText(String(o.name || '')).replace(/[^a-z0-9]+/g, ' ')} `.split(/\b(?:with|of|from)\b/)[0]).at(-1);
        if (from && from !== 'pc' && head) given.push({ how: 'handed over', by: [from], text: o.name, units: Number(o.qty) || 1, fits: (own) => own.includes(head) });
    }
    if (events.some((e) => e.t === 'scene.moved')) {
        const place = keyWords(placeName(s, s.scene?.at) || '');
        if (place.length) given.push({ how: 'taken there', by: (s.scene?.present || []).filter((id) => id !== 'pc'), text: place.join(' '), units: 1, fits: (own, c) => s.scene.at !== c.x.at && place.every((w) => own.includes(w)) });
    }
    for (const t of events.filter((e) => e.t === 'thread.set' && e.d.thread?.status === 'resolved').map((e) => e.d.thread).filter((t) => ['promise', 'debt', 'request'].includes(t.kind)))
        given.push({ how: 'kept as promised', by: t.who || [], text: `${t.text} ${t.resolution || ''}`, units: 1, fits: (own) => shared(`${t.text} ${t.resolution || ''}`, own) >= Math.min(2, own.length) });
    for (const e of events.filter((x) => x.t === 'knowledge.gained' && x.d.who === 'pc' && String(x.d.source || '').startsWith('told:'))) {
        const c = told.get(e.d.about) || before.claims?.[e.d.about] || s.claims?.[e.d.about];
        const text = c ? `${c.s} ${c.p} ${c.o}` : '';
        if (text) given.push({ how: 'told', by: [e.d.source.slice(5)], text, units: 1, fits: (own) => shared(text, own) >= Math.min(2, own.length) });
    }
    const out = [];
    for (const g of given) {
        let units = g.units;
        while (units > 0) {
            const ranked = owed.filter((c) => c.left > 0 && g.by.includes(c.x.by) && g.fits(keyWords(c.what), c))
                .map((c) => ({ c, n: shared(g.text, keyWords(c.what)) })).sort((a, b) => b.n - a.n);
            const best = ranked[0]?.c;
            if (!best) break;
            // Korrekturrunde 1 (K1-05, GPT-P5-04): two different works of one provider that fit it equally well (a plain dagger,
            // the dagger with his crest and the one with a wolf-head pommel both owed) are no choice: both stay owed (no pick by
            // their order). Identical claims (the same work of the same provider on its offer line) are one choice: the oldest
            if (ranked.some((r) => r.c !== best && r.n === ranked[0].n && !(r.c.x.by === best.x.by && normText(r.c.what) === normText(best.what)))) break;
            const n = Math.min(units, best.left);
            units -= n;
            best.left -= n;
            const partial = best.left > 0 || (best.x.given ?? 0) > 0;
            out.push({ offer: best.x.offer, line: best.x.line, by: best.x.by, what: best.what, how: g.how, ...(partial ? { units: n } : {}) });
        }
    }
    return out;
}

/**
 * Arch-Paket 4 (Fachplan §13.2.3; corpus P1-kauf-erzaehlt): the hand-overs to Alaric a report tells – a new thing in his
 * hands, a new thing of someone moved to him, a known thing moved to him – by name, giver (null: not named) and number.
 * Both the delta names and the line names of the extractor contract are read.
 */
export function toldHandovers(before, deltas, idOf = (x) => x) {
    const out = [];
    const list = (deltas || []).filter(Boolean);
    const isNew = (d) => d.type === 'object.new' || d.type === 'object';
    const isMove = (d) => d.type === 'object.move' || d.type === 'object_moved';
    const toPc = (to) => to === 'pc' || to?.entity === 'pc';
    for (const d of list.filter(isNew)) {
        const units = Number.isInteger(d.qty) && d.qty > 0 ? d.qty : 1;
        if (toPc(d.holder)) { out.push({ name: String(d.name || ''), from: null, units }); continue; }
        const move = list.find((m) => isMove(m) && toPc(m.to) && normText(String(m.object?.new ?? '')) === normText(String(d.name || '')) && d.name);
        if (move) out.push({ name: String(d.name), from: typeof d.holder === 'string' ? idOf(d.holder) : null, units: Number.isInteger(move.qty) && move.qty > 0 ? move.qty : units });
    }
    for (const d of list.filter((m) => isMove(m) && toPc(m.to) && typeof m.object === 'string')) {
        const o = before.objects?.[idOf(d.object)] || before.objects?.[d.object];
        if (o && o.holder?.entity && o.holder.entity !== 'pc') out.push({ name: o.name, from: o.holder.entity, units: Number.isInteger(d.qty) && d.qty > 0 ? d.qty : (o.qty ?? 1) });
    }
    return out.filter((h) => h.name);
}

/**
 * Arch-Paket 4 (Fachplan §13.2.3; corpus P1-kauf-erzaehlt): where a reply tells a purchase of this turn otherwise than
 * the engine booked it. positions: what his trade steps of this turn bought ({seller, what, units, gold}) and the
 * positions they named and did not buy (units 0: refused, still open). The reply contradicts them by a hand-over of those
 * goods (by that seller, or with no giver) in a number no position of them was booked in, or by an offer of that seller
 * for exactly the bought units at another price. Nothing here changes a booking or what the reply's lines do (a gift
 * stands as before): the booking stands, and the player sees what the reply told otherwise.
 * @returns {{seller: string|null, what: string, told: string, booked: string}[]}
 */
export function tradeContradictions(s, { before, deltas, positions, idOf = (x) => x }) {
    if (!positions?.length) return [];
    const who = (id) => s.entities?.[id]?.name || id || 'the seller';
    const booked = (p) => (p.units > 0 ? `${unitsText(p.what, p.units)}${Number.isInteger(p.gold) ? ` for ${p.gold} gold` : ''}` : `no purchase of ${p.what}`);
    const out = [];
    for (const h of toldHandovers(before, deltas, idOf)) {
        const same = positions.filter((p) => (!h.from || !p.seller || h.from === p.seller) && sameWords(h.name, p.what));
        if (!same.length || same.some((p) => p.units === h.units)) continue;
        const p = same.find((x) => x.units > 0) || same[0];
        out.push({ seller: p.seller, what: p.what, told: `${unitsText(h.name, h.units)} handed over${h.from ? ` by ${who(h.from)}` : ''}`, booked: booked(p) });
    }
    for (const d of (deltas || []).filter((x) => x?.type === 'offer')) {
        const seller = typeof d.seller === 'string' ? idOf(d.seller) : null;
        for (const l of d.lines || []) {
            const p = positions.find((x) => x.seller === seller && x.units > 0 && Number.isInteger(x.gold) && (Number(l.qty) || 1) === x.units && sameWords(l.what, x.what));
            if (p && Number.isInteger(l.price_gold) && l.price_gold !== p.gold)
                out.push({ seller, what: p.what, told: `${unitsText(l.what, Number(l.qty) || 1)} for ${l.price_gold} gold`, booked: booked(p) });
        }
    }
    const seen = new Set();
    return out.filter((x) => { const k = `${x.seller}|${x.told}`; if (seen.has(k)) return false; seen.add(k); return true; });
}

export function bookPurchase(s, emit, { offer, picks, gold, objectId, content = null, consent = null, treatNow = true }) {
    const live = s.offers[offer.id];
    const unavailable = offerAvailability(s, live);
    if (unavailable) return { error: unavailable };
    const selection = pricePositions(live, picks.map(p => ({ id: p.line.id, units: p.units })));
    if (selection.error || selection.gold !== gold || selection.picks.some((p,i) => p.gold !== picks[i].gold))
        return { error: selection.error || 'selection or price changed' };
    offer = live; picks = selection.picks;
    // Build .142 (§6.2): the last boundary checks the binding of exactly these positions, whoever called
    const terms = tradeTermsWhy(offer, picks.map((p) => p.line.id));
    if (terms) return { error: terms };
    if (consent?.kind === 'purchase' && rulesetOf(s) >= 2 && (consent.turn !== s.turn || !purchaseDecisionMatches(consent, offer, picks))) return { error: 'purchase consent is stale or mismatched' };
    if (consent && Number.isInteger(consent.max_gold) && gold > consent.max_gold) return { error: 'above his price limit' };
    // .281 Etappe 5 (Wirtschaftsreview B16; ENT-360): the confirmed supply binds every path here (his words, the HUD,
    // his consent in advance): never more units than are left of the lot or of the thing shown
    const supply = picks.map((p) => purchaseQuantityLimit(s, offer, p.line));
    const over = picks.findIndex((p, i) => p.units > supply[i]);
    if (over >= 0) return { error: `only ${supply[over]} of ${picks[over].line.what} ${supply[over] === 1 ? 'is' : 'are'} on offer; nothing more of it is for sale` };
    if (content && picks.some(p => p.line.equipment === true && (p.line.profile?.kind !== 'gear' || !equipmentSlotKnown(content, p.line.profile.slot)))) return { error: 'equipment has no supported profile' };
    if (content && rulesetOf(s) >= 2) {
        const why = picks.map(p => trainingOfferWhy(s, content, offer.seller, p.line)).find(Boolean);
        if (why) return { error: why };
    }
    const again = paidAgainWhy(s, offer, picks) || claimAgainWhy(s, offer, picks);
    if (again) return { error: again, clarify: true };
    const coin = s.entities.pc.sheet.gold;
    if (!Number.isInteger(gold) || gold < 0 || coin < gold) return { error: 'not enough coin' };
    // A line that promised an actual object cannot fall back to minting goods from its name.
    const shownIds = new Set();
    for (const {line, units} of picks) {
        if (!line.object || line.kind !== 'goods') continue;
        // .282 K7 (GPT-281-E6-03): a piece the seller wears changes hands only taken off first; never an unasked disarming
        const worn = Object.values(s.entities?.[offer.seller]?.sheet?.equipment || {}).some((p) => p && typeof p === 'object' && p.object === line.object);
        if (worn) return { error: `${s.entities[offer.seller]?.name || offer.seller} still wears ${line.what}: it changes hands only once taken off` };
        const shown = s.objects[line.object];
        if (shownIds.has(line.object) || !physical(s, shown, offer) || (shown.qty ?? 1) < units)
            return { error: 'the displayed goods are no longer available in that quantity' };
        shownIds.add(line.object);
    }
    // .281 Etappe 5 (I2; ENT-355): a companion sells what they carry, and the coin is theirs: their purse gains it
    const purse = companionPurse(s, offer.seller);
    const unbooked = unbookedCompanion(s, offer.seller);
    if (unbooked) return { error: unbooked };
    const carried = new Map();
    if (purse !== null) for (const p of picks.filter((x) => x.line.kind === 'goods' && !x.line.object)) {
        const template = companionTemplate(s, content, offer.seller, p.line, p.units);
        if (!template) return { error: `${s.entities[offer.seller]?.name || offer.seller} carries no ${p.line.what} to sell` };
        carried.set(p, template);
    }
    // .282 K6 (GPT-281-E5-04): what a companion carries is counted once for all positions of this purchase: two lines of
    // the same goods (2 + 2 arrows) are never more than they carry (3); nothing is made up beyond it
    const wanted = new Map();
    for (const [p, template] of carried) wanted.set(template, (wanted.get(template) || 0) + p.units);
    for (const [template, units] of wanted) {
        const has = s.entities?.[offer.seller]?.sheet?.inventory?.[template] || 0;
        if (units > has) return { error: `${s.entities[offer.seller]?.name || offer.seller} carries only ${has} of ${content?.items?.get(template)?.name || template}, not ${units}` };
    }
    const counted = picks.some((p) => p.units !== (Number(p.line.qty) || 1));
    emit({ t: 'transaction.completed', d: { offer: offer.id, lines: picks.map((p) => p.line.id), ...(counted ? { units: picks.map((p) => p.units) } : {}), gold, seller: offer.seller } });
    emit(coinMove(s, { id: 'pc', delta: -gold, why: picksText(picks), base: coin }));
    if (purse !== null && gold > 0) emit(coinMove(s, { id: offer.seller, delta: gold, why: `sold ${picksText(picks)}`, base: purse }));
    const story = new Set(shownIds);
    for (const p of picks.filter((x) => x.line.kind === 'goods')) {
        // K2: the thing shown is the thing sold (all of it, or the bought units split off its stack); nothing is created
        const shown = p.line.object ? s.objects[p.line.object] : carried.has(p) ? null : shownFor(s, offer, p.line, p.units, story);
        if (shown) story.add(shown.id);
        if (shown) {
            const part = p.units < (shown.qty ?? 1);
            const split = part ? freeObjectId(s, `${shown.id}_${s.turn}`) : null;
            emit({ t: 'object.moved', d: { id: shown.id, to: { entity: 'pc' }, paid_each: Math.floor(p.gold / p.units), ...(part ? { qty: p.units, split } : {}) } });
            continue;
        }
        // I2: what a companion carries on their sheet changes hands as it is, from their sheet to his
        if (carried.has(p)) {
            emit({ t: 'item.changed', d: { id: offer.seller, item: carried.get(p), qty: -p.units, why: 'sold' } });
            emit({ t: 'item.changed', d: { id: 'pc', item: carried.get(p), qty: p.units, why: 'bought' } });
            continue;
        }
        // Patch 7.1: exactly the variant offered: the line's profile, fixed when the offer was made (never rolled again)
        const traits = content ? itemTraits(content, { name: p.line.what, kind: 'item' }, s.clock.minute, p.line.profile ?? (p.line.profile === null ? null : undefined)) : {};
        // Explicit ordinary merchandise never acquires combat values later from its name.
        if (p.line.equipment === false && p.line.profile === null) {
            traits.profile = null;
            if (traits.use === 'equipment') traits.use = 'tool';
        }
        const id = freeObjectId(s, objectId(p.line.what));
        // A bargain, including a narrated one, caps resale at every counter.
        const paid = { offer:offer.id, paid_each:Math.floor(p.gold / p.units), ...(p.line.creative ? {creative:true} : {}) };
        // Handel Stufe 0.2 (Fachplan Handel 11 §2.3, R6): Klasse, Zeile und Verkäufer bei der Entstehung, danach unverändert;
        // die Preisbasis ist source.paid_each (der gezahlte Preis je Einheit, wie bisher)
        const key = content ? wareKey(content, traits.profile ?? null) ?? wareKey(content, p.line, { offer: offer.id }) : null;
        const ware = key ? { ware: { key, line: p.line.id, seller: offer.seller } } : {};
        emit({ t: 'object.created', d: { object: { id, name: p.line.what, ...(p.line.appearance ? {appearance:p.line.appearance} : {}), kind: 'item', stack: p.units > 1, qty: p.units, unit: null, ...traits, ...ware, holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s.turn, how: 'bought', from: offer.seller, ...paid } } } });
    }
    const treated = [], held = [], ids = new Set();
    for (const p of picks.filter((x) => x.line.kind === 'service' && x.line.service !== 'guild_registration')) {
        // Each bought training line is a separate commitment, even in the same transaction and minute.
        // User29 P11 (Fachplan §6 P11, GPT-FP04): so is every bought treatment: its own unit id and its patient (the one
        // party member here the line names, else Alaric; none where it names another person here)
        const patient = p.line.service === 'healing' ? treatmentPatient(s, p.line) : null;
        const base = `svc:${s.turn}:${s.clock.minute}:${offer.seller}:${offer.id}:${p.line.id}`;
        let id = p.line.service === 'training' || patient ? base : null;
        for (let n = 2; id && (ids.has(id) || (s.services || []).some((x) => x.id === id)); n++) id = `${base}:${n}`;
        if (id) ids.add(id);
        // GPT-P2-03 (review of Paket 2): the engine knows the offer and position it sold; the claim names them itself
        // (domain.js service.granted), never reconstructed from the seller and the words of the service
        // Arch-P5 fix (GPT-P34-05): a lasting claim of several pieces names them (claimsGiven gives them one by one)
        const pieces = p.units > 1 && lastingClaim({ ...(id ? { id } : {}), ...(patient ? { patient } : {}), offer: offer.id, line: p.line.id, service: p.line.service || 'other' }) && p.line.service !== 'training' ? { units: p.units } : {};
        emit({ t: 'service.granted', d: { ...(id ? { id } : {}), ...(patient?{patient}:{}), service: p.line.service || 'other', what: p.line.what, by: offer.seller, at: s.scene.at, turn: s.turn, offer: offer.id, line: p.line.id, ...pieces } });
        if (!patient) continue;
        // E3: given now only where it is a treatment to be given now, by a provider here, to a patient here who is hurt;
        // anything else is a held claim, given when his own words ask for it (redeemTreatment)
        // (treatNow false: a purchase booked after the reply, which told no treatment: held, given when he asks for it)
        const later = treatNow ? deferredTreatment(p.line) : 'it was bought after the reply, which told no treatment';
        const r = later ? { held: later } : giveTreatment(s, content, { id, patient, by: offer.seller, units: pieces.units ?? 1, done: treated }, emit);
        if (r.treated) treated.push(r.treated);
        else held.push({ who: patient, what: p.line.what, by: offer.seller, why: r.held });
    }
    // .281 Etappe 5 (B5, S4; ENT-354): a position closes when nothing of it is left on offer; the other positions, and
    // the rest of a lot, stay open. The offer closes with its last open position (one event, as before .281).
    closeLines(s, emit, offer.id, picks.filter((p, i) => supply[i] - p.units <= 0).map((p) => p.line.id), 'accepted');
    return { picks, gold, ...(treated.length ? { treated } : {}), ...(held.length ? { held } : {}) };
}

// ------------------------------------------------------------------------------------------------ User29 P11
// Fachplan §6 P11 (E3), GPT-FP04, §16.4: a paid treatment heals its patient once by floor(MaxHP × treatment_pct %), never
// above the maximum, booked by the engine (service.fulfilled by its unit id and patient, then resource.changed) in the
// turn it is given: in the purchase where it is a treatment to be given now, else when his own words redeem the held
// claim. Never from a reply's story, never twice for one unit, never at full HP, never more than one per patient a turn.

/** The patient a treatment line is for: the one party member here it names, else Alaric; null where it names another person here. */
export function treatmentPatient(s, line) {
    const text = ' ' + normText(line?.what || '') + ' ';
    const named = (who) => { const name = normText(s.entities?.[who]?.name || ''); return !!name && text.includes(' for ' + name + ' '); };
    const party = s.party ? Object.keys(s.party.members || {}).filter((who) => s.scene?.present?.includes(who) && named(who)) : [];
    if (party.length === 1) return party[0];
    if (party.length > 1) return null;
    const others = (s.scene?.present || []).filter((who) => who !== 'pc' && named(who));
    return others.length ? null : 'pc';
}

// A later look at the wound that comes with the treatment ("and a follow-up look tomorrow") is part of what he bought,
// not a postponement of the treatment itself; it is left out before the line is read for one
const FOLLOW_UP = /\b(?:(?:a|another)\s+)?(?:follow[- ]?up(?:\s+(?:look|visit|check))?|look\s+at\s+(?:it|the\s+wound|the\s+stitch\w*|him|you)|check(?:-?up)?(?:\s+on\s+(?:it|him|you|the\s+wound))?|(?:change|fresh|new)\s+(?:of\s+)?(?:the\s+)?(?:dressings?|bandages?|linen))\b[^,.;!?"”]{0,40}?\b(?:tomorrow|later|in\s+the\s+morning|in\s+(?:a|two|three|a\s+few)\s+days?|next\s+(?:week|day))\b(?:\s+if\s+[^,.;!?"”]*)?/g;
const DEFERRED = /\b(?:tomorrow|tonight|in the morning|this evening|next (?:week|day)|later|when (?:you|he) (?:come|comes|get|gets) back|when (?:you|he) returns?|come back|reserv\w*|appointment|in advance|not now|not yet|after (?:supper|dinner|noon|dark)|at (?:dawn|noon|dusk|first light))\b/;

/** Why a bought treatment line is not one to be given now (a time, a reservation, a condition), or null. */
export function deferredTreatment(line) {
    if (line?.condition) return 'it was offered on a condition';
    for (const text of [line?.what, line?.said]) {
        const rest = normText(String(text || '')).replace(FOLLOW_UP, ' ');
        const m = rest.match(DEFERRED);
        if (m) return `it was offered for later ("${m[0]}")`;
    }
    return null;
}

/**
 * The engine gives one unit of a paid treatment now, or says why it is held. Provider and patient here, the patient
 * alive and hurt, no other treatment of this patient this turn (done: those given in this step).
 */
export function giveTreatment(s, content, { id, patient, by, units = 1, done = [] }, emit) {
    const person = s.entities?.[patient];
    if (!content || !id || !person?.sheet) return { held: 'the engine cannot give it here' };
    if (!(s.scene?.present || []).includes(by)) return { held: `${s.entities?.[by]?.name || by} is not here` };
    if (!(s.scene?.present || []).includes(patient)) return { held: `${person.name || patient} is not here` };
    if (person.status === 'dead') return { held: `${person.name || patient} is dead` };
    if (done.some((x) => x.who === patient) || (s.services || []).some((x) => x.service === 'healing' && x.patient === patient && x.given_turn === s.turn))
        return { held: `${person.name || patient} was already treated this turn` };
    const max = deriveCharacter(person.sheet, content).maxHp;
    const now = Number(person.sheet.hp ?? 0);
    if (now >= max) return { held: `${patient === 'pc' ? 'Alaric' : person.name || patient} is at full HP` };
    const pct = content.rules?.recovery?.treatment_pct ?? 30;
    const gain = Math.min(Math.floor(max * pct / 100), max - now);
    emit({ t: 'service.fulfilled', d: { id, patient, ...(units > 1 ? { units: 1 } : {}) } });
    emit({ t: 'resource.changed', d: { id: patient, resource: 'hp', value: now + gain, why: `paid treatment by ${s.entities?.[by]?.name || by}` } });
    return { treated: { who: patient, by, gain, hp: now + gain, max, service: id } };
}

/** The line the narrator and the planner read of a treatment the engine gave or holds. */
export function treatmentText(s, x) {
    const name = (id) => id === 'pc' ? 'Alaric' : s.entities?.[id]?.name || id;
    return x.gain ? `TREATED — engine: ${name(x.who)} +${x.gain} HP (HP ${x.hp}/${x.max}; paid treatment by ${name(x.by)}). Tell the treatment as done; it heals nothing more.`
        : `TREATMENT HELD — ${x.what}: paid, not given now (${x.why}); nothing healed. It stays his claim; it is given when he asks ${name(x.by)} for it with ${name(x.who)} there.`;
}

const TREAT_WORDS = /\b(?:treat\w*|heal\w*|stitch\w*|sew\w*|wounds?|dress\w*|bandag\w*|patch\w*|follow[- ]?up|tend\w*|physick\w*|surgeon|leech\w*|clean\w* (?:it|the wound|my wound)|what i paid for|already paid)\b/;

/**
 * The held treatment his words ask for: the claim of this provider these words name (claimFor), or the one held
 * treatment of a provider here when his words speak of a treatment and name no other service.
 */
const GOODS_WORDS = /\b(?:potions?|draughts?|tonics?|elixirs?|vials?|flasks?|phials?|bottles?|jars?|pots?)\b/;
export function heldTreatmentFor(s, seller, what, { loose = false } = {}) {
    const direct = claimFor(s, seller, what);
    if (direct) return direct.service === 'healing' && direct.id ? direct : null;
    // loose (only where no open offer is meant): his words speak of a treatment, never of a ware ("a healing potion")
    const words = normText(what || '');
    if (!loose || !TREAT_WORDS.test(words) || GOODS_WORDS.test(words)) return null;
    const by = seller ? [seller] : (s.scene?.present || []).filter((id) => id !== 'pc');
    const held = by.flatMap((id) => paidServices(s, id)).filter((x) => x.service === 'healing' && x.id);
    // units of one purchased line are alike: the oldest is given first; claims of different lines or providers are a question
    return new Set(held.map((x) => `${x.by}|${x.offer}|${x.line.id}`)).size === 1 ? held[0] : null;
}

/** His words redeem a held treatment (Fachplan §6 P11 point 3): the engine gives it as in a purchase, or says why not. */
export function redeemTreatment(s, content, claim, emit) {
    const units = claim.units ?? 1;
    const r = giveTreatment(s, content, { id: claim.id, patient: claim.patient, by: claim.by, units }, emit);
    return r.treated ? { treated: r.treated } : { held: { who: claim.patient, what: claim.line.what, by: claim.by, why: r.held } };
}

// Equipped dynamic gear is catalogued as item.obj.<id>. It is still the same physical object,
// even when an earlier command in this input has returned it to the inventory.
function objectRef(s, ref) {
    if (typeof ref === 'string' && ref.startsWith('item.obj.')) {
        const id = ref.slice(5);
        return s.objects[id] ? id : null;
    }
    return ref;
}

/** One catalog object representation for commands and bids; template items remain in the sheet inventory. */
export function tradeObject(s, content, ref) {
    ref = objectRef(s, ref);
    if (typeof ref !== 'string') return null;
    if (ref.startsWith('item.')) {
        const template = ref.slice(5), qty = s.entities.pc.sheet.inventory[template];
        return qty ? { id: ref, template, name: content.items.get(template)?.name || s.item_names?.[template] || template,
            qty, holder: { entity: 'pc' } } : null;
    }
    return s.objects[ref] || null;
}

// A physical object may also appear as a sheet inventory key. Enumerate it only once.
export function carriedObjects(s, content) {
    const inventory = Object.keys(s.entities.pc.sheet.inventory || {}).filter(id => !id.startsWith('obj.'));
    return [...inventory.map(id => tradeObject(s, content, 'item.' + id)),
        ...Object.values(s.objects || {}).filter(o => o.holder?.entity === 'pc' && (o.qty ?? 1) > 0)].filter(Boolean);
}

/** Units held in either inventory representation; equipped templates are not an extra carried copy. */
export function heldUnits(s, ref) {
    ref = objectRef(s, ref);
    if (typeof ref !== 'string') return 0;
    if (ref.startsWith('item.')) return s.entities.pc.sheet.inventory[ref.slice(5)] || 0;
    const o = s.objects[ref];
    return o?.holder?.entity === 'pc' ? (o.qty ?? 1) : 0;
}

/**
 * .281 Etappe 5 (Wirtschaftsreview B6, ENT-362): the stacks of world objects a holder actually carries that are an
 * ammunition template (src/v4/items.js gearOf: a content item of slot ammo, by its id or its exact name; a thing with a
 * profile of its own is no plain ammunition), in id order. Bought, given or picked-up arrows are such objects.
 */
/** .281 Etappe 5 (B6): a holder's stacks of ammunition objects (world objects of an ammunition template), by id. */
export function ammoStacks(s, content, holder) {
    const out = [];
    for (const o of Object.values(s.objects || {})) {
        if (o.holder?.entity !== holder || !((o.qty ?? 1) > 0) || o.profile?.kind) continue;
        const tpl = gearOf(content, o.template || o.name);
        if (tpl?.slot === 'ammo') out.push({ id: o.id, item: tpl.id, units: o.qty ?? 1 });
    }
    return out.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}

/**
 * .281 Etappe 5 (B6, ENT-362): the ammunition one holder (Alaric, a companion, any person with a sheet) actually
 * carries, per ammunition template: the template's units in their sheet and their stacks of world objects of it, each
 * unit counted once (the sheet's object entries are a mirror, never ammunition of their own). The one source of a
 * fight's snapshot (src/combat.js, which its HUD and the dry run of an attack read) and of a skill used on a thing
 * (src/engine.js worldUse).
 * @returns {Record<string, number>}
 */
export function heldAmmo(s, content, holder) {
    const out = {};
    for (const [item, qty] of Object.entries(s.entities?.[holder]?.sheet?.inventory || {}))
        if (content.items.get(item)?.slot === 'ammo' && qty > 0) out[item] = (out[item] || 0) + qty;
    for (const st of ammoStacks(s, content, holder)) out[st.item] = (out[st.item] || 0) + st.units;
    return out;
}

/**
 * .281 Etappe 5 (B6, ENT-362): the events that use up `n` units of one ammunition template a holder carries, each unit
 * exactly once in the form it is carried: the sheet's units first (item.changed), then the stacks in id order
 * (object.consumed), never both for one unit and never more than they carry.
 */
export function ammoSpent(s, content, holder, item, n, why) {
    const events = [];
    let left = Number.isSafeInteger(n) && n > 0 ? n : 0;
    const own = Math.min(left, Math.max(0, s.entities?.[holder]?.sheet?.inventory?.[item] || 0));
    if (own > 0) { events.push({ t: 'item.changed', d: { id: holder, item, qty: -own, why } }); left -= own; }
    for (const st of ammoStacks(s, content, holder)) {
        if (left <= 0) break;
        if (st.item !== item) continue;
        const used = Math.min(left, st.units);
        events.push({ t: 'object.consumed', d: { id: st.id, by: holder, ...(used < st.units ? { qty: used } : {}) } });
        left -= used;
    }
    return events;
}

/**
 * The units a sale is of: the number he names, never more than he holds; without a number an object goes whole and a
 * sheet item one at a time (as before).
 * @returns {{units: number} | {error: string}}
 */
export function saleUnits(s, ref, qty = null) {
    ref = objectRef(s, ref);
    const held = heldUnits(s, ref);
    if (!held) return { error: 'he does not hold it' };
    if (qty && qty > held) return { error: `he holds only ${held}` };
    return { units: qty || (String(ref).startsWith('item.') ? 1 : held) };
}

/**
 * Book a sale: exactly `units` of each thing leave Alaric (the rest of a stack stays his, with its Rank and origin),
 * exactly `cp` come in, once for the whole sale: a buyer's price for a lot of several things is one price (4.3.0-c.6.6.5,
 * live 15.10.2026: "eight silver for the lot" of four stacks). items: [{ref, units, splitId}], or ref/units/splitId for
 * one thing. The coin is the engine's credit to him (transaction.completed to "pc"): coin the story shows him pick up
 * there afterwards is this coin, not new coin (src/v4/world.js coin.gift).
 */
export function bookSale(s, emit, { items = null, ref, units, buyer, gold, what, splitId, offer = null, floor = null }) {
    if (!buyer || buyer === 'pc' || !s.scene.present.includes(buyer) || s.entities[buyer]?.status === 'dead') return { error: 'the buyer is not present' };
    if (!Number.isInteger(gold) || gold < 0) return { error: 'invalid sale price' };
    // .281 Etappe 5 (ENT-360/361): his lowest price binds at this one boundary of every sale, whoever called
    if (Number.isInteger(floor) && gold < floor) return { error: 'below his price limit' };
    // .281 Etappe 5 (I2; ENT-355): a companion pays from their own purse, never beyond it
    const purse = companionPurse(s, buyer);
    const unbooked = unbookedCompanion(s, buyer);
    if (unbooked) return { error: unbooked };
    if (purse !== null && purse < gold) return { error: `${s.entities[buyer]?.name || buyer} has only ${purse} gold, not the ${gold} gold of the price` };
    const lot = (items || [{ ref, units, splitId }]).map(it => ({ ...it, ref: objectRef(s, it.ref) }));
    if (!lot.length || new Set(lot.map(it => it.ref)).size !== lot.length) return { error: 'empty or duplicate sale lines' };
    for (const it of lot) {
        if (!Number.isInteger(it.units) || it.units <= 0 || heldUnits(s, it.ref) < it.units) return { error: 'the complete lot is no longer held' };
        const o = s.objects[it.ref];
        if (o && it.units < (o.qty ?? 1) && (!it.splitId || s.objects[it.splitId])) return { error: 'invalid stack split' };
    }
    if (offer) {
        const live = s.offers[offer.id];
        if (!live || live.status !== 'open' || !live.bid || live.seller !== buyer || live.at !== s.scene.at) return { error: 'the bid is no longer available here' };
        // Build .142 (§6.2): only a binding bid is sold, whoever called
        const terms = tradeTermsWhy(live);
        if (terms) return { error: terms };
        const positions = lot.map(it => ({
            id: live.lines.find(l => objectRef(s, l.object) === it.ref)?.id, units: it.units,
        }));
        const selection = bidSale(s, live, null, positions);
        if (selection.error || selection.gold !== gold) return { error: selection.error || 'the lot or price differs from the bid' };
    }
    // A mixed lot needs an actual price for the pledged lines or one common beneficiary.
    const splits = new Map();
    const sources = lot.map(it => s.objects[it.ref]?.source?.proceeds);
    for (const aid of new Set(sources.filter(Boolean))) {
        const a = s.party?.agreements[aid];
        if (!a) return {error:'The proceeds agreement is missing.'};
        let price = gold;
        if (!sources.every(id => id === aid)) {
            const priced = lot.map(it => {
                const line = offer?.lines?.find(l => objectRef(s,l.object) === it.ref);
                return line && pricePositions(offer,[{id:line.id,units:it.units}]).gold;
            });
            if (!priced.every(Number.isSafeInteger) || priced.reduce((n,x)=>n+x,0)!==gold)
                return {error:'Agree separate prices for the pledged goods in this mixed lot.'};
            price = priced.reduce((n,v,i)=>n+(sources[i]===aid?v:0),0);
        }
        splits.set(a,Math.floor(price/2));
    }
    for (const it of lot) {
        const o = s.objects[it.ref];
        if (o?.holder?.entity === 'pc') {
            const part = it.units < (o.qty ?? 1) ? it.units : null;
            emit({ t: 'object.moved', d: { id: o.id, to: buyer ? { entity: buyer } : { loc: s.scene.at }, ...(part ? { qty: part, split: it.splitId } : {}), ...(buyer ? { sold_to: buyer } : {}) } });
        } else if (String(it.ref).startsWith('item.')) {
            emit({ t: 'item.changed', d: { id: 'pc', item: String(it.ref).slice(5), qty: -it.units, why: 'sold' } });
            // I2: what a companion buys is theirs to carry, not gone
            if (purse !== null) emit({ t: 'item.changed', d: { id: buyer, item: String(it.ref).slice(5), qty: it.units, why: 'bought' } });
        }
    }
    emit(coinMove(s, { id: 'pc', delta: gold, why: `sold ${what}`, base: s.entities.pc.sheet.gold }));
    if (purse !== null && gold > 0) emit(coinMove(s, { id: buyer, delta: -gold, why: `bought ${what}`, base: purse }));
    emit({ t: 'transaction.completed', d: { to: 'pc', from: buyer, gold, for: what, at: s.scene.at, ...(offer ? { offer: offer.id } : {}) } });
    // User30 .289 A3 (GPT-Gegenreview A3): what he sold is no longer his to sell. Every other open bid, of anyone, for
    // goods he no longer holds in its units is gone with this sale (the alternatives of the same counter included); a bid
    // for what he still holds stays. Nothing is booked twice: a bid's sale checks his goods again in any case (bidSale)
    for (const other of Object.values(s.offers || {}).filter((o) => o.status === 'open' && o.bid && o.id !== offer?.id
        && (o.lines || []).some((l) => heldUnits(s, l.object) < (l.qty ?? 1)))) emit({ t: 'offer.closed', d: { id: other.id, status: 'expired' } });
    for (const [a,amount] of splits) if (amount) {
        const serial = Object.values(s.party.claims).filter(r=>r.agreement===a.id && r.source.startsWith('sale/')).length + 1;
        const source='sale/'+serial+'/'+s.credits.at(-1).id+'/'+lot.map(it=>it.ref+'×'+it.units).join('+');
        const row=claim(s,emit,a,source,amount);
        payClaim(s,emit,row,row.amount-row.paid);
    }
    return { ok: true };
}

/**
 * Prototype C (4.3.0-c.6.6.5): a buyer's bid for things Alaric holds, as it stands now: the lines he sells (all of them,
 * or the ones he names when each has its own price), the price, and why it cannot be sold now (he no longer holds
 * that many, or he names part of a lot the buyer priced only whole).
 * @returns {{lines: object[], cp: number} | {error: string, stale?: boolean}}
 */
export function bidSale(s, offer, lineIds = null, positions = null) {
    const all = offer.lines || [];
    if (positions) {
        if (!Array.isArray(positions) || !positions.length || positions.some(p => !p) || new Set(positions.map(p => p.id)).size !== positions.length)
            return { error: 'invalid bid selection' };
        const lines = [];
        // .281 GR1 (ENT-354): the price of the whole lot is for the whole lot; once a position of it is settled (sold on
        // its own) the rest is priced by its own positions
        let whole = positions.length === all.length && !(offer.settled || []).length;
        for (const {id, units} of positions) {
            const l = all.find(line => line.id === id);
            if (!l || !Number.isSafeInteger(units) || units <= 0 || units > l.qty) return { error: 'outside the bid quantity' };
            if (units > heldUnits(s, l.object)) return { error: 'the selected lot is no longer held', stale: true };
            whole &&= l.qty === units;
            lines.push({ ...l, qty: units });
        }
        if (whole && Number.isSafeInteger(offer.price_gold) && offer.price_gold >= 0) return { lines, gold: offer.price_gold };
        const priced = pricePositions(offer, positions);
        if (priced.error) return { error: 'the buyer has named no price for this selection' };
        return { lines, gold: priced.gold };
    }
    const lines = Array.isArray(lineIds) && lineIds.length ? all.filter((l) => lineIds.includes(l.id)) : all;
    if (!lines.length) return { error: 'the bid has no such thing' };
    const priced = lines.every((l) => Number.isInteger(l.price_gold));
    if (lines.length < all.length && !priced) return { error: `the ${offer.price_gold} gold are for the whole lot (${all.map((l) => unitsText(l.what, l.qty)).join(', ')}); for part of it the buyer has named no price` };
    // .281 GR1 (ENT-354): what is left of a bid once a position of it is settled is sold only at prices of its own
    if ((offer.settled || []).length && !priced) return { error: `for ${lines.filter((l) => !Number.isInteger(l.price_gold)).map((l) => unitsText(l.what, l.qty)).join(', ')} the buyer has named no price of its own` };
    for (const l of lines) {
        const held = heldUnits(s, l.object);
        if (held < l.qty) return { error: `he ${held ? `holds only ${held}` : 'no longer holds any'} of ${l.what} (the bid was for ${l.qty})`, stale: true };
    }
    const gold = lines.length === all.length && !(offer.settled || []).length && Number.isInteger(offer.price_gold) ? offer.price_gold : lines.reduce((n, l) => n + (l.price_gold || 0), 0);
    return { lines, gold };
}

/**
 * User30 .289 GPT-U30-01 (GPT-Codereview: "Deal, but I keep the bones" to one price for the fangs, pelts and bones sold
 * the bones with them): what his own words take of a buyer's lot. A good is named by the last word of its name ("bones"
 * names every line of bones). Kept back: the lines a clause of his names after "keep", "hold back", "except", "but not",
 * "apart from", "without", "leave out", or before "stay(s) with me". Chosen: the lines named after "only" or "just". A
 * count right before goods of a line ("five of the fangs") that is fewer than its units is that many units; in a
 * kept-back clause it is the units he keeps. Only what his words name: words that name no goods of the lot change nothing.
 * @returns {{kept: object[], only: object[], units: Map<string, number>}}
 */
const KEEP_BACK = /\b(?:keep(?:s|ing)?|kept|hold(?:s|ing)?\s+back|except(?:ing)?|but\s+not|apart\s+from|without|leav(?:e|es|ing)\s+out)\b/;
const STAYS_WITH_ME = /\b(?:stays?|staying|remains?)\s+with\s+(?:me|him|alaric)\b/;
const PRICE_WORD = /^(?:gold|golds|silver|silvers|copper|coppers|coin|coins|cp|sp|gp|crown|crowns|piece|pieces)$/;
export function bidPart(quote, lines = []) {
    const head = (what) => flat(what).split(' ').at(-1)?.replace(/s$/, '');
    const named = (text) => { const words = new Set(flat(text).split(' ').map((w) => w.replace(/s$/, ''))); return lines.filter((l) => words.has(head(l.what))); };
    const kept = new Set(), only = new Set(), units = new Map();
    // a count is the whole run of number words ("twenty-seven" is 27, never "seven"), read right before goods of a line
    const counts = (text, keeping) => {
        const words = flat(text).split(' ');
        const numeric = (w) => !/^(?:a|an|and)$/.test(w) && numberRuns(w).length === 1;
        for (let i = 0; i < words.length; i++) {
            if (!numeric(words[i]) || (i > 0 && numeric(words[i - 1]))) continue;
            let end = i + 1;
            while (end < words.length && numeric(words[end])) end++;
            const n = numberRuns(words.slice(i, end).join(' '));
            if (n.length !== 1 || !(n[0] > 0)) continue;
            for (const next of words.slice(end, end + 5)) {
                if (PRICE_WORD.test(next) || numeric(next)) break;
                const l = lines.find((x) => head(x.what) === next.replace(/s$/, ''));
                if (!l) continue;
                const sold = keeping ? (l.qty ?? 1) - n[0] : n[0];
                if (sold > 0 && sold < (l.qty ?? 1)) units.set(l.id, sold);
                break;
            }
        }
    };
    for (const clause of String(quote || '').split(/[.;!?]+/)) {
        const t = flat(clause);
        const k = t.search(KEEP_BACK);
        const stay = t.match(STAYS_WITH_ME);
        const [take, keep] = k >= 0 ? [t.slice(0, k), t.slice(k)] : stay ? ['', t.slice(0, stay.index)] : [t, ''];
        counts(take, false);
        counts(keep, true);
        for (const l of named(keep)) if (!units.has(l.id)) kept.add(l);
        const o = take.match(/\b(?:only|just)\b(.*)$/);
        if (o) named(o[1]).forEach((l) => only.add(l));
    }
    return { kept: [...kept], only: [...only].filter((l) => !kept.has(l)), units };
}

/** "F-Rank Mudwyrm Skin ×2, F-Rank Mudwyrm Fang ×2": the things of a bid. */
export const bidText = (lines) => lines.map((l) => `${l.what} ×${l.qty}`).join(', ');
