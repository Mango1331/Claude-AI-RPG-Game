// Forschung F · Messung: what a (synthetic or archived) campaign chat costs on the product .277 at a given length.
// Offline, no provider. Measures storage composition, fold, state, load, revision, swipe/regenerate, save/reload and
// the per-turn whole-chat passes of the host path (foldChat, historyKey, actionPrefix, projection stamps).
//
//   node --expose-gc messung.mjs --engine <checkout>/avereth-engine --chat <chat.jsonl> [--calls calls.jsonl] [--reps 5] [--json out.json]
import fs from 'node:fs';
import path from 'node:path';
import { performance } from 'node:perf_hooks';

const args = Object.fromEntries(process.argv.slice(2).reduce((a, x, i, all) => (x.startsWith('--') ? [...a, [x.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]] : a), []));
const ENGINE = path.resolve(args.engine || '.');
const REPS = Number(args.reps || 5);
const imp = (p) => import(path.join(ENGINE, p));
const { foldChat, rec, messageEvents, projectPromptHistory, turnBlock, lastPlayerIndex } = await imp('src/host.js');
const { actionPrefix, actionInputHash, actionInputOf } = await imp('src/action_input.js');
const { activeMessage } = await imp('src/v4/revisions.js');
const { buildCatalog, extractorCatalog } = await imp('src/v4/catalog.js');
const { createProjection } = await imp('src/ui/projection.js');
const { renderHud } = await imp('src/hud.js');
const { placeIdentity } = await imp('src/v4/place_refs.js');
const { onSwipedV4 } = await imp('src/v4/runtime.js');
const { loadContentPack } = await imp('src/content.js');
const content = await loadContentPack(async (name) => JSON.parse(fs.readFileSync(path.join(ENGINE, 'content', name), 'utf8')));

const med = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor((s.length - 1) / 2)] : null; };
const time = (fn, reps = REPS) => { const out = []; let r; for (let i = 0; i < reps; i++) { const t0 = performance.now(); r = fn(); out.push(performance.now() - t0); } return { ms: +med(out).toFixed(2), min: +Math.min(...out).toFixed(2), result: r }; };
const bytes = (v) => Buffer.byteLength(typeof v === 'string' ? v : JSON.stringify(v) ?? '', 'utf8');
const gc = () => { if (global.gc) { global.gc(); global.gc(); } };

// the product's own history key (src/v4/runtime.js historyKey; not exported, reproduced verbatim for timing)
const historyKey = (chat, end) => JSON.stringify(chat.slice(0, end).filter((m) => activeMessage(m) && !m.avereth_unplayed).map((m) => [!!m.is_user, !!m.is_system, m.mes, messageEvents(m), rec(m)?.extraction?.status, actionInputHash(actionInputOf(m))]));

const t0 = performance.now();
const text = fs.readFileSync(args.chat, 'utf8');
const readMs = performance.now() - t0;
const parse = time(() => text.split('\n').filter(Boolean).map((l) => JSON.parse(l)), 3);
const lines = parse.result;
const meta = lines[0];
const chat = lines.slice(1);
const out = { chat: path.basename(args.chat), messages: chat.length, file_bytes: bytes(text), read_ms: +readMs.toFixed(1), parse_ms: parse.ms };

// ---------------------------------------------------------------------------------------- storage composition
const comp = {};
const add = (k, v) => { comp[k] = (comp[k] || 0) + v; };
let events = 0;
const evBytes = {};
for (const m of chat) {
    add('mes+swipes', bytes(m.mes || '') + bytes(m.swipes || []));
    const ex = m.extra || {};
    for (const [k, v] of Object.entries(ex)) {
        if (k !== 'avereth') { add(`extra.${k}`, bytes(v)); continue; }
        for (const [rk, rv] of Object.entries(v || {})) add(`avereth.${rk}`, bytes(rv));
    }
    for (const s of m.swipe_info || []) add('swipe_info (copy of extra)', bytes(s));
    for (const e of rec(m)?.events || []) { events++; evBytes[e.t] = (evBytes[e.t] || 0) + bytes(e); }
}
out.events = events;
out.composition = Object.fromEntries(Object.entries(comp).sort((a, b) => b[1] - a[1]).slice(0, 14));
out.event_bytes_top = Object.fromEntries(Object.entries(evBytes).sort((a, b) => b[1] - a[1]).slice(0, 10));
out.bytes_per_message = Math.round(out.file_bytes / chat.length);

// ---------------------------------------------------------------------------------------- fold and state
gc();
const h0 = process.memoryUsage().heapUsed;
const fold = time(() => foldChat(chat));
const state = fold.result.state;
gc();
const h1 = process.memoryUsage().heapUsed;
out.fold = { ms: fold.ms, min: fold.min, failures: fold.result.failures.length, us_per_event: +(1000 * fold.ms / Math.max(1, events)).toFixed(2) };
out.state_bytes = bytes(state);
const mu = process.memoryUsage();
out.memory = { rss_mb: +(mu.rss / 1e6).toFixed(0), heap_used_mb: +(mu.heapUsed / 1e6).toFixed(0), note: 'Node-Prozess nach Laden des Chats und Fold (enthält den geparsten Chat)' };
out.state_heap_bytes_approx = h1 - h0;
out.state_parts = Object.fromEntries(Object.entries(state).map(([k, v]) => [k, bytes(v)]).sort((a, b) => b[1] - a[1]).slice(0, 12));
out.counts = { entities: Object.keys(state.entities).length, npcs: Object.values(state.entities).filter((e) => e.kind === 'npc').length, creatures: Object.values(state.entities).filter((e) => e.kind === 'creature').length, places: Object.keys(state.places || {}).length, known_places: Object.values(state.places || {}).filter((p) => p.known !== 'unknown').length, quests: Object.keys(state.quests).length, objects: Object.keys(state.objects || {}).length, offers: Object.keys(state.offers || {}).length, memories: state.memories.length, facts: Object.keys(state.facts).length, knowledge_rows: Object.values(state.knowledge).reduce((a, k) => a + Object.keys(k).length, 0), threads: Object.keys(state.threads).length, minute: state.clock.minute, level: state.entities.pc.sheet.level };

// ---------------------------------------------------------------------------------------- whole-chat passes of one turn
const u = lastPlayerIndex(chat);
out.passes = {
    historyKey: time(() => historyKey(chat, u).length).ms,
    actionPrefix: time(() => actionPrefix(chat, u), 3).ms,
    fold_to_u: time(() => foldChat(chat, u)).ms,
};
// the host path of one narrated turn as measured by the generator: 6 folds + historyKey checks (see report)
// ---------------------------------------------------------------------------------------- prompts that depend on state
const cat = time(() => buildCatalog(state, content, { c: true, known: true }));
const xcat = time(() => extractorCatalog(state, content, { c: true, known: true, input: '' }));
out.catalog = { planner_chars: (cat.result?.text || '').length, planner_ms: cat.ms, extractor_chars: (xcat.result?.text || '').length, extractor_ms: xcat.ms };
const tb = time(() => turnBlock(chat, u, content, { budget: 1400, rulesBudget: 800, recentTurns: 4 }), 3);
const hist = structuredClone(chat.slice(-80)); projectPromptHistory(hist, { keepTurns: 4, currentInput: hist.findLast((m) => m.is_user) });
out.narrator = { engine_block_chars: (tb.result?.context?.text || '').length, turnBlock_ms: tb.ms, history_chars: hist.filter((m) => !m.is_system).reduce((a, m) => a + String(m.mes || '').length, 0) };
if (args.calls && fs.existsSync(args.calls)) {
    const calls = fs.readFileSync(args.calls, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).filter((c) => c.msgs <= chat.length && c.msgs > chat.length - 60);
    const by = (p) => calls.filter((c) => c.purpose === p);
    out.prompts_last_turns = Object.fromEntries(['plan', 'extract', 'board'].map((p) => [p, { n: by(p).length, chars_median: med(by(p).map((c) => c.chars)), user_part_median: med(by(p).map((c) => c.user)) }]));
}

// ---------------------------------------------------------------------------------------- lookups
const npcs = Object.values(state.entities).filter((e) => e.kind === 'npc' && e.name);
const places = Object.values(state.places || {}).filter((p) => p.name);
const byName = time(() => npcs.slice(0, 50).map((n) => Object.values(state.entities).find((e) => e.name === n.name)?.id).length);
const placeRef = time(() => places.slice(-50).map((p) => { try { return placeIdentity(state, p.name, content); } catch { return null; } }).length);
out.lookup = { npc_by_name_50_ms: byName.ms, place_identity_50_ms: placeRef.ms };

// ---------------------------------------------------------------------------------------- load (reload of the saved chat)
const firstRead = time(() => createProjection().current(chat).failures.length, 3);
const revStamp = time(() => { const p = createProjection(); return p.revision(chat); }, 3);
const hud = time(() => renderHud(state, content, 'closed', {}), 3);
out.load = { parse_ms: parse.ms, fold_ms: fold.ms, projection_first_read_ms: firstRead.ms, projection_revision_stamp_ms: revStamp.ms, hud_ms: hud.ms, total_ms: +(parse.ms + fold.ms + firstRead.ms + hud.ms).toFixed(1) };

// ---------------------------------------------------------------------------------------- save and deterministic reload
const save = time(() => JSON.stringify(chat), 3);
const reloaded = JSON.parse(save.result);
const refold = foldChat(reloaded).state;
out.save = { stringify_ms: save.ms, bytes: bytes(save.result), reload_equal: JSON.stringify(refold) === JSON.stringify(state) };

// ---------------------------------------------------------------------------------------- revision: edit in the middle, swipe, regenerate
const mid = chat.findIndex((m, i) => i >= Math.floor(chat.length / 2) && m.is_user && rec(m)?.events?.length);
const edited = time(() => { const c = chat.slice(0, mid + 1); return foldChat(c).state.turn; }, 3);
out.revision = { edit_at: mid, refold_prefix_ms: edited.ms };
// a swipe of the last reply: a new swipe without record, then back (what onSwipedV4 and the next fold do)
const last = chat.length - 1;
const sw = structuredClone(chat);
const m = sw[last];
if (!m.is_user && Array.isArray(m.swipes)) {
    m.swipes.push('An alternative reply.'); m.swipe_info = [...(m.swipe_info || []), { extra: {} }];
    m.swipe_id = m.swipes.length - 1; m.mes = 'An alternative reply.'; m.extra = {};
    const s1 = time(() => { onSwipedV4(sw, last); return foldChat(sw).state.turn; }, 3);
    out.swipe = { ms: s1.ms };
}
// regenerate of the last player message: the reused record is checked on a whole fold (prepareGenerationAsync !dirty path)
out.regenerate_reuse_fold_ms = time(() => foldChat(chat, u + 1).failures.length, 3).ms;
out.projection_after_append_ms = (() => {
    // a further message on the same chat array: the projection checks every stamp and continues from its checkpoint
    const p = createProjection(); const c2 = [...chat]; p.current(c2);
    const r = []; for (let i = 0; i < 3; i++) { c2.push({ is_user: true, mes: 'x' + i, extra: {} }); const t0 = performance.now(); p.current(c2); r.push(performance.now() - t0); }
    return +med(r).toFixed(2);
})();

if (args.json) fs.writeFileSync(args.json, JSON.stringify(out, null, 1));
console.log(JSON.stringify(out));
