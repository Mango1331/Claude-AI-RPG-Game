// A/B/C comparison: the same recorded turn (player record, narrator prose, the extractor's recorded answer) applied again with
// the C engine under movement.authority "strict" (= .285) and "open" (= C). Strict must reproduce the recorded booking; the
// difference strict/open is the policy's effect on identical inputs.  node counterfactual.mjs <C engine root> <run dir>...
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const [engine, ...dirs] = process.argv.slice(2);
const imp = (p) => import(pathToFileURL(path.join(engine, p)).href);
const { loadProductContent } = await imp('tests/helpers.js');
const { processReplyAny, runExtraction } = await imp('src/v4/runtime.js');
const { foldChat } = await imp('src/host.js');
const content = await loadProductContent();
const jsonl = (f) => fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
const rec = (m) => m?.extra?.avereth || {};
const arrRules = (r) => (r.events || []).filter((e) => e.t === 'delta.rejected' && e.d.item?.type === 'arrive').map((e) => `${e.d.rule}${e.d.cls ? '/' + e.d.cls : ''}`);
async function apply(chat, x, raw, policy) {
    content.rules.movement = { authority: policy };
    const c2 = structuredClone(chat.slice(0, x));
    c2.push({ ...structuredClone(chat[x]), extra: {} });
    processReplyAny(c2, x, content, {});
    const llm = async () => JSON.stringify(raw);
    await runExtraction(c2, x, content, llm);
    const st = foldChat(c2).state;
    const r = rec(c2[x]);
    return { at: st.scene.at, places: Object.keys(st.places).length, refused: arrRules(r), open: ((r.events || []).find((e) => e.t === 'extract.applied')?.d?.c_open || []).map((o) => o.cls) };
}
const report = [];
for (const dir of dirs) {
    const chat = jsonl(path.join(dir, 'chat.jsonl'));
    let n = 0, same = 0, reproduced = 0, checked = 0;
    const diffs = [];
    for (let u = 0; u < chat.length; u++) {
        if (!chat[u].is_user) continue;
        n++;
        const x = u + 1;
        if (!chat[x] || chat[x].is_user || chat[x].is_system) continue;
        const raw = rec(chat[x]).extraction?.raw;
        if (!raw || !(raw.deltas || []).some((d) => d.type === 'arrive')) continue;
        checked++;
        const recorded = { at: foldChat(chat.slice(0, x + 1)).state.scene.at, refused: arrRules(rec(chat[x])) };
        let s, o;
        try { s = await apply(chat, x, raw, 'strict'); o = await apply(chat, x, raw, 'open'); }
        catch (e) { diffs.push({ turn: n, error: String(e.message).slice(0, 160) }); continue; }
        const base = /\/C\//.test(dir) ? o : s; // the run's own policy must reproduce what was recorded
        if (base.at === recorded.at && JSON.stringify(base.refused) === JSON.stringify(recorded.refused)) reproduced++;
        else diffs.push({ turn: n, note: 'own policy does not reproduce the record', recorded, own: base });
        if (s.at === o.at && JSON.stringify(s.refused) === JSON.stringify(o.refused)) same++;
        else diffs.push({ turn: n, strict: s, open: o });
    }
    report.push({ run: path.basename(path.dirname(dir)) + '/' + path.basename(dir), turns: n, turns_with_arrive: checked, reproduced, policy_same: same, diffs });
}
content.rules.movement = { authority: 'open' };
console.log(JSON.stringify(report, null, 1));
