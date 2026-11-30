// a mixed-mode refusal and what a regenerate of it does; and the archived planner habit replayed against the binding
import { load, scenarios, scripted } from './lib.mjs';
const root = process.cwd();
const { content, foldChat, rec, prepareGenerationAsync, ai } = await load(root);
const SC = scenarios(root);
const base = structuredClone(SC.s07_kampf.chat.slice(0, 75)), DUST = 'obj.loot.risen_bones.dust.f';
const chat = structuredClone(base), text = 'Here, take the grave dust, Ossen. You know what to do with it.';
chat.push({ mes: text, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in', revision: 1, base_revision: ai.actionPrefix(chat), encounter: null, mode: 'hud_free', selection: { id: 'sel', kind: 'give', object: DUST, to: 'npc.ossen' }, text, label: text } } });
// the planner's habit in the archive: a give always carries a number (qty 1 for one thing)
const plan = { commands: [{ seq: 1, type: 'give', object: DUST, qty: 1, to: 'npc.ossen', quote: 'take the grave dust, Ossen' }], hud_binding: { id: 'sel', decision: 'use', seqs: [1] } };
for (const type of ['normal', 'regenerate', 'swipe']) {
    const calls = [];
    const r = await prepareGenerationAsync(chat, content, { type, llm: scripted([{ purpose: 'plan', content: JSON.stringify(plan) }], calls, { strict: false }) });
    console.log(`${type}: action=${r.action} calls=[${calls}] notice="${r.notice}" events=${rec(chat.at(-1)).events?.length || 0} dust still his: ${foldChat(chat).state.objects[DUST].holder.entity === 'pc'}`);
}
