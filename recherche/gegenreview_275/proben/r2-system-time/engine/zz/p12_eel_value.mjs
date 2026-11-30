// P12: the loot named with a food word in the two archived chats: its value and on how many decision points the pane
// offers it as instant "Benutzen" in the group "Nahrung".
import fs from 'node:fs';
import { content, loadChat, foldChat } from './lib2.mjs';
import { inventoryModel } from '../src/ui/model/panes.js';
const files = ['/home/user/Claude-AI-RPG-Game/testrun_10b/archiv/batch-20261103-171839Z/originals/001-guild-warrior.chat.jsonl.gz'];
const dir = '/home/user/Claude-AI-RPG-Game/testrun_10b/archiv/user-20261119-010838/originals';
for (const f of fs.readdirSync(dir)) if (/\.jsonl/.test(f)) files.push(`${dir}/${f}`);
for (const file of files) {
    const chat = loadChat(file);
    let points = 0, first = null, val = {};
    let st = null;
    for (let i = 0; i < chat.length; i++) {
        const f = foldChat(chat, i + 1, st ? { state: st, index: i } : null); if (f.failures.length) break; st = f.state;
        const s = st;
        if (!s.meta?.started || s.mode !== 'story' || s.encounter || s.pending_combat?.length || !chat[i + 1]?.is_user) continue;
        const loot = inventoryModel(s, content).groups.flatMap((g) => g.items.map((x) => ({ ...x, g: g.key }))).filter((x) => x.useAs === 'system' && /^obj\.(loot|reward)\./.test(x.id));
        if (!loot.length) continue;
        points++; first ??= i;
        for (const x of loot) val[x.name] = `${x.units} × ${s.objects[x.id].value_cp} cp, group ${x.g}`;
    }
    console.log(`${file.split('/').slice(-3).join('/')}: ${points} decision points (first after message ${first}); ${JSON.stringify(val)}`);
}
