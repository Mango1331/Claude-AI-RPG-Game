// Task 2 (reachability): can a hostile name enter a real campaign through the extractor's report? The archived User20
// replies 6, 20 and 30 are processed again (their stored record removed) with their archived extractor answer in which
// only names and texts are replaced by hostile strings. What does the engine book? Then the views of the REAL folded
// state (no state mutation by the probe) are rendered and parsed.
import assert from 'node:assert/strict';
import { load, user20, renderPure, fmtErr } from './lib.mjs';
import { analyse } from './hostile.mjs';
import { mountComposer, PANES } from './composer_harness.mjs';
const L = await load();
const U = user20();
const { processReplyAny, runExtraction } = L.runtime;
const X = (n) => `<img src=x onerror=alert(${n})>`;
const Q = (n) => `Vex "the Knife" O'Hara<b onmouseover=alert(${n})>`;
function scripted(queue) { return async ({ purpose }) => { const next = queue.shift(); assert.equal(next?.purpose, purpose, `unexpected ${purpose} call`); return next.content; }; }
async function replay(i, edit, { text = null } = {}) {
    const chat = structuredClone(U.chat.slice(0, i + 1));
    const answers = structuredClone(U.answers[String(i)]);
    const ex = answers.find((a) => a.purpose === 'extract');
    const report = JSON.parse(ex.content);
    edit(report);
    ex.content = JSON.stringify(report);
    if (text) chat[i].mes = text(chat[i].mes);
    delete chat[i].extra.avereth;
    const p = processReplyAny(chat, i, L.content, {});
    assert.ok(p.extract, 'the reply is extracted');
    await runExtraction(chat, i, L.content, scripted(answers));
    const r = L.host.rec(chat[i]);
    const fold = L.host.foldChat(chat);
    return { chat, record: r, state: fold.state, failures: fold.failures, rejected: (r.events || []).filter((e) => e.t === 'delta.rejected').map((e) => `${e.d.item?.type}: ${e.d.rule}: ${String(e.d.reason).slice(0, 110)}`) };
}
const hostileIn = (state) => {
    const out = [];
    const walk = (v, p) => { if (typeof v === 'string') { if (/[<>"]/.test(v) && /onerror|onmouseover|<img|<b /.test(v)) out.push(`${p} = ${JSON.stringify(v.slice(0, 90))}`); } else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, `${p}.${k}`); };
    for (const k of ['entities', 'places', 'objects', 'features', 'facts', 'threads', 'item_names', 'quests']) walk(state[k], k);
    return out;
};
async function views(label, state, chat) {
    let n = 0, bytes = 0, findings = [], errs = [];
    for (const o of renderPure(L, state)) { if (o.error) errs.push(`${o.name}: ${fmtErr(o.error)}`); if (typeof o.html === 'string') { n++; bytes += o.html.length; findings.push(...analyse(o.html).findings.map((f) => `${o.name}: ${f.kind}: ${f.detail} :: ${f.context.slice(0, 120)}`)); } }
    const c = await mountComposer(L, { getState: () => state, chat });
    try { c.api.refresh(); for (const p of PANES) { c.openTab(p); if (p === 'party') c.dom.document.getElementById('avereth-party-panel').ontoggle?.(); if (p === 'trade') c.dom.document.getElementById('avereth-trade').ontoggle?.(); } } catch (e) { errs.push(`composer: ${fmtErr(e)}`); }
    for (const w of c.dom.writes) { n++; bytes += w.html.length; findings.push(...analyse(w.html).findings.map((f) => `${w.label}: ${f.kind}: ${f.detail} :: ${f.context.slice(0, 120)}`)); }
    const shown = c.dom.writes.filter((w) => /onerror|onmouseover/.test(w.html)).map((w) => w.label.split('>').slice(-2).join('>'));
    console.log(`  views of this state: ${n} HTML strings, ${bytes} bytes; injected markup: ${findings.length}; exceptions: ${errs.length}; hostile text present (escaped) in: ${[...new Set(shown)].join(' | ') || '—'}`);
    for (const f of findings.slice(0, 6)) console.log('   FINDING', f);
    for (const e of errs.slice(0, 6)) console.log('   ERROR', e);
    return c;
}

// --- reply 6: a person named by the report (present, at the Guild counter), a new place, a fact
{
    const r = await replay(6, (rep) => {
        const clerk = rep.deltas.find((d) => d.ref === 'npc.counter_woman');
        clerk.name = X(1); clerk.desc = [Q(2), X(3)]; clerk.role = `clerk${X(4)}`;
        const guard = rep.deltas.find((d) => d.ref === 'npc.gate_guard');
        guard.at.new.name = `Alderwatch gate"><img src=x onerror=alert(5)>`;
        guard.name = Q(6);
        rep.deltas.find((d) => d.type === 'fact').o = `asks ${X(7)} whether he has business`;
    });
    console.log(`reply 6 (person.new, place new, fact): fold failures ${r.failures.length}; rejected: ${r.rejected.length ? r.rejected.join(' || ') : 'none'}`);
    for (const h of hostileIn(r.state)) console.log('  BOOKED', h);
    await views('reply6', r.state, r.chat);
}
// --- reply 20: a new object on the ground
{
    const r = await replay(20, (rep) => { const o = rep.deltas.find((d) => d.type === 'object.new'); o.name = `rusted old sword ${X(8)}`; o.in = `floor${X(9)}`; });
    console.log(`reply 20 (object.new): fold failures ${r.failures.length}; rejected: ${r.rejected.length ? r.rejected.join(' || ') : 'none'}`);
    for (const h of hostileIn(r.state)) console.log('  BOOKED', h);
    await views('reply20', r.state, r.chat);
}
// --- reply 30: objects, a feature he sees (not hidden), a thread
{
    const r = await replay(30, (rep) => {
        const [a, b] = rep.deltas.filter((d) => d.type === 'object.new');
        a.name = `dead lantern ${X(10)}`; b.name = Q(11); b.unit = X(12);
        const f = rep.deltas.find((d) => d.type === 'feature'); f.name = `swept ring ${X(13)}`; f.feature = f.name; f.hidden = false;
        rep.deltas.find((d) => d.type === 'thread').text = `footprints ${X(14)} lead down`;
    });
    console.log(`reply 30 (object.new x2, feature, thread): fold failures ${r.failures.length}; rejected: ${r.rejected.length ? r.rejected.join(' || ') : 'none'}`);
    for (const h of hostileIn(r.state)) console.log('  BOOKED', h);
    await views('reply30', r.state, r.chat);
}
