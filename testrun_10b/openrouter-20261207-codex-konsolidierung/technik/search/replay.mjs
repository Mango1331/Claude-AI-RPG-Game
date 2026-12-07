import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const [product, archives] = process.argv.slice(2);
const mod = name => import(pathToFileURL(path.resolve(product,name)));
const {playTurn, EXTRACT} = await mod('tests/helpers/movement_chain.js');
const {foldChat,rec} = await mod('src/host.js');
const {persistView} = await mod('src/v4/persist_view.js');
const {availableActions} = await mod('src/action_input.js');
const {content} = await mod('tests/helpers/movement_chain.js');
const {extractJsonObject}=await mod('src/v4/json.js');
const {defeatTally} = await mod('src/v4/guild.js');
const input = (dir,name) => execFileSync('xz',['-dc', path.join(archives,dir,name+'.xz')], {encoding:'utf8',maxBuffer:128*1024*1024}).trim().split('\n').map(l=>JSON.parse(l));
for(const [dir,ns] of [['ausgang/B0-19015-r1',[57,59]],['gegenprobe/B1-19018',[48,53]]]){
    const src=input(dir,'chat.jsonl').filter(m=>!m.chat_metadata);
    const calls=input(dir,'chat-completions.jsonl');
    const users=src.map((m,i)=>m.is_user?i:null).filter(i=>i!=null);
    for(const n of ns){
        const u=users[n-1],s=structuredClone(src.slice(0,u));let omitted=0;
        for(const m of s){const r=m.extra?.avereth;if(r?.events){omitted+=r.events.filter(e=>e.t==='search.outcome').length;r.events=r.events.filter(e=>e.t!=='search.outcome');}}
        const initial=foldChat(s);if(initial.errors.length)throw Error(initial.errors.join('\n'));
        const get=kind=>calls.filter(c=>c.turn===n&&c.role.startsWith(kind)).map(c=>({purpose:c.role,content:c.response.choices[0].message.content}));
        for(const variant of n===59?['original','time-only']:['original']){
            const ex=get('extract'),rep=extractJsonObject(ex[0].content).value;
            const extract=variant==='original'?ex:[EXTRACT({...rep,deltas:rep.deltas.filter(d=>d.type==='time')})];
            const t=await playTurn(s,src[u],src[u+1],{plan:get('plan'),extract});
            const saved=foldChat(JSON.parse(JSON.stringify(persistView(t.chat))));
            const p=rec(t.chat[t.u]),x=rec(t.chat[t.x]),state=saved.state;
            const q=Object.values(state.quests).find(q=>q.status==='active'&&q.hunt);
            const checks=p.events.filter(e=>e.t==='check.recorded'&&e.d.search).map(e=>e.d);
            const row=state.searches?.findLast(c=>c.turn===state.turn);
            const ids=availableActions(state,content).targets.map(a=>a.id);
            console.log(JSON.stringify({dir,n,variant,player:src[u].mes,next:src[u+2]?.mes,omittedBSearchOutcomes:omitted,
                calls:t.asked,status:x.extraction?.status,errors:saved.errors,at:state.scene.at,checks,search:row,
                result:row?.result?.kind==='trail'?state.threads[row.result.ref]:row?.result,targets:ids,
                count:q?defeatTally(state,content,q).map(x=>[x.done,x.qty]):[],encounter:!!state.encounter,
                deeds:state.deeds?.length||0,passingTime:state.clock.minute-initial.state.clock.minute,
                observed:x.events.filter(e=>['thread.set','scene.entered','scene.focus','search.quarry','delta.rejected'].includes(e.t)).map(e=>[e.t,e.d.thread?.id||e.d.id||e.d.rule||e.d.result?.ref||null])}));
        }
    }
}
