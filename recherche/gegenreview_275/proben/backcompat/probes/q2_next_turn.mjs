// Q2: continue older chats with a NEW turn on one build, through every input path. The chats are the fixtures as the
// older builds stored them (records of .215–.270); nothing of them is changed, the new message is appended to a copy.
//   shared inputs (both builds; dumps compared):  #rest 30 · #go <id> (the ids .270 offered) · free text with a scripted
//                                                 planner (a GO to such an id; a rest of 30 minutes)
//   .275 only (checked against invariants):       a typed travel choice for every open option of "Wege & Ziele" against
//                                                 #go <id>; #drop/#take and #unequip/#equip round trips; #use
// Usage: node q2_next_turn.mjs <p270|p275> <out.json>
import fs from 'node:fs';
import { ROOTS, mod, productContent, fixtures, canonical, sha } from './lib.mjs';
const [build, outFile] = process.argv.slice(2);
const root = ROOTS[build];
const host = await mod(root, 'src/host.js');
const runtime = await mod(root, 'src/v4/runtime.js');
const ai = await mod(root, 'src/action_input.js');
const trade = await mod(root, 'src/v4/trade.js');
const kr = await mod(root, 'src/v4/known_routes.js');
const validate = await mod(root, 'src/validate.js');
const N = build === 'p275';
const travel = N ? await mod(root, 'src/v4/travel_options.js') : null;
const panes = N ? await mod(root, 'src/ui/model/panes.js') : null;
const content = await productContent(root);
const settings = { enabled: true, budget: 1400, rulesBudget: 800, recentTurns: 4, hud: 'closed', planner: true };

const VOLATILE = new Set(['ms', 'perf', 'engine_ms', 'fold_ms', 'wait_ms', 'build']);
const norm = (x) => JSON.parse(JSON.stringify(x ?? null, (k, v) => (VOLATILE.has(k) ? undefined : v)));
const scripted = (answers, calls) => async ({ purpose }) => { calls.push(purpose); const i = answers.findIndex((a) => a.purpose === purpose); if (i < 0) { const e = new Error(`unscripted ${purpose}`); e.code = 'LLM_PROVIDER'; e.status = 400; e.retryable = false; throw e; } return answers.splice(i, 1)[0].content; };

/** One new player message on a copy of the chat; what the engine made of it. */
async function play(chat, mes, { answers = [], input = null } = {}) {
    const a = structuredClone(chat);
    const msg = { mes, is_user: true, is_system: false, extra: {} };
    if (input) msg.extra.avereth_action_input = { v: 1, id: 'probe-1', revision: 1, base_revision: ai.actionPrefix(a), encounter: host.foldChat(a).state.encounter?.id || null, mode: input.mode || 'hud_roleplay', selection: input.selection, text: mes, label: input.label || mes };
    a.push(msg);
    const calls = [];
    let result, threw = null;
    try { result = await runtime.prepareGenerationAsync(a, content, { type: 'normal', settings, llm: scripted(structuredClone(answers), calls) }); } catch (e) { threw = String(e.stack || e).split('\n').slice(0, 3).join(' | ').slice(0, 400); }
    const r = host.rec(msg), f = host.foldChat(a);
    const o = r?.events?.findLast?.((e) => e.t === 'outcome.recorded')?.d.outcome;
    // the host's own handling of a command panel, so that a following message sees the chat as SillyTavern holds it
    if (result?.action === 'panels') { msg.is_system = true; a.push({ name: 'Avereth System', is_user: false, is_system: true, mes: '```\n' + result.panels.join('\n\n') + '\n```', extra: { type: 'comment', avereth_panel: true } }); }
    return { chat: a, state: f.state, out: { input: mes, action: result?.action || null, notice: result?.notice || null, panels: result?.panels || null, threw, calls,
        events: norm(r?.events || []), action_error: r?.action_error || null, resolutions: (o?.resolutions || []).map((x) => [x.seq, x.type, x.status, x.reason || null]),
        gos: norm(o?.auth?.gos || []), pulse: norm(o?.auth?.pulse || null), state: sha(canonical(f.state)), fold_errors: f.errors.length, fold_failures: f.failures.length,
        context_sha: result?.context ? sha(typeof result.context === 'string' ? result.context : canonical(result.context)) : null, invariants: f.state.meta?.started ? validate.validateState(f.state, content) : [] } };
}
const carried = (s) => { const m = {}; for (const o of trade.carriedObjects(s, content)) { const k = `${o.name}|${o.template || ''}`; m[k] = (m[k] || 0) + trade.heldUnits(s, o.id); } return Object.fromEntries(Object.entries(m).filter(([, n]) => n > 0).sort()); };
const worn = (s) => canonical(s.entities.pc.sheet.equipment || {});
const vitals = (s) => { const sh = s.entities.pc.sheet; return { hp: sh.hp, mp: sh.mp, sta: sh.sta, coin: sh.coin_cp, minute: s.clock.minute, at: s.scene.at }; };

const result = { build, shared: {}, only275: {}, summary: {} };
const fx = fixtures();
for (const [name, f] of Object.entries(fx)) {
    const chat = f.chat;
    // the states a player could continue from: before each player message and at the head
    const ends = [];
    for (let end = 2; end <= chat.length; end++) if (end === chat.length || (chat[end].is_user && !chat[end].is_system)) ends.push(end);
    const chosen = [...new Set([...ends.filter((_, i) => i % 4 === 3), chat.length])];
    for (const end of chosen) {
        const prefix = chat.slice(0, end);
        const fold = host.foldChat(prefix);
        const s = fold.state;
        if (!s.meta?.started || s.mode === 'creation' || !s.entities.pc?.sheet) continue;
        const key = `${name}@${end}`;
        const routes = kr.knownRoutes(s).slice(0, 2);
        const shared = {};
        shared['#rest 30'] = (await play(prefix, '#rest 30')).out;
        shared['free: rest'] = (await play(prefix, 'I rest for half an hour.', { answers: [{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'activity', kind: 'rest', what: null, minutes: 30, until: null, quote: 'I rest for half an hour' }] }) }] })).out;
        for (const id of routes) {
            shared[`#go ${id}`] = (await play(prefix, `#go ${id}`)).out;
            const words = `I go to ${s.places[id].name}`;
            shared[`free: go ${id}`] = (await play(prefix, `${words}.`, { answers: [{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'go', to: id, quote: words }] }) }] })).out;
        }
        result.shared[key] = { mode: s.mode, at: s.scene.at, encounter: !!s.encounter, negotiation: !!s.encounter?.negotiation, present: s.scene.present.length - 1, inputs: shared };
        if (!N) continue;
        // ------------------------------------------------------------------ .275 only
        const only = { typed_go: [], system: [] };
        const t = travel.travelOptions(s, content);
        for (const o of t.options.filter((x) => !x.disabled).slice(0, 8)) {
            const selection = { id: 'sel-1', kind: 'go', move: o.kind, ...(o.kind === 'go' ? { to: o.to } : {}), ...(o.gate ? { gate: true } : {}), ...(o.enter ? { enter: true } : {}), label: o.label };
            const typed = (await play(prefix, `Reise: ${o.label}`, { input: { selection } })).out;
            const row = { key: o.key, group: o.group, typed: { action: typed.action, notice: typed.notice, error: typed.action_error, res: typed.resolutions, threw: typed.threw, calls: typed.calls, inv: typed.invariants.length, fold: typed.fold_errors } };
            if (o.kind === 'go' && typeof o.to === 'string' && travel.travelById(s, content, o.to)?.key === o.key) {
                const go = (await play(prefix, `#go ${o.to}`)).out;
                // the same mechanical events but for the quotes and the input's own text
                const strip = (evs) => canonical(JSON.parse(JSON.stringify(evs, (k, v) => (['quote', 'input', 'text', 'source', 'label', 'acts', 'ir', 'lines', 'actions', 'extra', 'engine_lines', 'narration'].includes(k) ? undefined : v))));
                row.same_as_go = strip(typed.events) === strip(go.events) && typed.state.length > 0;
                row.go = { action: go.action, res: go.resolutions, error: go.action_error };
            }
            only.typed_go.push(row);
        }
        // system actions of the inventory, as the pane offers them
        const before = { carried: carried(s), worn: worn(s), vitals: vitals(s) };
        if (!s.encounter && !s.pending_combat?.length) {
            const inv = panes.inventoryModel(s, content);
            const items = inv.groups.flatMap((g) => g.items);
            // drop one unit of the first droppable thing and take it back
            const d = items.find((i) => i.drop && !i.quest);
            if (d) {
                const p1 = await play(prefix, `#drop ${d.id}${d.units > 1 ? ' 1' : ''}`);
                const laid = Object.values(p1.state.objects || {}).filter((o) => o.laid_by_pc && o.holder?.loc === p1.state.scene.at);
                const row = { what: 'drop→take', item: d.name, drop: { action: p1.out.action, res: p1.out.resolutions, panel: (p1.out.panels || []).join(' ').slice(0, 160), threw: p1.out.threw, inv: p1.out.invariants.length }, laid: laid.map((o) => o.id) };
                row.after_drop_missing = canonical(carried(p1.state)) !== canonical(before.carried);
                if (laid.length) {
                    const p2 = await play(p1.chat, `#take ${laid.at(-1).id}`);
                    row.take = { action: p2.out.action, res: p2.out.resolutions, panel: (p2.out.panels || []).join(' ').slice(0, 160), threw: p2.out.threw, inv: p2.out.invariants.length };
                    row.restored = canonical(carried(p2.state)) === canonical(before.carried);
                    row.vitals_same = canonical(vitals(p2.state)) === canonical(before.vitals);
                    row.fold = p2.out.fold_errors + p2.out.fold_failures;
                }
                only.system.push(row);
            }
            // take off the first worn piece and put it on again
            const w = inv.worn[0];
            if (w) {
                const p1 = await play(prefix, `#unequip ${w.slot}`);
                const row = { what: 'unequip→equip', slot: w.slot, item: w.name, unequip: { action: p1.out.action, res: p1.out.resolutions, panel: (p1.out.panels || []).join(' ').slice(0, 160), threw: p1.out.threw, inv: p1.out.invariants.length } };
                row.slot_empty = !p1.state.entities.pc.sheet.equipment?.[w.slot];
                const gained = Object.keys(carried(p1.state)).filter((k) => (carried(p1.state)[k] || 0) > (before.carried[k] || 0));
                row.in_bag = gained;
                const back = panes.inventoryModel(p1.state, content).groups.flatMap((g) => g.items).find((i) => i.equippable && gained.includes(`${i.name}|${trade.carriedObjects(p1.state, content).find((o) => o.id === i.id)?.template || ''}`));
                if (back) {
                    const p2 = await play(p1.chat, `#equip ${back.id}`);
                    row.equip = { action: p2.out.action, res: p2.out.resolutions, panel: (p2.out.panels || []).join(' ').slice(0, 160), threw: p2.out.threw, inv: p2.out.invariants.length };
                    row.restored = worn(p2.state) === before.worn && canonical(carried(p2.state)) === canonical(before.carried);
                    row.vitals_same = canonical(vitals(p2.state)) === canonical(before.vitals);
                    row.fold = p2.out.fold_errors + p2.out.fold_failures;
                }
                only.system.push(row);
            }
            // an ordinary restorative or food
            const u = items.find((i) => i.useAs === 'system');
            if (u) {
                const p1 = await play(prefix, `#use ${u.id}`);
                const sh = p1.state.entities.pc.sheet;
                only.system.push({ what: 'use', item: u.name, use: { action: p1.out.action, res: p1.out.resolutions, panel: (p1.out.panels || []).join(' ').slice(0, 200), threw: p1.out.threw, inv: p1.out.invariants.length },
                    units: [u.units, Object.entries(carried(p1.state)).find(([k]) => k.startsWith(`${u.name}|`))?.[1] || 0], minute_same: p1.state.clock.minute === s.clock.minute, vit: [vitals(s), vitals(p1.state)].map((v) => `${v.hp}/${v.mp}/${v.sta}`), fold: p1.out.fold_errors + p1.out.fold_failures });
            }
        }
        result.only275[key] = only;
    }
}
fs.writeFileSync(outFile, JSON.stringify(result));
console.log(`${build}: ${Object.keys(result.shared).length} states -> ${outFile}`);
