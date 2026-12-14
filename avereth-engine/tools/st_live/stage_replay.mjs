// Historical visual regression in the disposable ST host. Requires the original
// User32 snapshot_02 JSONL (documentation checkout), ffmpeg with libx264 and
// the same marked ST 1.19.1 installation and environment as stage_combat.mjs.
// node tools/st_live/stage_replay.mjs <path.jsonl> [19,33,35,37,55,57,61] [flash,clear,actor]
// No replay button, save hook or fixture is installed in the product. This driver
// asks the installed renderer to re-present already committed receipts once each.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {foldChat,rec} from '../../src/host.js';
import {actionPrefix} from '../../src/action_input.js';
import {runPlaytest} from './stage_smoke.mjs';
import {record} from './stage_replay_capture.mjs';

const sha='845ec09d9a8af5982289f5e2f9a12f6bbe74b714f66c262d8e46ac84c7badee5';
// HP, MP, level before and after the message, earned XP, PC attack band,
// actual target HP transitions in resultView (not the names in the prose).
const cases={
    19:[[80,72,1],[80,56,1],90,'ENGAGED',[[23,0]]],
    33:[[80,66,2],[43,52,2],0,'SHORT',[[36,6],[30,0]]],
    35:[[43,52,2],[28,38,2],0,'ENGAGED',[[6,0],[48,19]]],
    37:[[28,38,2],[28,22,4],630,'ENGAGED',[[19,0]]],
    55:[[79,124,4],[54,108,4],0,'SHORT',[[116,58]]],
    57:[[54,108,4],[54,92,6],945,'ENGAGED',[[58,0]]],
    61:[[54,100,6],[54,100,8],1125,null,[]],
};

export function source(file) {
    const bytes=readFileSync(file);
    assert.equal(createHash('sha256').update(bytes).digest('hex'),sha,'Expected User32 snapshot_02 JSONL');
    // Keep exact message text, active revisions and input hashes for the fold.
    // The export header, usernames, profile images and timestamps stay out of ST.
    return bytes.toString().trim().split('\n').slice(1).map(l=>{
        const {mes,is_user,is_system,extra,swipe_id,swipes,swipe_info}=JSON.parse(l);
        return {name:is_user?'Player':'Avereth',mes,is_user,is_system,extra,swipe_id,swipes,swipe_info};
    });
}

function expected(prefix,n) {
    const sheet=end=>{
        const {state,errors}=foldChat(prefix,end);
        assert.equal(errors.length,0);
        const {hp,mp,level}=state.entities.pc.sheet;
        return [hp,mp,level];
    };
    const events=rec(prefix[n]).events;
    const xp=events.find(e=>e.t==='xp.changed')?.d.amount || 0;
    assert.equal(events.filter(e=>e.t==='turn.begun').length,1);
    assert.deepEqual([sheet(n),sheet(n+1),xp],cases[n].slice(0,3));
    if(n===57) {
        const reward=events.find(e=>e.t==='object.created' && e.d.object.source?.how==='special_reward').d.object;
        assert.deepEqual([reward.name,reward.profile.matk,reward.profile.value_gold],['fine F-Rank staff',14,140]);
        assert.ok(events.some(e=>e.t==='dungeon.cleared'));
    }
    if(n===61)assert.equal(events.find(e=>e.t==='coin.changed').d.delta,160);
    return actionPrefix(prefix);
}

async function prepare(n) {
    const base='/scripts/extensions/third-party/avereth-engine/';
    const load=file=>import(base+'src/'+file+'.js');
    const [{foldChat,rec},{actionPrefix},{loadContentPack},{statusModel},{art},{portrait},combat]=await Promise.all(
        ['host','action_input','content','ui/model/status','ui/stage/figures','ui/stage/portraits','ui/stage/combat'].map(load));
    const content=await loadContentPack(async filename=>(await fetch(base+'content/'+filename)).json());
    const chat=SillyTavern.getContext().chat;
    const before=foldChat(chat,n).state, state=foldChat(chat,n+1).state;
    const revision=actionPrefix(chat), message=chat[n], {events,reply_view}=rec(message);
    const receipt={chat,index:n,message,before,after:state,events,opened:reply_view?.opened,previousRevision:actionPrefix(chat,n)};
    const overlay=document.querySelector('#avs-motion'), reward=document.querySelector('#avs-rewards');
    const rewards=await load('ui/stage/rewards');
    const model=statusModel(state,content);
    const api={before,state,chat,revision,receipt,content,motion:'full',pace:1,
        art:f=>art(f.kind==='pc'?{...f,label:model.cls}:portrait(state,chat,f),'paint'),open:()=>{}};
    const entries=combat.combatResult(api)?.timeline || [];
    const band=entries.find(e=>e.kind==='attack' && e.actor==='pc')?.band || null;
    const targets=entries.filter(e=>e.kind==='hit' && e.actor==='pc').map(e=>[e.before,e.after]);
    let cleanup,clearReward;
    await document.fonts.ready;
    return {
        band,targets,
        dispose(){cleanup?.();clearReward?.();},
        async play(battle){
            const start=Date.now(), cues={}, phases=[];
            let battleMs=0,flight,visibleHits=[];
            const clock=()=>Date.now()-start;
            const onBattleEnd=()=>{
                battleMs=clock();
                clearReward=rewards.playRewards(reward,{...api,battle});
            };
            const probe=new MutationObserver(()=>{
                const stage=overlay.querySelector('.ac-results')?.dataset || {};
                const {phase,pose,fx}=stage;
                const key=[phase,pose,fx].join('/');
                if(phase && phases.at(-1)?.key!==key)phases.push({key,at:clock()});
                if(phase==='path')cues.move??=clock()+460;
                if(phase==='attack' && fx==='flight' && ['cast','wave'].includes(pose))flight??=clock();
                if(phase==='attack' && fx==='impact' && flight!=null && ['cast','wave'].includes(pose)){
                    cues.spell??=Math.round(flight+.77*(clock()-flight));
                    cues.hit??=clock()+305;
                    visibleHits=Array.from(overlay.querySelectorAll('.ac-struck .ac-health'),el=>parseInt(el.textContent,10));
                }
                if(phase==='attack' && pose==='attack' && fx==='impact' && overlay.querySelector('.ac-struck'))
                    cues.counter??=clock()+115;
                if(fx==='fall' && overlay.querySelector('.ac-fallen'))cues.fall??=clock()+520;
                if(reward.querySelector('.avr-toast'))cues.reward??=clock()+1750;
            });
            probe.observe(document.querySelector('#avs-field'),{childList:true,subtree:true,
                attributes:true,attributeFilter:['data-phase','data-pose','data-fx']});
            try {
                if(n===61)onBattleEnd();
                else cleanup=combat.playResult(overlay,{...api,battle,onBattleEnd});
                while(n!==61 && !overlay.querySelector('.ac-done')) {
                    if(clock()>40000)throw Error('Replay did not finish');
                    await new Promise(r=>setTimeout(r,50));
                }
                await new Promise(r=>setTimeout(r,reward.querySelector('.avr-toast')?3400:480));
                const xp=reward.querySelector('.avr-xp')?.innerText || '';
                const levels=Array.from(reward.querySelectorAll('.avr-route strong'),el=>Number(el.textContent.match(/\d+/)[0]));
                const gift=reward.querySelector('.avr-gem')?.textContent || '';
                const gold=reward.querySelector('.avr-numbers')?.innerText.includes('+160 Gold') || false;
                const rendered=overlay.querySelector('.ac-results')?.dataset.battle;
                return {start,end:Date.now(),cues,phases,battleMs,rendered,visibleHits,xp,levels,gift,gold};
            } finally {probe.disconnect();}
        }
    };
}

export function replay(file,numbers=Object.keys(cases).map(Number),modes=['flash','clear','actor']) {
    const chat=source(file);
    assert.ok(numbers.length && numbers.every(n=>Object.hasOwn(cases,n)));
    assert.ok(modes.length && modes.every(v=>['actor','clear','flash'].includes(v)));
    return async ({page,seed,check,details,status,calls,out})=>{
        await page.setViewportSize({width:1280,height:904});
        const greeting=await page.evaluate(()=>SillyTavern.getContext().chat);
        details.source=sha;
        try {
            for(const n of numbers) {
                const prefix=chat.slice(0,n+1), revision=expected(prefix,n);
                // Durations from the original response only. Never load the
                // future reply itself into this prefix or issue a new request.
                const next=rec(chat[n+1]);
                const history={narrationMs:next.narration.ms,extractMs:next.extraction.llm.reduce((v,r)=>v+r.ms,0)};
                await seed(prefix);
                if(!await page.locator('#avs-stage').isVisible())await page.click('#avs-enter');
                for(let i=0;i<2 && await page.locator('#chat').isVisible();i++)await page.click('#avs-read');
                await page.mouse.move(0,0);
                await page.waitForTimeout(380);
                const pre=await status();
                assert.equal(pre.errors,0);
                assert.equal(pre.revision,revision);
                const scene=await page.evaluateHandle(prepare,n);
                const targets=await scene.evaluate(v=>[v.band,v.targets]);
                assert.deepEqual(targets,cases[n].slice(3));
                for(const mode of n===61?['actor']:modes) {
                    const key='M'+n+'-'+mode;
                    try {
                        const capture=await record(page,out,key,()=>scene.evaluate((v,m)=>v.play(m),mode));
                        details[key]={revision,events:pre.events,expected:cases[n],history,...capture};
                        console.log(key,capture.duration+'ms',capture.sourceFrames,'frames',capture.cues);
                        const [before,after,xp]=cases[n];
                        assert.equal(capture.xp,xp?'+'+xp+' XP':'');
                        assert.deepEqual(capture.levels,Array.from({length:after[2]-before[2]},(_,i)=>before[2]+1+i));
                        if(n!==61){
                            assert.equal(capture.rendered,mode);
                            assert.ok(capture.cues.spell && capture.cues.hit,'Missing visible spell or hit phase');
                        }
                        assert.deepEqual(capture.visibleHits,targets[1].map(([,value])=>value),'Rendered HP at impact');
                        if(n===57)assert.match(capture.gift,/fine F-Rank staff.*MATK \+14.*140 Gold/);
                        if(n===61) {
                            assert.ok(capture.gold);
                            await page.click('#avs-rewards .avr-cta');
                            await page.locator('#avs-book .bb-step button:enabled').first().click();
                            const points=page.locator('#avs-book progress[aria-label="Verteilte Punkte"]');
                            assert.equal(await points.getAttribute('value'),'1');
                            await page.locator('.avs-sheet').screenshot({path:path.join(out,'M61-preview.jpg'),quality:92});
                            await page.keyboard.press('Escape');
                        }
                    } catch(error) {
                        // Keep comparing independent variants even on a visual
                        // regression. The failed check still fails runPlaytest.
                        if(!details[key] || !(error instanceof assert.AssertionError))throw error;
                        details[key].failure=error.message;
                        console.error(key,error.message);
                    } finally {await scene.evaluate(v=>v.dispose());}
                    const post=await status();
                    check[key]=!details[key].failure && pre.revision===post.revision && pre.events===post.events && !post.errors;
                }
                await scene.dispose();
            }
            check.noRequests=calls.length===0;
        } finally {await seed(greeting);}
    };
}

if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href)
    await runPlaytest(replay(process.argv[2],process.argv[3]?.split(',').map(Number),process.argv[4]?.split(',')));
