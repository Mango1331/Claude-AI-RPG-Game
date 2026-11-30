// Q3: the chats continued on .275 (q3_make.mjs) read by ONE build: the fold of every prefix, and what that build does
// with them next (reusing the last record, reading the last reply again, a new turn, the HUD and the action list).
// Usage: node q3_fold.mjs <p270|p275> <chats.json> <out.json>
import fs from 'node:fs';
import { ROOTS, mod, productContent, canonical, sha } from './lib.mjs';
const [build, inFile, outFile] = process.argv.slice(2);
const root = ROOTS[build];
const host = await mod(root, 'src/host.js'), runtime = await mod(root, 'src/v4/runtime.js'), ai = await mod(root, 'src/action_input.js'), hud = await mod(root, 'src/hud.js'), validate = await mod(root, 'src/validate.js');
const content = await productContent(root);
const chats = JSON.parse(fs.readFileSync(inFile, 'utf8'));
const settings = { planner: true, budget: 1400, rulesBudget: 800, recentTurns: 4, hud: 'closed' };
const VOLATILE = new Set(['ms', 'perf', 'engine_ms', 'fold_ms', 'wait_ms', 'build']);
const norm = (x) => JSON.parse(JSON.stringify(x ?? null, (k, v) => (VOLATILE.has(k) ? undefined : v)));
const tryit = async (fn) => { try { return { ok: await fn() }; } catch (e) { return { threw: String(e.stack || e).split('\n').slice(0, 2).join(' | ').slice(0, 300) }; } };
const out = {};
for (const [name, chat] of Object.entries(chats)) {
    const o = out[name] = { n: chat.length, prefix: [], selections: chat.filter((m) => m.extra?.avereth_action_input).map((m) => m.extra.avereth_action_input.selection.kind) };
    for (let end = 0; end <= chat.length; end++) { const f = host.foldChat(chat, end); o.prefix.push([sha(canonical(f.state)), f.errors.length, f.failures.length]); }
    const f = host.foldChat(chat);
    o.state = JSON.parse(canonical(f.state)); o.errors = f.errors; o.failures = f.failures;
    o.invariants = validate.validateState(f.state, content);
    o.input_errors = chat.map((m, i) => host.inputRecordError(m, i)).filter(Boolean);
    o.support = runtime.campaignSupport(chat)?.reason || null;
    // what this build shows of the head
    o.hud = await tryit(() => sha(hud.renderHud(f.state, content, 'open')));
    o.actions = await tryit(() => { const a = ai.availableActions(f.state, content); return { actions: a.actions.length, targets: a.targets.length }; });
    // every stored selection checked by this build against the state it was made in (the old kinds must be known)
    o.validated = [];
    chat.forEach((m, i) => { const a = m.extra?.avereth_action_input; if (!a) return; const before = host.foldChat(chat, i).state; let v; try { v = ai.validateActionSelection(a.selection, before, content); } catch (e) { v = { threw: String(e.message).slice(0, 120) }; } o.validated.push([i, a.selection.kind, v.ok === true ? 'ok' : v.threw ? `THREW ${v.threw}` : `refused: ${v.reason}`]); });
    // 1 a regeneration of the last narrated turn: the stored player record is reused as it is
    const a1 = structuredClone(chat);
    o.regenerate = await tryit(async () => { const r = await runtime.prepareGenerationAsync(a1, content, { type: 'regenerate', settings, llm: async () => { throw new Error('unscripted'); } }); return { action: r.action, notice: r.notice || null, context: r.context ? sha(typeof r.context === 'string' ? r.context : canonical(r.context)) : null }; });
    // 2 the last reply read again by this build (its record removed, the stored answer of the extractor)
    const i = chat.findLastIndex((m) => !m.is_user && !m.is_system && host.rec(m)?.extraction?.raw);
    const a2 = structuredClone(chat.slice(0, i + 1)), raw = host.rec(chat[i]).extraction.raw;
    o.reread = await tryit(async () => { delete a2[i].extra.avereth; delete a2[i].extra.display_text; const got = runtime.processReplyAny(a2, i, content, { hud: 'closed' }); const ex = got.extract ? await runtime.runExtraction(a2, i, content, async () => JSON.stringify(raw), { hud: 'closed' }) : null; const g = host.foldChat(a2); const r = host.rec(a2[i]);
        return { index: i, status: r?.extraction?.status, events: norm(r?.events || []).map((e) => (e.t === 'delta.rejected' ? `delta.rejected:${e.d.rule}` : e.t)), state: sha(canonical(g.state)), errors: g.errors.length, at: g.state.scene.at, same_as_stored: sha(canonical(norm(r?.events))) === sha(canonical(norm(host.rec(chat[i]).events))) }; });
    // 3 new turns on this build: a system action and a planned free-text step
    for (const [tag, mes, answers] of [['#rest 30', '#rest 30', []], ['free text', 'I wait and look around.', [{ purpose: 'plan', content: '{"commands":[]}' }]], ['#help', '#help', []]]) {
        const a3 = structuredClone(chat);
        o[`new ${tag}`] = await tryit(async () => { a3.push({ mes, is_user: true, is_system: false, extra: {} }); const q = [...answers]; const r = await runtime.prepareGenerationAsync(a3, content, { type: 'normal', settings, llm: async ({ purpose }) => { const k = q.findIndex((x) => x.purpose === purpose); if (k < 0) throw new Error('unscripted ' + purpose); return q.splice(k, 1)[0].content; } }); const g = host.foldChat(a3);
            return { action: r.action, notice: r.notice || null, events: (host.rec(a3.at(-1))?.events || []).length, errors: g.errors.length, state: tag === '#help' ? null : sha(canonical(g.state)) }; });
    }
}
fs.writeFileSync(outFile, JSON.stringify(out));
for (const [k, o] of Object.entries(out)) console.log(`${build} ${k}: n=${o.n} fold errors ${o.errors.length} failures ${o.failures.length} input errors ${o.input_errors.length} invariants ${o.invariants.length} support ${o.support} | regenerate ${JSON.stringify(o.regenerate).slice(0, 110)} | reread ${JSON.stringify({ ...(o.reread.ok || o.reread), events: undefined }).slice(0, 190)}`);
