// Task 2 (composer, hub, party and trade panes in their real code path): the real installActionComposer on the stand-in
// DOM with hostile states; every pane opened by its tab, every second step opened by its button; every innerHTML write
// parsed and searched for injected markup; the text set through DOM APIs (textContent, Option) is counted as coverage.
// Usage: node xss_composer.mjs [step]
import { load, scenarios, user20, prefixStates, fmtErr } from './lib.mjs';
import { mountComposer, PANES, SECOND_STEPS } from './composer_harness.mjs';
import { mutate, idsOf, analyse, markerCount, markerText, MARK } from './hostile.mjs';
const L = await load();
const step = Number(process.argv[2] || 6);
const SC = scenarios(), U = user20();
const chats = [...Object.entries(SC).map(([k, v]) => [k, v.chat]), ['user20', U.chat]];
const per = new Map();
const row = (name) => { if (!per.has(name)) per.set(name, { writes: 0, bytes: 0, markers: new Set(), n: 0, findings: [] }); return per.get(name); };
const errors = new Map();
let states = 0, mounts = 0, domText = new Set(), panesOpened = 0, steps = 0;
const short = (label) => label.replace(/^.*>(?=[^>]+>[^>]+$)/, '').replace(/\.av(ereth)?-[\w-]+/g, (m) => m).slice(-70);
async function probe(label, end, state, mode, hostile) {
    const c = await mountComposer(L, { getState: () => hostile, chat: [] });
    mounts++;
    const guard = (what, fn) => { try { return fn(); } catch (e) { const k = `${what}: ${fmtErr(e)}`; if (!errors.has(k)) errors.set(k, { n: 0, first: `${label}@${end} ${mode}` }); errors.get(k).n++; return undefined; } };
    guard('refresh', () => c.api.refresh());
    for (const p of PANES) guard(`pane ${p}`, () => {
        if (!c.openTab(p)) return;
        panesOpened++;
        if (p === 'party') c.dom.document.getElementById('avereth-party-panel').ontoggle?.();
        if (p === 'trade') c.dom.document.getElementById('avereth-trade').ontoggle?.();
        if (p === 'travel') { for (const d of c.pane(p).querySelectorAll('details.av-more')) d.open = true; return; }
        for (const sel of SECOND_STEPS) {
            // every such button of the pane, one after the other (the pane is redrawn after each click)
            const n = c.pane(p).querySelectorAll(sel).length;
            for (let i = 0; i < Math.min(n, 12); i++) { const b = c.pane(p).querySelectorAll(sel)[i]; if (b && !b.disabled) { b.click(); steps++; } }
        }
    });
    // a pay confirmation of the status bar
    guard('status pay', () => { const b = c.dom.document.getElementById('avereth-statusbar')?.querySelector('[data-av-pay]'); if (b && !b.disabled) { b.click(); steps++; } });
    guard('refresh2', () => c.api.refresh());
    for (const w of c.dom.writes) {
        const r = row(short(w.label));
        r.writes++; r.bytes += w.html.length;
        const a = analyse(w.html);
        for (const m of a.markers) r.markers.add(m);
        r.n += a.findings.length;
        for (const f of a.findings) if (r.findings.length < 4) r.findings.push({ ...f, where: `${label}@${end} ${mode}` });
    }
    // text set by DOM APIs (party pane, trade pane, status line, chip): hostile texts shown as text
    for (const el of c.dom.all) if (!el.fromHtml) for (const n of el.childNodes) if (n.text) for (const m of n.text.matchAll(MARK)) domText.add(Number(m[1]));
    if (c.sent.length) { const k = `SENT without a send click: ${JSON.stringify(c.sent[0]).slice(0, 80)}`; errors.set(k, { n: (errors.get(k)?.n || 0) + 1, first: `${label}@${end} ${mode}` }); }
}
for (const [label, chat] of chats) {
    for (const { end, state } of prefixStates(L.host, chat, { step })) {
        if (!state.meta?.started) continue;
        states++;
        const idSet = idsOf(state);
        for (const mode of ['suffix', 'prefix']) await probe(label, end, state, mode, mutate(state, { mode, idSet }));
    }
}
console.log(`states ${states} x 2 payload positions = ${mounts} mounts of the real composer; panes opened ${panesOpened}; second steps opened ${steps}`);
console.log('innerHTML target'.padEnd(72), 'writes'.padStart(7), 'bytes'.padStart(10), 'hostile texts'.padStart(14), 'findings'.padStart(9));
for (const [name, r] of [...per.entries()].sort()) console.log(name.padEnd(72), String(r.writes).padStart(7), String(r.bytes).padStart(10), String(r.markers.size).padStart(14), String(r.n).padStart(9));
for (const [name, r] of per) for (const f of r.findings) console.log(`FINDING ${name} [${f.where}] ${f.kind}: ${f.detail}\n    ${JSON.stringify(f.context)}`);
console.log(`hostile texts set as text through DOM APIs (textContent, append, Option): ${domText.size}, e.g. ${[...domText].slice(0, 8).map((n) => JSON.stringify(String(markerText(n)).slice(0, 30))).join(', ')}`);
console.log(`exceptions: ${errors.size}`);
for (const [k, v] of errors) console.log(`  x${v.n} first ${v.first}: ${k}`);
