// Fachplan G · Prototyp FG01 – Stabile Identität: Wie viele außergewöhnliche Populationsindividuen entstehen, wenn
// Boards und Erzählung laufend neue Jagdgebiete anlegen, umbenennen oder aufteilen? (GPT-G-01, G1, G3)
//
// Heute legt jedes gelesene Gildenboard bis zu vier Habitate mit Population an (guild.js bookBoard, place.created mit
// population; Forschung G G01: 84 Orte in 17 kurzen Läufen, großteils Boardhabitate). Verglichen werden drei Bindungen:
//   O  Chance je Ort       – jede neu angelegte Population hat p = 10 % ein Individuum (naiv)
//   A  Chance je Artschlüssel – hash(Reich, Körperplan, Artkopf) < p (Umbenennen hilft nicht, neue Artnamen schon)
//   V  Reichsvorrat         – je Reich ein fester Vorrat von K = 3 Individuen (Seed), zugeordnet der ersten neu
//                              etablierten Population passenden Körperplans; nie mehr als K
// Profile: normal (1 Board/Tag), eifrig (3 Boards/Tag in drei Städten), Erfinder (Board + je Tag 2 erzählte neue
// Habitate mit frischen Artnamen). Zeitraum 30 Spieltage, 300 Kampagnen je Fall.
import { hasher, mean, round } from './fg_lib.mjs';

const { u, pick } = await hasher();
const PLANS = ['wolf', 'boar', 'bear', 'deer', 'serpent', 'raptor', 'arthropod', 'feline', 'rat'];
const SPECIES = { wolf: ['grey wolf', 'timber wolf', 'moor wolf'], boar: ['red boar', 'wild boar', 'tusker'], bear: ['brown bear', 'cave bear'], deer: ['red deer', 'roe deer'],
    serpent: ['grass snake', 'marsh adder'], raptor: ['hill hawk', 'carrion kite'], arthropod: ['giant beetle', 'cave spider'], feline: ['lynx', 'moor cat'], rat: ['giant rat', 'sewer rat'] };
const P = 0.10, K = 3, DAYS = 30, RUNS = 300;

function pool(seed, realm) {
    return Array.from({ length: K }, (_, i) => ({ id: `${realm}.special.${i}`, plan: pick(`${seed}|${realm}|pool|${i}|plan`, PLANS) }));
}

function campaign(profile, seed) {
    const realm = 'realm.duskreach';
    const pops = []; // {id, plan, species}
    let n = 0;
    const add = (plan, species) => pops.push({ id: `p${n++}`, plan, species });
    for (let d = 0; d < DAYS; d++) {
        const boards = profile === 'eifrig' ? 3 : 1;
        for (let b = 0; b < boards; b++) for (let h = 0; h < 4; h++) {
            // ein Board nennt oft bekannte Gebiete wieder; neue Habitate nur, wenn keines passt (habitatPlace)
            if (u(`${seed}|${d}|${b}|${h}|new`) < 0.45) {
                const plan = pick(`${seed}|${d}|${b}|${h}|plan`, PLANS);
                add(plan, pick(`${seed}|${d}|${b}|${h}|sp`, SPECIES[plan]));
            }
        }
        if (profile === 'erfinder') for (let k = 0; k < 2; k++) {
            const plan = pick(`${seed}|${d}|inv|${k}|plan`, PLANS);
            add(plan, `${pick(`${seed}|${d}|inv|${k}|adj`, ['ashen', 'pale', 'iron', 'mossy', 'black', 'river', 'thorn', 'dusk'])} ${pick(`${seed}|${d}|inv|${k}|sp`, SPECIES[plan])}`);
        }
    }
    // O: Chance je Ort
    const perPlace = pops.filter((p) => u(`${seed}|${realm}|${p.id}|special`) < P).length;
    // A: Chance je Artschlüssel (Körperplan + Artkopf = letztes Wort), mehrfach gleiche Schlüssel zählen einmal
    const keys = new Set(pops.map((p) => `${p.plan}|${p.species.split(' ').at(-1)}|${p.species}`));
    const perKey = [...keys].filter((k) => u(`${seed}|${realm}|${k}|special`) < P).length;
    // V: Vorrat, erste passende Population in Ereignisreihenfolge
    const taken = new Set();
    let assigned = 0;
    for (const s of pool(seed, realm)) {
        const host = pops.find((p) => p.plan === s.plan && !taken.has(p.id));
        if (host) { taken.add(host.id); assigned++; }
    }
    return { populations: pops.length, perPlace, perKey, pool: assigned };
}

const out = { annahmen: { P, K, DAYS, RUNS, PLANS }, ergebnis: {} };
for (const profile of ['normal', 'eifrig', 'erfinder']) {
    const runs = Array.from({ length: RUNS }, (_, r) => campaign(profile, `s${r}`));
    out.ergebnis[profile] = {
        populationen: round(mean(runs.map((x) => x.populations)), 1),
        O_je_ort: round(mean(runs.map((x) => x.perPlace))),
        A_je_artschluessel: round(mean(runs.map((x) => x.perKey))),
        V_reichsvorrat: round(mean(runs.map((x) => x.pool))),
        V_maximum: Math.max(...runs.map((x) => x.pool)),
    };
}
// Revisionsprobe: dieselbe Kampagne, die erste Population mit passendem Körperplan wird durch Revision entfernt
const rev = (() => {
    const seed = 's7', realm = 'realm.duskreach';
    const pl = pool(seed, realm)[0].plan;
    const pops = [{ id: 'a', plan: pl }, { id: 'b', plan: 'rat' }, { id: 'c', plan: pl }];
    const assign = (list) => list.find((p) => p.plan === pl)?.id || null;
    return { vorher: assign(pops), nach_revision_von_a: assign(pops.filter((p) => p.id !== 'a')), anzahl_bleibt: 1 };
})();
out.revisionsprobe = rev;
out.lesart = [
    'O wächst linear mit jeder neu angelegten Population: wer mehr Boards liest oder mehr Gebiete erzählt, erhält mehr Besonderheiten (Verstoß gegen GPT-G-01).',
    'A hält Umbenennen und Aufteilen stabil, öffnet aber mit jedem neu erfundenen Artnamen eine neue Chance.',
    'V bleibt bei höchstens K je Reich, unabhängig von Boardzahl, Umbenennen oder Erfinden; eine Revision kann die Zuordnung nur verschieben, nicht vermehren.',
];
console.log(JSON.stringify(out, null, 1));
