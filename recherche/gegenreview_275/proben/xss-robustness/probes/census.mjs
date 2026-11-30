import { load, scenarios, user20 } from './lib.mjs';
const L = await load();
const SC = scenarios();
const U = user20();
const paths = new Map();
function walk(v, p) {
    if (typeof v === 'string') { const e = paths.get(p) || { n: 0, ex: new Set() }; e.n++; if (e.ex.size < 3) e.ex.add(v.slice(0, 50)); paths.set(p, e); return; }
    if (!v || typeof v !== 'object') return;
    if (Array.isArray(v)) { for (const x of v) walk(x, `${p}[]`); return; }
    for (const [k, x] of Object.entries(v)) {
        const gen = /^(npc|mon|loc|obj|item|quest|feat|offer|fact|mem|thread|dec|goal|intent|link|pc|claim|enc|cmb|way)\b[.\w\/:-]*$/.test(k) || /^\d+$/.test(k) || k.includes('.') || k.includes('/') ? '*' : k;
        walk(x, `${p}.${gen}`);
    }
}
for (const [k, v] of [...Object.entries(SC), ['user20', U]]) walk(L.host.foldChat(v.chat).state, 's');
const rows = [...paths.entries()].sort((a, b) => a[0].localeCompare(b[0]));
for (const [p, e] of rows) console.log(`${String(e.n).padStart(5)}  ${p}  ::  ${[...e.ex].join(' | ')}`);
