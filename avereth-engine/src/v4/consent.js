// Handel Stufe 3 (Fachplan Handel 11 §3.2, §7.4; GPT-Gegenreview 15, Nachvergleich S3P): die eine Zustimmung des Handels
// aus Freitext. Der Planner nennt nur die Zeile des Angebotsbuchs (trade_input.js bookOf), die Seite, die Menge, das
// Gegenüber und eine Grenze – nie einen Preis. Hier entscheidet die Engine je Gegenpartei als ein Korb, atomar, Verkäufe
// vor Käufen, ob gebucht wird (Z1–Z6), ein Preisschild mit Knopf entsteht oder abgelehnt wird. Keine Wortlisten: gelesen
// werden nur Zahlen in Gold (goldEvidence), ein Fragezeichen am Satzende und die Beträge der letzten Antwort.
import { goldEvidence } from '../economy.js';
import { purchaseQuantityLimit, toldContradiction } from './trade.js';
import { deskStaff } from './guild.js';

export const QUESTION = /^(?:\s*[^.!?;]+\?)+\s*$/; // Z4: ein Schritt, dessen Zitat nur aus Fragesätzen besteht (auch für pay)
/** Der Betrag steht als ganze Goldsumme in diesem Text (die letzte Antwort zeigte den Preis), in Ziffern oder Worten –
 * gelesen vom Geldleser der Engine (goldEvidence), keine eigene Wortliste. */
export const shownIn = (text, n) => Number.isInteger(n) && n > 0 && (new RegExp(`(?:^|[^\\d])${n}\\s+gold\\b`, 'i').test(String(text || ''))
    || (goldEvidence(String(text || '')).sums || []).some((x) => !x.other && x.gold === n));

/** Was seine Worte an Geld nennen: { gold: [..] } ganze Goldsummen, { unclear } eine andere Münze oder ein Bruchteil, {} keins. */
export function namedGold(quote) {
    const sums = goldEvidence(String(quote || '')).sums || [];
    if (sums.some((x) => x.other || x.gold === null || x.fraction)) return { unclear: true };
    const gold = sums.map((x) => x.gold).filter(Number.isInteger);
    return gold.length ? { gold } : {};
}

/** Die Zeile ist schon als Preisschild gezeigt: eine offene Karte bindet genau sie (Route offer oder sale). */
function tagShown(s, row) {
    return (s.decisions || []).some((d) => d.kind === 'payment' && d.state === 'needs_confirmation'
        && ((d.picks || []).some((p) => p.offer === row.offer && (row.line === null || p.line === row.line))
            || (!d.picks && d.route === 'sale' && d.seller === row.party && (row.objects || [{ id: row.object }]).some((x) => (d.items || [{ object: d.object }]).some((y) => y.object === x.id)))));
}

/**
 * Z1–Z6 über die trade-Befehle einer Nachricht. Ergebnis je Befehl (nach seq): action book | tag | refuse | request |
 * invalid, dazu der Korb (alle Befehle einer Gegenpartei teilen sein Ergebnis; ein Schritt, der auf einen anderen als einen
 * Handelsschritt derselben Gegenpartei wartet, hat seinen eigenen, GPT-HU-07) und je gebuchter oder ausgezeichneter Zeile
 * Einheiten und Summe. Z1 (Gegenüber, Seite, Bestand, Börse) lehnt ab; Z2 (Preis gezeigt), Z3 (letzte Antwort nannte einen
 * anderen Betrag), Z4 (Frage), Z5 (andere Zeilen passen ebenso), Z6 (genannter Betrag oder Grenze passt nicht) geben das
 * Preisschild. Eine Zeile ohne ganzen oder ohne verbindlichen Preis ist ein Preisschild ohne Knopf (price/terms).
 * @param {object} s gefalteter Zustand vor der Nachricht
 * @param {object[]} commands die trade-Befehle in seq-Reihenfolge
 * @param {{book: object[], recent?: string}} env das Buch (bookOf) und die letzte Antwort
 */
export function consentOf(s, commands, { book, recent = '' }) {
    const verdicts = new Map();
    const baskets = new Map();
    const present = new Set((s.scene?.present || []).filter((id) => id !== 'pc'));
    const keyOf = new Map(); // seq → Schlüssel seines Korbs
    for (const c of commands) {
        if (c.line === null || c.line === undefined) { verdicts.set(c.seq, { action: 'request' }); continue; }
        const row = book.find((r) => r.ref === c.line);
        if (!row) { verdicts.set(c.seq, { action: 'invalid' }); continue; }
        // eine bezahlte Behandlung, die er einfordert: nichts zu zahlen, nichts zu prüfen (der Handler gibt sie oder sagt warum nicht)
        if (row.claim) { verdicts.set(c.seq, { action: 'claim', row }); continue; }
        const party = row.party || row.seller;
        // GPT-HU-07: ein Schritt, der auf einen anderen Schritt seiner Nachricht wartet (needs), gehört nicht in den Korb, den
        // der erste Handelsschritt dieser Gegenpartei vorab bucht. Er bildet einen eigenen Korb, den erst sein eigener Schritt
        // bucht, nachdem resolveCommands die Voraussetzung geprüft hat. Wartet er auf einen Handelsschritt derselben Gegenpartei,
        // bleibt er in dessen Korb (atomar wie bisher)
        const after = Number.isInteger(c.needs) && keyOf.has(c.needs) && baskets.get(keyOf.get(c.needs)).party === party ? keyOf.get(c.needs) : null;
        const key = !Number.isInteger(c.needs) ? party : after ?? `${party}#${c.seq}`;
        keyOf.set(c.seq, key);
        if (!baskets.has(key)) baskets.set(key, { party, items: [] });
        baskets.get(key).items.push({ c, row });
    }
    let purse = Number(s.entities?.pc?.sheet?.gold) || 0;
    // GPT-HU-08: das Personal des Gildenschalters, wie Buch (counter.js tradeOf) und HUD (action_input.js) es lesen; nur gelesen,
    // wenn er die Gebühr der Gilde einer anwesenden Person gibt
    let staff = null;
    for (const basket of baskets.values()) {
        const { items } = basket;
        items.sort((a, b) => (a.row.side === 'sell' ? 0 : 1) - (b.row.side === 'sell' ? 0 : 1));
        // Einheiten und Summen zuerst: Z6 vergleicht einen genannten Betrag mit der Zeile, den Zeilen derselben Worte oder dem Korb
        for (const it of items) {
            const { c, row } = it;
            const lot = row.lot || (row.side === 'buy' && row.qty > 1 && row.stock !== 'ample' && row.origin === 'stored');
            // ein Los ist eines (seine Menge steht in der Zeile); sonst seine Zahl, beim Verkauf und beim gespeicherten Los alles
            it.units = row.lot ? 1 : Number.isInteger(c.qty) && c.qty > 0 ? c.qty : row.side === 'sell' ? row.left ?? row.qty : lot ? row.left ?? row.qty : 1;
            // die Summe in ganzem Gold aus dem Preis der Zeile (Preis × Einheiten / Menge), nie gerundet: ein Bruchteil ist kein Preis
            const exact = Number.isInteger(row.price) && row.qty > 0 && (row.price * it.units) % row.qty === 0;
            it.total = row.lot ? row.price : exact ? (row.price * it.units) / row.qty : null;
        }
        const sum = (xs) => xs.reduce((a, x) => a + (Number.isInteger(x.total) ? x.total : 0), 0);
        let z1 = null, why = null;
        let wallet = purse;
        // dieselbe Zeile mehrmals in einer Nachricht zählt zusammen gegen ihren Bestand (ein Los wird nur einmal gehandelt)
        const taken = new Map();
        for (const it of items) {
            const { c, row, units, total } = it;
            // Z1: wer, welche Seite, wie viel, womit. Das genannte Gegenüber muss die Zeile führen
            if (present.has(row.party) && c.with !== null && c.with !== undefined && c.with !== row.party) { z1 = z1 || { why: 'partner', it }; continue; }
            // GPT-HU-08: eine Zeile der Gilde oder des Tors führt keine Person. Ohne Gegenüber ist sie die Gebühr der Institution,
            // an der Gilde nimmt sie auch das Personal ihres Schalters (deskStaff). Eine andere anwesende Person, die er nennt –
            // beim Tor jede, sein Wächter ist nur ein Name des Inhalts –, nimmt sie nicht von selbst: Preisschild mit Knopf
            const stranger = row.canon && !s.entities?.[row.party] && typeof c.with === 'string' && present.has(c.with)
                && !(row.party === 'guild' && (staff ??= deskStaff(s)).includes(c.with));
            if (c.side !== row.side) { z1 = z1 || { why: 'side', it }; continue; }
            const stored = s.offers?.[row.offer];
            const line = stored?.lines?.find((l) => l.id === row.line);
            const limit = row.lot ? 1 : row.side === 'sell' ? row.left ?? row.qty : row.stock === 'ample' ? Infinity : stored && line ? purchaseQuantityLimit(s, stored, line) : row.left;
            const before = taken.get(row.ref) || 0;
            taken.set(row.ref, before + units);
            if (before + units > limit || (stored?.bid && line && line.price_gold == null && units !== row.qty)) {
                z1 = z1 || { why: 'stock', it }; continue;
            }
            if (row.side === 'buy') { wallet -= total ?? 0; if (wallet < 0) { z1 = z1 || { why: 'purse', it }; continue; } } else wallet += total ?? 0;
            const money = namedGold(c.quote);
            const fits = new Set([total, sum(items.filter((x) => x.c.quote === c.quote && x.row.side === row.side)), sum(items.filter((x) => x.row.side === row.side))]);
            const told = toldContradiction(s, stored || { id: row.offer, seller: row.party, bid: row.side === 'sell', lines: [{ id: row.line, key: row.key, object: row.object }] }, row.line ? [row.line] : null);
            const shown = tagShown(s, row);
            it.why = !Number.isInteger(total) ? 'price'
                : row.terms !== 'firm' ? 'terms'
                // Z3 nicht, wenn seine eigenen Worte den Preis der Engine nennen: er kennt ihn
                : told && !shown && !money.gold?.includes(total) ? 'Z3'
                : stranger ? 'staff'
                : QUESTION.test(String(c.quote || '')) ? 'Z4'
                : (c.alt || []).length ? 'Z5'
                : money.unclear ? 'Z6'
                : money.gold && !money.gold.some((g) => fits.has(g)) ? 'Z6'
                : Number.isInteger(c.limit) && (row.side === 'buy' ? total > c.limit : total < c.limit) ? 'Z6'
                : !(row.src === 'captured' || shown || money.gold?.includes(total) || shownIn(recent, row.price) || shownIn(recent, row.each) || shownIn(recent, total)) ? 'Z2'
                : null;
            if (it.told === undefined && told) it.told = told.told;
            why = why || it.why;
        }
        const action = z1 ? 'refuse' : why ? 'tag' : 'book';
        Object.assign(basket, { action, why: z1?.why ?? why, refused: z1?.it ?? null, total: sum(items.filter((x) => x.row.side === 'buy')) });
        if (action === 'book') purse = wallet;
        for (const it of items) verdicts.set(it.c.seq, { action, basket });
    }
    return { verdicts, baskets: [...baskets.values()] };
}
