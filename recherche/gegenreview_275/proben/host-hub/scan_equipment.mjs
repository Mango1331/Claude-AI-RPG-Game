// Q4: worn gear in the inventory pane: is a worn piece also listed with "Fallen lassen" (catalog §3.2: confirmation for
// equipped or contract-bound pieces), and does "Ablegen" of the pane pass its own preview for every worn piece?
import path from 'node:path';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { ENGINE, SC, U20 } from './harness/lib.mjs';

const imp = (rel) => import(pathToFileURL(path.join(ENGINE, rel)).href);
const { foldChat } = await imp('src/host.js');
const { loadContentPack } = await imp('src/content.js');
const content = await loadContentPack(async (name) => JSON.parse(fs.readFileSync(path.join(ENGINE, 'content', name), 'utf8')));
const { inventoryModel } = await imp('src/ui/model/panes.js');
const { systemPreview } = await imp('src/ui/model/system_actions.js');
const { inventoryHtml } = await imp('src/ui/view/hub.js');

const chats = { ...Object.fromEntries(Object.entries(SC).map(([k, v]) => [k, v.chat])), u20: U20 };
const shapes = new Map(), wornListed = [], unequipRefused = [];
let states = 0;
for (const [name, chat] of Object.entries(chats)) {
    for (let n = 4; n <= chat.length; n++) {
        const s = foldChat(chat, n).state;
        if (!s.entities?.pc?.sheet || s.mode === 'creation' || s.encounter || s.pending_combat?.length) continue;
        states++;
        const eq = s.entities.pc.sheet.equipment || {};
        for (const [slot, r] of Object.entries(eq)) {
            if (!r) continue;
            const shape = typeof r === 'string' ? 'string' : `object{${Object.keys(r).sort().join(',')}}`;
            if (!shapes.has(shape)) shapes.set(shape, `${name}@${n} ${slot}=${JSON.stringify(r).slice(0, 120)}`);
            // the pane's own unequip (action_composer.js:279–280)
            const ref = typeof r === 'string' ? r : r?.object || r?.id;
            const pre = systemPreview(s, content, { type: 'unequip', object: `item.${ref}` });
            if (!pre.ok && unequipRefused.length < 5) unequipRefused.push(`${name}@${n} ${slot} ref=${ref}: ${pre.reason}`);
        }
        const m = inventoryModel(s, content);
        const wornNames = new Set(m.worn.map((w) => w.name));
        for (const i of m.groups.flatMap((g) => g.items)) {
            const wornRef = Object.values(eq).some((r) => r && (typeof r === 'string' ? `item.${r}` === i.id || r === i.id : r.object === i.id || r.id === i.id));
            if (wornRef && wornListed.length < 5) wornListed.push(`${name}@${n} ${i.id} drop=${i.drop} quest=${i.quest} html=${/data-av-drop="/.test(inventoryHtml(m)) ? 'has immediate drop buttons' : ''}`);
        }
    }
}
console.log('calm states', states);
console.log('equipment shapes', [...shapes]);
console.log('worn piece also listed in the pack (with Fallen lassen):', wornListed.length ? wornListed : 'never in the archived states');
console.log('"Ablegen" refused by its own preview:', unequipRefused.length ? unequipRefused : 'never in the archived states');
