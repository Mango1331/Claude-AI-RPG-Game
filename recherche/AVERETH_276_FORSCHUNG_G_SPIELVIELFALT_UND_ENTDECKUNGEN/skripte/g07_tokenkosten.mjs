// Forschung G · Prototyp G07 – Tokenkosten möglicher neuer Kontextzeilen (Schätzer der Engine: util.js estimateTokens).
// Jede Zeile erscheint nur, wenn ihr Anlass am Ort/im Zug tatsächlich besteht (kein Dauerblock). Zum Vergleich die von
// Forschung B gemessenen Bestandszeilen (WORLD ENVELOPE 47–57, offene Szenenzeile 92–107, Reisezeile 110 Token).
import { engine } from './g_lib.mjs';

const { estimateTokens } = await engine('src/util.js');
const lines = {
    weltanker_hinweis: 'NEARBY, UNSEEN — the old drovers say a cairn-ringed hollow lies off the north track of Thornfell Woods (rumour; what is there is not established until he goes and looks).',
    weltanker_vor_ort: 'HERE, NOT YET FOUND — this place holds something out of the ordinary (an engine fact: a hidden barrow entrance under the cairns). Show only what he could notice; it is found by searching or a fitting action, never handed to him.',
    seltener_bewohner: 'POPULATION NOTE — this herd of red boar is led by an exceptional old tusker (engine profile: elite, level 9); visible signs: huge tracks, gouged trunks. Warn by signs; it fights only by the usual rules.',
    zyklusmerkmal_dungeon: 'THIS CYCLE — on level 1 the remains of the Lantern Five lie in the second gallery (engine fact: one fine F-rank shield and 18 cp; who fell here is unknown).',
    kalender: 'TODAY IN ALDERWATCH — market day: the square is full of stalls and farmers\' carts (ambient; no merchant, ware or price is booked until he deals with one).',
    reisender_haendler: 'PASSING THROUGH — the Amberline caravan stands at the east gate until tomorrow; known for foreign maps and rare reagents (its wares become offers only when he trades).',
    meisterlehrer: 'TEACHER OF NOTE — Sister Ilse of the Alderwatch temple can teach a warding technique of E rank (engine-verified discipline: ward); she teaches only those who earn her trust (her condition, stated in play).',
    unikat_karte: 'Chitin Buckler of the Glimmer Queen · superior F-rank shield · DEF 5 MDEF 4 · trait: resist magical 5 % (made by Harl the smith from the Queen\'s trophy)',
    persoenliches_vorhaben: 'HIS OWN AIM (set by the player) — find out what became of the Lantern Five (open; no reward is promised by anyone).',
};
const out = Object.fromEntries(Object.entries(lines).map(([k, v]) => [k, { token: estimateTokens(v), zeichen: v.length }]));
out._summe_falls_alle_zugleich = Object.values(out).reduce((a, x) => a + x.token, 0);
out._lesart = 'Einzeln 27–54 Token, nur bei tatsächlichem Anlass; selbst alle neun zugleich (praktisch ausgeschlossen) kosteten rund 360 Token. Kein zusätzlicher Modellaufruf.';
console.log(JSON.stringify(out, null, 1));
