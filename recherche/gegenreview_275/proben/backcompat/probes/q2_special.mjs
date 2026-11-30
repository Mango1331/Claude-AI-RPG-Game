// Q2: the special situations found in the archive (out/special_states.json: an open negotiation, a fight, a dead PC,
// an open payment card, a party claim, an open development offer, a pause under PULSE, a journey under way, a hidden
// trap, a waiting companion, a head without a reply, a failed or pending world reading, character creation), continued
// with a new input through every path on ONE build. Shared inputs are compared between the builds; inputs only .275
// has are listed with what they did.
// Usage: node q2_special.mjs <p270|p275> <out.json>
import fs from 'node:fs';
import { ROOTS, mod, productContent, fixtures, loadJsonl, canonical, sha, REPO, R } from './lib.mjs';
const [build, outFile] = process.argv.slice(2);
const root = ROOTS[build], N = build === 'p275';
const host = await mod(root, 'src/host.js'), runtime = await mod(root, 'src/v4/runtime.js'), ai = await mod(root, 'src/action_input.js'), kr = await mod(root, 'src/v4/known_routes.js'), validate = await mod(root, 'src/validate.js');
const travel = N ? await mod(root, 'src/v4/travel_options.js') : null, panes = N ? await mod(root, 'src/ui/model/panes.js') : null, sysact = N ? await mod(root, 'src/ui/model/system_actions.js') : null;
const content = await productContent(root);
const settings = { enabled: true, budget: 1400, rulesBudget: 800, recentTurns: 4, hud: 'closed', planner: true };
const VOLATILE = new Set(['ms', 'perf', 'engine_ms', 'fold_ms', 'wait_ms', 'build']);
const norm = (x) => JSON.parse(JSON.stringify(x ?? null, (k, v) => (VOLATILE.has(k) ? undefined : v)));
const llmOf = (answers, calls) => async ({ purpose }) => { calls.push(purpose); const i = answers.findIndex((a) => a.purpose === purpose); if (i < 0) throw Object.assign(new Error(`unscripted ${purpose}`), { code: 'LLM_PROVIDER', status: 400, retryable: false }); return answers.splice(i, 1)[0].content; };

async function play(chat, mes, { answers = [], selection = null, mode = 'hud_roleplay', type = 'normal' } = {}) {
    const a = structuredClone(chat);
    let msg = null;
    if (mes !== null) {
        msg = { mes, is_user: true, is_system: false, extra: {} };
        if (selection) msg.extra.avereth_action_input = { v: 1, id: 'probe-1', revision: 1, base_revision: ai.actionPrefix(a), encounter: host.foldChat(a).state.encounter?.id || null, mode, selection: { id: 'sel-1', ...selection }, text: mes, label: mes };
        a.push(msg);
    }
    const calls = [];
    let result, threw = null;
    try { result = await runtime.prepareGenerationAsync(a, content, { type, settings, llm: llmOf(structuredClone(answers), calls) }); } catch (e) { threw = String(e.stack || e).split('\n').slice(0, 3).join(' | ').slice(0, 400); }
    const r = msg ? host.rec(msg) : null, f = host.foldChat(a);
    const o = r?.events?.findLast?.((e) => e.t === 'outcome.recorded')?.d.outcome;
    return { action: result?.action || null, notice: result?.notice || r?.action_error || null, panels: result?.panels ? result.panels.join('\n').slice(0, 400) : null, threw, calls,
        events: norm(r?.events || []), resolutions: (o?.resolutions || []).map((x) => `${x.type}:${x.status}${x.reason ? ':' + x.reason : ''}`), kind: o?.kind || null,
        state: sha(canonical(f.state)), fold: f.errors.length + f.failures.length, invariants: f.state.meta?.started && f.state.entities.pc?.sheet ? validate.validateState(f.state, content).length : 0,
        context: result?.context ? sha(typeof result.context === 'string' ? result.context : canonical(result.context)) : null };
}
const fx = fixtures();
const cache = new Map();
const chatOf = (name) => { if (name.startsWith('fixture:')) return fx[name.slice(8)].chat; if (!cache.has(name)) cache.set(name, loadJsonl(`${REPO}/${name}`)); return cache.get(name); };
const specs = JSON.parse(fs.readFileSync(`${R}/agents/backcompat/out/special_states.json`, 'utf8'));
const out = {};
for (const { where, tags } of specs) {
    const [name, endS] = where.split('@'), end = Number(endS);
    const prefix = chatOf(name).slice(0, end);
    const s = host.foldChat(prefix).state;
    const shared = {}, only = {};
    shared['#rest 30'] = await play(prefix, '#rest 30');
    shared['free: nothing mechanical'] = await play(prefix, 'I wait and look around.', { answers: [{ purpose: 'plan', content: '{"commands":[]}' }] });
    shared['free: rest'] = await play(prefix, 'I rest for half an hour.', { answers: [{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'activity', kind: 'rest', what: null, minutes: 30, until: null, quote: 'I rest for half an hour' }] }) }] });
    shared['swipe (stored record reused)'] = await play(prefix, null, { type: 'swipe' });
    const route = s.meta?.started && s.scene?.at ? kr.knownRoutes(s)[0] : null;
    if (route) shared[`#go ${route}`] = await play(prefix, `#go ${route}`);
    if (s.encounter?.negotiation) {
        shared['typed negotiation_answer (old kind)'] = await play(prefix, 'I accept.', { selection: { kind: 'negotiation_answer', accept: true } });
        shared['free: negotiation answer'] = await play(prefix, 'I accept.', { answers: [{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'negotiation_answer', accept: true, quote: 'I accept' }] }) }] });
        shared['typed negotiation_answer: decline'] = await play(prefix, 'No.', { selection: { kind: 'negotiation_answer', accept: false } });
    }
    const card = (s.decisions || []).find((d) => d.kind === 'payment' && d.state === 'needs_confirmation');
    if (card) shared[`#pay ${card.id}`] = await play(prefix, `#pay ${card.id}`);
    const claim = Object.values(s.party?.claims || {}).find((c) => c.amount - c.paid > 0);
    if (claim) shared['#party pay'] = await play(prefix, `#party pay ${claim.id} ${claim.amount - claim.paid}`);
    const offer = (s.decisions || []).find((d) => ['passive', 'skill'].includes(d.kind) && d.state !== 'closed') || null;
    const cls = (s.decisions || []).find((d) => d.kind === 'class' && d.state !== 'closed') || null;
    const offerId = offer?.id || cls?.options?.[0]?.id || null;
    if (offerId) shared['free: development.accept'] = await play(prefix, 'I accept the offered development.', { answers: [{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'development.accept', offer: offerId, replace: null, quote: 'I accept the offered development' }] }) }] });
    if (N) {
        if (offerId) only['typed development.accept'] = await play(prefix, 'Annehmen', { selection: { kind: 'development.accept', offer: offerId } });
        const t = s.meta?.started ? travel.travelOptions(s, content) : { blocked: 'no campaign', options: [] };
        only.travel = { blocked: t.blocked, open: t.options.filter((o) => !o.disabled).length, typed: [] };
        for (const o of t.options.filter((x) => !x.disabled).slice(0, 3)) {
            const r = await play(prefix, `Reise: ${o.label}`, { selection: { kind: 'go', move: o.kind, ...(o.kind === 'go' ? { to: o.to } : {}), ...(o.gate ? { gate: true } : {}), ...(o.enter ? { enter: true } : {}), label: o.label } });
            only.travel.typed.push({ key: o.key, action: r.action, notice: r.notice, res: r.resolutions, threw: r.threw, fold: r.fold, inv: r.invariants, calls: r.calls });
        }
        // a typed travel choice in a state where none is offered (what a stale or hand-made selection meets)
        if (t.blocked && s.meta?.started && s.scene?.at) { const r = await play(prefix, 'Reise', { selection: { kind: 'go', move: 'go', to: s.scene.at, label: 'x' } }); only['typed go while blocked'] = { action: r.action, notice: r.notice, events: r.events.length, threw: r.threw }; }
        if (s.entities?.pc?.sheet) {
            const inv = panes.inventoryModel(s, content), items = inv.groups.flatMap((g) => g.items);
            const first = items[0];
            for (const [tag, text] of [['#drop', first ? `#drop ${first.id}` : null], ['#use', first ? `#use ${(items.find((i) => i.useAs === 'system') || first).id}` : null], ['#unequip', inv.worn[0] ? `#unequip ${inv.worn[0].slot}` : null], ['#take', '#take obj.nothing_here']]) {
                if (!text) continue;
                const r = await play(prefix, text);
                only[tag] = { text, action: r.action, panel: (r.panels || r.notice || '').replace(/\s+/g, ' ').slice(0, 170), events: r.events.filter((e) => !['turn.begun', 'cmd.interpreted', 'cmd.resolved', 'outcome.recorded'].includes(e.t)).map((e) => e.t), threw: r.threw, fold: r.fold, inv: r.invariants };
            }
        }
    }
    out[where] = { tags, mode: s.mode, at: s.scene?.at || null, dead: s.entities?.pc?.status === 'dead', shared, only };
}
fs.writeFileSync(outFile, JSON.stringify(out));
console.log(`${build}: ${Object.keys(out).length} special states -> ${outFile}`);
