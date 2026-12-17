// Handel Stufe 0 (Fachplan Handel Kapitel 11, Regel R1 „eine Kasse"): jede Goldbewegung eines Beutels entsteht hier, als
// das eine Ereignis coin.changed {id, value, delta, why}. Die Aufrufer entscheiden weiter, ob und wie viel gezahlt wird;
// die Kasse prüft nur, dass Betrag und Stand ganze Zahlen sind, und rechnet den neuen Stand. Die Ereignisse bleiben
// bytegleich mit den früheren direkten Emittern (dieselben Felder in derselben Reihenfolge).

/**
 * Das Ereignis einer Goldbewegung.
 * @param s der Zustand, aus dem der Stand gelesen wird (der Beutel des Sheets von id)
 * @param {{id: string, delta: number, why: string, base?: number}} move base: der Stand, von dem aus gerechnet wird, wo
 *        der Aufrufer ihn schon festhält (eine Buchung mehrerer Posten auf demselben Ausgangsstand); sonst der Beutel
 */
export function coinMove(s, { id, delta, why, base }) {
    const from = base ?? (s?.entities?.[id]?.sheet?.gold || 0);
    if (!Number.isSafeInteger(delta) || !Number.isSafeInteger(from)) throw new Error(`coinMove: no whole gold amount for ${id} (${from} ${delta})`);
    return { t: 'coin.changed', d: { id, value: from + delta, delta, why } };
}

/**
 * Prüfung „Kopf = Posten" einer Ereignisfolge (Tests und Diagnose): je Beutel folgt jeder Stand aus dem vorigen und dem
 * Betrag, kein Beutel des Spielers wird negativ. start: die Stände vor der Folge (id → Gold).
 * @returns {string[]} die Verstöße, leer wenn die Folge stimmt
 */
export function coinChainErrors(events, start = {}) {
    const purse = { ...start }, errors = [];
    for (const e of events || []) {
        if (e?.t !== 'coin.changed') continue;
        const { id, value, delta } = e.d || {};
        if (!Number.isSafeInteger(delta) || !Number.isSafeInteger(value)) { errors.push(`${id}: no whole amount`); continue; }
        if (Object.hasOwn(purse, id) && purse[id] + delta !== value) errors.push(`${id}: ${purse[id]} ${delta >= 0 ? '+' : ''}${delta} ≠ ${value}`);
        if (id === 'pc' && value < 0) errors.push(`pc: purse below zero (${value})`);
        purse[id] = value;
    }
    return errors;
}
