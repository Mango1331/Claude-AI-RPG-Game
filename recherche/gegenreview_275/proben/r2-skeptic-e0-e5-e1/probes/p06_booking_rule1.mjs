// Fachplan §4.4 booking rule 1 (re-derivation of the row classified "fehlerhaft"): an avoided trap is booked as soon
// as the reply confirms an arrival whose KNOWN WAY FROM THE STARTING PLACE contains the trap room.
// One GO (the combined way out, as the typed choice sends it) from part 4 to the hall; archived dice (d100 = 10: avoided).
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { foldChat, upTo, content, typed, planned, reply, outcomeOf, evs, FX, S1, S2, S3, S4, CATA, HALL, TOWN, QUEST, ENGINE } from './lib.mjs';
const DUN = await import(pathToFileURL(path.join(ENGINE, 'src/v4/dungeon.js')).href);
const ROAD = 'realm.valedorn_crown';
const arr = (seq, at) => ({ seq, type: 'arrive', at, with: null, forced_by: null });
const variants = [
    ['hall only', [HALL]], ['trap room part 2 only', [S2]], ['part 1 only', [S1]], ['gate only', [CATA]],
    ['town Alderwatch only', [TOWN]], ['town, then hall', [TOWN, HALL]], ['part 3, town, hall', [S3, TOWN, HALL]],
    ['road of the realm only', [ROAD]], ['part 3 only (before the trap)', [S3]],
];
console.log('engine:', ENGINE);
for (const [name, places] of variants) {
    const chat = upTo(48);
    await typed(chat, { id: 'sel-1', kind: 'go', move: 'go', to: HALL, label: "Hinaus und weiter: Adventurers' Guild hall, Alderwatch" });
    const o = outcomeOf(chat, 49);
    const k = o.conditionals.find((x) => x.kind === 'spring');
    const s0 = foldChat(chat).state;
    const last = places.at(-1);
    await reply(chat, 'He goes back the way he came.', { scene: 'here', expected: { 1: { arrived: last === HALL, at: last, with: null } }, deltas: places.map((p, i) => arr(i + 1, p)), memory: null });
    const s = foldChat(chat).state;
    // the plan's rule: the known way from the starting place to the confirmed place contains the trap room
    const planBooks = places.some((p) => p === S2 || (DUN.wayBetween(s0, S4, p).path || []).includes(S2));
    const booked = s.features['feat.1'].status === 'disabled' && !s.features['feat.1'].hidden;
    console.log(`${name.padEnd(34)} at=${String(s.scene.at).replace('loc.old_crown_catacombs', 'cata').padEnd(28)} trap booked=${String(booked).padEnd(5)} plan rule books=${String(planBooks).padEnd(5)} ${booked === planBooks ? 'same' : 'DIFFERENT'}  (roll ${k.record.roll}, success ${k.success}, passed ${!!k.passed}; rejected: ${evs(chat, 50, 'delta.rejected').map((e) => e.d.rule).join(',') || '-'})`);
}
