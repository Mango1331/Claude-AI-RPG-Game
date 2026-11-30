// Q5 (mixed mode): how strictly a planner's bound command must restate a study/train selection; what the host puts back
import { load, scenarios, scripted } from './lib.mjs';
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
async function mixed(chat, selection, plan, text = 'I sit down with the primer.') {
    const calls = [];
    chat.push({ mes: text, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in', revision: 1, base_revision: ai.actionPrefix(chat), encounter: null, mode: 'hud_free', selection: { id: 'sel', ...selection }, text, label: text } } });
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify(plan) }, { purpose: 'plan', content: JSON.stringify(plan) }], calls, { strict: false }) });
    const record = rec(chat.at(-1));
    return { r, calls, err: record?.action_error || null, ran: (record?.events || []).find((e) => e.t === 'cmd.interpreted')?.d.commands, res: (record?.events || []).filter((e) => e.t === 'cmd.resolved').map((e) => `${e.d.seq}:${e.d.type}:${e.d.status}${e.d.reason ? '(' + e.d.reason + ')' : ''}`).join(' | '), time: (record?.events || []).filter((e) => e.t === 'time.advanced').map((e) => e.d.minutes) };
}
const B = { id: 'sel', decision: 'use', seqs: [1] };
const act = (kind, extra) => ({ seq: 1, type: 'activity', kind, what: null, minutes: 60, until: null, learn: null, learn_rank: null, teacher: null, tags: null, aspects: null, material: null, quote: 'I sit down with the primer', ...extra });
const cases = [
    ['study(material) bound exactly', { kind: 'study', material: 'obj.primer', minutes: 60 }, [act('study', { material: 'obj.primer' })]],
    ['study(material): the planner also names the technique (learn: "bolt")', { kind: 'study', material: 'obj.primer', minutes: 60 }, [act('study', { material: 'obj.primer', learn: 'bolt' })]],
    ['study(material): the planner writes kind "train"', { kind: 'study', material: 'obj.primer', minutes: 60 }, [act('train', { material: 'obj.primer' })]],
    ['study(material): the planner omits minutes (null)', { kind: 'study', material: 'obj.primer', minutes: 60 }, [act('study', { material: 'obj.primer', minutes: null })]],
    ['study(material) until evening: the planner writes the minutes it computed', { kind: 'study', material: 'obj.primer', until: 'evening' }, [act('study', { material: 'obj.primer', minutes: 295, until: null })]],
    ['study(material): what/rank/tags/aspects/teacher of the planner (ignored fields)', { kind: 'study', material: 'obj.primer', minutes: 60 }, [act('study', { material: 'obj.primer', what: 'the primer', learn_rank: 'E', tags: ['Fire'], aspects: ['Fire'], teacher: 'npc.ossen' })]],
    ['train(skill): the planner writes the Skill\'s name instead of its id', { kind: 'train', learn: 'mage.flame_lance', minutes: 60 }, [act('train', { learn: 'Flame Lance' })]],
    ['train(STR) bound + a further rest', { kind: 'train', learn: 'STR', minutes: 60 }, [act('train', { learn: 'STR' }), { seq: 2, type: 'activity', kind: 'rest', what: null, minutes: 30, until: null, learn: null, learn_rank: null, teacher: null, tags: null, aspects: null, material: null, quote: 'then I rest for half an hour' }]],
    ['train(STR): a go first, the training bound as seq 2', { kind: 'train', learn: 'STR', minutes: 60 }, [{ seq: 1, type: 'go', to: 'loc.old_crown_catacombs.l2_s2', quote: 'I walk back to the last room' }, act('train', { learn: 'STR', seq: 2 })], { id: 'sel', decision: 'use', seqs: [2] }],
    ['train(STR) + study(STR) (the other kind, the documented gap)', { kind: 'train', learn: 'STR', minutes: 60 }, [act('train', { learn: 'STR' }), act('study', { learn: 'STR', seq: 2, quote: 'and study the forms' })]],
];
for (const [label, sel, commands, binding] of cases) {
    const chat = withPrimer();
    const text = commands.map((c) => c.quote).join('. ') + '.';
    const x = await mixed(chat, sel, { commands, hud_binding: binding || B }, text);
    console.log(`${label}\n    -> ${x.err ? 'REFUSED: ' + x.err : 'ran'} | ${x.res || '-'} | time ${JSON.stringify(x.time)}${x.ran ? ' | bound command as run: ' + JSON.stringify(x.ran.find((c) => (binding || B).seqs.includes(c.seq))) : ''}`);
}
