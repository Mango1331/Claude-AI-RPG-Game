// Probe 4: the user's own campaign of 29.11. (.268), Guild hall of Ashbridge: the clerk's brass measuring rod.
// Usage: node zz/p4_guild_rod.mjs
import fs from 'node:fs'; import zlib from 'node:zlib';
import { content, foldChat, system, events, clone, rec } from './lib.mjs';
import { presentModel } from '../src/ui/model/panes.js';
import { presentHtml } from '../src/ui/view/hub.js';
import { traderHere } from '../src/v4/planner.js';
import { truth } from '../src/knowledge.js';

function load(file) {
    const text = /\.gz$/.test(file) ? zlib.gunzipSync(fs.readFileSync(file)).toString('utf8') : fs.readFileSync(file, 'utf8');
    return text.split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l)).filter((o) => 'mes' in o);
}
const CASES = [
    ['user-20261129-004725-268/originals/chat.jsonl', 'brass measuring rod'],
    ['user-20261125-212154-213/originals/chat.jsonl', 'measuring stone'],
    ['user-20261126-085419-218/originals/chat.jsonl', 'intact weir basket'],
];
for (const [rel, name] of CASES) {
    const chat = load('/home/user/Claude-AI-RPG-Game/testrun_10b/' + rel);
    console.log(`\n=== ${rel} (${chat.length} messages): "${name}"`);
    let st = null, line = [];
    let first = null;
    for (let i = 0; i < chat.length; i++) {
        const f = foldChat(chat, i + 1, st ? { state: st, index: i } : null); st = f.state;
        if (!(chat[i + 1]?.is_user || i === chat.length - 1) || !st.scene?.at) continue;
        const o = Object.values(st.objects || {}).find((x) => x.name === name);
        if (!o) continue;
        const g = presentModel(st, content).ground.find((x) => x.id === o.id);
        const npcs = (st.scene.present || []).filter((id) => id !== 'pc' && st.entities[id]?.kind === 'npc' && st.entities[id].status !== 'dead');
        const tag = !g ? (o.holder?.entity ? `held:${o.holder.entity}` : 'elsewhere') : g.take ? 'AUFHEBEN' : `blocked:${g.why || (g.sale ? 'sale' : '?')}`;
        line.push(`@${i}:${tag}${g ? `[npcs ${npcs.length}]` : ''}`);
        if (g?.take && npcs.length && first === null) first = i;
    }
    console.log(' along the chat:', line.join(' '));
    if (first === null) continue;
    const base = clone(chat.slice(0, first + 1)), s = foldChat(base).state;
    const o = Object.values(s.objects).find((x) => x.name === name);
    const npcs = s.scene.present.filter((id) => id !== 'pc' && s.entities[id]?.kind === 'npc');
    console.log(` state after message ${first}: place "${s.places[s.scene.at]?.name}", object ${o.id} holder ${JSON.stringify(o.holder)} source ${JSON.stringify(o.source)}`);
    for (const id of npcs) console.log(`   present: ${s.entities[id].name || id} | occupation ${truth(s, id, 'occupation')[0]?.o} | descriptors ${(s.entities[id].descriptors || []).join('; ').slice(0, 100)} | traderHere ${traderHere(s, id)}`);
    const html = presentHtml(presentModel(s, content));
    console.log(' pane offers the button:', html.includes(`data-av-take="${o.id}"`));
    const r = await system(base, `#take ${o.id}`);
    console.log(' #take →', r.action, '| model calls', JSON.stringify(r.calls), '|', JSON.stringify(r.panels));
    console.log(' events:', events(base).map((e) => e.t).join(' '));
    console.log(' holder after:', JSON.stringify(foldChat(base).state.objects[o.id].holder));
}
