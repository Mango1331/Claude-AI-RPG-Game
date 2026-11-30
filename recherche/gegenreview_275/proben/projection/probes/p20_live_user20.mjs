// Q2/Q7/Q9: the User20 campaign played again through the real turn path (prepareGenerationAsync, processReplyAny,
// runExtraction) with the archived model answers, emulating the host's order of writes (index.js). At every point where
// the UI could read (before/after each step and inside every model call) the projection is read and compared with a plain
// full fold and with actionPrefix, and the auditor looks for record changes in place that the stamp does not see.
// A typed selection gets its base_revision from projection.revision (as the composer stamps it); the turn path must accept it.
import { foldChat, createProjection, actionPrefix, rec, setRec, same, firstDiff, U20, content, mod } from './lib.mjs';
import { Auditor } from './audit.mjs';
const runtime = await mod('src/v4/runtime.js');
const fx = U20();
const chat = [];
const p = createProjection();
const audit = new Auditor();
let reads = 0, bad = 0, llmCalls = 0;
const log = [];
function read(label) {
    reads++;
    const head = p.current(chat), full = foldChat(chat);
    const diff = [!same(head.state, full.state) && 'state', !same(head.errors, full.errors) && 'errors', !same(head.failures, full.failures) && 'failures'].filter(Boolean);
    const rev = p.revision(chat) === actionPrefix(chat);
    if (diff.length || !rev) { bad++; console.log(`  MISMATCH [${label}] ${diff} ${rev ? '' : 'REVISION'} ${diff.includes('state') ? firstDiff(head.state, full.state) : ''}`); }
    audit.point(chat, label);
}
function llmFor(i, queue) {
    return async ({ purpose }) => {
        llmCalls++;
        read(`m${i} inside ${purpose} call`);          // the player opens a pane while the model works
        const next = queue.shift();
        if (!next || next.purpose !== purpose) throw Object.assign(new Error(`no archived answer for ${purpose} at ${i}`), { code: 'LLM_CANCELLED' });
        return next.content;
    };
}
const notes = [];
for (let i = 0; i < fx.chat.length; i++) {
    const src = fx.chat[i], r0 = rec(src);
    if (src.is_user) {
        const input = src.extra?.avereth_action_input;
        // the composer: draft stamped with the projection's revision, reserved, bound to the message that appears
        const base = p.revision(chat);
        const m = { name: src.name, is_user: true, is_system: false, mes: src.mes, extra: input ? { avereth_action_input: { ...structuredClone(input), base_revision: base } } : {} };
        chat.push(m);
        read(`m${i} player message appended`);
        const queue = structuredClone(fx.answers[String(i)] || []);
        let res;
        try { res = await runtime.prepareGenerationAsync(chat, content, { type: 'normal', settings: { hud: 'closed', planner: true, budget: 1400, rulesBudget: 800, recentTurns: 4, engineLore: true }, llm: llmFor(i, queue) }); }
        catch (e) { notes.push(`m${i} prepare threw: ${String(e.message).slice(0, 90)}`); res = { action: 'threw' }; }
        if (res.action === 'panels') { chat[res.index].is_system = true; chat.push({ name: 'Avereth System', is_user: false, is_system: true, mes: '```\n' + res.panels.join('\n\n') + '\n```', extra: { type: 'comment', avereth_panel: true } }); }
        if (res.action === 'not_executed') { notes.push(`m${i} NOT EXECUTED: ${String(res.notice).slice(0, 110)}`); chat.push({ name: 'Avereth System', is_user: false, is_system: true, mes: '```\n' + res.notice + '\n```', extra: { type: 'comment', avereth_panel: true, avereth_notice_for: res.index } }); }
        if (input && rec(m)?.action_error) notes.push(`m${i} typed selection refused: ${rec(m).action_error}`);
        log.push(`${i} U ${res.action}${input ? ' typed:' + input.selection.kind : ''}${queue.length ? ' unused:' + queue.length : ''}`);
        read(`m${i} after prepareGeneration (${res.action})`);
    } else if (src.is_system) {
        // the archived panel row: the live run above posted its own; nothing to do
        log.push(`${i} S (archived panel row; the live one was posted by the step before)`);
    } else {
        const m = { name: src.name, is_user: false, is_system: false, mes: '', extra: {} };
        chat.push(m);
        const id = chat.length - 1;
        read(`m${i} answer row appended`);
        if (i > 0) {
            // streaming: the host's placeholder record, growing text
            setRec(m, { v: 4, events: [], extraction: { status: 'incomplete' } });
            m.mes = src.mes.slice(0, 20); read(`m${i} streaming 1`);
            m.mes = src.mes.slice(0, 60); read(`m${i} streaming 2`);
            delete m.extra.avereth;
        }
        m.mes = src.mes;
        const pr = runtime.processReplyAny(chat, id, content, { seed: 1234055574, hud: 'closed', runtime: 'v4', planner: true, recover: false });
        read(`m${i} after processReply`);
        if (pr.extract) {
            const queue = structuredClone(fx.answers[String(i)] || []);
            try { const ex = await runtime.runExtraction(chat, id, content, llmFor(i, queue), { hud: 'closed' }); log.push(`${i} A extraction ${rec(m)?.extraction?.status}${queue.length ? ' unused:' + queue.length : ''}`); }
            catch (e) { notes.push(`m${i} extraction threw: ${String(e.message).slice(0, 90)}`); }
            read(`m${i} after extraction`);
        } else log.push(`${i} A ${pr.changed ? 'recorded' : 'unchanged'} ${rec(m)?.extraction?.status || (rec(m)?.events?.length ? 'events' : '')}`);
    }
}
const end = foldChat(chat);
console.log(log.join('\n'));
console.log('notes:', notes.length ? '\n  ' + notes.join('\n  ') : 'none');
console.log(`live chat ${chat.length} messages (archive ${fx.chat.length}); fold failures ${end.failures.length}; place ${end.state.scene.at}; turn ${end.state.turn}`);
console.log(`projection reads ${reads}, mismatches ${bad}; model calls ${llmCalls}; audit points ${audit.points}`);
console.log(`in-place record changes the stamp did not see: ${audit.findings.length}`);
const byChange = new Map();
for (const f of audit.findings) { const k = f.change.replace(/\d+/g, '#').slice(0, 70); byChange.set(k, [...(byChange.get(k) || []), f]); }
for (const [k, v] of byChange) console.log(`  ${v.length}x ${k}  e.g. ${JSON.stringify(v[0]).slice(0, 260)}`);
console.log('projection stats', JSON.stringify(p.stats()));
