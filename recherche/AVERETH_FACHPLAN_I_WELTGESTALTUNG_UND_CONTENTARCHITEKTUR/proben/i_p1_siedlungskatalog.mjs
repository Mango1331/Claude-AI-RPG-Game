// Fachplan I · Probe P1 – O-G12-A: Wiederholungsrate eines kleinen Siedlungskatalogs und Lesart des Engine-Hashes.
// Aufruf: node i_p1_siedlungskatalog.mjs <pfad-zum-produktcheckout/avereth-engine>
// Liest nur hash32 aus src/util.js des angegebenen Checkouts. Keine Produktänderung, keine Netzwerkanfrage.
//
// Fragen:
//  F1  Wie oft teilen sich organisch entstandene Siedlungen desselben Reichs ein Merkmal (16er-Katalog je Feld),
//      wenn die Auswahl eine reine Funktion aus Seed + Orts-ID ist (keine Abhängigkeit von anderen Siedlungen)?
//  F2  Wie oft gleichen sich zwei Siedlungen in zwei von drei Feldern (wahrnehmbare "Dublette")?
//  F3  Ist die Lesart parseInt(hash32(key),16) % n gleichverteilt, wenn sich Schlüssel nur am Ende unterscheiden?
//      Vergleich: variable Stelle am Ende (key|feld) gegen festes Suffix hinter der variablen Stelle (TECH-18).
//  F4  Wie stark sinkt die Wiederholung, wenn die Auswahl nach Reich/Landschaft gewichtet wird (passende Einträge doppelt)?
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const root = process.argv[2];
if (!root) { console.error('Pfad zum avereth-engine-Checkout fehlt'); process.exit(2); }
const { hash32 } = await import(pathToFileURL(path.join(root, 'src/util.js')).href);

const N_CAT = 16;
const FIELDS = ['specialty', 'custom', 'landmark'];
const u = (key) => parseInt(hash32(key), 16) >>> 0;

// Lesart A: variable Stelle am Ende (riskant bei FNV-1a + Modulo kleiner Zahlen)
const pickA = (seed, id, field, n) => u(`${seed}|${id}|${field}`) % n;
// Lesart B: festes Suffix hinter der variablen Stelle
const pickB = (seed, id, field, n) => u(`${seed}|${id}|${field}|settlement-character`) % n;
// Lesart C: zusätzlich durch murmur-fmix gemischt (Variante, falls B nicht genügt)
function fmix(x) { x ^= x >>> 16; x = Math.imul(x, 0x85ebca6b) >>> 0; x ^= x >>> 13; x = Math.imul(x, 0xc2b2ae35) >>> 0; x ^= x >>> 16; return x >>> 0; }
const pickC = (seed, id, field, n) => fmix(u(`${seed}|${id}|${field}`)) % n;

// F3: Gleichverteilung über viele Schlüssel, die sich nur in einer laufenden Nummer am Ende unterscheiden
function chi2(picker) {
    const counts = new Array(N_CAT).fill(0);
    const K = 20000;
    for (let i = 0; i < K; i++) counts[picker(12345, `realm.duskreach.place_${i}`, 'specialty', N_CAT)]++;
    const exp = K / N_CAT;
    return { chi2: +counts.reduce((a, c) => a + (c - exp) ** 2 / exp, 0).toFixed(1), min: Math.min(...counts), max: Math.max(...counts) };
}
// zweite, härtere Probe: Seeds fortlaufend, gleiche ID
function chi2Seed(picker) {
    const counts = new Array(N_CAT).fill(0);
    const K = 20000;
    for (let s = 0; s < K; s++) counts[picker(s, 'realm.duskreach.millford', 'custom', N_CAT)]++;
    const exp = K / N_CAT;
    return { chi2: +counts.reduce((a, c) => a + (c - exp) ** 2 / exp, 0).toFixed(1), min: Math.min(...counts), max: Math.max(...counts) };
}

// Gewichtete Auswahl: Einträge mit passendem Tag zählen doppelt (F4)
function weightedPick(h, weights) {
    const total = weights.reduce((a, b) => a + b, 0);
    let r = h % total;
    for (let i = 0; i < weights.length; i++) { if (r < weights[i]) return i; r -= weights[i]; }
    return weights.length - 1;
}

// F1/F2/F4: Simulation je Kampagne: k organische Siedlungen in einem Reich
function simulate({ k, campaigns = 2000, weighted = false, picker = pickB }) {
    let pairsSharing = 0, pairsTotal = 0, nearDup = 0, campaignsWithNearDup = 0;
    const fieldShare = Object.fromEntries(FIELDS.map((f) => [f, 0]));
    // Gewichtung: je Feld 6 der 16 Einträge passen zum Reich/Landschaft (Gewicht 2), Rest 1
    const weights = Array.from({ length: N_CAT }, (_, i) => (i < 6 ? 2 : 1));
    for (let c = 0; c < campaigns; c++) {
        const seed = (c * 2654435761) >>> 0;
        const picks = [];
        for (let j = 0; j < k; j++) {
            const id = `realm.duskreach.organic_${c}_${j}`;
            picks.push(FIELDS.map((f) => weighted
                ? weightedPick(u(`${seed}|${id}|${f}|settlement-character`), weights)
                : picker(seed, id, f, N_CAT)));
        }
        let any = false;
        for (let a = 0; a < k; a++) for (let b = a + 1; b < k; b++) {
            pairsTotal++;
            let same = 0;
            FIELDS.forEach((f, i) => { if (picks[a][i] === picks[b][i]) { fieldShare[f]++; same++; } });
            if (same >= 1) pairsSharing++;
            if (same >= 2) { nearDup++; any = true; }
        }
        if (any) campaignsWithNearDup++;
    }
    return {
        k, weighted,
        paare_mit_mind_einem_gleichen_feld: +(pairsSharing / pairsTotal * 100).toFixed(1) + ' %',
        paare_mit_zwei_gleichen_feldern: +(nearDup / pairsTotal * 100).toFixed(2) + ' %',
        kampagnen_mit_mind_einer_dublette: +(campaignsWithNearDup / campaigns * 100).toFixed(1) + ' %',
        je_feld_gleich: Object.fromEntries(FIELDS.map((f) => [f, +(fieldShare[f] / pairsTotal * 100).toFixed(1) + ' %'])),
    };
}

// Variante D: Feldname als Präfix vor der variablen Stelle
const pickD = (seed, id, field, n) => u(`${field}|${seed}|${id}`) % n;
// Variante E: Katalog mit 17 statt 16 Einträgen (keine Zweierpotenz), Lesart B
const pickE = (seed, id, field, n) => u(`${seed}|${id}|${field}|settlement-character`) % (n + 1);
function simulateGeneric(picker, k, n = N_CAT, campaigns = 2000) {
    let pairs = 0, one = 0, two = 0, camp = 0; const corr = { sc: 0, s: 0 };
    for (let c = 0; c < campaigns; c++) {
        const seed = (c * 2654435761) >>> 0; const picks = [];
        for (let j = 0; j < k; j++) { const id = `realm.duskreach.organic_${c}_${j}`; picks.push(FIELDS.map((f) => picker(seed, id, f, n))); }
        let any = false;
        for (let a = 0; a < k; a++) for (let b = a + 1; b < k; b++) {
            pairs++; let same = 0; FIELDS.forEach((f, i) => { if (picks[a][i] === picks[b][i]) same++; });
            if (picks[a][0] === picks[b][0]) { corr.s++; if (picks[a][1] === picks[b][1]) corr.sc++; }
            if (same >= 1) one++; if (same >= 2) { two++; any = true; }
        }
        if (any) camp++;
    }
    return { k, paare_mind_ein_feld: +(one / pairs * 100).toFixed(1) + ' %', paare_zwei_felder: +(two / pairs * 100).toFixed(2) + ' %',
        kampagnen_mit_dublette: +(camp / campaigns * 100).toFixed(1) + ' %',
        P_custom_gleich_wenn_specialty_gleich: corr.s ? +(corr.sc / corr.s * 100).toFixed(1) + ' %' : 'n/a' };
}
const out = {
    probe: 'I-P1 Siedlungskatalog O-G12-A',
    katalog_groesse_je_feld: N_CAT,
    F3_gleichverteilung_ids: { A_variabel_am_ende: chi2(pickA), B_festes_suffix: chi2(pickB), C_fmix: chi2(pickC), kritisch_chi2_df15_p001: 30.6 },
    F3_gleichverteilung_seeds: { A_variabel_am_ende: chi2Seed(pickA), B_festes_suffix: chi2Seed(pickB), C_fmix: chi2Seed(pickC) },
    F1_F2_ungewichtet: [3, 6, 10, 15].map((k) => simulate({ k })),
    F1_F2_varianten: {
        A_variabel_am_ende: [6, 10, 15].map((k) => simulateGeneric(pickA, k)),
        B_festes_suffix: [6, 10, 15].map((k) => simulateGeneric(pickB, k)),
        C_fmix: [6, 10, 15].map((k) => simulateGeneric(pickC, k)),
        D_feldpraefix: [6, 10, 15].map((k) => simulateGeneric(pickD, k)),
        E_17_eintraege: [6, 10, 15].map((k) => simulateGeneric(pickE, k)),
        erwartung_unabhaengig_16: { paare_mind_ein_feld: '17.6 %', paare_zwei_felder: '1.1 %', P_custom_gleich_wenn_specialty_gleich: '6.3 %' },
    },
    F4_gewichtet_6_von_16_doppelt: [3, 6, 10, 15].map((k) => simulate({ k, weighted: true })),
};
console.log(JSON.stringify(out, null, 2));
