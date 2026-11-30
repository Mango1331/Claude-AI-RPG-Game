// Q2 (take): real archived states where the pane offers "Aufheben" with a person standing there: what the click books.
import fs from 'node:fs'; import zlib from 'node:zlib';
import { load, root } from './lib.mjs';
import { makeTurns } from './turn.mjs';
const E = await load('p275'); const T = makeTurns(E);
const panes = await import(`${root('p275')}/src/ui/model/panes.js`);
const handles = await import(`${root('p275')}/src/v4/scene_handles.js`);
const BASE = '/home/user/Claude-AI-RPG-Game/testrun_10b/';
for (const [file, idx] of [['openrouter-20261127-al-235/chat.jsonl.gz', 9], ['openrouter-20261124-kontinuitaet-pilot-210/original-chat.jsonl.gz', 27], ['openrouter-20261127-rook-250/chat.jsonl.gz', 15], ['openrouter-20261124-kontinuitaet-b-210/original-chat.jsonl.gz', 23]]) {
    const all = zlib.gunzipSync(fs.readFileSync(BASE + file)).toString().split('\n').filter(Boolean).map((l) => JSON.parse(l)).filter((o) => 'mes' in o);
    const chat = structuredClone(all.slice(0, idx)), s = T.state(chat);
    const g = panes.presentModel(s, E.content).ground.filter((x) => x.take);
    console.log(`\n=== ${file}@${idx}: at "${s.places[s.scene.at]?.name}" present=${JSON.stringify(s.scene.present.filter((id) => id !== 'pc').map((id) => handles.sceneHandle(s, E.content, id)))}`);
    console.log('   last reply:', String(chat.at(-1).mes).replace(/\s+/g, ' ').slice(0, 420));
    for (const x of g) {
        const o = s.objects[x.id];
        const c = structuredClone(chat);
        const r = await T.system(c, `#take ${x.id}`);
        const a = T.state(c);
        console.log(`   "${x.name}" (source ${JSON.stringify(o.source?.how)}, laid_by_pc=${!!o.laid_by_pc}, for_quests=${JSON.stringify(o.for_quests)}) -> #take: ${r.action} | ${(T.record(c)?.command?.panels || []).join(' ').replace(/\n/g, ' ⏎ ').slice(0, 110)} | holder now ${JSON.stringify(a.objects[x.id].holder)}`);
    }
}
