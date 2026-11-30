// The differential secrecy matrix: (real state) x (hidden-only mutation) -> visible differences in the place UI.
import { foldChat, fixtures, differential, uiSnapshot, ser, T, D, content } from './lib_ui.mjs';
import { MUTATIONS, moves } from './mutations.mjs';
const FX = fixtures();
const STATES = [
    ['U20@18 part1 frontier', FX.U20.chat, 19], ['U20@30 part2 (hidden trap in his own room)', FX.U20.chat, 31], ['U20@35 part3 frontier (trap behind him)', FX.U20.chat, 36],
    ['U20@40 part4 sealed end (trap on way out)', FX.U20.chat, 41], ['U20@48 part4 cleared (trap on the combined way out)', FX.U20.chat, 49], ['U20@52 part2 after the trap', FX.U20.chat, 53],
    ['s06 part1', FX.SC.s06_dungeon.chat, 27], ['s07@62 l1 end sealed', FX.SC.s07_kampf.chat, 63], ['s07@68 l2 part1', FX.SC.s07_kampf.chat, 69], ['s07@74 l2 end (last level)', FX.SC.s07_kampf.chat, 75],
    ['s01@44 Mossback part3', FX.SC.s01_stadt.chat, 45], ['s01@51 Mossback part4 end', FX.SC.s01_stadt.chat, 52], ['s01@64 Mossback gate', FX.SC.s01_stadt.chat, 65],
    ['s10@88 Catacombs gate', FX.SC.s10_charakter.chat, 89], ['s01@110 town Ashbridge', FX.SC.s01_stadt.chat, 111], ['s01@90 out (eel weirs)', FX.SC.s01_stadt.chat, 91],
    ['s05@24 on the way', FX.SC.s05_pulse_halt.chat, 25], ['s02 guild hall', FX.SC.s02_gildenbrett.chat, 15], ['s08 market stall', FX.SC.s08_handel.chat, 55], ['s09 east gate with party', FX.SC.s09_party.chat, 41],
];
const only = process.argv[2] || null;
let pairs = 0, clean = 0;
const leaks = [];
for (const [name, chat, n] of STATES) {
    const s = foldChat(chat, n).state;
    const muts = { ...MUTATIONS, ...moves(s) };
    for (const [m, fn] of Object.entries(muts)) {
        if (only && !m.startsWith(only)) continue;
        const r = differential(s, fn);
        if (r.skipped) continue;
        pairs++;
        if (!r.diffs.length) { clean++; continue; }
        leaks.push({ name, m, note: r.note, diffs: r.diffs });
    }
}
console.log(`pairs run: ${pairs}; identical: ${clean}; with a visible difference: ${leaks.length}`);
for (const l of leaks) { console.log(`\n### ${l.name}  ×  ${l.m}  (${l.note})`); for (const d of l.diffs.slice(0, 12)) console.log('   ', d.length > 900 ? d.slice(0, 900) + '…' : d); if (l.diffs.length > 12) console.log(`    … ${l.diffs.length - 12} more`); }
