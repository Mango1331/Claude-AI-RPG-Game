import fs from 'node:fs'; import zlib from 'node:zlib';
import { content, foldChat, clone } from './lib.mjs';
import { inventoryModel, paymentsModel } from '../src/ui/model/panes.js';
const file = '/home/user/Claude-AI-RPG-Game/testrun_10b/archiv/batch-20261103-171839Z/originals/001-guild-warrior.chat.jsonl.gz';
const chat = zlib.gunzipSync(fs.readFileSync(file)).toString('utf8').split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l)).filter((o) => 'mes' in o);
for (const at of [152, 182]) {
    const s = foldChat(chat, at + 1).state;
    const inv = inventoryModel(s, content);
    console.log('@' + at, 'place', s.places[s.scene.at].name, '| worn', inv.worn.map((w) => `${w.slot}:${w.name}`).join(', '));
    for (const it of inv.groups.flatMap((g) => g.items)) console.log('   ', it.id, '|', it.name, '| use', it.use, '| equippable', it.equippable, '| useAs', it.useAs, '| quest', it.quest);
    console.log('   last reply tail:', JSON.stringify(chat[at].mes.slice(-300)));
    console.log('   next player msg:', JSON.stringify(chat[at + 1]?.mes.slice(0, 200)));
}
