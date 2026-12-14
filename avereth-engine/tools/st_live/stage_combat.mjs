// G20 extension of the isolated stage smoke. Use a disposable, marked sandbox only.
// AVERETH_ST_DIR=/tmp/<sandbox>/SillyTavern node tools/st_live/stage_combat.mjs
// runPlaytest checks the marker, pins, lock and ports, installs this build and uses local replies.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {loadProductContent} from '../../tests/helpers.js';
import {foldChat} from '../../src/host.js';
import {applyEvent} from '../../src/state.js';
import {projectBands} from '../../src/party_line.js';
import {npcTemplate} from '../../src/content.js';
import {humanSheet} from '../../src/npcgen.js';
import {joinHelper} from '../../src/combat.js';
import {runPlaytest} from './stage_smoke.mjs';

const [left,right]=[1,2].map(n=>'mon.mossback_warrens_c1_l1_e1_'+n);
const visitor='npc.visitor',dole='npc.dole',hild='npc.hild';

// Alter only the test input. The first 27 messages are the same base as P03's
// Dole/Hild fixture. A complete encounter snapshot makes the added setup foldable.
function setup(base,content,entry) {
    const chat=structuredClone(base);
    const s=foldChat(chat).state;
    const event=ev=>{applyEvent(s,ev);chat.at(-1).extra.avereth.events.push(ev);};
    const enc=s.encounter;
    Object.assign(enc.line.x,{pc:0,[left]:-1,[right]:1});
    if(entry) {
        delete enc.combatants[dole];
        delete enc.line.x[dole];
        delete enc.participation[dole];
        enc.order=enc.order.filter(id=>id!==dole);
        enc.turn_index=enc.order.indexOf('pc');
    }
    const id=entry?visitor:hild;
    const sheet=humanSheet(npcTemplate(content,2,'guard'),{class:'warrior'},content);
    const entity={id,name:entry?'Rita':'Hild',kind:'npc',status:'alive',location:s.scene.location,at:s.scene.at,template:'guard',sheet};
    event({t:'entity.created',d:{entity}});
    event({t:'scene.entered',d:{id,band:entry?'SHORT':'MEDIUM',cover:'none'}});
    event({t:'scene.awareness',d:{id,level:'aware'}});
    if(!entry) {
        event({t:'helper.agreement',d:{who:id,phase:'accepted',via:'agreement',at:s.scene.at,turn:s.turn,quote:'Hild, help me!'}});
        joinHelper(enc,s,content,{id,via:'agreement'},{c:true});
        enc.line.x[dole]=-1;
    }
    projectBands(enc);
    event({t:'encounter.updated',d:{encounter:enc}});
    chat.at(-1).swipe_info[0].extra=structuredClone(chat.at(-1).extra);
    return chat;
}

await runPlaytest(async ({page,idle,seed,shot,hold,check,details,status})=>{
    const content=await loadProductContent();
    const base=gunzipSync(fs.readFileSync(new URL('../../tests/v4/fixtures/user22_277.jsonl.gz',import.meta.url)))
        .toString().trim().split('\n').slice(1,28).map(l=>JSON.parse(l));
    const click=selector=>page.locator(selector).click();
    const figure=id=>click(`[data-avs-figure="${id}"]`);
    const skill=key=>click(`[data-avs-action="skill:mage.${key}"]`);
    const read=()=>page.evaluate(async()=>{
        const {foldChat,rec}=await import('/scripts/extensions/third-party/avereth-engine/src/host.js');
        const chat=SillyTavern.getContext().chat, {state,errors}=foldChat(chat);
        const m=chat.findLast(x=>x.is_user);
        const events=rec(m).events,enc=state.encounter;
        return {round:enc?.round,current:enc?.current,entered:Object.keys(enc?.combatants||{}),
            hp:Object.fromEntries(Object.entries(enc?.combatants||{}).map(([id,f])=>[id,f.current.hp])),
            records:events.findLast(e=>e.t==='outcome.recorded')?.d?.outcome?.records,
            selection:m.extra?.avereth_action_input?.selection,mp:state.entities.pc.sheet.mp,
            turns:events.filter(e=>e.t==='turn.begun').length,errors:errors.length};
    });
    const ready=async()=>{
        if(!await page.locator('#avs-stage').isVisible())await click('#avs-enter');
        await page.locator('[data-avs-action="skill:mage.arcane_wave"]').waitFor();
    };
    const submit=async key=>{
        await page.selectOption('#avereth-action-mode','hud_roleplay');
        hold('narrator');
        try {
            await click('#avereth-action-send');
            await page.locator('#avs-motion .ac-results [role=status]').waitFor();
            await page.locator('#avs-motion.ac-playing .ac-arena .ac-health').first().waitFor();
            assert.equal(await page.locator('#avs-field #avs-pin').isVisible(),false);
            assert.equal(await page.locator('#avs-body').isVisible(),false);
            details[key+'Receipt']=await page.locator('#avs-motion .ac-results li').allTextContents();
            details[key+'Booked']=await read();
            await shot('g20-'+key+'-live');
            await page.selectOption('#avs-motion [data-ac-speed]','3');
            if(key==='wave') {
                await page.locator('#avs-motion .ac-results[data-phase=attack]').waitFor();
                await shot('g20-wave-attack');
            }
            await click('#avs-motion [data-ac-skip]');
            await page.locator('#avs-motion .ac-results.ac-done').waitFor();
            assert.equal(await page.locator('#avs-motion .ac-arena').count(),0);
            assert.equal(await page.locator('#avs-body').isVisible(),true);
        } finally {hold(null);}
        await idle();
        const s=await read();
        assert.equal(s.turns,1);
        assert.equal(s.errors,0);
        assert.deepEqual(s.records,details[key+'Booked'].records);
        return details[key]=s;
    };

    await seed(setup(base,content,true));
    await ready();
    const origin=await read();
    assert.ok(!origin.entered.includes(dole) && !origin.entered.includes(visitor));
    await skill('flame_lance');
    await figure(visitor);
    const entry=await submit('entry');
    assert.equal(entry.selection.target,visitor);
    assert.ok(entry.entered.includes(dole) && entry.entered.includes(visitor));
    const receipts=details.entryReceipt.filter(t=>t.includes('tritt in den Kampf ein'));
    assert.equal(receipts.length,2);
    assert.ok(['Rita','Dole'].every(name=>receipts.some(text=>text.startsWith(name))));
    check.g20Entry=true;

    await seed(setup(base,content,false));
    await ready();
    const start=await status();
    await skill('arcane_wave');
    await page.selectOption('#avereth-minor','move:closer');
    await click('[data-avs-aim=move]');
    await figure(left);
    await click('[data-avs-band=ENGAGED]');
    await shot('g20-draft');
    const plan=await page.locator('.ac-plan').textContent();
    assert.match(plan,/0 → −1/);
    await click('[data-avs-list]');
    await page.setViewportSize({width:980,height:770});
    await page.waitForFunction(()=>document.querySelector('#avs-scene')?.clientHeight>100);
    await shot('g20-list');
    assert.equal(await page.locator('.ac-plan').textContent(),plan);
    await click('[data-avs-list]');
    await shot('g20-small');
    assert.equal((await status()).revision,start.revision);
    await page.setViewportSize({width:1600,height:940});
    const wave=await submit('wave');
    assert.equal(wave.mp,start.mp-14);
    assert.equal(wave.round,3);
    assert.equal(wave.current,'pc');
    assert.equal(wave.hp[right],5);
    assert.equal(wave.selection.steps[0].target,left);
    assert.equal(wave.selection.steps[1].band,'ENGAGED');
    assert.ok(wave.records.some(r=>r.actor===hild && r.kind==='sprint'));
    check.g20Wave=true;

    await page.evaluate(async()=>{const c=SillyTavern.getContext();await c.saveChat();await c.reloadCurrentChat();});
    await idle();
    assert.deepEqual(await read(),wave);
    await ready();
    await shot('g20-reload');
    await skill('arcane_wave');
    await figure(right);
    const next=await submit('follow');
    assert.equal(next.mp,wave.mp-14);
    assert.ok(next.records.some(r=>r.actor==='pc' && r.target===right));
    assert.ok(details.followReceipt.some(t=>t.includes('165 EP')));
    await seed(base);
    await idle();
    const prior=await read();
    assert.equal(prior.round,2);
    assert.ok(!prior.entered.includes(hild));
    assert.equal(await page.locator('#avs-motion .ac-results').count(),0);
    check.g20Reload=true;
});
