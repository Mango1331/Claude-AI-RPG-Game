// Forschung G · Prototyp G03 – Begrenzter Siedlungskalender (WELT-21/ENT-64) und reisende Händler als reine Funktion.
// Frage 1: Wie oft sieht ein Spieler bei heutigem Spieltempo (≈ 100 Nachrichten je Spieltag, G01) überhaupt einen
//          Markttag, ein Fest oder einen durchziehenden Händler – bei „wenigen“ besonderen Tagen?
// Frage 2: Lässt sich ein wiederkehrender reisender Händler ohne Hintergrundsimulation, Tick oder zweite Zustandsbank
//          (ENT-08, ENT-56, ENT-66) führen – nur als Funktion f(Seed, Händler, Spieltag) → Ort/unterwegs?
// Annahmen (kein Kanon): 7-Tage-Woche, Zeitraum = Spieltag seit Kampagnenbeginn; Händlerrouten nur über Siedlungen
// des Weltbestands eines Reichs (nicht über Spielerwissen, .277 K3); Reisedauer je Etappe seeded 1–3 Tage, Aufenthalt 1–2.
import { hasher, engine, pct, round } from './g_lib.mjs';

const { u, pick } = await hasher();
const { estimateTokens } = await engine('src/util.js');
const SEED = 2636968305; // Seed der User21-Kampagne (nur als Beispielwert)

// Weltbestand: die acht Inhaltssiedlungen plus generierte Dörfer/Städte je Reich (wie sie im Spiel entstehen würden)
const REALMS = {
    valedorn: ['loc.alderwatch:city', 'loc.crownheart:city', 'v.millbrook:village', 'v.hollowmere:village', 't.ferrywick:town'],
    caelreth: ['loc.glassmere:city', 'loc.asterhall:city', 'v.rootfield:village', 't.southfield:town', 'v.reedflats:village'],
    duskreach: ['loc.ashbridge:city', 'loc.blackgate:city', 'v.lowerwattle:village', 't.quarryford:town', 'v.gristbeck:village'],
};
const SIZE = Object.fromEntries(Object.values(REALMS).flat().map((x) => x.split(':')));
const TOWNS = Object.keys(SIZE);

// --- Kalender: reine Funktion von Seed, Siedlung, Tag ---------------------------------------------------------------
const MARKETS_PER_WEEK = { village: 1, town: 1, city: 2 };
const FESTIVALS_PER_60 = { village: 1, town: 1, city: 2 };
const FESTIVAL_KINDS = ['harvest fair', 'temple feast', 'founding day', 'lantern night', 'hunters\' feast', 'guild muster day'];
export function dayOf(seed, town, day) {
    const size = SIZE[town];
    const week = Math.floor(day / 7);
    const marketSlots = new Set(Array.from({ length: MARKETS_PER_WEEK[size] }, (_, i) => Math.floor(u(`${seed}|${town}|market|${i}|x`) * 7)));
    const market = marketSlots.has(day % 7);
    const block = Math.floor(day / 60);
    let festival = null;
    for (let i = 0; i < FESTIVALS_PER_60[size]; i++) {
        const start = block * 60 + Math.floor(u(`${seed}|${town}|fest|${block}|${i}|x`) * 58);
        const len = 1 + Math.floor(u(`${seed}|${town}|festlen|${block}|${i}|x`) * 2);
        if (day >= start && day < start + len) festival = pick(`${seed}|${town}|festkind|${block}|${i}|x`, FESTIVAL_KINDS);
    }
    return { market, festival, week };
}

// --- Reisende Händler: Route und Fahrplan als Funktion, kein gespeicherter Zustand --------------------------------------
function routeOf(seed, merchant, realm) {
    const towns = [...REALMS[realm]].map((t) => t.split(':')[0]);
    // seeded Permutation (Fisher-Yates mit Hashes)
    for (let i = towns.length - 1; i > 0; i--) {
        const j = Math.floor(u(`${seed}|${merchant}|perm|${i}|x`) * (i + 1));
        [towns[i], towns[j]] = [towns[j], towns[i]];
    }
    return towns.map((t, i) => ({ town: t, stay: 1 + Math.floor(u(`${seed}|${merchant}|stay|${i}|x`) * 2), leg: 1 + Math.floor(u(`${seed}|${merchant}|leg|${i}|x`) * 3) }));
}
export function merchantAt(seed, merchant, realm, day) {
    const route = routeOf(seed, merchant, realm);
    const loop = route.reduce((a, r) => a + r.stay + r.leg, 0);
    const offset = Math.floor(u(`${seed}|${merchant}|offset|x`) * loop);
    let t = (day + offset) % loop;
    for (const [i, r] of route.entries()) {
        if (t < r.stay) return { at: r.town, visit: Math.floor((day + offset) / loop) * route.length + i };
        t -= r.stay;
        if (t < r.leg) return { at: null, between: [r.town, route[(i + 1) % route.length].town] };
        t -= r.leg;
    }
    throw new Error('unreachable');
}
const MERCHANTS = [['caravan.amberline', 'valedorn'], ['pedlar.wren', 'valedorn'], ['caravan.saltroad', 'caelreth'], ['pedlar.oddment', 'caelreth'], ['caravan.ironwain', 'duskreach'], ['pedlar.thimble', 'duskreach']];
// Sortiment je Besuch (erst bei tatsächlicher Begegnung als Angebot gebucht, hier nur der Angebotsrahmen)
const SPECIALTIES = ['E-rank fine weapon', 'rare reagents', 'foreign maps (one reported place)', 'curios of a far realm', 'a manual of an uncommon technique', 'healing draughts of fine quality'];
const stockOf = (seed, merchant, visit) => [0, 1].map((i) => pick(`${seed}|${merchant}|stock|${visit}|${i}|x`, SPECIALTIES));

// --- Eigenschaften prüfen --------------------------------------------------------------------------------------------
const out = { annahmen: { MARKETS_PER_WEEK, FESTIVALS_PER_60, merchants: MERCHANTS.length, takt: '≈ 100 Nachrichten je Spieltag (G01)' } };
// (1) Determinismus und Zustandsfreiheit: zwei Berechnungen in verschiedener Reihenfolge sind identisch
const a = [], b = [];
for (let d = 0; d < 120; d++) for (const [m, r] of MERCHANTS) a.push(JSON.stringify(merchantAt(SEED, m, r, d)));
for (let d = 119; d >= 0; d--) for (const [m, r] of [...MERCHANTS].reverse()) b.push(JSON.stringify(merchantAt(SEED, m, r, d)));
out.determinismus = a.slice().sort().join() === b.slice().sort().join() && a.length === 720;
// (2) Plausibilität: nie an zwei Orten zugleich (trivial), jede Ankunft folgt einer Etappe ≥ 1 Tag
let legsOk = true;
for (const [m, r] of MERCHANTS) {
    let last = null;
    for (let d = 0; d < 365; d++) {
        const p = merchantAt(SEED, m, r, d);
        if (p.at && last && last !== p.at) legsOk = false; // direkter Ortswechsel ohne Reisetag
        last = p.at;
    }
}
out.etappen_plausibel = legsOk;
// (3) Häufigkeiten je Siedlung über 360 Tage
const freq = {};
for (const town of TOWNS) {
    let market = 0, fest = 0, merchant = 0, any = 0;
    for (let d = 0; d < 360; d++) {
        const x = dayOf(SEED, town, d);
        const m = MERCHANTS.some(([id, r]) => merchantAt(SEED, id, r, d).at === town);
        market += x.market; fest += !!x.festival; merchant += m; any += x.market || !!x.festival || m;
    }
    freq[town] = { groesse: SIZE[town], markttage: pct(market / 360, 0), festtage: pct(fest / 360, 0), haendler_da: pct(merchant / 360, 0), irgendetwas: pct(any / 360, 0) };
}
out.haeufigkeit_je_siedlung = freq;
// (4) Was ein Spieler tatsächlich sieht: Profile × Kampagnenlänge (Spieltage), 300 Kampagnen je Fall
const PROFILES = {
    sesshaft: (k, d) => [TOWNS[0]],                                                           // jeden Tag in der Startstadt
    pendler: (k, d) => [TOWNS[0], ...(d % 3 === 2 ? [TOWNS[2 + Math.floor(u(`${k}|p|${d}`) * 3)]] : [])],
    reisender: (k, d) => [TOWNS[Math.floor(u(`${k}|r|${Math.floor(d / 2)}`) * TOWNS.length)]], // alle zwei Tage anderswo
};
out.sichtbarkeit = {};
for (const [name, where] of Object.entries(PROFILES)) {
    for (const days of [1, 3, 10, 30]) {
        let seenMarket = 0, seenFest = 0, seenMerchant = 0, sameMerchantTwice = 0;
        for (let k = 0; k < 300; k++) {
            const seed = `${SEED}${k}`;
            const start = Math.floor(u(`${seed}|start`) * 300);
            let m = false, f = false, h = false;
            const met = {};
            for (let d = start; d < start + days; d++) {
                for (const town of where(seed, d)) {
                    const x = dayOf(seed, town, d);
                    m ||= x.market; f ||= !!x.festival;
                    for (const [id, r] of MERCHANTS) if (merchantAt(seed, id, r, d).at === town) { h = true; met[id] = (met[id] || new Set()).add(merchantAt(seed, id, r, d).visit); }
                }
            }
            seenMarket += m; seenFest += f; seenMerchant += h;
            sameMerchantTwice += Object.values(met).some((s) => s.size >= 2);
        }
        out.sichtbarkeit[`${name}_${days}d`] = { markttag: pct(seenMarket / 300, 0), fest: pct(seenFest / 300, 0), haendler: pct(seenMerchant / 300, 0), haendler_wiedergesehen: pct(sameMerchantTwice / 300, 0) };
    }
}
// (5) Tokenkosten der Zeilen, die der Narrator bei Anwesenheit erhielte (nur am Ort, nur am Tag)
const lines = {
    kalender: 'TODAY IN ALDERWATCH — market day: the square is full of stalls and farmers\' carts (ambient; no merchant, ware or price is booked until he deals with one).',
    fest: 'TODAY IN ALDERWATCH — lantern night: the streets fill with lanterns and music in the evening (ambient; people and offers become real only when he engages).',
    haendler: 'PASSING THROUGH — the Amberline caravan stands at the east gate until tomorrow; known for foreign maps and rare reagents (its wares become offers only when he trades).',
};
out.token = Object.fromEntries(Object.entries(lines).map(([k, v]) => [k, estimateTokens(v)]));
out.beispiel_sortiment = MERCHANTS.slice(0, 2).map(([id, r]) => ({ id, route: routeOf(SEED, id, r).map((x) => x.town), tag10: merchantAt(SEED, id, r, 10), sortiment_besuch0: stockOf(SEED, id, 0) }));
console.log(JSON.stringify(out, null, 1));
