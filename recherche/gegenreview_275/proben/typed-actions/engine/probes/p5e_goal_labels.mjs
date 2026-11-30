import { load, scenarios, scripted } from './lib.mjs';
const root = process.cwd();
const { content, foldChat, rec, prepareGenerationAsync, ai } = await load(root);
const { growthModel } = await import(`${root}/src/ui/model/growth.js`);
const { sheetModel } = await import(`${root}/src/ui/model/panes.js`);
const { sheetHtml } = await import(`${root}/src/ui/view/hub.js`);
const { itemTraits } = await import(`${root}/src/v4/items.js`);
const SC = scenarios(root);
const chat = structuredClone(SC.s10_charakter.chat.slice(0, 83)), r = rec(chat.findLast((m) => m.extra?.avereth?.events?.length));
const name = 'Primer of the Bolt', teaches = { source: 'manual', fn: 'bolt', tags: ['Arcane'], aspects: null };
r.events.splice(-1, 0, { t: 'object.created', d: { object: { id: 'obj.primer', name, kind: 'document', stack: false, qty: 1, unit: null, ...itemTraits(content, { name, kind: 'document', teaches }, 0), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: 1, how: 'loot' } } } });
const push = (selection, text) => chat.push({ mes: text, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-1', revision: 1, base_revision: ai.actionPrefix(chat), encounter: null, mode: 'hud_roleplay', selection: { id: 'sel-1', ...selection }, text, label: text } } });
for (const sel of [{ kind: 'train', learn: 'STR', minutes: 60 }, { kind: 'study', material: 'obj.primer', minutes: 60 }]) {
    push(sel, 'Lernen');
    await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([], [], { strict: false }) });
    chat.push({ mes: 'He works.', is_user: false, is_system: false, extra: {} });
}
const s = foldChat(chat).state, g = growthModel(s, content);
console.log('goals in the state:', JSON.stringify(Object.values(s.growth.goals).map((x) => ({ id: x.id, target: x.target, source: x.source.name, lp: x.lp, need: x.need }))));
console.log('pane goals:', JSON.stringify(g.learning.goals));
const html = sheetHtml(sheetModel(s, content), g, { learnOpen: true });
console.log('Lernziele markup:', html.match(/Lernziele[\s\S]*?<\/ul>/)?.[0].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
