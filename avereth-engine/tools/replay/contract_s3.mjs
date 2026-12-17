// Handel Stufe 3 (Fachplan Handel 11 §7.4; GPT-Gegenreview 15): die offengelegte Übersetzung eines geskripteten oder
// aufgezeichneten Plans aus der Zeit vor dem Stufe-3-Vertrag (cmd-1.x: buy, sell, offer.accept, pay mit amount_gold) in
// den Vertrag cmd-2.0 (trade {line, with, what, side, qty, alt, limit}; pay {to, gold, for}) – für den Offline-Replay
// (tools/replay/replay.mjs, context_chain.mjs) und die Testantworten (tests/v4/harness.js, patch8_lib.js).
//
// Was sie tut und was sie nicht behauptet:
//   - Ein offer.accept nennt die Zeilen seines Angebots: je Zeile ein trade auf die BOOK-Zeile `${offer}/${line}`; ein
//     Gebot als Ganzes die Los-Zeile (ref = Angebots-ID). Ohne Zeilen bei mehreren Positionen: die erste Zeile, die
//     übrigen als alt (die Engine zeichnet dann aus, Z5) – wie die alte Engine nachfragte, nie ein Kauf von allem.
//   - buy und sell werden der BOOK-Zeile zugeordnet, die die alte Antwort meinte: dieselbe Gegenpartei (from/to), beim
//     Verkauf derselbe Gegenstand, beim Kauf die Ware nach dem Wortabgleich der Engine (purchaseLines). Mehrere passende
//     Zeilen: die erste, die übrigen als alt. Keine: line null (eine Anfrage, nichts wird gebucht).
//   - Die alten Preisfelder (max_gold, min_gold, agreed_gold mit price_evidence) werden zur Grenze limit, nie zum Preis:
//     der Preis ist der der Engine. pay.amount_gold wird gold (null, wenn sein money-Zitat eine andere Münze nennt: der neue
//     Vertrag nennt nur Gold); money, recipient_quote, party_words entfallen. Ein pay, dessen
//     Zweck die Registrierung nennt (die Lesart der alten Engine), wird trade auf die offene Registrierungszeile des BOOK, ohne
//     sie guild.register mit dieser Zahlung; ein pay, dessen
//     Zweck eine BOOK-Kaufzeile derselben Person trifft (purchaseLines), wird trade auf diese Zeile mit dem Betrag als limit –
//     außer ein anderer Befehl derselben Nachricht handelt diese Zeile schon (dann war die Zahlung dessen Münze und entfällt);
//     ergeben die Preise mehrerer getroffener Zeilen genau den Betrag, je Zeile ein trade.
//   - seq wird fortlaufend neu vergeben, needs folgt (auf den ersten Schritt eines aufgeteilten Befehls).
//   - Eine Antwort, die schon den neuen Vertrag spricht, bleibt, wie sie ist. Archiv und Aufzeichnungen bleiben unverändert;
//     dies läuft auf der Kopie, die die Engine erhält. Kein Beleg für die Erkennung frischer Modellantworten
//     (die misst tools/trade_compare, Nachvergleich S3P).
import { extractJsonObject } from '../../src/v4/json.js';
import { goldEvidence } from '../../src/economy.js';
import { REGISTRATION_OFFER } from '../../src/v4/guild.js';
import { bookOf } from '../../src/trade_input.js';
import { purchaseLines, tradeObject } from '../../src/v4/trade.js';

/** Spricht dieses Vokabular den Stufe-3-Vertrag? */
export const hasTradeContract = (vocab) => !!(vocab?.commands || []).find((c) => c.type === 'trade');

const OLD = new Set(['buy', 'sell', 'offer.accept']);
const DROP = ['price_evidence', 'agreed_gold', 'max_gold', 'min_gold', 'any_price', 'money', 'recipient_quote', 'party_words', 'confirmation', 'amount_gold',
    'offer', 'lines', 'from', 'to', 'object', 'unclear', 'for'];
const num = (v) => (Number.isSafeInteger(v) && v >= 0 ? v : null);

function trade(c, fields) {
    const out = { ...c };
    for (const k of DROP) delete out[k];
    return { ...out, type: 'trade', line: null, with: null, what: null, side: 'buy', qty: null, alt: [], limit: null, ...fields };
}

// die Lesart des alten Vertrags: ein pay, dessen Zweck die Registrierung nennt, war die Gebühr der Gilde (cmd-1.x pay)
const REGISTRATION = /\b(?:regist\w*|membership|guild fee)\b/i;
const FROM_PAY = Symbol('from pay');

/** Ein alter Befehl als Folge neuer (ohne seq). */
function translate(c, book, state, content, all) {
    // the Guild or a gate as a row's party is no person: the new contract's `with` names a PRESENT id or null
    const person = (p) => (typeof p === 'string' && state?.entities?.[p] ? p : null);
    return translateWith(c, book.map((r) => ({ ...r, party: person(r.party) })), state, content, all);
}
function translateWith(c, book, state, content, all) {
    if (!c || typeof c !== 'object') return [c];
    const person = (p) => (typeof p === 'string' && state?.entities?.[p] ? p : null);
    if (c.type === 'pay' && !('gold' in c)) {
        const other = typeof c.money?.quote === 'string' && goldEvidence(c.money.quote).sums.some((x) => x.other);
        // der neue Planner schreibt den Betrag seiner Worte (money.quote), nicht den Betrag, den der alte Plan daneben setzte
        const said = typeof c.money?.quote === 'string' ? [...new Set(goldEvidence(c.money.quote).sums.map((x) => x.gold).filter(Number.isInteger))] : [];
        const out = { ...c, gold: other ? null : (said.length === 1 ? said[0] : num(c.amount_gold)) || null, for: c.for ?? null };
        for (const k of ['amount_gold', 'money', 'recipient_quote', 'confirmation', 'unclear']) delete out[k];
        // im neuen Vertrag ist das die Registrierung mit ihrer Gebühr: steht ihre Zeile im BOOK, der trade auf diese Zeile (so
        // antwortet der gemessene Planner, Nachvergleich S3P U205#9 u. a.); sonst der Schritt guild.register vor der Zahlung
        if (REGISTRATION.test(String(c.for || '')) && !all.some((x) => x?.type === 'guild.register')) {
            const reg = book.find((r) => r.offer === REGISTRATION_OFFER && r.side === 'buy' && r.line);
            if (reg) return [trade(c, { line: reg.ref, with: typeof c.to === 'string' ? c.to : null, what: reg.what, side: 'buy', limit: num(c.amount_gold) })];
            return [{ type: 'guild.register', quote: c.quote }, out];
        }
        // ein pay für eine Ware oder Leistung, die eine BOOK-Zeile dieser Person führt, war der Kauf dieser Zeile (die alte
        // Engine ordnete ihn per Wortabgleich zu); im neuen Vertrag liegt pay außerhalb des BOOK: trade auf diese Zeile,
        // der Betrag ist seine Grenze
        const party = typeof c.to === 'string' ? c.to : null;
        // der Wortabgleich der alten Engine über alle Kaufzeilen dieser Person zugleich (wie wordsChoose über ein Angebot)
        const cand = party && c.for ? book.filter((r) => r.side === 'buy' && r.party === party && r.line) : [];
        const rows = cand.length ? purchaseLines(String(c.for), cand.map((r) => ({ id: r.ref, what: r.what, object: r.object }))).map((h) => cand.find((r) => r.ref === h.id)).filter(Boolean) : [];
        // mehrere Zeilen, deren Preise zusammen genau seinen Betrag ergeben (Zimmer 6 + Essen 4 = 10): je Zeile ein trade
        const gold = num(c.amount_gold);
        if (rows.length > 1 && gold !== null && rows.reduce((a, r) => a + (Number.isInteger(r.price) ? r.price : NaN), 0) === gold)
            return rows.map((r) => ({ ...trade(c, { line: r.ref, with: party, what: r.what, side: 'buy' }), [FROM_PAY]: true }));
        if (rows.length) return [{ ...trade(c, { line: rows[0].ref, with: party, what: c.for, side: 'buy', alt: rows.slice(1).map((r) => r.ref), limit: gold }), [FROM_PAY]: true }];
        return [out];
    }
    if (!OLD.has(c.type)) return [c];
    // die gebundene HUD-Wahl (trade_input.js boundTradeCommand) ist auch im neuen Vertrag offer.accept mit hudTrade
    if (c.type === 'offer.accept' && c.hudTrade) return [c];
    const qty = Number.isSafeInteger(c.qty) && c.qty > 0 ? c.qty : null;
    if (c.type === 'offer.accept' && (c.offer === null || c.offer === undefined)) {
        // eine Annahme ohne genanntes Angebot: die alte Engine wählte das eine Angebot hier, nach seinen Worten zur Person
        // (party_words) und seinem Betrag; im neuen Vertrag wählt der Planner die BOOK-Zeile, mehrere bleiben Alternativen (Z5)
        let cand = book.filter((r) => r.line || r.lot);
        const words = typeof c.party_words === 'string' ? c.party_words.toLowerCase().trim() : '';
        const named = words ? cand.filter((r) => String(r.seller || '').toLowerCase().includes(words) || String(state?.entities?.[r.party]?.name || '').toLowerCase() === words) : [];
        if (named.length) cand = named;
        // die Positionen, die sein Schritt wählte (Zeilen-IDs), wählen auch ohne genanntes Angebot
        const chosen = Array.isArray(c.lines) && c.lines.length ? cand.filter((r) => c.lines.includes(r.line)) : [];
        if (chosen.length) cand = chosen;
        const said = num(c.agreed_gold);
        const priced = said !== null ? cand.filter((r) => r.price === said) : [];
        if (priced.length) cand = priced;
        const offers = [...new Set(cand.map((r) => r.offer))];
        if (offers.length === 1) return translateWith({ ...c, offer: offers[0] }, book, state, content, all);
        if (!offers.length) return [trade(c, { qty, limit: said })];
        const first = offers.map((id) => cand.find((r) => r.offer === id));
        return [trade(c, { line: first[0].ref, with: first[0].party, side: first[0].side, qty, alt: first.slice(1).map((r) => r.ref), limit: said })];
    }
    if (c.type === 'offer.accept') {
        const rows = book.filter((r) => r.offer === c.offer);
        const lot = rows.find((r) => r.lot);
        const limit = num(c.agreed_gold);
        // die gewählten Zeilen stehen nicht (mehr) im BOOK (bezahlt und noch geschuldet, GELD-03): eine Anfrage nach ihnen
        const named = Array.isArray(c.lines) && c.lines.length ? (state?.offers?.[c.offer]?.lines || []).filter((l) => c.lines.includes(l.id)) : [];
        if (!lot && named.length && !rows.some((r) => c.lines.includes(r.line)))
            return [trade(c, { with: person(state?.offers?.[c.offer]?.seller), what: named.map((l) => l.what).join(', '), qty, limit })];
        if (!rows.length) return [trade(c, { line: typeof c.offer === 'string' ? c.offer : null, qty, limit })];
        const side = rows[0].side, party = rows[0].party;
        if (lot) {
            // ein Teil eines Loses ist keine BOOK-Zeile (das BOOK führt nur das ganze Los): der Planner wählt keine Zeile, die
            // Nachricht ist eine Anfrage nach diesem Teil
            const lines = state?.offers?.[c.offer]?.lines || [];
            const part = Array.isArray(c.lines) && c.lines.length ? lines.filter((l) => c.lines.includes(l.id)) : [];
            // Positionen ohne eigenen Preis sind kein Teil: ein Ein-Preis-Los ist unteilbar, die gewählte Zeile wählt das
            // ganze Los wie in A0 (c665 trade 1-4, GPT-U30-01: die kopierten Zeilen-IDs des Planers sind keine Wahl)
            if (part.length && part.length < lines.length && part.every((l) => Number.isSafeInteger(l.price_gold)))
                return [trade(c, { with: party, what: part.map((l) => l.what).join(', '), side, qty: null, limit })];
            return [trade(c, { line: lot.ref, with: party, side, qty: null, limit })];
        }
        const picked = Array.isArray(c.lines) && c.lines.length ? c.lines.map((l) => rows.find((r) => r.line === l)).filter(Boolean) : [];
        if (picked.length) {
            // dieselbe Zeile mehrmals gewählt (["l1","l1"]) ist eine Menge
            const units = new Map();
            for (const r of picked) units.set(r, (units.get(r) || 0) + 1);
            return [...units].map(([r, n]) => trade(c, { line: r.ref, with: party, side, qty: n > 1 ? n * (r.qty || 1) : qty, limit: units.size === 1 ? limit : null }));
        }
        // seine Annahme eines ganzen Gebots (keine Zeile gewählt): der Planner nimmt jede Zeile des Gebots, ein Korb
        if (side === 'sell' && qty === null) return rows.map((r) => trade(c, { line: r.ref, with: party, side, limit: rows.length === 1 ? limit : null }));
        return [trade(c, { line: rows[0].ref, with: party, side, qty, alt: rows.slice(1).map((r) => r.ref), limit })];
    }
    if (c.type === 'buy') {
        const party = typeof c.from === 'string' ? c.from : null;
        const rows = book.filter((r) => r.side === 'buy' && (!party || r.party === party) && r.line && purchaseLines(String(c.what || ''), [{ id: r.line, what: r.what, object: r.object }]).length);
        const limit = num(c.max_gold);
        if (!rows.length) return [trade(c, { with: party, what: c.what ?? null, side: 'buy', qty, limit })];
        return [trade(c, { line: rows[0].ref, with: party ?? rows[0].party, what: c.what ?? null, side: 'buy', qty, alt: rows.slice(1).map((r) => r.ref), limit })];
    }
    // sell
    const party = typeof c.to === 'string' ? c.to : null;
    const o = c.object ? tradeObject(state, content, c.object) : null;
    const id = o?.id ?? c.object ?? null;
    // ein Los, das noch anderes von ihm enthält, ist nicht dieser eine Gegenstand: dann eine Anfrage (wie beim Teil eines
    // Loses) – außer seine Verkäufe dieser Nachricht nennen jedes Stück des Loses (dann ist es das Los)
    const sold = new Set(all.filter((x) => x?.type === 'sell' && (!party || x.to === party)).map((x) => tradeObject(state, content, x.object)?.id ?? x.object));
    const rows = book.filter((r) => r.side === 'sell' && (!party || r.party === party)
        && (r.object === id || ((r.objects || []).some((x) => x.id === id) && r.objects.every((x) => sold.has(x.id)))));
    const limit = num(c.min_gold);
    const what = o?.name ?? (typeof c.object === 'string' ? c.object : null);
    if (!rows.length) return [trade(c, { with: party, what, side: 'sell', qty, limit })];
    return [trade(c, { line: rows[0].ref, with: party ?? rows[0].party, what, side: 'sell', qty, alt: rows.slice(1).map((r) => r.ref), limit })];
}

/** Die Befehle eines alten Plans im Stufe-3-Vertrag (state: der Zustand vor der Nachricht). */
export function tradeCommandsOf(commands, state, content) {
    if (!Array.isArray(commands) || !commands.some((c) => OLD.has(c?.type) || (c?.type === 'pay' && !('gold' in c)))) return commands;
    const book = state ? bookOf(state, content) : [];
    const all = commands.map((c) => ({ c, parts: translate(c, book, state, content, commands) }));
    // die Zahlung für eine Zeile, die ein anderer Befehl derselben Nachricht schon handelt, war dessen Münze (die alte Engine
    // ordnete sie ihm zu): kein zweiter trade auf dieselbe Zeile
    const taken = new Set(all.flatMap((x) => x.parts).filter((p) => p?.type === 'trade' && !p[FROM_PAY] && p.line).map((p) => p.line));
    // die Teile eines Loses, die der alte Plan je als eigenen Verkauf nannte, sind ein trade auf das Los (die alte Engine
    // verkaufte das Los einmal)
    const lots = new Set(book.filter((r) => r.lot).map((r) => r.ref));
    const once = new Set();
    const out = [];
    const first = new Map();
    for (const { c, parts } of all) {
        const kept = parts.filter((p) => {
            if (p?.[FROM_PAY] && taken.has(p.line)) return false;
            if (p?.type !== 'trade' || !lots.has(p.line)) return true;
            if (once.has(p.line)) return false;
            once.add(p.line);
            return true;
        });
        if (c && Number.isInteger(c.seq) && kept.length) first.set(c.seq, out.length + 1);
        out.push(...kept);
    }
    return out.map((c, i) => {
        if (!c || typeof c !== 'object') return c;
        const { [FROM_PAY]: _, ...rest } = c;
        return { ...rest, seq: i + 1, ...(Number.isInteger(c.needs) ? { needs: first.get(c.needs) ?? c.needs } : {}) };
    });
}

/** Ein Plan als Antworttext (JSON) im Stufe-3-Vertrag; was nicht lesbar ist oder schon passt, bleibt. */
export function tradeText(text, state, content) {
    if (typeof text !== 'string' || !hasTradeContract(content?.commandVocab)) return text;
    const { value } = extractJsonObject(text);
    if (!Array.isArray(value?.commands)) return text;
    const commands = tradeCommandsOf(value.commands, state, content);
    return commands === value.commands ? text : JSON.stringify({ ...value, commands });
}
