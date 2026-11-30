// Where does 'arrival pending' stand in the archived panels of the fixtures, and does playerFacingLines duplicate a line?
import { engine, rootOf, U20, SC } from './lib.mjs';
const E = await engine(rootOf(process.argv[2]));
const chats = { U20: U20.chat, ...Object.fromEntries(Object.entries(SC).map(([k, v]) => [k, v.chat])) };
for (const [name, chat] of Object.entries(chats)) {
    chat.forEach((m, i) => {
        const r = E.rec(m);
        const panel = r?.panel;
        if (!panel) return;
        const lines = E.playerFacingLines(panel);
        const dup = lines.filter((l, k) => lines.indexOf(l) !== k);
        const ap = lines.filter((l) => /arrival pending/.test(l));
        if (dup.length || ap.length) {
            console.log(`\n${name} msg ${i} (${m.is_user ? 'user' : 'reply'}): arrival-pending lines ${ap.length}, duplicated lines ${dup.length}`);
            for (const l of ap) console.log('   AP  ', l);
            for (const l of dup) console.log('   DUP ', l);
            console.log('   raw UNDERSTOOD:', String(panel).split('\n').filter((l) => /UNDERSTOOD/.test(l)).join('\n                   '));
        }
    });
}
