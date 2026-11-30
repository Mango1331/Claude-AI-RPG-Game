import { load, scenarios, scripted } from './lib.mjs';
const root = process.cwd();
const { content, foldChat, rec, prepareGenerationAsync, ai } = await load(root);
const { inventoryModel } = await import(`${root}/src/ui/model/panes.js`);
const { inventoryHtml } = await import(`${root}/src/ui/view/hub.js`);
const SC = scenarios(root);
const chat = structuredClone(SC.s10_charakter.chat.slice(0, 83)), s = foldChat(chat).state;
const m = inventoryModel(s, content, {});
const STONE = 'obj.reward.enct36.monold_crown_catacombs_c1_l2_e2.1';
const html = inventoryHtml(m);
for (const id of [STONE, 'obj.loot.return_stone.enc_t36.mon_old_crown_catacombs_c1_l2_e2']) {
    const li = html.split('<li>').find((x) => x.includes(`data-av-use-turn="${id}"`));
    console.log('row:', li?.replace(/<[^>]+>/g, (t) => (/button|title/.test(t) ? t : ' ')).replace(/\s+/g, ' ').slice(0, 520));
}
const sel = { kind: 'use', object: STONE };
console.log('check:', JSON.stringify(ai.validateActionSelection({ id: 'x', ...sel }, s, content)).slice(0, 300));
const text = 'Benutzen: E-Rank Skill Stone';
chat.push({ mes: text, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-1', revision: 1, base_revision: ai.actionPrefix(chat), encounter: null, mode: 'hud_roleplay', selection: { id: 'sel-1', ...sel }, text, label: text } } });
const calls = [];
const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([], calls, { strict: false }) });
const s1 = foldChat(chat).state;
console.log('typed use of the stone: action', r.action, 'calls', calls, 'events', rec(chat.at(-1)).events.map((e) => e.t).join(','));
console.log('  stone still held:', !!(s1.objects[STONE]?.holder?.entity === 'pc' && (s1.objects[STONE].qty ?? 1) > 0), '| skills', Object.keys(s.entities.pc.sheet.skills).length, '->', Object.keys(s1.entities.pc.sheet.skills).length, Object.keys(s1.entities.pc.sheet.skills).join(','));
