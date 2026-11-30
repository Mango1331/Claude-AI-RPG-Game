// Forschung G · Prototyp G04 – Seltene Zyklusmerkmale der Living Dungeons (QUEST-04, MON-06, WELT-16).
// Frage: Wie viel Abwechslung und wie viel zusätzlicher Wert entsteht, wenn ein Dungeonzyklus mit kleiner Chance EIN
// Merkmal trägt (seltener Bewohner, reiche Ader, gefallene Gesellschaft, Hort) – fest je Seed+Dungeon+Zyklus, also weder
// durch Swipe noch durch erneutes Betreten desselben Zyklus neu gewürfelt? Kanon §7 bleibt: keine Seitenkammern, keine
// neuen Abschnitte; jedes Merkmal liegt in einem vorhandenen Slot/Abschnitt bzw. in der vorhandenen Ressource.
// Methode: Die drei Inhalts-Dungeons werden mit der echten .276-Funktion establishEvents (living.js) etabliert; ihre
// Ebenen, Slots, Spannen und Resetdauern sind also die des Produkts. Die Merkmalsableitung ist Prototyp.
import { content, engine, hasher, pct, round, mean } from './g_lib.mjs';

const c = await content();
const { establishEvents } = await engine('src/v4/living.js');
const { u, pick } = await hasher();
const SEED = 2636968305;

const loreDungeons = [...c.dungeons.values()];
const established = [];
for (const d of loreDungeons) {
    const state = { rng: { seed: SEED }, turn: 1, clock: { minute: 540 }, dungeons: {},
        places: { [d.id]: { id: d.id, name: d.name, kind: 'site', realm: null, near: d.near, dungeon: { real: true, theme: d.theme, rank: d.rank, levels: d.levels, control: d.control, hidden: [] } } } };
    const ev = establishEvents(state, c, d.id);
    if (ev[0]?.d?.dungeon) established.push(ev[0].d.dungeon);
}

// Merkmale je Zyklus (höchstens eines), Wahrscheinlichkeiten sind Prototypwerte, keine Balance
const FEATURES = [
    ['none', 0.70],
    ['seltener_bewohner', 0.12],   // ein Minion-Slot dieses Zyklus ist ein außergewöhnliches Individuum (type elite, Guard-Spanne)
    ['reiche_ader', 0.08],         // vorhandene Ressource doppelt bzw. ein seltener Materialfund im Abschnitt einer Begegnung
    ['gefallene_gesellschaft', 0.06], // Überreste einer der etablierten Gesellschaften: ein gutes Stück + Thread „wer waren sie?“
    ['hort', 0.04],                // der Boss/Guardian hütet einen Hort: Sonderbelohnung nach Erstsieg-Tabelle statt Wiederholung
];
function featureOf(root, cycle) {
    let x = u(`${SEED}|${root}|c${cycle}|feature|x`);
    for (const [f, p] of FEATURES) { if (x < p) return f; x -= p; }
    return 'none';
}

// Wertansätze (Richtwerte des Inhalts: gear.json weapon_prices F, special_rewards, Materialwerte); keine Preise des Produkts
const cfg = c.monsters.loot.special;
const GEAR = { fine: 140, superior: 260, exceptional: 480 };
const potion = 30; // Größenordnung eines feinen F-Tranks (Richtwert 24 cp × Qualität)
function evTier(rule) {
    const q = rule.quality || {};
    const qsum = Object.values(q).reduce((a, b) => a + b, 0) || 1;
    const gear = Object.entries(q).reduce((a, [k, w]) => a + (GEAR[k] || 0) * w / qsum, 0);
    const t = rule.types; const tsum = Object.values(t).reduce((a, b) => a + b, 0);
    const typeValue = ((t.gear || 0) * gear + (t.potions || 0) * 2 * potion + (t.material || 0) * cfg.material_cp) / tsum;
    return rule.chance * ((1 - (rule.stone || 0)) * typeValue + (rule.stone || 0) * 400);
}
const value = {
    elite_wiederholt: round(evTier(cfg.tiers.elite.repeat)),
    guardian_wiederholt: round(evTier(cfg.tiers.guardian.repeat)), guardian_erst: round(evTier(cfg.tiers.guardian.first)),
    boss_wiederholt: round(evTier(cfg.tiers.boss.repeat)), boss_erst: round(evTier(cfg.tiers.boss.first)),
};
const featureValue = {
    none: 0,
    seltener_bewohner: value.elite_wiederholt, // zusätzlicher Elitekampf: Elite-Sonderbelohnung (25 %), dazu mehr XP/Risiko
    reiche_ader: 25,                           // doppelte Ader bzw. ein seltenes Material im F-Wertbereich
    gefallene_gesellschaft: GEAR.fine + 20,    // ein feines Stück + Münzen; Thread als erzählerischer Mehrwert
    hort: value.boss_erst - value.boss_wiederholt,
};

const out = { version: 'Produktfunktion establishEvents .276 + Prototyp-Merkmale', dungeons: [], werte_cp: { sonderbelohnung_erwartung: value, merkmal_mehrwert: featureValue } };
for (const d of established) {
    out.dungeons.push({ id: d.id, reset_tage: d.reset_min / 1440, kapazitaet: d.capacity, gesellschaften: d.parties.map((p) => p.name),
        ebenen: Object.fromEntries(Object.entries(d.floors).map(([n, f]) => [n, { rang: f.rank, spannen: f.spans, slots: f.slots.map((s) => `${s.role}:${Array.isArray(s.species) ? s.species.join('/') : s.species}`) }])) });
}
// Verteilung über 1000 Zyklen je Dungeon
const dist = {};
for (const d of established) for (let cy = 1; cy <= 1000; cy++) { const f = featureOf(d.id, cy); dist[f] = (dist[f] || 0) + 1; }
out.verteilung_3000_zyklen = Object.fromEntries(Object.entries(dist).map(([k, v]) => [k, pct(v / 3000)]));
// Spielerprofile: Besuche je Zyklus (ein Besuch = ein Gang durch den Dungeon); Kampagnenlänge in Zyklen
const PROFILES = { stammgast: 1.0, gelegentlich: 0.5, farmer_mehrfach_je_zyklus: 3.0 };
out.profile = {};
for (const [name, perCycle] of Object.entries(PROFILES)) {
    for (const cycles of [1, 3, 10]) {
        const seen = [], valueSeen = [], features = [];
        for (let k = 0; k < 500; k++) {
            const d = established[k % established.length];
            const start = 1 + Math.floor(u(`${k}|start|x`) * 500);
            const met = new Set(); let v = 0;
            for (let cy = start; cy < start + cycles; cy++) {
                const visits = perCycle >= 1 ? perCycle : (u(`${k}|${cy}|visit|x`) < perCycle ? 1 : 0);
                if (!visits) continue;
                const f = featureOf(d.id, cy);
                if (f !== 'none' && !met.has(cy)) { met.add(cy); v += featureValue[f]; } // derselbe Zyklus zählt nur einmal
            }
            seen.push(met.size > 0); valueSeen.push(v); features.push(met.size);
        }
        out.profile[`${name}_${cycles}_zyklen`] = { mindestens_ein_merkmal: pct(seen.filter(Boolean).length / 500, 0), merkmale_mittel: round(mean(features)), mehrwert_cp_je_zyklus: round(mean(valueSeen) / cycles) };
    }
}
// Einordnung gegen das gewöhnliche Einkommen (Forschung E, Beleg 05): Auftrag F L4–7 solo ≈ 162 cp, L12–14 ≈ 547 cp
out.einordnung = {
    erwarteter_mehrwert_je_zyklus_cp: round(FEATURES.reduce((a, [f, p]) => a + p * featureValue[f], 0)),
    vergleich: 'F-Auftrag solo L4–7 ≈ 162 cp, L12–14 ≈ 547 cp je Auftrag (Forschung E §8)',
    farmhebel: 'Merkmal hängt am Zyklus: mehrfaches Betreten desselben Zyklus liefert kein zweites Merkmal (Profil farmer = stammgast).',
};
console.log(JSON.stringify(out, null, 1));
