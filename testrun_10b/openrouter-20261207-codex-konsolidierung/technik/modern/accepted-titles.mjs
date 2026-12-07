import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
const engine = process.argv[2];
const load = name => import(pathToFileURL(path.resolve(engine, name)));
const { engineAt, recordOutput } = await load('tools/replay/replay.mjs');
const E = await engineAt(engine);
const hash = data => createHash('sha256').update(JSON.stringify(data)).digest('hex');
const dir = path.join(engine,'tests/replay/modern');
const gz = name => JSON.parse(gunzipSync(readFileSync(path.join(dir,name+'.json.gz'))));
const ref = JSON.parse(readFileSync(path.join(dir,'../reference/modern.json'))).cases;
const pool = gz('messages');
for (const [arm,i] of [['heron-250',117],['moss-242',55]]) {
    const run = gz('openrouter-20261127-'+arm), copy = run.messages.slice(0,i+1).map(k=>structuredClone(pool[k]));
    const msg = copy[i], original = msg.extra.avereth, answers = run.cases[i];
    delete msg.extra.avereth;
    if (original.command) msg.is_system = false;
    const calls = [];
    let ix = 0;
    const llm = async ({purpose,messages}) => { calls.push([purpose,hash(messages)]); const a=answers[ix++]; assert.equal(a.purpose,purpose); return a.content; };
    const result = await E.runtime.prepareGenerationAsync(copy,E.content,{llm});
    if (result.context && run.narrators[i]) {
      const messages = run.narrators[i].map(m=>m.content.startsWith('[AVERETH ENGINE —') ? {...m,content:result.context.text} : m);
      calls.push(['narrator',hash(messages)]);
    }
    const r=E.host.rec(msg), world=E.host.foldChat(copy), output=recordOutput(r,{action:result.action});
    assert.deepEqual(world.errors,[]);
    const id=arm+'#'+i, target=JSON.parse(answers[0].content).commands[0].quest;
    console.log(JSON.stringify({id,player:msg.mes,route:result.action,chosen:target,status:world.state.quests[target]?.status,
        issued:r?.events?.filter(e=>e.t==='object.created').map(e=>e.d.object.id)||[],output_hash_matches:hash(output)===ref[id].output,
        world_hash_matches:hash(world.state)===ref[id].world,prompt_hashes_match:JSON.stringify(calls)===JSON.stringify(ref[id].prompts)}));
}
