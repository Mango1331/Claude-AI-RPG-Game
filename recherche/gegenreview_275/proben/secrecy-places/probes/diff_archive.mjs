// The differential matrix over prefixes of the archived chats (real states of older and newer builds).
import { foldChat, uiSnapshot, diffPaths, ser, T, D, content } from './lib_ui.mjs';
import { MUTATIONS, moves } from './mutations.mjs';
import { listChatFiles, loadChat } from './lib_chats.mjs';
const files = listChatFiles();
const step = Number(process.env.STEP || 1), offset = Number(process.env.OFFSET || 0);
let states = 0, pairs = 0, clean = 0, t0 = Date.now();
const leaks = new Map();
const sit = {};
for (let fi = offset; fi < files.length; fi += step) {
    const file = files[fi];
    let chat; try { chat = loadChat(file); } catch { continue; }
    if (chat.length < 4) continue;
    const short = file.replace('/home/user/Claude-AI-RPG-Game/testrun_10b/', '');
    const ns = [...new Set([0.35, 0.6, 0.8, 1].map((f) => Math.max(2, Math.round(chat.length * f))))];
    for (const n of ns) {
        const s = foldChat(chat, n).state;
        if (!s?.scene?.at || !s.places?.[s.scene.at] || !s.entities?.pc?.sheet || !s.meta?.started) continue;
        states++;
        const kind = T.travelBlocked(s) ? 'blocked' : T.travelSituation(s).kind;
        sit[kind] = (sit[kind] || 0) + 1;
        const before = uiSnapshot(s);
        const muts = { ...MUTATIONS, ...moves(s) };
        for (const [m, fn] of Object.entries(muts)) {
            const t = structuredClone(s);
            const note = fn(t);
            if (note === false) continue;
            pairs++;
            const after = uiSnapshot(t);
            if (ser(before) === ser(after)) { clean++; continue; }
            const d = diffPaths(before, after);
            const key = m.split(' ')[0];
            if (!leaks.has(key)) leaks.set(key, { m, n: 0, ex: [] });
            const L = leaks.get(key); L.n++;
            if (L.ex.length < 3) L.ex.push({ where: `${short}@${n} (${kind}, at ${s.scene.at})`, note, d: d.slice(0, 6) });
        }
    }
}
console.log(`files ${Math.ceil((files.length - offset) / step)}; states ${states} ${JSON.stringify(sit)}; pairs ${pairs}; identical ${clean}; different ${pairs - clean}; ${Math.round((Date.now() - t0) / 1000)} s`);
for (const [k, L] of leaks) { console.log(`\n### ${L.m}: ${L.n} states with a visible difference`); for (const e of L.ex) { console.log(`  - ${e.where} (${e.note})`); for (const x of e.d) console.log('      ', x.length > 420 ? x.slice(0, 420) + '…' : x); } }
