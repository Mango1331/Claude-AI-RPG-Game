import test from 'node:test';
import assert from 'node:assert/strict';
import {testBrowser,skip} from '../helpers/browser.js';
import {loadProductContent} from '../helpers.js';
import {ALDERWATCH,campaign,say} from '../v4/patch8_lib.js';
import {lab} from '../../tools/living_stage/lab.mjs';

async function open(t){
    const server=await lab();
    const b=await testBrowser().catch(error=>{server.close();throw error;});
    // Stop the client before closing the lab's active HTTP connections.
    t.after(async()=>{try{await b.close();}finally{server.close();}});
    const p=await b.newPage({viewport:{width:1366,height:840}});
    const problems=[];
    p.on('pageerror',err=>problems.push(err.message));
    p.on('console',m=>{if(m.text().includes('[Avereth]'))problems.push(m.text());});
    await p.route('**/*',route=>{
        const url=route.request().url();
        if(url.startsWith(server.url+'/'))return route.continue();
        problems.push(url);return route.abort();
    });
    t.after(()=>assert.deepEqual(problems,[]));
    p.setDefaultTimeout(10500);
    async function scene(id){
        await p.goto(server.url+'/?scene='+id);
        await p.waitForSelector('body.avs-selection #avs-stage:not([hidden])');
        // A scene change is a full navigation. Let the previous boot finish
        // loading its lazy stage modules before replacing its document.
        await p.waitForLoadState('networkidle');
        await p.evaluate(()=>document.fonts.ready);
    }
    return {scene,p};
}
test('299 · a brief turn, cancellation, trade, guild seal, motion preferences', {skip},async t=>{
    const {scene,p}=await open(t);
    await scene('watch');
    await p.evaluate(()=>probe.play(120));
    await p.waitForFunction(()=>!document.querySelector('#phase').textContent);
    assert.equal(await p.locator('[data-activity],.avi-interlude,.avr-toast').count(),0);
    await p.click('#play');
    await p.waitForSelector('[data-activity=speak]');
    await p.click('#avs-options');
    await p.selectOption('#avs-acting','quiet');
    await p.click('#avs-back');
    await p.click('#play');
    await p.waitForSelector('.avi-interlude');
    assert.equal(await p.locator('[data-activity]').count(),0);
    await scene('trade');
    await p.click('#play');
    await p.waitForSelector('.avi-vendor [data-resident]');
    assert.match(await p.innerText('.avi-caption'),/Purchased.*2 Gold/i);
    await p.click('#stop');
    await p.waitForSelector('.avi-counter',{state:'detached'});
    for(const id of ['seal','contract']){
        await scene(id);
        await p.click('#play');
        await p.waitForSelector('.avr-charter');
        assert.equal(await p.evaluate(()=>probe.unchanged()),true);
    }
    await p.emulateMedia({reducedMotion:'reduce'});
    await p.evaluate(()=>localStorage.clear());
    await scene('lane');
    await p.click('#play');
    await p.waitForSelector('.avi-interlude');
    assert.equal(await p.locator('.avi-moving,[data-activity]').count(),0);
    await p.click('#avs-options');
    await p.selectOption('#avs-tempo','off');
    await p.click('#avs-back');
    await p.click('#play');
    await p.waitForFunction(()=>document.querySelector('#avs-stage').dataset.motion==='off');
    assert.equal(await p.locator('.avi-interlude,[data-activity]').count(),0);
});
test('299 · gate, jointed party, skip, map modes, local hiding and atlas neighbours',{skip},async t=>{
    const {scene,p}=await open(t);
    await scene('gate');
    assert.equal(await p.locator('.ap-map').count(),0);
    await p.click('#play');
    await p.waitForSelector('.ap-goal');
    assert.equal(await p.locator('.avv-friend [data-resident]').count(),2);
    assert.match(await p.innerText('.ap-chart'),/Crownheart/);
    const camera=await p.locator('.ap-land').getAttribute('transform');
    const marker=await p.locator('.ap-arrow').getAttribute('transform');
    assert.match(await p.innerText('.ap-chart'),/Crown Road · simulated/);
    await p.waitForFunction(([a,b])=>document.querySelector('.ap-land')?.getAttribute('transform')!==a &&
        document.querySelector('.ap-arrow')?.getAttribute('transform')!==b,[camera,marker]);
    // ST hides Stop and saves the reply before starting extraction. Even with
    // multiple browser paints between them, the exact same journey must remain.
    assert.deepEqual(await p.evaluate(async()=>{
        const {stage,chat,change}=probe,route=document.querySelector('.avv-journey');
        const i=chat.push({mes:'Die Straße',extra:{avereth:{extraction:{status:'pending'}}}})-1;
        const leave=stage.accept(chat,i);
        const paint=()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
        change('');await paint();
        const held=route.isConnected && !route.dataset.result;
        chat[i].swipe_id=0;
        leave();await paint();
        if(!route.isConnected)throw Error('dropped before X');
        change('Updating world');await paint();
        const resumed=route.isConnected && !route.dataset.result;
        return [held,resumed];
    }),[true,true]);
    await p.click('.avv-skip');
    await p.waitForSelector('.ap-map',{state:'detached'});
    await p.evaluate(()=>{probe.chat.pop();});
    assert.ok(await p.evaluate(()=>probe.unchanged() && !probe.composer.stageState().draft));
    await p.click('#stop');
    await p.click('#avs-options');
    await p.selectOption('#avs-tempo','reduced');
    await p.click('#avs-back');
    await p.click('#play');
    await p.waitForSelector('.ap-goal');
    assert.equal(await p.locator('.ap-nav').count(),0);
    await p.click('#stop');
    await scene('guild');
    await p.click('#avs-options');
    await p.selectOption('#avs-minimap','large');
    await p.click('#avs-back');
    await p.waitForSelector('#avs-pools .ap-chart');
    await scene('cave');
    await p.click('#avs-options');
    await p.selectOption('#avs-minimap','small');
    await p.click('#avs-back');
    await p.waitForSelector('.ap-small .ap-chart');
    for(const width of [1100,1280]){
        await p.setViewportSize({width,height:710});
        const pools=await p.locator('#avs-pools').boundingBox();
        const chart=await p.locator('.ap-small').boundingBox();
        assert.ok(pools.x+pools.width<chart.x,'The compact map leaves the full HUD accessible');
    }
    await p.setViewportSize({width:1366,height:840});
    await p.click('.ap-small .ap-chart');
    await p.click('.avs-world #locate');
    await p.waitForSelector('.avs-world #vault:not([hidden])');
    await p.click('.avs-world #dismiss');
    await p.waitForSelector('.avs-world #vault',{state:'hidden'});
    const next=p.locator('.avs-world #labels .edge').first(),title=await next.getAttribute('aria-label');
    await next.click();
    assert.equal(await p.innerText('.avs-world h1'),title);
    await p.click('#avs-back');await p.click('.ap-hide');
    await p.reload();await p.waitForSelector('.avs-troupe');
    await p.waitForLoadState('networkidle');
    assert.equal(await p.locator('.ap-map').count(),0);
});
test('299 · combat through the shared composer, no implicit draft, reset and explicit adoption',{skip},async t=>{
    const {scene,p}=await open(t);
    await scene('company');
    const empty=()=>p.evaluate(()=>probe.unchanged() && !probe.composer.stageState().draft);
    await p.click('#play');
    const actor=await p.waitForSelector('[data-avs-figure="pc"] .avs-rig');
    await p.click('[data-avs-skill="2"]');
    assert.ok(await actor.evaluate(node=>node.isConnected));
    await p.click('[data-role=hostile][data-avs-figure]');
    assert.ok(await empty());
    assert.match(await p.innerText('.ac-notes'),/Flame Lance → Ossuary Lord/);
    assert.ok(await p.isHidden('#avs-pools'));
    assert.equal(await p.locator('.ac-strip [data-pool]').count(),4);
    await p.click('#stop');await p.waitForSelector('.ac-notes',{state:'detached'});
    assert.ok(await empty());
    await p.click('#play');
    await p.click('[data-avs-skill="2"]');
    await p.click('[data-role=hostile][data-avs-figure]');
    await p.click('#free');
    await p.waitForSelector('[data-avs-prepare]');
    assert.ok(await empty());
    await p.click('[data-avs-prepare]');
    assert.match(await p.evaluate(()=>probe.composer.stageState().draft.label),/Flame Lance → Ossuary Lord/);
    assert.ok(await p.evaluate(()=>probe.unchanged()));
    for(const id of ['duel','steel']){
        await scene(id);
        await p.click('#play');
        await p.waitForSelector('[data-duel] .ac-cinema');
        if(id==='duel'){
            await p.selectOption('[data-ac-speed]','3');
            await p.waitForSelector('.ac-cinema',{state:'detached'});
        }else{
            assert.equal(await p.inputValue('[data-ac-speed]'),'3');
            await p.click('[data-ac-skip]');
            await p.click('#play');
            await p.waitForSelector('[data-duel] .ac-cinema');
            const hidden=await p.evaluate(async()=>{
                Object.defineProperty(document,'hidden',{value:true,configurable:true});
                document.dispatchEvent(new Event('visibilitychange'));
                await Promise.resolve(); // settle onBattleEnd
                const scene=document.querySelector('#avs-scene');
                const running=scene.getAnimations({subtree:true}).filter(a=>
                    a.playState==='running' && a.effect.getTiming().iterations===Infinity).length;
                delete document.hidden;
                document.dispatchEvent(new Event('visibilitychange'));
                return running;
            });
            assert.equal(hidden,0);
            await p.waitForFunction(()=>document.querySelector('#avs-scene').getAnimations({subtree:true})
                .some(a=>a.playState==='running' && a.effect.getTiming().iterations===Infinity));
        }
        const result=p.locator('.ac-results.ac-done details');
        await result.locator('summary').click();
        assert.deepEqual(await result.locator('li strong').allInnerTexts(),['Opening']);
        assert.match(await result.innerText(),/HP [0-9]+ → [0-9]+/);
        assert.equal(await p.locator('.ac-cinema').count(),0);
        assert.ok(await empty());
    }
});

test('Points survive refresh, reserve once on a verified reply and expire on a changed budget',{skip},async t=>{
    const {scene,p}=await open(t);
    await scene('gate');
    await p.evaluate(()=>{
        probe.state.entities.pc.sheet.free_points=2;
        window.sent=[];
        probe.composer.sendSystem=s=>{sent.push(s);return true;};
        probe.play();
    });
    const plus=p.locator('[data-a="inc:INT"]');
    await p.click('.avs-char');
    await plus.click();await plus.click();
    assert.ok(await plus.isDisabled());
    await p.click('[data-a="dec:INT"]');
    await p.evaluate(()=>probe.change('Updating world'));
    await p.click('[data-a=assign]');
    await p.waitForSelector('[data-a=unreserve]');
    const release=n=>p.evaluate(n=>{
        probe.state.entities.pc.sheet.free_points=n;
        const i=probe.chat.push({mes:'ok',extra:{avereth:{extraction:{status:'applied'}}}})-1;
        probe.stage.settle(probe.chat,i);
        // End the lab's simulated job as well as the stage receipt. Its
        // delayed narration timer cannot reopen a finished generation.
        document.getElementById('free').click();
    },n);
    await release(3);
    await p.waitForSelector('[data-a=assign]:disabled');
    assert.deepEqual(await p.evaluate(()=>sent),[]);
    await p.evaluate(()=>probe.play());
    await p.click('.avs-char');await plus.click();
    await p.click('[data-a=assign]');
    await p.waitForSelector('[data-a=unreserve]');
    await release(3);
    await p.waitForFunction(()=>sent.length);
    await p.evaluate(()=>probe.stage.schedule());
    assert.deepEqual(await p.evaluate(()=>sent),['#assign INT 1']);
});
test('Combat pencil expires on loss of target, skill, resource or reply',{skip},async t=>{
    const {scene,p}=await open(t);
    for(const cause of ['target','resource','skill','failure']){
        await scene('company');
        await p.click('#play');
        await p.click('[data-avs-skill="2"]');
        await p.click('[data-role=hostile][data-avs-figure]');
        await p.evaluate(cause=>{
            const {state,composer,stage,chat}=probe;
            const pc=state.encounter.combatants.pc;
            if(cause==='resource')pc.current.mp=0;
            if(cause==='target')Object.values(state.encounter.combatants).find(c=>c.side==='hostile').current.defeated=true;
            if(cause==='skill'){pc.fixed.actions={};state.entities.pc.sheet.skills={};}
            if(cause==='failure')stage.settle(chat,chat.push({extra:{avereth:{extraction:{status:'failed'}}}})-1);
            probe.change('');
        },cause);
        await p.waitForFunction(()=>!document.querySelector('.ac-notes b') || document.querySelector('.ac-notes b').innerText!=='World update');
        assert.equal(await p.locator('.ac-notes').count(),0,cause);
        assert.equal(await p.evaluate(()=>!!probe.composer.stageState().draft),false,cause);
    }
});

test('Atlas IV · the real stage drafts a shop visit, the confirmed scene has an active counter',{skip},async t=>{
    const {scene,p}=await open(t);
    const content=await loadProductContent();
    const g=await campaign(content,{seed:2,greeting:ALDERWATCH.replace('Alderwatch, Valedorn Crown','Ashbridge, Duskreach')});
    const shop='loc.town.stadt_bild.public.arcane';
    const visit=async to=>{
        await say(g,'I enter '+g.state().places[to].name+'.',{type:'go',to});
        await g.reply('You enter '+g.state().places[to].name+'.',{expected:{1:{arrived:true,at:to,with:null}},deltas:[]});
        assert.equal(g.state().scene.at,to);
    };
    await p.route('**/sample/lane',route=>route.fulfill({json:{chat:g.chat,state:g.state()}}));
    await visit('loc.ashbridge');
    await scene('lane');
    await p.click('.avs-head nav [data-avs-open=atlas]');
    await p.click('#labels [data-id="town.stadt_bild.2"]');
    await p.click('#labels [aria-label="Magic Shop"]');
    assert.ok(await p.evaluate(()=>probe.unchanged() && !probe.composer.stageState().draft));
    await p.click('#book [data-travel="go:'+shop+':"]');
    await p.waitForSelector('.avs-world',{state:'detached'});
    assert.match(await p.evaluate(()=>probe.composer.stageState().draft.label),/Magic Shop/);
    assert.ok(await p.evaluate(()=>probe.unchanged()));
    // Supply the confirmed movement through the engine, without sending to a provider.
    await visit(shop);
    await scene('lane');
    await p.click('.avs-head nav [data-avs-open=trade]');
    await p.waitForSelector('.ct-main');
    assert.match(await p.innerText('.ct-main'),/staff|stab/i);
    const loops=await p.evaluateHandle(()=>document.querySelector('.ct-main').getAnimations({subtree:true})
        .filter(a=>a.effect.getTiming().iterations===Infinity));
    assert.ok(await loops.evaluate(list=>list.length>0));
    assert.ok(await p.evaluate(()=>probe.unchanged()));
    if(process.env.AVERETH_ATLAS_SHOTS){
        await p.mouse.move(1,1);
        await p.waitForLoadState('networkidle');
        await p.locator('#avs-book').screenshot({path:process.env.AVERETH_ATLAS_SHOTS+'/09-tresen.jpg',quality:92});
    }
    await p.click('#avs-back');
    assert.ok(await loops.evaluate(list=>list.every(a=>a.playState==='idle')));
});

test('315 · only a moving secondary action offers a step target on the combat stage',{skip},async t=>{
    const {scene,p}=await open(t);
    const {duel}=await import('../../tools/stage_gallery/duels.mjs');
    const {itemTraits}=await import('../../src/v4/items.js');
    const {applyEvent}=await import('../../src/state.js');
    const content=await loadProductContent();
    const state=duel(content,'warrior.guard',{engaged:true}).api.receipt.before;
    state.encounter.current='pc';
    state.encounter.turn_index=state.encounter.order.indexOf('pc');
    state.encounter.combatants.pc.current.hp=state.entities.pc.sheet.hp=30;
    const potion={id:'obj.test.healing_potion',name:'healing potion',kind:'item',qty:1,
        ...itemTraits(content,{name:'healing potion'},state.clock.minute),holder:{entity:'pc'},marks:[],for_quests:[]};
    applyEvent(state,{t:'object.created',d:{object:potion}});
    await p.route('**/sample/company',route=>route.fulfill({json:{state,chat:[]}}));
    await scene('company');
    await p.click('[data-avs-skill="1"]');
    await p.click('[data-role=hostile][data-avs-figure]');
    const step=p.locator('[data-avs-aim="move"]');
    for(const [key,kind] of [['move:closer','move'],['skill:warrior.guard','skill'],['use:'+potion.id,'use'],['sidestep','sidestep']]){
        await p.selectOption('#avereth-minor',key,{force:true});
        await p.evaluate(()=>new Promise(resolve=>{probe.stage.schedule();requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()));}));
        assert.equal(await step.count(),kind==='move'?1:0,key);
        assert.equal(await p.evaluate(()=>probe.unchanged()),true);
        const steps=await p.evaluate(()=>probe.composer.stageState().draft.selection.steps);
        assert.ok(steps.some(s=>s.kind===kind),key);
        if(kind==='move')await step.click();
        else assert.equal(await p.locator('[data-step]').count(),0,key);
    }
});

test('Local advance and retreat show only committed positions. Reduced and Off respect the preference',{skip},async t=>{
    const {p,scene}=await open(t);
    await scene('gate');
    const result=await p.evaluate(async()=>{
        const {playStep}=await import('/src/ui/stage/frame.js');
        const host=document.createElement('div');
        host.innerHTML='<div data-continuity="pc"></div>';
        document.body.append(host);
        const run=(a,b,motion)=>{
            const state=band=>({scene:{at:'street',positions:{foe:{band}}}});
            const stop=playStep(host,{receipt:{events:[{t:'scene.position',d:{id:'foe',band:b}}],after:state(b)},before:state(a),motion,pace:1});
            const data=[host.innerText,host.getAnimations({subtree:true}).length];
            stop?.();
            return data;
        };
        return [run('LONG','SHORT','full'),run('SHORT','MEDIUM','reduced'),run('MEDIUM','LONG','off'),run('LONG','LONG','full')];
    });
    assert.match(result[0][0],/Sprint.*LONG.*SHORT/);
    assert.equal(result[0][1],1);
    assert.match(result[1][0],/Step.*SHORT.*MEDIUM/);
    assert.equal(result[1][1],0);
    assert.deepEqual(result.slice(2),[['',0],['',0]]);
});
