// Forschung G · Prototyp G02 – Wie selten ist „selten“? Vier Modelle für besondere Begegnungen/Entdeckungen im Vergleich.
// Isolierte Monte-Carlo-Simulation (deterministische Hashes der Engine, kein Produktcode verändert, keine Modellaufrufe).
//
// Takt aus den Belegen: persönliche Läufe ≈ 100 Nachrichten je Spieltag (G01: 733 Nachrichten, 6,85 Spieltage),
// ≈ 0,19 PULSE-Würfe je Nachricht (G01/B §4) und 2,4–4,1 offene Fenster je Spieltag (Forschung B §9.2, .276-Formel).
// Einheit hier: je 100 Nachrichten (≈ eine lange Sitzung ≈ ein Spieltag).
//
// Modelle (keins fügt einen zweiten PULSE-Wurf hinzu – ENT-14/ENT-44/ENT-68):
//   A5 / A10  Spielart im offenen Fenster: q = 5 % bzw. 10 % der offenen Fenster sind eine „besondere“ Spielart
//             (Auswahl aus dem Schlüssel des bereits geöffneten Fensters, WELT-20)
//   B         wie A, aber mit Dürreschutz: q steigt je gewöhnlichem offenen Fenster um 2 Punkte (Start 2 %, Kappe 20 %)
//   C         weltverankert: jede Region (Habitat, Wegstück, Dungeonebene) trägt mit r = 25 % eine feste Besonderheit
//             (Seed+Region). Gefunden wird sie nur durch Anwesenheit mit Erkundung (f = 60 % je Besuch, bis gefunden);
//             keine Erneuerung im Simulationszeitraum
//   D         C + Vorschattung: ein offenes Spur-/Seltsames-Fenster (40 %) verweist mit h = 30 % auf eine noch unentdeckte
//             Besonderheit einer Nachbarregion (WELT-19); der Spieler folgt mit 40 % und findet sie dort mit f
// Profile je 100 Nachrichten: offene Fenster und besuchte neue/alte Regionen; „Farmer“ wartet/rastet in einer Region.
import { hasher, pct, round, mean, quantile } from './g_lib.mjs';

const { u } = await hasher();
const PROFILES = {
    gilde: { windows: 2.4, newRegions: 1.5, oldRegions: 1.0 },
    erkunder: { windows: 2.4, newRegions: 3.0, oldRegions: 0.5 },
    dungeongaenger: { windows: 4.1, newRegions: 0.5, oldRegions: 1.5 },
    farmer: { windows: 10.0, newRegions: 0.0, oldRegions: 0.0, farm: true },
};
const MODELS = ['A5', 'A10', 'B', 'C', 'D'];
const RUNS = 400;
const BLOCKS = 10; // 10 × 100 Nachrichten ≈ 10 Spieltage

// Poisson-Ziehung aus Hashes (Knuth), deterministisch je Schlüssel
function poisson(key, lambda) {
    const L = Math.exp(-lambda);
    let k = 0, p = 1;
    do { k++; p *= u(`${key}|${k}`); } while (p > L && k < 60);
    return k - 1;
}

function simulate(model, profile, run) {
    const P = PROFILES[profile];
    const found = new Set();
    const anchored = (region) => u(`anchor|${run}|${region}`) < 0.25;
    let regionsSeen = P.farm ? 1 : 0; // der Farmer startet in einer bekannten Region
    let pity = 0.02;
    const perBlock = [];
    let lastSpecialMsg = 0, longestDry = 0;
    for (let b = 0; b < BLOCKS; b++) {
        let specials = 0;
        const k = `${model}|${profile}|${run}|${b}`;
        const windows = poisson(`${k}|w`, P.windows);
        const newR = poisson(`${k}|n`, P.newRegions);
        const oldR = P.farm ? 0 : poisson(`${k}|o`, P.oldRegions);
        const visits = [];
        for (let i = 0; i < newR; i++) visits.push(regionsSeen++);
        for (let i = 0; i < oldR && regionsSeen > 0; i++) visits.push(Math.floor(u(`${k}|old|${i}`) * regionsSeen));
        if (P.farm) visits.push(0, 0, 0, 0); // bleibt am selben Ort und sucht dort wiederholt
        const events = []; // [Nachricht im Block, Art]
        for (let w = 0; w < windows; w++) events.push([Math.floor(u(`${k}|wm|${w}`) * 100), 'w', w]);
        visits.forEach((r, i) => events.push([Math.floor(u(`${k}|vm|${i}`) * 100), 'v', r]));
        events.sort((a, c) => a[0] - c[0]);
        for (const [m, kind, x] of events) {
            let hit = false;
            if (kind === 'w' && (model === 'A5' || model === 'A10')) hit = u(`${k}|q|${x}`) < (model === 'A5' ? 0.05 : 0.10);
            if (kind === 'w' && model === 'B') { hit = u(`${k}|q|${x}`) < pity; pity = hit ? 0.02 : Math.min(0.20, pity + 0.02); }
            if (kind === 'v' && (model === 'C' || model === 'D') && anchored(x) && !found.has(x) && u(`${k}|f|${m}|${x}`) < 0.6) { found.add(x); hit = true; }
            if (kind === 'w' && model === 'D' && u(`${k}|trace|${x}`) < 0.4 && u(`${k}|h|${x}`) < 0.3) {
                // Hinweis auf eine unentdeckte verankerte Nachbarregion (nur wenn es sie gibt); Spieler folgt mit 40 %
                const target = regionsSeen; // die nächste noch nicht besuchte Region
                if (anchored(target) && !found.has(target) && u(`${k}|follow|${x}`) < 0.4) {
                    regionsSeen++;
                    if (u(`${k}|ff|${x}`) < 0.6) { found.add(target); hit = true; }
                }
            }
            if (hit) {
                specials++;
                const at = b * 100 + m;
                longestDry = Math.max(longestDry, at - lastSpecialMsg);
                lastSpecialMsg = at;
            }
        }
        perBlock.push(specials);
    }
    longestDry = Math.max(longestDry, BLOCKS * 100 - lastSpecialMsg);
    return { perBlock, longestDry, total: perBlock.reduce((a, c) => a + c, 0) };
}

const result = { annahmen: { PROFILES, RUNS, BLOCKS, einheit: 'je 100 Nachrichten ≈ 1 Spieltag (G01)' }, tabelle: [] };
for (const model of MODELS) {
    for (const profile of Object.keys(PROFILES)) {
        const runs = Array.from({ length: RUNS }, (_, r) => simulate(model, profile, r));
        const first = runs.map((r) => r.perBlock[0]);
        const three = runs.map((r) => r.perBlock[0] + r.perBlock[1] + r.perBlock[2]);
        result.tabelle.push({
            modell: model, profil: profile,
            je_100_nachrichten: round(mean(runs.map((r) => r.total / BLOCKS))),
            keine_in_100: pct(first.filter((x) => x === 0).length / RUNS, 0),
            keine_in_300: pct(three.filter((x) => x === 0).length / RUNS, 0),
            laengste_duerre_median: quantile(runs.map((r) => r.longestDry), 0.5),
            laengste_duerre_p95: quantile(runs.map((r) => r.longestDry), 0.95),
            spaete_bloecke_6_10: round(mean(runs.map((r) => r.perBlock.slice(5).reduce((a, c) => a + c, 0) / 5))),
        });
    }
}
// Farmhebel: Besonderheiten des Farmers je 100 Nachrichten relativ zum Gildenspieler
for (const model of MODELS) {
    const g = result.tabelle.find((x) => x.modell === model && x.profil === 'gilde').je_100_nachrichten;
    const f = result.tabelle.find((x) => x.modell === model && x.profil === 'farmer').je_100_nachrichten;
    (result.farmhebel ||= {})[model] = g ? round(f / g) : null;
}
console.log(JSON.stringify(result, null, 1));
