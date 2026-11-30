import { load, scenarios, scripted } from './lib.mjs';
const root = process.cwd();
const { content, foldChat, rec, prepareGenerationAsync, ai } = await load(root);
const SC = scenarios(root);
for (const [name, n] of [['s10_charakter', 83], ['s07_kampf', 49], ['s08_handel', 55]]) {
    const chat = structuredClone(SC[name].chat.slice(0, n)), s0 = foldChat(chat).state;
    const text = 'Ablehnen: Klassenwahl (Rang E)';
    chat.push({ mes: text, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-1', revision: 1, base_revision: ai.actionPrefix(chat), encounter: null, mode: 'hud_roleplay', selection: { id: 'sel-1', kind: 'development.decline', offer: 'dec.class.e' }, text, label: text } } });
    const calls = [];
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([], calls, { strict: false }) });
    const s1 = foldChat(chat).state, ev = rec(chat.at(-1)).events;
    const o = ev.findLast((e) => e.t === 'outcome.recorded').d.outcome;
    console.log(`${name}@${n}: action=${r.action} (a narrated turn follows) calls=[${calls}] events=${ev.map((e) => e.t).join(',')}`);
    console.log(`   turn ${s0.turn}->${s1.turn}; clock ${s0.clock.minute}->${s1.clock.minute}; class decision still open: ${s1.decisions.some((d) => d.id === 'dec.class.e')}; pulse: ${JSON.stringify(o.auth?.pulse || null)?.slice(0, 200)}`);
    console.log(`   line: ${o.actions[0]}`);
}
