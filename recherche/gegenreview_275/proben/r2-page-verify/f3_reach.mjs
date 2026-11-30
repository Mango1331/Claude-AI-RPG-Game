// r2-page-verify, F3 reachability: does any display model of the hub/composer throw on a real archived state?
// Folds archived chats at sampled prefixes (full foldChat each time) and calls each model in its own try/catch.
// usage: node f3_reach.mjs [stepOriginals=4] [stepOthers=10] [maxOthers=40]
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { execSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
const E = process.env.AV_ENGINE || '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/p275/avereth-engine';
const imp = (p) => import(pathToFileURL(path.join(E, p)).href);
const { foldChat } = await imp('src/host.js');
const { loadProductContent } = await imp('tests/helpers.js');
const { statusModel } = await imp('src/ui/model/status.js');
const panes = await imp('src/ui/model/panes.js');
const { peopleModel } = await imp('src/ui/model/people.js');
const { growthModel } = await imp('src/ui/model/growth.js');
const { dungeonMapModel, mapLines } = await imp('src/ui/model/dungeon_map.js');
const { restPlaceLine } = await imp('src/ui/model/rest.js');
const { tabStates } = await imp('src/ui/view/hub.js');
const { travelOptions } = await imp('src/v4/travel_options.js');
const { availableActions } = await imp('src/action_input.js');
const content = await loadProductContent();
const [stepO = 4, stepX = 10, maxX = 40] = process.argv.slice(2).map(Number);
const read = (f) => {
    const raw = f.endsWith('.gz') ? zlib.gunzipSync(fs.readFileSync(f)).toString('utf8') : fs.readFileSync(f, 'utf8');
    return raw.split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
};
const root = '/home/user/Claude-AI-RPG-Game/testrun_10b';
const originals = execSync(`find ${root} -name '*.chat.jsonl*'`).toString().trim().split('\n');
const others = execSync(`find ${root} -name 'chat.jsonl*'`).toString().trim().split('\n').sort().slice(0, maxX);
const models = {
    status: (s) => s.meta?.started && statusModel(s, content),
    payments: (s) => s.entities?.pc?.sheet && panes.paymentsModel(s, content),
    quests: (s) => s.meta?.started && panes.questsModel(s, content),
    present: (s) => s.meta?.started && panes.presentModel(s, content),
    inventory: (s) => s.entities?.pc?.sheet && panes.inventoryModel(s, content),
    sheet: (s) => s.entities?.pc?.sheet && panes.sheetModel(s, content),
    people: (s) => s.meta?.started && peopleModel(s, content),
    growth: (s) => s.entities?.pc?.sheet && growthModel(s, content),
    map: (s) => { const m = s.meta?.started && dungeonMapModel(s, content); return m && mapLines(m); },
    rest: (s) => s.entities?.pc?.sheet && restPlaceLine(s, content),
    tabs: (s) => tabStates(s, content, { generating: false, trade: 1, travel: 1, partyShown: true, map: true }),
    travel: (s) => travelOptions(s, content),
    actions: (s) => availableActions(s, content),
};
let states = 0; const errors = new Map(); const perChat = [];
for (const [list, step] of [[originals, stepO], [others, stepX]]) for (const f of list) {
    let chat; try { chat = read(f); } catch (e) { perChat.push([f, 'unreadable', e.message]); continue; }
    let n = 0;
    for (let end = 1; end <= chat.length; end += step) {
        const prefix = chat.slice(0, end);
        let s; try { s = foldChat(prefix).state; } catch (e) { continue; }
        states++; n++;
        for (const [k, fn] of Object.entries(models)) {
            try { fn(s); } catch (e) { const key = `${k}: ${e.message}`; if (!errors.has(key)) errors.set(key, `${path.basename(path.dirname(f))}/${path.basename(f)} @${end}`); }
        }
    }
    perChat.push([path.relative(root, f), chat.length, n]);
}
console.log('chats', perChat.length, 'states', states, 'models', Object.keys(models).length);
console.log('distinct exceptions', errors.size);
for (const [k, v] of errors) console.log('  ', k, '<-', v);
console.log(perChat.map((r) => r.join(' ')).slice(0, 8).join('\n'));
