import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
let queue;
export function guildStepResponse(purpose) {
    if (!queue) return undefined;
    const source=queue.findIndex(q => q.role===purpose);
    if(source>=0) return queue.splice(source,1)[0].text;
    // The failed source registration had no N/X. Keep its hypothetical continuation inert.
    return purpose==='narrator' ? 'The clerk looks down at the counter.' :
        purpose==='extract' ? '{"scene":null,"expected":{},"deltas":[]}' : undefined;
}
export async function guildStepSmoke({page,send,idle,onReload,out}) {
    if (process.env.AVERETH_K_HOST_ADDITIONAL === 'hunt_identity') {
        const { runHuntIdentityBrowser } = await import('./hunt_identity_browser.mjs');
        return runHuntIdentityBrowser({page, send, idle, onReload, out, setQueue: answers => { queue = answers; }, remaining: () => queue?.map(a => a.role) || []});
    }
    const install=async rows=>{
        await page.evaluate(async rows=>{
            const c=SillyTavern.getContext();
            c.chat.splice(0,c.chat.length,...rows.map(m=>({...m,name:m.is_user?c.name1:c.name2})));
            delete c.chatMetadata.pending_action_input;
            await c.saveChat(); await c.reloadCurrentChat();
        },rows);
        onReload(); await idle();
    };
    const snapshot=()=>page.evaluate(async ()=>{
        const {foldChat}=await import('/scripts/extensions/third-party/avereth-engine/src/host.js');
        const root='/scripts/extensions/third-party/avereth-engine/';
        const {loadContentPack}=await import(root+'src/content.js');
        const {availableActions}=await import(root+'src/action_input.js');
        const {peopleModel}=await import(root+'src/ui/model/people.js');
        const content=await (window.averethKProbeContent??=loadContentPack(async n=>(await fetch(root+'content/'+n)).json()));
        const c=SillyTavern.getContext(), f=foldChat(c.chat), s=f.state;
        const people=peopleModel(s,content).map(p=>({id:p.id,dead:p.dead,talk:p.actions.talk,trade:p.actions.trade,attack:p.actions.attack}));
        const targets=availableActions(s,content).targets.map(e=>e.id);
        return {errors:f.errors, at:s.scene.at, coin:s.entities.pc.sheet.coin_cp, member:!!s.guild?.membership,
            present:s.scene.present,people,targets, entities:Object.fromEntries(Object.values(s.entities).map(e=>[e.id,[e.status,e.profile?.hp??e.sheet?.hp??null]]))};
    });
    const original=await page.evaluate(()=>structuredClone(SillyTavern.getContext().chat));
    const checks={}, results={};
    try {
        for(const name of ['return','body','explicitBody','registration','k1registration','wage','prewage','absent']) {
            const file=path.join(process.env.AVERETH_K_HOST_FIXTURES,(name==='explicitBody'?'body':name)+'.json.xz');
            const fixture=JSON.parse(execFileSync('xz',['-dc',file],{encoding:'utf8',maxBuffer:32<<20}));
            if(name==='explicitBody') {
                // A separately labelled, unequivocal physical observation on the original prefix.
                const statement='The toll clerk was dead.';
                fixture.answers.find(a=>a.role==='narrator').text+='\n\n'+statement;
                const answer=fixture.answers.find(a=>a.role==='extract');
                const report=JSON.parse(answer.text);
                report.deltas.find(d=>d.type==='person.new').found_dead=statement;
                answer.text=JSON.stringify(report);
            }
            await install(fixture.prefix);
            const before=await snapshot();
            queue=[...fixture.answers];
            await send(fixture.input);
            const after=await snapshot();
            await page.evaluate(async()=>{const c=SillyTavern.getContext();await c.saveChat();await c.reloadCurrentChat();});
            onReload();await idle();
            const loaded=await snapshot();
            checks[name+'Reload']=JSON.stringify(after)===JSON.stringify(loaded)&&!loaded.errors.length;
            if(name==='return') {
                const group=Object.keys(before.entities).filter(id=>id.startsWith('mon.glimmerdeep_grotto_c1_l1_e1_'));
                const alive=group.filter(id=>before.entities[id][0]!=='dead');
                checks.returnedSurvivors=group.length===4 && alive.length===3 && group.every(id=>after.present.includes(id)===alive.includes(id) && after.targets.includes(id)===alive.includes(id)) &&
                    group.every(id=>JSON.stringify(before.entities[id])===JSON.stringify(after.entities[id]));
            } else if(name==='body') checks.noLivingClerk=!before.entities['npc.toll_clerk'] && (!after.entities['npc.toll_clerk'] || after.entities['npc.toll_clerk'][0]==='dead');
            else if(name==='explicitBody') checks.explicitDeath=!before.entities['npc.toll_clerk'] && after.entities['npc.toll_clerk']?.[0]==='dead' && !after.targets.includes('npc.toll_clerk') && !after.people.some(p=>p.id==='npc.toll_clerk' && (p.attack||p.trade||p.talk));
            else if(name==='registration') checks.authorizedRegistration=before.coin===50 && after.coin===30;
            // K1 (Claude, GPT-K-04): K0-24042 E4 – the payee the engine labels "the guard", called the clerk by the player
            else if(name==='k1registration') checks.k1PayeeByOwnWords=before.coin===50 && after.coin===30 && !before.member && after.member && loaded.member;
            else checks[name+'Purse']=before.coin===0 && after.coin===(name==='wage'?2:0);
            results[name]={source:[fixture.run,fixture.turn],before,after,loaded,unused:queue.map(q=>q.role)};
        }
        fs.writeFileSync(path.join(out,'guild_step.json'),JSON.stringify({results,checks},null,2));
        return checks;
    }finally{queue=null;await install(original);}
}
