// Run only through the existing guarded ST sandbox. Fixture copies supply
// bag contents, an accepted evolution and spectators. Equip via the live
// extension. No battle, evolution decision or purchase is requested here.
import assert from 'node:assert/strict';
import {loadProductContent} from '../../tests/helpers.js';
import {classDefErrors} from '../../src/v4/class_growth.js';
import {duel} from '../stage_gallery/duels.mjs';
import {runPlaytest} from './stage_smoke.mjs';

await runPlaytest(async ({page,idle,seed,status,shot,send,check,calls})=>{
    const pc='.avs-troupe [data-continuity=pc]';
    const ctxChat=()=>page.evaluate(()=>SillyTavern.getContext().chat);
    const open=async()=>{
        if(!await page.isVisible('#avs-stage'))await page.click('#avs-enter');
        await page.waitForSelector('#avs-stage');
    };
    const load=async additions=>{
        const chat=await ctxChat();
        chat.findLast(m=>m.extra?.avereth?.events?.length).extra.avereth.events.push(...additions);
        await seed(chat);await open();
    };
    const reload=async()=>{
        await page.evaluate(()=>SillyTavern.getContext().reloadCurrentChat());
        await idle();await open();
    };
    const snapshot=async(selector,role,weapon,armor,shield=false)=>{
        const root=page.locator(selector+' .avs-rig').first();
        await root.waitFor();
        const fields=await root.evaluate(el=>[el.dataset.rig,el.dataset.weapon,el.dataset.armor,
            !!el.querySelector('[data-shield]'),el.outerHTML.includes('#c7d7e4') && el.outerHTML.includes('#d08bff')]);
        assert.deepEqual(fields,[role,weapon,armor,shield,true]);
    };
    const equip=async item=>{
        await send('#equip item.'+item);await idle();await open();
        assert.ok((await status()).last.includes('item.equipped'),item);
    };
    const start=calls.length;
    const c=await loadProductContent();
    for(const [role,item,weapon,armor] of [['rogue','starter_shortbow','bow','light'],['warrior','starter_dagger_r2','knife','heavy'],['mage','starter_longsword','sword','robe']]){
        if(role!=='rogue'){
            await page.evaluate(async()=>{const h=await import('/script.js');await h.doNewChat({deleteCurrentChat:false});});
            await idle();
        }
        await open();
        const name=role[0].toUpperCase()+role.slice(1);
        await page.locator('[data-start]').filter({hasText:name}).click();
        for(const v of ['braid','silver','violet'])await page.click('[data-value="'+v+'"]');
        await page.click('[data-begin]');await idle();
        for(const i of [0,1])await page.locator('[data-start]').nth(i).click();
        await page.click('[data-begin]');await idle();
        await page.waitForSelector(pc);
        await load([item,'starter_shield','starter_heavy_armor','standard_arrow'].map(item=>({
            t:'item.changed',d:{id:'pc',item,qty:1}
        })));
        await equip(item);
        await snapshot(pc,role,weapon,armor);
        await reload();
        await snapshot(pc,role,weapon,armor);
        await shot('equip-'+role);
        check[role+'Reload']=true;
        if(role==='warrior'){
            await equip('starter_shield');
            await snapshot(pc,role,weapon,armor,true);
            await shot('shield');
            await send('#unequip weapon');await idle();
            await snapshot(pc,role,'',armor,true);
            check.emptyHand=true;
        }
    }
    await equip('starter_heavy_armor');
    const profile={rank:'E',id:'class.e.arcane',name:'Leybound Savant',quality:'normal',direction:'arcane',
        description:'An E-rank specialist in arcane magic.',
        trait:{scope:'always',condition:null,effects:[{kind:'stat_bonus',stat:'MATK',value:8}]}};
    assert.deepEqual(classDefErrors(profile,c),[]);
    await load([{t:'class.evolved',d:{id:'pc',profile,evidence:[]}}]);
    await snapshot(pc,'mage','sword','heavy');
    assert.match(await page.innerText('.avs-troupe'),/Leybound Savant/i);
    await shot('savant');await page.click('nav [data-avs-open=character]');
    await snapshot('.bb-profile','mage','sword','heavy');
    assert.match(await page.innerText('.bb-profile'),/Leybound Savant/i);
    await shot('profile');await page.keyboard.press('Escape');
    check.profile=true;

    const template=duel(c,'mage.arcane_wave').api.receipt.before.entities['mon.a'];
    const events=[];
    for(const [index,level] of ['unaware','suspicious','aware',null,'unaware'].entries()){
        const id='mon.test'+index;
        events.push({t:'entity.created',d:{entity:{...template,id,name:index===4?'HiddenProof':null}}},
            {t:'scene.entered',d:{id,band:'SHORT',cover:'none'}},
            {t:'scene.tactical',d:{id,threat:true,relevant:true}});
        if(level)events.push({t:'scene.awareness',d:{id,level}});
    }
    events.push({t:'scene.concealed',d:{ids:['mon.test4']}});
    await load(events);
    const verify=async root=>{
        const list=await page.locator(root+' [data-awareness]').evaluateAll(els=>els.map(el=>el.dataset.awareness).sort());
        assert.deepEqual(list,['aware','suspicious','unaware','unknown']);
        assert.doesNotMatch(await page.innerText(root),/HiddenProof|Hinterhalt/);
    };
    await page.setViewportSize({width:1640,height:940});
    await page.waitForSelector(pc);await verify('.avs-troupe');await shot('awareness');
    const before=await status();
    await page.locator('.avs-troupe [data-awareness=unaware]').click();
    await page.locator('.avs-interact button').filter({hasText:'Ziel markieren'}).click();
    await page.waitForSelector('[data-avs-figure=pc]');
    await verify('.ac-board');
    await snapshot('[data-avs-figure=pc]','mage','sword','heavy');
    await shot('selection');
    check.sceneAndTarget=true;
    const after=await status();
    check.draftOnly=before.revision===after.revision && !after.errors && before.events===after.events;
    check.noCall=start===calls.length;
});
