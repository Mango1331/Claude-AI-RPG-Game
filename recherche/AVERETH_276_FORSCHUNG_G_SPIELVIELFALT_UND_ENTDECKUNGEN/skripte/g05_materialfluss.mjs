// Forschung G · Prototyp G05 – Materialfluss und mögliche Verwendung (HANDEL-08, HANDEL-09/W6, MON-06).
// Frage: Wie viel Material und welcher Wert fallen bei heutigen Inhalten je Dungeonräumung bzw. Jagd an, und wie müsste
// eine freiwillige Anfertigung (Material + Lohn → Stück mit Herkunft) bemessen sein, damit Material Bedeutung bekommt,
// ohne Geldquelle, Pflichtgrind oder Wirtschaftsbruch zu werden?
// Methode: Erwartungswerte aus den echten Beutetabellen (monsters.json loot.anchors, special) und den mit der .276-
// Funktion establishEvents etablierten Inhalts-Dungeons; Mengen = Mittel der gezogenen Spannen. Anfertigungsrezepte sind
// Prototyp (keine Produktregel).
import { content, engine, round } from './g_lib.mjs';

const c = await content();
const { establishEvents } = await engine('src/v4/living.js');
const T = c.monsters.loot;
const avg = ([a, b]) => (a + b) / 2;
const RANKS = ['F', 'E', 'D'];
const val = (base, rank) => base * T.rank_value_factor ** RANKS.indexOf(rank);

function materialsOf(anchor, rank, count, describesOrgan = false) {
    const spec = T.anchors[anchor];
    const mats = Array.isArray(spec) ? spec : spec?.materials || [];
    const out = [];
    for (const m of mats) {
        if (m.only_if && !describesOrgan) continue;
        out.push({ key: m.key, qty: round(avg(m.qty) * count), cp: round(avg(m.qty) * count * val(m.value_cp, rank)) });
    }
    if (spec && !Array.isArray(spec) && spec.humanoid) out.push({ key: 'purse', qty: count, cp: round(avg(spec.purse_cp || [0, 0]) * count) });
    return out;
}

const out = { dungeons: [], jagden: [], einordnung: {} };
for (const d of c.dungeons.values()) {
    const state = { rng: { seed: 1 }, turn: 1, clock: { minute: 540 }, dungeons: {}, places: { [d.id]: { id: d.id, name: d.name, kind: 'site', dungeon: { real: true, theme: d.theme, rank: d.rank, levels: d.levels, control: d.control, hidden: [] } } } };
    const x = establishEvents(state, c, d.id)[0].d.dungeon;
    for (const [n, f] of Object.entries(x.floors)) {
        const rank = f.rank.min;
        let mats = [];
        for (const s of f.slots) {
            const count = s.role === 'minion' ? avg(s.count || [1, 2]) : 1;
            // Organ nur mit Beleg (A1): Kristall-/Mineralwörter der Inhaltsarten zählen als Beleg für Kerne
            const organ = /crystal|mineral|quartz/.test(JSON.stringify(s.species));
            mats.push(...materialsOf(s.anchor, rank, count, organ));
        }
        const res = (d.living?.resources || []).filter((r) => r.floor === Number(n)).map((r) => ({ key: r.id, qty: r.qty, cp: r.qty * r.value_cp }));
        mats.push(...res);
        const total = round(mats.reduce((a, m) => a + m.cp, 0));
        out.dungeons.push({ dungeon: d.id, ebene: n, rang: rank, materialien: mats, wert_cp: total });
    }
}
// Typische Boardjagden (Einzeltier/Rudel), F
for (const [name, anchor, count, rank] of [['Wolfsrudel (3)', 'wolf', 3, 'F'], ['Wildschwein (1)', 'boar', 1, 'F'], ['Bär (1)', 'bear', 1, 'F'], ['Riesenkäfer (2)', 'arthropod', 2, 'F'], ['Wolfsrudel E (3)', 'wolf', 3, 'E']]) {
    const mats = materialsOf(anchor, rank, count);
    out.jagden.push({ jagd: name, materialien: mats, wert_cp: round(mats.reduce((a, m) => a + m.cp, 0)) });
}
const prices = c.gear.instances.weapon_prices.F;
out.einordnung = {
    waffenpreise_F: prices,
    sonderbelohnung: { trophaee_material_cp: T.special.material_cp, boss_trophaee_cp: T.special.boss_trophy_cp },
    auftrag_F_solo_cp: { 'L4–7': 162, 'L12–14': 547 },
    lesart: 'Materialwert je Räumung liegt bei wenigen Dutzend Kupfer, also bei einem Bruchteil eines Auftrags oder einer feinen Waffe (140 cp). Als Ware sind F-Materialien nahezu bedeutungslos; ihre Spielwirkung kann nur aus Verwendung entstehen.',
};
// Anfertigungsmodell: Rezept = Material einer Art (Menge q) + Lohn L; Ergebnis = Stück mit Herkunft (G06-Merkmal bei Trophäe)
const recipes = [
    { name: 'feines Stück aus Körpermaterial (z. B. Chitinschild)', material: 'chitin', q: 8, lohn: 60, ergebnis: 'fine', kaufpreis: prices.fine },
    { name: 'überlegenes Stück aus Körpermaterial + Kristall', material: 'chitin+vein', q: 12, lohn: 140, ergebnis: 'superior', kaufpreis: prices.superior },
    { name: 'Unikat aus Erstsieg-Trophäe (+1 Merkmal nach G06)', material: 'trophy', q: 1, lohn: 120, ergebnis: 'superior + Merkmal', kaufpreis: null },
];
const glimmer = out.dungeons.find((x) => x.dungeon === 'loc.glimmerdeep_grotto');
const chitinPerClear = glimmer.materialien.filter((m) => m.key === 'chitin').reduce((a, m) => a + m.qty, 0);
out.anfertigung = recipes.map((r) => ({ ...r,
    raeumungen_glimmerdeep_bis_material: r.material.startsWith('chitin') ? round(r.q / chitinPerClear, 1) : 'eine je Boss-/Guardian-Erstsieg (begrenzt durch Weltinhalt)',
    ersparnis_gegen_kauf_cp: r.kaufpreis ? r.kaufpreis - r.lohn : null,
    entgangener_verkaufserloes_cp: r.material.startsWith('chitin') ? r.q * val(3, 'F') : T.special.boss_trophy_cp }));
out.anzahl_unikat_trophaeen_heute = {
    begruendung: 'Erstsieg je Dungeon+Ebene+Rolle: Mossback (Chief, Shaman), Glimmerdeep (Queen), Old Crown (Warden, Ossuary Lord)',
    hoechstens: 5,
    lesart: 'Unikate aus Erstsieg-Trophäen sind durch den Weltinhalt begrenzt und nicht farmbar; jeder neue Dungeon oder jedes außergewöhnliche Individuum erweitert den Vorrat.',
};
console.log(JSON.stringify(out, null, 1));
