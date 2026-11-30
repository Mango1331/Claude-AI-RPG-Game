// Fachplan G · Prototyp FG02 – Reisender Händler: konsistenter Fahrplan ohne Hintergrundsimulation (G8, GPT-G-06).
// Fragen: (1) Bleibt der Fahrplan unverändert, wenn während der Kampagne neue Siedlungen entstehen oder bekannt werden?
// (2) Wie wird eine gebuchte Abweichung (Händler reist mit Alaric, wird verletzt, stirbt) ohne Teleport berücksichtigt?
// (3) Wann darf eine Begegnung an einem Ort überhaupt diesen Händler zeigen?
// Modell: feste Routenknoten (bei Kampagnenbeginn bekannter Weltbestand des Reichs), Aufenthalt 1–2, Etappe 1–3 Tage,
// Ort am Tag d = reine Funktion. Abweichungen sind gebuchte Ereignisse (route.paused / route.resumed) mit Ort und Zeit;
// nach einer Wiederaufnahme läuft die Route ab dem tatsächlichen Ort weiter (zuerst eine Etappe zum nächsten Knoten).
import { hasher } from './fg_lib.mjs';

const { u } = await hasher();
const SEED = 'campaign-7';
const NODES0 = ['loc.alderwatch', 'loc.crownheart', 'v.millbrook', 't.ferrywick', 'v.hollowmere']; // Weltbestand bei Start

function routeOf(seed, merchant, nodes) {
    const t = [...nodes];
    for (let i = t.length - 1; i > 0; i--) { const j = Math.floor(u(`${seed}|${merchant}|perm|${i}`) * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; }
    return t.map((town, i) => ({ town, stay: 1 + Math.floor(u(`${seed}|${merchant}|stay|${i}`) * 2), leg: 1 + Math.floor(u(`${seed}|${merchant}|leg|${i}`) * 3) }));
}
/** Reiner Fahrplan ab einer Phase: (route, anchorDay, anchorIndex) → Ort am Tag d (oder unterwegs). */
function planned(route, d, startDay, startIndex, startPhase = 'stay') {
    let t = d - startDay, i = startIndex, phase = startPhase;
    if (t < 0) return null;
    for (let guard = 0; guard < 10000; guard++) {
        const r = route[i % route.length];
        const len = phase === 'stay' ? r.stay : r.leg;
        if (t < len) return phase === 'stay' ? { at: r.town } : { at: null, between: [r.town, route[(i + 1) % route.length].town] };
        t -= len;
        if (phase === 'stay') phase = 'leg'; else { phase = 'stay'; i++; }
    }
    throw new Error('Route ohne Ende');
}
/** Ort am Tag d unter Berücksichtigung gebuchter Abweichungen (Events in Zeitreihenfolge). */
function merchantAt(merchant, nodes, events, d) {
    const route = routeOf(SEED, merchant, nodes);
    const offset = Math.floor(u(`${SEED}|${merchant}|offset`) * route.length);
    let base = { day: 0, index: offset, phase: 'stay' };
    for (const e of events.filter((x) => x.day <= d)) {
        if (e.t === 'route.ended') return { at: null, ended: e.why };
        if (e.t === 'route.paused' && (events.find((x) => x.t === 'route.resumed' && x.day > e.day && x.day <= d) === undefined)) return { at: e.at, paused: e.why };
        if (e.t === 'route.resumed') {
            // Wiederaufnahme am tatsächlichen Ort: ist er ein Knoten, beginnt dort ein Aufenthalt von 0 Tagen und dann die
            // Etappe; sonst zuerst eine Etappe von mindestens einem Tag zum nächsten Knoten der Route
            const k = route.findIndex((r) => r.town === e.at);
            base = k >= 0 ? { day: e.day, index: k, phase: 'leg' } : { day: e.day + 1 + Math.floor(u(`${SEED}|${merchant}|catchup|${e.day}`) * 2), index: (offset + e.day) % route.length, phase: 'stay', from: e.at };
            if (base.from && d < base.day) return { at: null, between: [e.at, route[base.index].town] };
        }
    }
    return planned(route, d, base.day, base.index, base.phase);
}

const out = { modell: { knoten: NODES0 } };
// (1) neue Siedlungen: der Fahrplan liest nur die Startknoten → identisch
const before = Array.from({ length: 120 }, (_, d) => JSON.stringify(merchantAt('caravan.amberline', NODES0, [], d)));
const nodesAfter = NODES0; // neue Siedlungen (v.newford, Tag 30) werden bewusst NICHT aufgenommen (Variante R1)
const after = Array.from({ length: 120 }, (_, d) => JSON.stringify(merchantAt('caravan.amberline', nodesAfter, [], d)));
out.neue_siedlungen_unveraendert = before.join() === after.join();
// Gegenprobe Variante R0 (Knoten = alle aktuell existierenden Siedlungen): Vergangenheit verschiebt sich
const withNew = [...NODES0, 'v.newford'];
const r0 = Array.from({ length: 120 }, (_, d) => JSON.stringify(merchantAt('caravan.amberline', withNew, [], d)));
out.variante_R0_rueckwirkend_geaenderte_tage = before.filter((x, d) => x !== r0[d]).length;
// (2) Abweichung: Händler reist ab Tag 20 mit Alaric, wird am Tag 27 in v.reedwater (kein Knoten) entlassen
const ev = [{ t: 'route.paused', day: 20, at: 'party', why: 'travels with Alaric' }, { t: 'route.resumed', day: 27, at: 'v.reedwater' }];
const trace = Array.from({ length: 40 }, (_, d) => ({ d, ...merchantAt('caravan.amberline', NODES0, ev, d) }));
let teleport = false, last = null;
for (const x of trace) { if (x.at && last && last !== x.at && last !== 'party') teleport = true; last = x.at || (x.between ? null : last); }
out.abweichung_ohne_teleport = !teleport;
out.abweichung_ausschnitt = trace.slice(18, 34).map((x) => `${x.d}:${x.at || (x.paused ? 'mit Alaric' : x.between ? `${x.between[0]}→${x.between[1]}` : '?')}`);
// (3) Begegnungsprüfung: darf ein am Ort X erzählter Händler dieser Händler sein?
const canMeet = (d, place, road = null) => { const p = merchantAt('caravan.amberline', NODES0, ev, d); return p.at === place || !!(road && p.between && p.between.includes(road)); };
const day10 = merchantAt('caravan.amberline', NODES0, ev, 10);
out.begegnung_tag10 = { fahrplan: day10, am_fahrplanort: day10.at ? canMeet(10, day10.at) : null, an_anderem_ort: canMeet(10, 'v.hollowmere' === day10.at ? 'v.millbrook' : 'v.hollowmere') };
// (4) Tod: route.ended → keine weiteren Positionen
out.nach_tod = merchantAt('caravan.amberline', NODES0, [{ t: 'route.ended', day: 5, why: 'dead' }], 9);
out.lesart = [
    'Feste Routenknoten (Weltbestand bei Kampagnenbeginn) halten Vergangenheit und Zukunft stabil; neue Siedlungen ändern nichts (Variante R1).',
    'Werden Knoten aus allen aktuell existierenden Siedlungen gebildet (R0), verschieben sich frühere Tage rückwirkend – ausgeschlossen.',
    'Eine gebuchte Abweichung pausiert den Fahrplan; die Wiederaufnahme beginnt am tatsächlichen Ort mit einer Etappe, nie mit einem Sprung.',
    'Eine Begegnung zeigt diesen Händler nur an seinem Fahrplanort oder auf der Etappe dazwischen; sonst ist es eine andere Person.',
];
console.log(JSON.stringify(out, null, 1));
