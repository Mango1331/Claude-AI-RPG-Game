// Run with node conditions.mjs /path/to/avereth-engine. No network or provider.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { gunzipSync } from 'node:zlib';
const engine = process.argv[2];
const load = name => import(pathToFileURL(path.resolve(engine, name)));
const { PLAN, EXTRACT, content, playTurn } = await load('tests/helpers/movement_chain.js');
const { foldChat } = await load('src/host.js');
const { peopleModel } = await load('src/ui/model/people.js');
const { truth } = await load('src/knowledge.js');
const source = path.join(engine,'tests/v4/fixtures/user24_originals.json.gz');
const prefix = JSON.parse(gunzipSync(readFileSync(source))).chat.slice(1, 62);
const results = {};
for (const condition of ['injured', 'unconscious', 'dead']) {
    const prose = `The courier was ${condition}.`;
    const introduction = {seq:1,type:'person.new',ref:'npc.courier',name:'Fenn',role:'courier',desc:[condition],present:true,relevant:true,threat:false};
    if (condition === 'dead') introduction.found_dead = prose;
    const receipt = EXTRACT({scene:null,expected:{},deltas:[introduction,{seq:2,type:'fact',s:introduction.ref,p:'status',o:condition}]});
    const turn = await playTurn(prefix, '*I look around*', prose, {plan:[PLAN([])],extract:[receipt,{...receipt,purpose:'extract_repair'}]});
    const record = turn.chat[turn.x].extra.avereth;
    const { state, errors } = foldChat(JSON.parse(JSON.stringify(turn.chat)));
    const individual = Object.values(state.entities).find(entity => entity.name === 'Fenn');
    const card = peopleModel(state, content).find(entry => entry.id === individual?.id);
    results[condition] = { entityStatus:individual?.status, condition:truth(state,individual?.id,'status').map(f => f.o), card, encounter:state.encounter?.id || null, errors, rejected:record.rejected || [] };
}
console.log(JSON.stringify(results, null, 2));
