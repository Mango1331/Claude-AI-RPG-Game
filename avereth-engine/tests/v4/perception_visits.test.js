// GPT-CX-04: replay the normal V4 host on an archived User24 starting scene. The two
// fresh observers, the walk and the report variants are synthetic; no provider is used.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { foldChat } from '../../src/host.js';
import { playTurn, PLAN, EXTRACT } from '../helpers/movement_chain.js';

const archive = new URL('./fixtures/user24_originals.json.gz', import.meta.url);
const prefix = JSON.parse(gunzipSync(readFileSync(archive))).chat.slice(1,62);
const first = 'loc.glassmere.bathhouse_by_the_old_laundry_weir';
const second = 'loc.glassmere.lantern_stone_sellers_shop';
const third = 'loc.glassmere.physikers_shop_on_tanners_row';
const mira = 'npc.mira_watcher';
const nell = 'npc.nell_porter';
for (const [id,name] of [[mira,'Mira'],[nell,'Nell']]) prefix.at(-1).extra.avereth.events.push(
    {t:'entity.created',d:{entity:{id,name,kind:'npc',status:'alive',at:first,descriptors:['porter'],traits:'',created:{turn:1,minute:0},card:{}}}},
    {t:'scene.entered',d:{id,band:'SHORT'}}
);
const firstGo = {seq:1,type:'go',to:second,quote:'i walk to the lantern-stone seller'};
const nextGo = {seq:2,type:'go',to:third,quote:'then i go to the physiker'};
const depart = {type:'arrive',at:second,step:1,evidence:'He walked to the lantern-stone seller'};
const onward = {type:'arrive',at:third,step:2,evidence:'He went on to the physiker'};
const hidden = {type:'aware',who:mira,level:'unaware',evidence:'Mira did not notice Alaric'};
const prose='Nell walked out. Mira did not notice Alaric. He walked to the lantern-stone seller. The lamplighter did not notice Alaric. He went on to the physiker.';
async function visit(deltas, commands=[firstGo,nextGo], start=prefix) {
    const expected=Object.fromEntries(commands.map(c=>[c.seq,{arrived:true}]));
    const report={scene:null,expected,deltas:deltas.map((d,i)=>({...d,seq:i+1}))};
    const input=commands.map(c=>c.quote).join(', ') || 'i look around';
    const t=await playTurn(start,'*'+input+'*',prose,{plan:[PLAN(commands)],extract:[EXTRACT(report),{...EXTRACT(report),purpose:'extract_repair'}]});
    const r=t.chat[t.x].extra.avereth;
    assert.equal(r.extraction.status,'applied');
    const folded=foldChat(JSON.parse(JSON.stringify(t.chat)));
    assert.deepEqual(folded.errors,[]);
    return {state:folded.state,record:r};
}
const sight=(r,who)=>r.events.filter(e=>e.t==='knowledge.gained' && e.d.who===who && e.d.about==='f.pc.appearance');
const remembered=(r,who)=>r.events.filter(e=>e.t==='memory.recorded' && e.d.memory.id.endsWith('.seen.'+who));

test('CX04 a future, wrong or unmarked destination awareness cannot erase an earlier encounter',async()=>{
    for (const binding of [{stop:1},{stop:0},{stop:99},{},{scene:third},{stop:1,scene:third}]) {
        const {state,record}=await visit([depart,{...hidden,...binding},onward]);
        assert.equal(state.scene.at,third);
        assert.equal(sight(record,mira).length,1,JSON.stringify(binding));
        assert.equal(remembered(record,mira).length,1);
        assert.ok(record.events.indexOf(sight(record,mira)[0]) < record.events.findIndex(e=>e.t==='scene.moved' && e.d.at===second));
        if ([0,99].includes(binding.stop) || (binding.stop===1 && binding.scene===third)) assert.ok(record.rejected.some(r=>r.type==='aware' && r.rule==='scene_context'));
    }
});
test('CX04 awareness at a confirmed departure, explicit or unmarked, keeps that observer from seeing him',async()=>{
    for(const binding of [{stop:0},{}]) {
        const {state,record}=await visit([{...hidden,...binding},depart,onward]);
        assert.equal(state.scene.at,third);
        assert.equal(sight(record,mira).length,0);
        assert.equal(remembered(record,mira).length,0);
        assert.equal(sight(record,nell).length,1);
    }
});
test('CX04 an actual refused arrival cannot hide a local observer',async()=>{
    const {state,record}=await visit([{...depart,at:'loc.alderwatch.guild_hall'},{...hidden,stop:1}],[firstGo]);
    assert.equal(state.scene.at,first);
    assert.ok(record.rejected.some(r=>r.type==='arrive'));
    assert.ok(record.rejected.some(r=>r.type==='aware' && r.rule==='scene_context'));
    assert.equal(sight(record,mira).length,1);
});
test('CX04 an unaware newcomer bound to their actual arrival stays unaware; a different observer can leave the same visit',async()=>{
    const person={type:'person.new',ref:'lamplighter',role:'lamplighter',desc:['lantern worker'],at:second,present:true,relevant:true};
    const {state,record}=await visit([person,{...hidden,who:'lamplighter',evidence:'The lamplighter did not notice Alaric'},depart],[firstGo]);
    const id=state.scene.present.find(w=>state.entities[w]?.descriptors?.includes('lamplighter'));
    assert.ok(id);
    assert.equal(state.scene.awareness[id],'unaware');
    assert.equal(sight(record,id).length,0);
    assert.equal(sight(record,mira).length,1);
    const local=await visit([{type:'leave',who:nell},{...hidden,stop:0}],[]);
    assert.ok(!local.state.scene.present.includes(nell));
    assert.equal(sight(local.record,nell).length,1);
    assert.equal(sight(local.record,mira).length,0);
});

test('CX04 actual destination stealth keeps its own check and cannot hide him from the witness left at departure',async()=>{
    const sneaking={...firstGo,quote:'i sneak to the lantern-stone seller',manner:{kind:'stealth',scope:'destination'}};
    const {state,record}=await visit([depart,{...hidden,stop:1}],[sneaking]);
    assert.equal(state.scene.at,second);
    assert.ok(record.events.some(e=>e.t==='check.recorded' && e.d.what==='arrival stealth'));
    assert.ok(record.rejected.some(r=>r.type==='aware' && r.rule==='npc_presence'));
    assert.ok(!state.scene.present.includes(mira));
    assert.equal(sight(record,mira).length,1);
});

test('CX04 even a correctly bound unaware rejected by the wary rule cannot erase a genuine first sight',async()=>{
    const start=structuredClone(prefix);
    const now=foldChat(start).state.clock.minute;
    start.at(-1).extra.avereth.events.push({t:'entity.updated',d:{id:mira,set:{wary:{minute:now}}}});
    const {state,record}=await visit([{...hidden,stop:0}],[],start);
    assert.equal(state.scene.at,first);
    assert.ok(record.rejected.some(r=>r.type==='aware' && r.rule==='engine_owned'));
    assert.equal(sight(record,mira).length,1);
    assert.equal(remembered(record,mira).length,1);
});
