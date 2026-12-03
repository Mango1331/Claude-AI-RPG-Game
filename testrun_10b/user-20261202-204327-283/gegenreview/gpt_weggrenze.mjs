// node gpt_weggrenze.mjs <avereth-engine at 2dcdcd7a>
// Original fixture of the product regression. The street limit is present in
// both the player's request and the planner focus; the reply still enters the shop.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
const root = path.resolve(process.argv[2]);
const load = name => import(pathToFileURL(path.join(root,name)));
const {loadProductContent} = await load('tests/helpers.js');
const {foldChat,rec} = await load('src/host.js');
const {playerTurnV4} = await load('src/v4/turn.js');
const {applyWorld} = await load('src/v4/world.js');
const fixture = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(root,'tests/v4/fixtures/user24_originals.json.gz'))));
const chat = fixture.chat.slice(1);
const [exit, search] = JSON.parse(rec(chat[61]).plan.raw[0]).commands;
const content = await loadProductContent();
const town = 'loc.glassmere';
const limit = {seq:1,type:'go',to:{scene:'out of the bathhouse, stopping outside in the street in Glassmere'},quote:'leave the bath and stop in the street in Glassmere'};
const cases = [
    ['open',chat[61].mes,[exit,search]],
    ['stayOutside','I leave the bath and stop in the street in Glassmere. I look for a store to sell my loot at, but I stay outside.',[limit,search]],
    ['exitOnly','I leave the bath and go out into Glassmere.',[{seq:1,type:'go',to:town,quote:'leave the bath and go out into Glassmere'}]],
];
for (const [name,text,commands] of cases) {
    const turn = playerTurnV4(foldChat(chat,61).state, content, text, {msg:61, commands, c:true, skipPulse:true});
    const state = structuredClone(turn.state);
    state.last = {...state.last, outcome:turn.outcome, input:text};
    const world = applyWorld(state, content, JSON.parse(fixture.extractor['62'][0]), {msg:62,prose:chat[62].mes});
    const result = {name, focus:turn.outcome.auth.approach?.focus, joint:!!turn.outcome.auth.tradeWalk,
        at:world.state.scene.at,merchant:world.state.scene.present.includes('npc.physiker_tanners_row'),cp:world.state.entities.pc.sheet.coin_cp};
    assert.equal(result.cp,132);
    console.log(JSON.stringify(result));
}
