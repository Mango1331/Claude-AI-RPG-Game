// Task 2 (pure views): real states of the fixtures with every display text made hostile; every pure model and view of the
// hub, the map and the turn card rendered to a string; each string parsed and searched for injected markup.
// Usage: node xss_pure.mjs [step]   (step: every n-th prefix of each chat, default 6)
import { load, scenarios, user20, loadJsonl, prefixStates, renderPure, fmtErr } from './lib.mjs';
import { mutate, idsOf, analyse, markerCount, markerText } from './hostile.mjs';
const L = await load();
const step = Number(process.argv[2] || 6);
const SC = scenarios(), U = user20();
const chats = [...Object.entries(SC).map(([k, v]) => [k, v.chat]), ['user20', U.chat]];
const per = new Map(); // producer -> {renders, bytes, markers:Set, findings:[]}
const row = (name) => { if (!per.has(name)) per.set(name, { renders: 0, bytes: 0, markers: new Set(), findings: [], errors: new Map(), benignErrors: 0 }); return per.get(name); };
let states = 0;
for (const [label, chat] of chats) {
    for (const { end, state } of prefixStates(L.host, chat, { step })) {
        states++;
        const benign = renderPure(L, state);
        const benignErr = new Set(benign.filter((x) => x.error).map((x) => x.name));
        for (const b of benign) if (b.error) row(b.name).benignErrors++;
        const idSet = idsOf(state);
        for (const mode of ['suffix', 'prefix']) {
            const h = mutate(state, { mode, idSet });
            for (const o of renderPure(L, h)) {
                const r = row(o.name);
                if (o.error) { if (!benignErr.has(o.name)) { const k = fmtErr(o.error); r.errors.set(k, (r.errors.get(k) || 0) + 1); r.firstErr ||= `${label}@${end} ${mode}`; } continue; }
                if (typeof o.html !== 'string') continue;
                r.renders++; r.bytes += o.html.length;
                const a = analyse(o.html);
                for (const m of a.markers) r.markers.add(m);
                for (const f of a.findings) if (r.findings.length < 5) r.findings.push({ ...f, where: `${label}@${end} ${mode}` });
                r.nFindings = (r.nFindings || 0) + a.findings.length;
            }
        }
    }
}
// turn cards: every turn of every chat (before/after folded; both states and both records made hostile the same way)
const tc = row('turnCardHtml');
let turns = 0, cards = 0;
for (const [label, chat] of chats) {
    const pairs = L.turncard.turnPairs(chat, 1e9);
    for (const [u, r] of pairs) {
        const before = L.host.foldChat(chat, u), after = L.host.foldChat(chat, r + 1);
        if (before.failures.length || after.failures.length) continue;
        turns++;
        const idSet = idsOf(after.state);
        for (const id of idsOf(before.state)) idSet.add(id);
        for (const mode of ['suffix', 'prefix']) {
            const args = [before.state, after.state, chat[u].extra?.avereth || null, chat[r].extra?.avereth || null].map((x) => (x ? mutate(x, { mode, idSet }) : x));
            let html;
            try { html = L.turncard.turnCardHtml(L.changes.turnChanges(...args, L.content)); }
            catch (e) { const k = fmtErr(e); tc.errors.set(k, (tc.errors.get(k) || 0) + 1); tc.firstErr ||= `${label} turn ${u}/${r} ${mode}`; continue; }
            if (!html) continue;
            cards++;
            tc.renders++; tc.bytes += html.length;
            const a = analyse(html);
            for (const m of a.markers) tc.markers.add(m);
            for (const f of a.findings) if (tc.findings.length < 5) tc.findings.push({ ...f, where: `${label} turn ${u}/${r} ${mode}` });
            tc.nFindings = (tc.nFindings || 0) + a.findings.length;
        }
    }
}
console.log(`states ${states} (every ${step}th prefix of ${chats.length} chats) x 2 payload positions; turns ${turns}, hostile cards ${cards}; distinct hostile texts ${markerCount()}`);
console.log('producer'.padEnd(26), 'renders'.padStart(8), 'bytes'.padStart(10), 'hostile texts shown'.padStart(20), 'findings'.padStart(9), 'errors only when hostile'.padStart(26));
for (const [name, r] of [...per.entries()].sort()) {
    if (!r.renders && !r.errors.size) continue;
    console.log(name.padEnd(26), String(r.renders).padStart(8), String(r.bytes).padStart(10), String(r.markers.size).padStart(20), String(r.nFindings || 0).padStart(9), String([...r.errors.values()].reduce((a, b) => a + b, 0)).padStart(26));
}
for (const [name, r] of per) {
    for (const f of r.findings) console.log(`FINDING ${name} [${f.where}] ${f.kind}: ${f.detail}\n    ${JSON.stringify(f.context)}`);
    for (const [k, n] of r.errors) console.log(`ERROR(hostile only) ${name} x${n} first ${r.firstErr}: ${k}`);
    if (r.benignErrors) console.log(`ERROR(benign) ${name} x${r.benignErrors}`);
}
// which kinds of hostile text reached a view (sample)
const sample = [...new Set([...per.values()].flatMap((r) => [...r.markers]))].slice(0, 1e9);
console.log(`hostile texts that reached at least one view: ${sample.length} of ${markerCount()}`);
for (const [name, r] of [...per.entries()].sort()) if (r.markers.size) console.log(`  ${name}: e.g. ${[...r.markers].slice(0, 6).map((n) => JSON.stringify(String(markerText(n)).slice(0, 38))).join(', ')}`);
