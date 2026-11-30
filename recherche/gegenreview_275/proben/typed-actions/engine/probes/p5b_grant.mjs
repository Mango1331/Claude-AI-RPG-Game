// Q5: a goal completed in a typed turn: withGrowth grants the Skill, the Forge is asked once, a regenerate asks nobody
import { load, scenarios } from './lib.mjs';
const root = process.cwd();
const { content, foldChat, rec, prepareGenerationAsync, ai } = await load(root);
const { itemTraits } = await import(`${root}/src/v4/items.js`);
const SC = scenarios(root);
function withPrimer() {
    const chat = structuredClone(SC.s10_charakter.chat.slice(0, 83)), r = rec(chat.findLast((m) => m.extra?.avereth?.events?.length));
    const name = 'Primer of the Bolt', teaches = { source: 'manual', fn: 'bolt', tags: ['Arcane'], aspects: null };
    r.events.splice(-1, 0, { t: 'object.created', d: { object: { id: 'obj.primer', name, kind: 'document', stack: false, qty: 1, unit: null, ...itemTraits(content, { name, kind: 'document', teaches }, 0), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: 1, how: 'loot' } } } });
    return chat;
}
const push = (chat, selection, text) => chat.push({ mes: text, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-1', revision: 1, base_revision: ai.actionPrefix(chat), encounter: null, mode: 'hud_roleplay', selection: { id: 'sel-1', ...selection }, text, label: text } } });
const forge = (q) => JSON.stringify({ skills: JSON.parse(q.messages[1].content).drafts.map((d) => ({ key: d.key, name: 'Cinder Dart', flavor: 'A thread of heat leaves his fingers.' })) });
const run = async (chat, { plan = null, type = 'normal' } = {}) => {
    const calls = [];
    const llm = async (q) => { calls.push(q.purpose); if (q.purpose === 'plan') return plan; if (q.purpose.startsWith('forge')) return forge(q); throw new Error('unexpected ' + q.purpose); };
    const r = await prepareGenerationAsync(chat, content, { type, llm });
    return { r, calls };
};
const evs = (chat) => rec(chat.at(-1))?.events || [];
const strip = (c) => JSON.stringify(evs(c).filter((e) => !['turn.begun', 'cmd.interpreted'].includes(e.t)).map((e) => { const d = structuredClone(e.d); if (e.t === 'cmd.resolved') delete d.quote; if (e.t === 'outcome.recorded') { for (const x of d.outcome?.resolutions || []) delete x.quote; d.outcome.actions = d.outcome.actions.map((a) => a.replace(/"[^"]*"/g, '"…"')); } return [e.t, d]; }));

const chat = withPrimer();
push(chat, { kind: 'study', material: 'obj.primer', minutes: 60 }, 'Lernen: Primer of the Bolt (1 Stunde)');
await run(chat);
const goal = Object.values(foldChat(chat).state.growth.goals)[0];
rec(chat.at(-1)).events.push({ t: 'growth.progress', d: { goal: goal.id, lp: 95 - goal.lp, total: 95, need: goal.need } });
chat.push({ mes: 'He works.', is_user: false, is_system: false, extra: {} });
const base = structuredClone(chat);
const a = structuredClone(base), b = structuredClone(base);
push(a, { kind: 'study', material: 'obj.primer', minutes: 60 }, 'Lernen: Primer of the Bolt (1 Stunde)');
const ta = await run(a);
console.log('typed completion: action', ta.r.action, 'calls', ta.calls, '| events:', evs(a).map((e) => e.t).join(','));
const sa = foldChat(a).state;
console.log('  skills', Object.keys(sa.entities.pc.sheet.skills).join(','), '| goals', Object.keys(sa.growth.goals).join(',') || '-', '| learned', JSON.stringify(evs(a).findLast((e) => e.t === 'outcome.recorded').d.outcome.learned).slice(0, 220));
b.push({ mes: 'I study the primer for an hour.', is_user: true, is_system: false, extra: {} });
const tb = await run(b, { plan: JSON.stringify({ commands: [{ seq: 1, type: 'activity', kind: 'study', what: null, minutes: 60, until: null, learn: null, learn_rank: null, teacher: null, tags: null, aspects: null, material: 'obj.primer', quote: 'I study the primer for an hour.' }] }) });
console.log('planned completion: calls', tb.calls, '| typed vs planned:', strip(a) === strip(b) ? 'EQUAL' : 'DIFFER');
const before = JSON.stringify(rec(a.at(-1)).events);
for (const type of ['regenerate', 'swipe']) { const t = await run(a, { type }); console.log(`${type}: action ${t.r.action} calls [${t.calls}] record unchanged ${JSON.stringify(rec(a.at(-1)).events) === before} skills ${Object.keys(foldChat(a).state.entities.pc.sheet.skills).length}`); }
