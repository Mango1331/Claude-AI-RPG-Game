import fs from 'node:fs';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
import {gunzipSync} from 'node:zlib';
const [dir,out]=process.argv.slice(2);
fs.mkdirSync(out,{recursive:true});
const load=p=>import(resolve(p+'.js'));
const {foldChat,showPlayerCommand}=await load('src/host');
const {prepareGenerationAsync}=await load('src/v4/runtime');
const {turnChanges}=await load('src/ui/model/turn_changes');
const {goalState}=await load('src/v4/objectives');
const {validateActionSelection}=await load('src/action_input');
const {validateState}=await load('src/validate');
const {nativeAction}=await load('src/v4/native_actions');
const {playerTurnV4}=await load('src/v4/turn');
const {loadProductContent}=await load('tests/helpers');
const c=await loadProductContent();
const {buildContext}=await load('src/context');
const {extractorCatalog}=await load('src/v4/catalog');
const {cargoStatus,fieldContinuity}=await load('src/v4/battlefield');
const {combatResult}=await load('src/ui/stage/combat-timeline');
const {portrait}=await load('src/ui/stage/portraits');
const {stage}=await load('tests/helpers/stage_browser');
const {awarenessOf}=await load('src/ui/model/visibility');
const read=k=>JSON.parse(gunzipSync(fs.readFileSync(resolve(dir,'logs',k+'.json.gz'))));
const chat=k=>fs.existsSync(resolve(dir,'logs',k+'-original.json.gz'))?read(k+'-original'):read(k).chat;
const fold=messages=>foldChat(messages).state;
const sample=k=>{
    const log=chat(k), input=log.at(-2), history=log.slice(0,-2);
    return {chat:history,state:fold(log.slice(0,-1)),receipt:{before:fold(history),events:input.extra.avereth.events,text:input.mes},content:c};
};
const id='npc.courier_c285a9b9', D=sample('D14'), q='quest.medicine_at_bell_vale';
const {commands}=JSON.parse(JSON.parse(fs.readFileSync(resolve(dir,'live','027.reply.json'))).body.choices[0].message.content);
const before=D.receipt.before, transfer=playerTurnV4(before,c,D.receipt.text,{c:true,commands});
const result={source:'D13 + D14 input + 027 (offline)',calls:0};
const files=fs.readdirSync(resolve(dir,'logs')).filter(f=>/^[A-Z]\d+.json.gz$/.test(f)).sort();
for(const f of files){
    const {state,errors}=foldChat(read(f.split('.')[0]).chat);
    assert.deepEqual(errors,[],f);
    assert.deepEqual(validateState(state,c),[],f);
}
result.foldedAndValidated=files.length;
const live=[...D.chat,{mes:D.receipt.text,is_user:true,extra:{}}];
const raw=JSON.parse(fs.readFileSync(resolve(dir,'live','027.reply.json'))).body.choices[0].message.content;
let reads=0;
const run=await prepareGenerationAsync(live,c,{type:'normal',settings:{runtime:'v4',planner:true,historyTurns:4},
    llm:async()=>{assert.equal(++reads,1);return raw;}});
assert.equal(run.action,'context');
assert.equal(reads,1);
const fresh=fold(live);
const snapshot=s=>({status:s.quests[q].status,ready:goalState(s,c,s.quests[q]).ready,
    gold:s.entities.pc.sheet.gold,xp:s.entities.pc.sheet.xp,level:s.entities.pc.sheet.level,
    phase:cargoStatus(s).phase,doses:cargoStatus(s).stock,receipt:s.quests[q].receipt?.chosenPath || null});
const send=(s,text,list)=>playerTurnV4(s,c,text,{c:true,commands:list}).state;
const hud=validateActionSelection({id:'review',kind:'quest.turn_in',quest:q},fresh,c);
assert.ok(hud.ok);
const paid=send(fresh,'I turn in the contract.',hud.mapped.commands);
const both=send(before,D.receipt.text+' I also claim my reward.',commands);
const refuse=send(before,D.receipt.text+' Do not turn in the quest.',commands);
const twice=send(paid,'I turn in the contract.',hud.mapped.commands);
assert.deepEqual(snapshot(fold(chat('D13'))),snapshot(before));
assert.equal(snapshot(before).ready,true);
assert.deepEqual(snapshot(fresh),{...snapshot(before),phase:'received'});
assert.deepEqual(snapshot(fresh),snapshot(transfer.state));
assert.deepEqual(snapshot(refuse),snapshot(fresh));
assert.deepEqual(snapshot(both),snapshot(paid));
assert.deepEqual(snapshot(twice),snapshot(paid));
assert.equal(paid.quests[q].receipt.xpRefs.xp,1050);
assert.equal(snapshot(paid).gold-snapshot(before).gold,135);
assert.equal(snapshot(paid).receipt,'rescue');
for(const [k,s] of Object.entries({before,originalD14:D.state,corrected:fresh,explicitHUD:paid,both,refuse,twice})){
    assert.deepEqual(validateState(s,c),[],k);
    result[k]=snapshot(s);
}
result.transferSummary=turnChanges(before,fresh,live.at(-1).extra.avereth,{},c).items;
assert.ok(result.transferSummary.some(i=>i.text.includes('received 1 of 3')));
result.rewardXP=paid.quests[q].receipt.xpRefs.xp;
const resident=portrait(before,D.chat,{id,kind:'npc',label:'Ise Vale'},c).resident;
assert.equal(resident.hair,'braid');
for(const k of ['D05','D07','E02']){
    const a=sample(k);
    const courier=combatResult(a).cast.filter(x=>x.id===id);
    assert.equal(courier.length,1);
    assert.deepEqual(courier[0].resident,resident);
    assert.deepEqual(portrait(a.receipt.before,a.chat,{id,kind:'npc',label:'Ise Vale'},c).resident,resident);
}
assert.equal(before.scene.present.filter(i=>i===id).length,1);
assert.ok(!sample('D07').state.scene.present.includes(id));
result.model=resident;
result.contexts={};
for(const [k,s] of Object.entries({D05:sample('D05').state,D07:sample('D07').state,D13:before,D14:fresh})){
    const lines=fieldContinuity(s);
    assert.match(lines,/Ise Vale · woman with a braid/);
    assert.match(lines,/1 of 3 doses/);
    for(const text of [buildContext(s,c,{}).text,extractorCatalog(s,c,{c:true}).text])assert.ok(text.includes(lines),k);
    result.contexts[k]=lines;
}
const tusk=fold(chat('E18'));
assert.equal(awarenessOf(tusk,'mon.vale.tusk',c),'aware');
tusk.clock.minute+=c.rules.combat.wary_min??360;
assert.equal(awarenessOf(tusk,'mon.vale.tusk',c),'unknown');
result.awareness=['aware','unknown after expiry'];
result.labels={};
for(const k of ['D04','E03','E15','E21','E26','E29','E39','E46']){
    const messages=chat(k),m=messages.filter(m=>m.is_user && m.mes.startsWith('#')).at(-1);
    const {mes}=m,original=structuredClone(m.extra.avereth);
    showPlayerCommand(m,c);
    assert.equal(showPlayerCommand(m,c),false);
    assert.equal(m.mes,mes);
    assert.deepEqual(m.extra.avereth,original);
    assert.doesNotMatch(m.extra.display_text,/#|npc\.|dec\.|class\.|obj\.|@|%5B/);
    result.labels[k]=m.extra.display_text;
}
const outfit=sample('E46');
result.outfit=nativeAction(outfit.receipt.before,c,outfit.receipt.text,outfit.chat.length).command.panels[0];
assert.match(result.outfit,/Sprint 0 → 5 STA/);
assert.equal(result.outfit.match(/stealth agi/gi)?.length,1);
assert.doesNotMatch(result.outfit,/combat sprint/);
fs.writeFileSync(resolve(out,'replay.json'),JSON.stringify(result,null,2)+'\n');
console.log(result.labels,result.corrected,result.explicitHUD);
const closing=[], samples={}, pictures=[];
for(const k of ['D05','D07','E09','E02']){
    const {state,receipt,chat}=sample(k);
    samples[k]={state,receipt,chat};
    samples[k+'start']={state:receipt.before,chat};
}
for(const k of ['D13','E18','E46','E17'])samples[k]={state:fold(chat(k)),chat:chat(k)};
samples.D14={state:fresh,chat:live};
// Display-only control: same receipt with opposite approach direction.
samples.Left=structuredClone(samples.E09);
for(const enc of [samples.Left.receipt.before.encounter,samples.Left.state.encounter,
    samples.Left.receipt.events.find(e=>e.t==='encounter.updated').d.encounter])enc.field.orientation=-1;
try {
    const {page,open}=await stage({after:f=>closing.push(f)},samples);
    const shot=async label=>{
        const file=label+'-'+page.viewportSize().width+'.png';
        await page.screenshot({path:resolve(out,file)});
        pictures.push(file);
        console.log(file);
    };
    for(const width of [760,1420]){
        await page.setViewportSize({width,height:width===760?820:900});
        for(const k of ['D05','D07','E09','Left','E02']){
            await open(k);
            await page.evaluate(()=>window.__u38.play());
            const marker=page.locator('.ac-cover-play');
            for(const test of (k==='D05'?['2','1']:k==='D07'?['Secured']:['of'])){
                if(k==='D05')await page.locator('.ac-cover-play[data-stock="'+test+'"]').waitFor();
                else await marker.filter({hasText:test}).waitFor();
                if(test==='of')await page.waitForTimeout(360);
                const box=await marker.boundingBox(), bounds=await page.locator('.ac-arena').boundingBox();
                assert.ok(box.x>=bounds.x-1 && box.x+box.width<=bounds.x+bounds.width+1,JSON.stringify({box,bounds}));
                assert.ok(box.y+box.height<=bounds.y);
                if(k==='Left')assert.ok(box.x<bounds.x+bounds.width/3);
                if(k==='E09')assert.ok(box.x>bounds.x+bounds.width/2);
                await shot(k+'-'+test);
                if(test==='Secured'){
                    await page.locator('.ac-report').filter({hasText:/Ise/}).waitFor();
                    await page.waitForTimeout(230);
                    await shot('D07-exit');
                }
            }
        }
        for(const k of ['D07start','D13','D14','E18','E46']){
            await open(k);
            if(k==='D13'||k==='D14'){
                await page.locator('.avs-questpin').filter({hasText:k==='D13'?'Carrying 1 of 3':'Delivered 1 of 3'}).waitFor();
                assert.match(await page.locator('.avs-questpin').innerText(),/Turn in now/i);
            }
            if(k==='E18')assert.match(await page.locator('.avs-troupe').innerText(),/Spotted Alaric/);
            await shot(k);
        }
    }
// Rest is open on purpose when a destination replaces it.
    await page.setViewportSize({width:1420,height:940});
    await open('E17');
    await page.locator('[data-avs-rest]').click();
    await page.locator('#avereth-rest-start').waitFor();
    await page.locator('[data-route="all"]').click();
    await page.locator('.avs-world [data-travel]:enabled').first().click();
    await page.waitForTimeout(500);
    assert.ok(!await page.locator('#avereth-rest-start').isVisible());
    assert.match(await page.locator('#avereth-action-chip').innerText(),/Travel/);
    assert.equal(await page.evaluate(()=>window.__u38.sent.length),0);
    await shot('E17-draft');
    await open('E09start');
    await page.getByRole('button',{name:'Items',exact:true}).click();
    await page.locator('[data-avs-action^="switch:"]').first().click();
    await page.locator('.ac-plan').filter({hasText:'Add an attack under Skills'}).waitFor();
    await shot('E09-draft');
    }finally{for(const close of closing)await close()}
