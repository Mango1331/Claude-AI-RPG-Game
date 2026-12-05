// A / C-offen / C-modified comparison: the same recorded turn (player record, narrator prose, the extractor's recorded answer)
// applied again under the three movement policies of one engine build:
//   strict  = .285 (content.rules.movement.authority "strict"),
//   open    = C-offen (authority "open"),
//   checked = C-modified (authority "open", identity "checked").
// The run's own policy must reproduce the recorded booking; differences between the policies are their effect on identical
// model answers. Each arrive delta is also marked narrated (narration_evidence.narratedEvent: its evidence verbatim in the prose).
//   node counterfactual3.mjs <engine root> <own policy>=<run dir> [...]   > counterfactual3.json
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const [engine, ...specs] = process.argv.slice(2);
const imp = (p) => import(pathToFileURL(path.join(engine, p)).href);
const { loadProductContent } = await imp('tests/helpers.js');
const { processReplyAny, runExtraction } = await imp('src/v4/runtime.js');
const { foldChat } = await imp('src/host.js');
const { narratedEvent } = await imp('src/v4/narration_evidence.js');
// tests/helpers.js switches the Decision Ownership assertion on for the test suite; the product runs without it. A replay
// measures the product: switch it off again (the assertion is reported separately, do_probe.mjs)
const { assertOwnership } = await imp('src/v4/world.js');
if (!process.env.AVERETH_OWNERSHIP_ASSERT) assertOwnership(false);
const content = await loadProductContent();
const saved = structuredClone(content.rules.movement);
const POLICY = { strict: { authority: 'strict' }, open: { authority: 'open' }, checked: { authority: 'open', identity: 'checked' } };
const jsonl = (f) => fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
const rec = (m) => m?.extra?.avereth || {};
const arrRules = (r) => (r.events || []).filter((e) => e.t === 'delta.rejected' && e.d.item?.type === 'arrive').map((e) => `${e.d.rule}${e.d.cls ? '/' + e.d.cls : ''}`);
async function apply(chat, x, raw, policy) {
    content.rules.movement = { ...(saved || {}), ...POLICY[policy] };
    if (policy !== 'checked') delete content.rules.movement.identity;
    const c2 = structuredClone(chat.slice(0, x));
    c2.push({ ...structuredClone(chat[x]), extra: {} });
    processReplyAny(c2, x, content, {});
    const llm = async () => JSON.stringify(raw);
    await runExtraction(c2, x, content, llm);
    const st = foldChat(c2).state;
    const r = rec(c2[x]);
    const applied = (r.events || []).find((e) => e.t === 'extract.applied')?.d || {};
    const created = (r.events || []).filter((e) => e.t === 'place.created').map((e) => `${e.d.place.id}<${e.d.place.parent}`);
    return { at: st.scene.at, places: Object.keys(st.places).length, created, refused: arrRules(r), c_open: (applied.c_open || []).map((o) => `${o.cls}${o.mod ? ':' + o.mod : ''}${o.to ? '@' + o.to : ''}`) };
}
const key = (o) => JSON.stringify([o.at, o.refused, o.created]);
const report = [];
for (const spec of specs) {
    const [own, dir] = spec.split('=');
    const chat = jsonl(path.join(dir, 'chat.jsonl')).filter((m) => !m.chat_metadata); // the SillyTavern header is no message
    let n = 0, checked = 0, reproduced = 0;
    const turns = [];
    for (let u = 0; u < chat.length; u++) {
        if (!chat[u].is_user) continue;
        n++;
        const x = u + 1;
        if (!chat[x] || chat[x].is_user || chat[x].is_system) continue;
        const raw = rec(chat[x]).extraction?.raw;
        if (!raw || !(raw.deltas || []).some((d) => d.type === 'arrive')) continue;
        checked++;
        const recorded = { at: foldChat(chat.slice(0, x + 1)).state.scene.at, refused: arrRules(rec(chat[x])) };
        const res = {};
        try { for (const p of ['strict', 'open', 'checked']) res[p] = await apply(chat, x, raw, p); }
        catch (e) { turns.push({ turn: n, error: String(e.message).slice(0, 200) }); continue; }
        const base = res[own];
        const repro = base.at === recorded.at && JSON.stringify(base.refused) === JSON.stringify(recorded.refused);
        if (repro) reproduced++;
        const arrivals = (raw.deltas || []).filter((d) => d.type === 'arrive').map((d) => ({ seq: d.seq, at: typeof d.at === 'string' ? d.at : d.at?.new?.name ? `new:${d.at.new.name}` : d.at, evidence: d.evidence || null, narrated: typeof d.evidence === 'string' ? narratedEvent(chat[x].mes, d.evidence).ok : false }));
        const differs = new Set(['strict', 'open', 'checked'].map((p) => key(res[p]))).size > 1;
        turns.push({ turn: n, reproduced: repro, ...(repro ? {} : { recorded }), differs, player: String(chat[u].mes).slice(0, 200), arrivals, ...res });
    }
    report.push({ run: path.basename(path.dirname(dir)) + '/' + path.basename(dir), own, turns: n, turns_with_arrive: checked, reproduced,
        strict_open_differ: turns.filter((t) => t.strict && key(t.strict) !== key(t.open)).length,
        open_checked_differ: turns.filter((t) => t.open && key(t.open) !== key(t.checked)).length,
        strict_checked_differ: turns.filter((t) => t.strict && key(t.strict) !== key(t.checked)).length, turns });
}
content.rules.movement = saved;
console.log(JSON.stringify(report, null, 1));
