// Offline-Nachspiel Cliff M24 und M25. Ohne Netz, Modell, Save-Write oder ST.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { execFileSync } from 'node:child_process';
const {values:{engine,root,baseline}} = parseArgs({options:{
    engine:{type:'string', default: process.cwd()}, root:{type:'string'}, baseline:{type:'boolean',default:false}
}});
if (!root) throw new Error('--root <Pfad zum Archiv openrouter-20261221-narrator-lore> angeben');
const src = (file) => import(pathToFileURL(resolve(engine, 'src', file + '.js')).href);
const {loadContentPack} = await src('content');
const {foldChat} = await src('host');
const {extractionRequest,applyExtraction,prepareGenerationAsync} = await src('v4/runtime');
const {parseExtraction,EXTRACTOR_VERSION} = await src('v4/extract');
const {turnChanges} = await src('ui/model/turn_changes');
const {validateState} = await src('validate');
const git = (...args) => execFileSync('git',args,{cwd:engine,encoding:'utf8'}).trim();
const content=await loadContentPack(async name=>JSON.parse(readFileSync(resolve(engine,'content',name),'utf8')));
const read = suffix=>gunzipSync(readFileSync(resolve(root,'kampagnen','Cliff','tape.jsonl.gz.raw.jsonl'+suffix+'.gz'))).toString('utf8').trim().split(/\r?\n/).map(s=>JSON.parse(s));
const rows=read('').slice(1);
const receipts=read('.receipts');
const receipt = (id, role) => {
    const row=receipts.find(x=>x.id.endsWith('/'+id));
    assert.equal(row.role,role);
    return row;
};
const extract=receipt('42/3','extract'), plan=receipt('43/1','plan');
const json=x=>JSON.parse(JSON.stringify(x));
const log=x=>console.log(JSON.stringify(x));
const state=chat=>{
    const f=foldChat(chat);
    assert.deepEqual(f.errors || [],[]);
    assert.deepEqual(validateState(f.state,content),[]);
    return f.state;
};
const original=rows[24].extra.avereth;
const {v,text_hash,narration,extraction}=original;
const base=structuredClone(rows.slice(0,25));
base[24].extra.avereth={v,text_hash,narration,events:[],corrections:[],extraction:{status:'pending',version:extraction.version}};
const q=extractionRequest(base,24,content);
const parsed=parseExtraction(extract.response.text,q.vocab,q.ids,q.expectedKeys,{sceneRequired:q.sceneRequired,startScene:q.startScene,state:q.state,content,explicitArrivals:q.sceneRequired,reply:base[24].mes});
assert.deepEqual(json(parsed.value),extraction.raw);
assert.equal(plan.response.text,rows[25].extra.avereth.plan.raw[0]);
const samePrompt=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
if (baseline) assert.deepEqual(json(q.messages),extract.request.messages);
log({commit:git('rev-parse','HEAD'),status:git('status','--short'),baseline,extract:extract.id,plan:plan.id,extractRequestIdentical:samePrompt(q.messages,extract.request.messages),originalParsed:true});
const A='mon.crscree_adder_1';
const short=s=>({turn:s.turn,clock:s.clock.minute,pc:{hp:s.entities.pc.sheet.hp,sta:s.entities.pc.sheet.sta,xp:s.entities.pc.sheet.xp},rng:s.rng,foes:s.scene.present.filter(id=>s.entities[id]?.kind==='creature').map(id=>({id,band:s.scene.positions[id]?.band,hp:s.encounter?.combatants?.[id]?.current.hp ?? s.entities[id].profile?.hp,variation:s.entities[id].variation,awareness:s.scene.awareness?.[id]}))});
for(const more of [null,true]){
    const chat=structuredClone(base);
    const report=structuredClone(parsed);
    const creature=report.value.deltas.find(d=>d.type==='creature.new');
    assert.equal(creature.more,null);
    creature.more=more;
    const applied=applyExtraction(chat,24,content,report,{hash:q.hash,ms:extraction.ms,repaired:extraction.repaired});
    assert.ok(applied.applied);
    const record=chat[24].extra.avereth;
    const s=state(chat);
    const changes=turnChanges(state(chat.slice(0,23)),s,chat[23].extra.avereth,record,content);
    if(more===null) {
        const expected=json(original.events);
        // Same legacy extraction replayed in the integrated candidate.
        if(!baseline) expected.find(e=>e.t==='extract.applied').d.version=EXTRACTOR_VERSION;
        assert.deepEqual(json(record.events),expected);
    }
    log({M:24,more,events:record.events.map(e=>e.t),identical:samePrompt(record.events,original.events),rejections:record.rejected,changes:changes.items,state:short(s)});
    const B=s.scene.present.find(id=>![A,'pc'].includes(id));
    if(more)assert.ok(B);
    for(const mode of ['Original',...(more?['korrekte ID']:['unlisted'])]){
        const trial=structuredClone(chat);
        const planReply=JSON.parse(plan.response.text);
        const attack=planReply.commands.find(c=>c.type==='use_skill');
        if(mode==='korrekte ID') attack.target=B;
        if(mode==='unlisted') {
            attack.target={new:'the big striped adder'};
            attack.unlisted={kind:'creature',here:true,name:'the big striped adder'};
            planReply.commands=[{...attack,seq:1}];
        }
        trial.push({...rows[25],extra:{}});
        let planner;
        const result=await prepareGenerationAsync(trial,content,{settings:{planner:true},llm:async req=>{
            assert.equal(req.purpose,'plan');planner=req;
            return mode==='Original'?plan.response.text:JSON.stringify(planReply);
        }});
        assert.ok(planner);
        if(baseline && more===null) assert.deepEqual(json(planner.messages),plan.request.messages);
        const post=state(trial), rec=trial[25].extra.avereth;
        assert.deepEqual(json(state(json(trial))),json(post));
        const outcome=rec.events.find(e=>e.t==='outcome.recorded')?.d.outcome;
        const hit=outcome?.records?.find(e=>e.actor==='pc' && e.kind==='attack');
        log({M:25,more,mode,planRequestIdentical:samePrompt(planner.messages,plan.request.messages),facts:planner.messages.flatMap(m=>m.content.split('\n')).filter(l=>l.includes('unresolved')||l.includes('unconfirmed target')),action:result.action,panels:result.panels,events:rec.events.map(e=>e.t),attack:hit?.target,tracked:rec.plan?.mapped,state:short(post),saveFold:true});
        if(baseline && more===null && mode==='Original') {
            assert.deepEqual(json(rec.events),rows[25].extra.avereth.events);
            assert.equal(hit.target,A);
        }
        if(!baseline && mode!=='korrekte ID') {
            assert.equal(result.action,'panels');
            assert.deepEqual(rec.events,[]);
            assert.deepEqual(json(post),json(s));
        }
        if(mode==='korrekte ID') assert.equal(hit.target,B);
    }
}
