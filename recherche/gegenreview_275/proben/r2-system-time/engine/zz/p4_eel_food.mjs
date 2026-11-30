// P4: monster loot whose name holds a food word ("Eel-weir" -> eel) is offered as instant "Benutzen" in the "Nahrung"
// group; spoiled food too. What does the click do? (archived warrior chat of batch 20261103-171839Z)
import { content, loadChat, clone, system, planned, foldChat, rec } from './lib2.mjs';
import { inventoryModel } from '../src/ui/model/panes.js';
import { systemPreview } from '../src/ui/model/system_actions.js';
import { useOf, spoiled } from '../src/v4/items.js';
import { presentHtml } from '../src/ui/view/hub.js';
const FILE = '/home/user/Claude-AI-RPG-Game/testrun_10b/archiv/batch-20261103-171839Z/originals/001-guild-warrior.chat.jsonl.gz';
const chat = loadChat(FILE);
// first decision point where the pane offers the snake skin as instant use
let at = -1, s = null;
for (let i = 1; i < chat.length; i++) {
    if (!chat[i]?.is_user) continue;
    const st = foldChat(chat, i).state;
    if (st.mode !== 'story' || st.encounter || st.pending_combat?.length) continue;
    const it = inventoryModel(st, content).groups.flatMap((g) => g.items.map((x) => ({ ...x, group: g.key })));
    if (it.some((x) => /Snake Skin/.test(x.name) && x.useAs === 'system')) { at = i; s = st; break; }
}
const items = inventoryModel(s, content).groups.flatMap((g) => g.items.map((x) => ({ ...x, group: g.key })));
const skin = items.find((x) => /Snake Skin/.test(x.name)), fang = items.find((x) => /Snake Fang/.test(x.name));
const o = s.objects[skin.id];
console.log(`decision point before message ${at}: ${s.places[s.scene.at].name}; ${skin.name} (${skin.id}) x${skin.units}: group "${skin.group}", useAs ${skin.useAs}; object use ${o.use ?? '(none: by name)'} -> useOf ${useOf(content, o)}; source ${JSON.stringify(o.source)}`);
console.log(`${fang.name}: group "${fang.group}", useAs ${fang.useAs}`);
console.log('preview:', JSON.stringify(systemPreview(s, content, { type: 'use', object: skin.id, qty: 1 })));
const c = clone(chat.slice(0, at));
const r = await system(c, `#use ${skin.id}`);
const s2 = foldChat(c).state;
console.log(`#use ${skin.id} -> ${r.action}, calls ${r.calls.length}: ${(r.panels || []).join(' / ').replace(/\n/g, ' ⏎ ')}`);
console.log(`units after: ${s2.objects[skin.id]?.qty ?? 0} (before ${o.qty ?? 1}); events ${r.events.map((e) => e.t).join(',')}`);
// spoiled food: first decision point with spoiled stew offered
let at2 = -1, s3 = null;
for (let i = 1; i < chat.length; i++) {
    if (!chat[i]?.is_user) continue;
    const st = foldChat(chat, i).state;
    if (st.mode !== 'story' || st.encounter || st.pending_combat?.length) continue;
    const it = inventoryModel(st, content).groups.flatMap((g) => g.items).filter((x) => x.useAs === 'system' && spoiled(st, st.objects[x.id]));
    if (it.length) { at2 = i; s3 = st; break; }
}
if (s3) {
    const sp = inventoryModel(s3, content).groups.flatMap((g) => g.items).find((x) => x.useAs === 'system' && spoiled(s3, s3.objects[x.id]));
    const c2 = clone(chat.slice(0, at2));
    const r2 = await system(c2, `#use ${sp.id}`);
    console.log(`\nspoiled food before message ${at2}: ${sp.name} (fresh_until ${s3.objects[sp.id].fresh_until}, now ${s3.clock.minute}) -> ${r2.action}, calls ${r2.calls.length}: ${(r2.panels || []).join(' / ').replace(/\n/g, ' ⏎ ')}`);
} else console.log('no spoiled food offered in this chat');
