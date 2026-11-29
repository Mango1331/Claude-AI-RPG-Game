// Counts foldChat calls (host.foldStats, src/host.js:54-56) of the engine-side steps of ONE recorded turn, replayed
// offline on a private copy with the answers the record itself kept (plan.raw, extraction.raw). No provider call.
// Usage: node verify_folds.mjs <engine root> <chat.jsonl> [max turns to try]
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const [root, file, max = '6'] = process.argv.slice(2);
const mod = (p) => import(pathToFileURL(path.join(root, p)).href);
const [host, runtime, contentMod] = await Promise.all([mod('src/host.js'), mod('src/v4/runtime.js'), mod('src/content.js')]);
const content = await contentMod.loadContentPack(async (n) => JSON.parse(fs.readFileSync(path.join(root, 'content', n), 'utf8')));
const chat = fs.readFileSync(file, 'utf8').split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l)).filter((m) => 'mes' in m);
const settings = { enabled: true, budget: 1400, rulesBudget: 800, recentTurns: 4, hud: 'closed', planner: true, engineLore: true };
const folds = () => host.foldStats().calls;
let done = 0;
for (let i = chat.length - 1; i > 0 && done < Number(max); i--) {
    const r = host.rec(chat[i]);
    if (chat[i].is_user || chat[i].is_system || r?.extraction?.status !== 'applied' || !r.extraction.raw) continue;
    const u = host.lastUserIndex(chat, i), ur = host.rec(chat[u]);
    if (u < 0 || !ur?.plan?.raw?.length || ur.plan.llm?.length !== 1 || ur.board || ur.forge || ur.party_call || ur.party_calls || ur.command || ur.action_input) continue;
    done++;
    // player turn, new message: record removed, the planner answers what the record kept
    const a = structuredClone(chat.slice(0, u + 1));
    delete a[u].extra.avereth;
    const answers = [...ur.plan.raw];
    let f0 = folds();
    const prep = await runtime.prepareGenerationAsync(a, content, { type: 'normal', settings, llm: async () => { if (!answers.length) throw new Error('unscripted'); return answers.shift(); } });
    const fresh = folds() - f0;
    const same = JSON.stringify(host.rec(a[u])?.events?.map((e) => e.t)) === JSON.stringify(ur.events.map((e) => e.t));
    // the same player message again (swipe / regenerate reuse its record)
    f0 = folds();
    const again = await runtime.prepareGenerationAsync(a, content, { type: 'regenerate', settings, llm: async () => { throw new Error('unscripted'); } });
    const reuse = folds() - f0;
    // reply: record removed, the extractor answers what the record kept
    const b = structuredClone(chat.slice(0, i + 1));
    delete b[i].extra.avereth; delete b[i].extra.display_text;
    f0 = folds();
    const received = runtime.processReplyAny(b, i, content, { hud: 'closed' });
    const reply = folds() - f0;
    let calls = 0;
    f0 = folds();
    const ex = await runtime.runExtraction(b, i, content, async () => { calls++; return JSON.stringify(r.extraction.raw); }, { hud: 'closed' });
    const extract = folds() - f0;
    console.log(JSON.stringify({ user: u, reply: i, prepare: { action: prep.action, folds: fresh, perf_folds_in_new_record: host.rec(a[u])?.perf?.folds, perf_folds_in_original_record: ur.perf?.folds, same_event_types: same },
        regenerate: { action: again.action, folds: reuse }, processReplyAny: { changed: received.changed, extract: received.extract, folds: reply },
        runExtraction: { applied: ex.applied, llm_calls: calls, folds: extract, status: host.rec(b[i])?.extraction?.status } }));
}
