// "#go <id>" against the typed travel choice of the same option, on old states (.275): the same mechanical events?
import { ROOTS, mod, productContent, fixtures, canonical, diffPaths } from './lib.mjs';
const root = ROOTS.p275;
const host = await mod(root, 'src/host.js'), runtime = await mod(root, 'src/v4/runtime.js'), ai = await mod(root, 'src/action_input.js'), travel = await mod(root, 'src/v4/travel_options.js');
const content = await productContent(root);
const play = async (chat, mes, selection) => { const a = structuredClone(chat); const msg = { mes, is_user: true, is_system: false, extra: {} }; if (selection) msg.extra.avereth_action_input = { v: 1, id: 'in', revision: 1, base_revision: ai.actionPrefix(a), encounter: null, mode: 'hud_roleplay', selection: { id: 'sel', ...selection }, text: mes, label: mes }; a.push(msg); const r = await runtime.prepareGenerationAsync(a, content, { type: 'normal', settings: { planner: true }, llm: async () => { throw new Error('no llm'); } }); return { action: r.action, events: host.rec(msg)?.events || [] }; };
// the mechanical part of the events: without the player's words, the input text and the record of what was understood
const strip = (evs) => JSON.parse(JSON.stringify(evs.filter((e) => !['turn.begun', 'cmd.interpreted'].includes(e.t)), (k, v) => (k === 'quote' || k === 'input' || k === 'input_hash' ? undefined : v)));
let n = 0, same = 0; const diffs = [];
for (const [name, f] of Object.entries(fixtures())) {
    const ends = []; for (let end = 2; end <= f.chat.length; end++) if (end === f.chat.length || (f.chat[end].is_user && !f.chat[end].is_system)) ends.push(end);
    for (const end of [...new Set([...ends.filter((_, i) => i % 6 === 5), f.chat.length])]) {
        const prefix = f.chat.slice(0, end), s = host.foldChat(prefix).state;
        if (!s.meta?.started || !s.entities.pc?.sheet) continue;
        for (const o of travel.travelOptions(s, content).options.filter((x) => !x.disabled && x.kind === 'go' && typeof x.to === 'string')) {
            if (travel.travelById(s, content, o.to)?.key !== o.key) continue;
            const a = await play(prefix, `Reise: ${o.label}`, { kind: 'go', move: 'go', to: o.to, ...(o.gate ? { gate: true } : {}), ...(o.enter ? { enter: true } : {}), label: o.label });
            const b = await play(prefix, `#go ${o.to}`);
            n++;
            if (canonical(strip(a.events)) === canonical(strip(b.events)) && a.action === b.action) same++;
            else if (diffs.length < 6) diffs.push({ where: `${name}@${end}`, key: o.key, actions: [a.action, b.action], paths: diffPaths(strip(a.events), strip(b.events), '', [], 6) });
        }
    }
}
console.log(JSON.stringify({ options_compared: n, typed_equals_go: same, differing: n - same }));
for (const d of diffs) console.log('DIFF', JSON.stringify(d).slice(0, 900));
